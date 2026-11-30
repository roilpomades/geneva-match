export interface PositionEval {
  fen: string
  /** Centipawns from White's perspective; null if mate line */
  cp: number | null
  mate: number | null
  depth?: number
  source?: 'pgn' | 'stockfish' | 'lichess'
}

export async function fetchStockfishEval(fen: string, depth = 12): Promise<PositionEval | null> {
  try {
    const url = `https://stockfish.online/api/s/v2.php?fen=${encodeURIComponent(fen)}&depth=${depth}`
    const res = await fetch(url)
    if (!res.ok) return null
    const data = (await res.json()) as {
      success?: boolean
      evaluation?: number | null
      mate?: number | null
    }
    if (!data.success) return null
    if (typeof data.mate === 'number' && data.mate !== 0) {
      return { fen, cp: null, mate: data.mate, depth, source: 'stockfish' }
    }
    if (typeof data.evaluation !== 'number') return null
    return {
      fen,
      cp: Math.round(data.evaluation * 100),
      mate: null,
      depth,
      source: 'stockfish',
    }
  } catch {
    return null
  }
}

export async function fetchCloudEval(fen: string): Promise<PositionEval | null> {
  try {
    const url = `https://lichess.org/api/cloud-eval?fen=${encodeURIComponent(fen)}&multiPv=1`
    const res = await fetch(url, { headers: { Accept: 'application/json' } })
    if (!res.ok) return null
    const data = (await res.json()) as {
      fen: string
      knodes?: number
      depth?: number
      pvs?: Array<{ cp?: number; mate?: number; moves?: string }>
    }
    const pv = data.pvs?.[0]
    if (!pv) return null
    return {
      fen: data.fen,
      cp: typeof pv.cp === 'number' ? pv.cp : null,
      mate: typeof pv.mate === 'number' ? pv.mate : null,
      depth: data.depth,
      source: 'lichess',
    }
  } catch {
    return null
  }
}

export function evalFromPawns(fen: string, pawns: number): PositionEval {
  if (Math.abs(pawns) >= 90) {
    return { fen, cp: null, mate: pawns > 0 ? 1 : -1, source: 'pgn' }
  }
  return { fen, cp: Math.round(pawns * 100), mate: null, source: 'pgn' }
}

/** Prefer Stockfish online; fall back to Lichess cloud. */
export async function evaluatePosition(fen: string): Promise<PositionEval | null> {
  const sf = await fetchStockfishEval(fen)
  if (sf) return sf
  return fetchCloudEval(fen)
}

/** Human label from White's POV, then mapped to player names. */
export function formatEvalForPlayers(
  ev: PositionEval,
  whiteName: string,
  blackName: string,
): { bar: number; label: string; text: string; side: 'white' | 'black' | 'equal' } {
  if (ev.mate != null) {
    const side = ev.mate > 0 ? 'white' : 'black'
    const who = side === 'white' ? whiteName : blackName
    return {
      bar: side === 'white' ? 1 : 0,
      label: side === 'white' ? `M${Math.abs(ev.mate)}` : `-M${Math.abs(ev.mate)}`,
      text: `Мат в ${Math.abs(ev.mate)} · лучше ${who}`,
      side,
    }
  }
  const cp = ev.cp ?? 0
  // Map ±400cp → full bar.
  const bar = Math.min(1, Math.max(0, 0.5 + cp / 800))
  if (Math.abs(cp) < 20) {
    return { bar, label: '0.0', text: 'Равно', side: 'equal' }
  }
  const pawns = (Math.abs(cp) / 100).toFixed(1)
  const who = cp > 0 ? whiteName : blackName
  const signed = cp > 0 ? `+${pawns}` : `−${pawns}`
  return {
    bar,
    label: signed,
    text: `${signed} · лучше ${who}`,
    side: cp > 0 ? 'white' : 'black',
  }
}
