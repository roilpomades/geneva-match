import type { PlayerId } from './data'

export interface ParsedPgnGame {
  round: number
  white: PlayerId
  black: PlayerId
  result: string
  /** Last engine eval from PGN comments, White POV in pawns */
  lastEvalPawns?: number
  moveCount: number
  fenHint?: string
}

function detectPlayer(name: string): PlayerId | null {
  const n = name.toLowerCase()
  if (n.includes('gukesh')) return 'gukesh'
  if (n.includes('sindarov')) return 'sindarov'
  return null
}

function parseRound(raw: string): number | null {
  // "1.1", "5.1", "12"
  const m = raw.trim().match(/^(\d+)/)
  return m ? Number(m[1]) : null
}

/** Extract the last [%eval …] tag from a PGN movetext (pawns, White POV). */
export function lastEvalFromMovetext(movetext: string): number | undefined {
  const tags = [...movetext.matchAll(/\[%eval\s+([^\]]+)\]/g)]
  if (tags.length === 0) return undefined
  const raw = tags[tags.length - 1]![1]!.trim()
  // Mate lines look like #3 / #-2
  if (raw.startsWith('#')) {
    const mate = Number(raw.slice(1))
    if (!Number.isFinite(mate) || mate === 0) return undefined
    return mate > 0 ? 99 : -99
  }
  const n = Number(raw)
  return Number.isFinite(n) ? n : undefined
}

export function countMoves(movetext: string): number {
  const nums = [...movetext.matchAll(/\b(\d+)\.\s/g)].map((m) => Number(m[1]))
  return nums.length ? Math.max(...nums) : 0
}

export function parseBroadcastPgn(pgn: string): ParsedPgnGame[] {
  const chunks = pgn
    .split(/\n\s*\n(?=\[Event)/)
    .map((c) => c.trim())
    .filter(Boolean)

  const games: ParsedPgnGame[] = []
  for (const chunk of chunks) {
    const headers: Record<string, string> = {}
    for (const m of chunk.matchAll(/^\[(\w+)\s+"(.*)"\]$/gm)) {
      headers[m[1]!] = m[2]!
    }
    const round = headers.Round ? parseRound(headers.Round) : null
    if (round == null) continue
    const white = detectPlayer(headers.White ?? '')
    const black = detectPlayer(headers.Black ?? '')
    if (!white || !black) continue
    const movetext = chunk.replace(/^\[.*\]\s*$/gm, '').trim()
    const result = (headers.Result ?? '*').replace('1/2-1/2', '½-½')
    games.push({
      round,
      white,
      black,
      result,
      lastEvalPawns: lastEvalFromMovetext(movetext),
      moveCount: countMoves(movetext),
    })
  }
  return games
}
