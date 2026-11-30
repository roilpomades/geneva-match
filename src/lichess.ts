import {
  LICHESS_TOUR_ID,
  SCHEDULE,
  blackForGame,
  derivePhase,
  fallbackMatchState,
  movesFromFen,
  parsePointsFromStatus,
  whiteForGame,
  type GameResult,
  type MatchState,
  type PlayerId,
} from './data'
import { parseBroadcastPgn } from './pgn'

interface LichessRoundMeta {
  id: string
  name: string
  slug: string
  finished?: boolean
  ongoing?: boolean
  startsAt?: number
  finishedAt?: number
}

interface LichessTourResponse {
  tour: { id: string; name: string }
  rounds: LichessRoundMeta[]
}

interface LichessGame {
  id: string
  name: string
  fen?: string
  status?: string
  lastMove?: string
  players?: Array<{ name: string; fed?: string }>
}

interface LichessRoundResponse {
  round: LichessRoundMeta
  games: LichessGame[]
}

const STARTING_FEN_PREFIX = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR'

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`Lichess ${res.status}: ${url}`)
  return res.json() as Promise<T>
}

async function fetchText(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: { Accept: 'application/x-chess-pgn, text/plain, */*' },
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`Lichess ${res.status}: ${url}`)
  return res.text()
}

function gameNumberFromRound(round: LichessRoundMeta): number | null {
  const fromName = round.name.match(/(\d+)/)
  if (fromName) return Number(fromName[1])
  const fromSlug = round.slug.match(/(\d+)/)
  if (fromSlug) return Number(fromSlug[1])
  return null
}

function detectWhite(game: LichessGame, fallback: PlayerId): PlayerId {
  const whiteName = (game.players?.[0]?.name ?? game.name.split('-')[0] ?? '').toLowerCase()
  if (whiteName.includes('gukesh')) return 'gukesh'
  if (whiteName.includes('sindarov')) return 'sindarov'
  return fallback
}

function scheduleStart(gameNumber: number): number {
  const ev = SCHEDULE.find((e) => e.kind === 'game' && e.gameNumber === gameNumber)
  if (ev?.startsAtIso) return Date.parse(ev.startsAtIso)
  return Date.now()
}

function isLiveGame(
  meta: LichessRoundMeta | undefined,
  game: LichessGame | undefined,
  finished: boolean,
  startsAt: number,
  now: number,
  status: string,
): boolean {
  if (finished) return false
  if (meta?.ongoing) return true
  if (status !== '*' && status !== '') return false
  const fen = game?.fen ?? ''
  const hasMoves = Boolean(game?.lastMove) || (fen.length > 0 && !fen.startsWith(STARTING_FEN_PREFIX))
  if (hasMoves) return true
  // Official start window (classical games rarely exceed ~7h)
  if (now >= startsAt && now < startsAt + 7 * 60 * 60 * 1000) return true
  return false
}

export interface LiveEvalHint {
  pawns?: number
}

export async function loadMatchState(): Promise<MatchState & { liveEvalHint?: LiveEvalHint }> {
  try {
    const [tour, pgnText] = await Promise.all([
      fetchJson<LichessTourResponse>(`https://lichess.org/api/broadcast/${LICHESS_TOUR_ID}`),
      fetchText(`https://lichess.org/api/broadcast/${LICHESS_TOUR_ID}.pgn`).catch(() => ''),
    ])

    const pgnGames = pgnText ? parseBroadcastPgn(pgnText) : []
    const pgnByRound = new Map(pgnGames.map((g) => [g.round, g]))

    const roundByGame = new Map<number, LichessRoundMeta>()
    for (const round of tour.rounds ?? []) {
      const n = gameNumberFromRound(round)
      if (n != null) roundByGame.set(n, round)
    }

    const now = Date.now()

    // Fetch details for unfinished / ongoing / recently started rounds only.
    // Finished results come from tour flags + PGN (avoids failing the whole load).
    const roundsToFetch = [...roundByGame.entries()].filter(([, r]) => {
      if (r.ongoing) return true
      if (r.finished) return false
      const start = r.startsAt ?? 0
      return start > 0 && start <= now + 8 * 60 * 60 * 1000
    })

    const settled = await Promise.allSettled(
      roundsToFetch.map(async ([, round]) => {
        const detail = await fetchJson<LichessRoundResponse>(
          `https://lichess.org/api/broadcast/-/-/${round.id}`,
        )
        return detail
      }),
    )

    const detailById = new Map<string, LichessRoundResponse>()
    for (const s of settled) {
      if (s.status === 'fulfilled') detailById.set(s.value.round.id, s.value)
    }

    let gukesh = 0
    let sindarov = 0
    const games: GameResult[] = []
    let liveEvalHint: LiveEvalHint | undefined

    for (let n = 1; n <= 14; n++) {
      const meta = roundByGame.get(n)
      const detail = meta ? detailById.get(meta.id) : undefined
      const game = detail?.games?.[0]
      const pgn = pgnByRound.get(n)

      const white = game
        ? detectWhite(game, whiteForGame(n))
        : (pgn?.white ?? whiteForGame(n))
      const startsAt = meta?.startsAt ?? scheduleStart(n)

      const pgnFinished = Boolean(pgn && pgn.result !== '*' && pgn.result !== '')
      const finished = Boolean(meta?.finished) || pgnFinished

      let status = '*'
      if (finished) {
        status = pgn?.result || game?.status || '½-½'
      } else if (game?.status) {
        status = game.status
      }

      const fen = game?.fen
      const moves = movesFromFen(fen) ?? pgn?.moveCount
      const live = isLiveGame(meta, game, finished, startsAt, now, status)

      if (finished) {
        const pts = parsePointsFromStatus(status, white)
        if (pts) {
          gukesh += pts.gukesh
          sindarov += pts.sindarov
        }
      }

      if (live && pgn?.lastEvalPawns != null) {
        liveEvalHint = { pawns: pgn.lastEvalPawns }
      }

      games.push({
        gameNumber: n,
        startsAt,
        finished,
        white,
        black: blackForGame(n),
        status,
        moves,
        roundId: meta?.id,
        fen,
        live,
      })
    }

    return {
      source: 'lichess',
      fetchedAt: Date.now(),
      gukesh,
      sindarov,
      games,
      phase: derivePhase(games, now),
      liveEvalHint,
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сеть недоступна'
    return fallbackMatchState(message)
  }
}
