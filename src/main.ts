import './style.css'
import { evalFromPawns, evaluatePosition, type PositionEval } from './eval'
import { loadMatchState } from './lichess'
import { renderApp, renderLoading, startCountdownTicker } from './ui'
import type { MatchState } from './data'

const app = document.querySelector<HTMLDivElement>('#app')

let stopTicker: (() => void) | undefined
let pollTimer: number | undefined
let refreshTimer: number | undefined
let booting = false

async function resolveEval(
  state: MatchState & { liveEvalHint?: { pawns?: number } },
): Promise<PositionEval | null> {
  if (state.phase.kind !== 'live') return null
  const fen = state.phase.fen
  if (fen) {
    const live = await evaluatePosition(fen)
    if (live) return live
  }
  if (state.liveEvalHint?.pawns != null) {
    return evalFromPawns(fen ?? '', state.liveEvalHint.pawns)
  }
  return null
}

function schedulePoll(ms: number): void {
  window.clearTimeout(refreshTimer)
  refreshTimer = window.setTimeout(() => {
    void boot({ soft: true })
  }, ms)
}

async function boot(opts: { soft?: boolean } = {}): Promise<void> {
  if (!app || booting) return
  booting = true
  stopTicker?.()
  window.clearTimeout(pollTimer)
  window.clearTimeout(refreshTimer)

  try {
    if (!opts.soft) renderLoading(app)

    const state = await loadMatchState()
    let positionEval: PositionEval | null = null
    let evalLoading = state.phase.kind === 'live'

    if (evalLoading) {
      renderApp(app, state, { evalLoading: true })
      positionEval = await resolveEval(state)
      evalLoading = false
    }

    renderApp(app, state, { positionEval, evalLoading })

    stopTicker = startCountdownTicker(app, () => {
      // Countdown hit zero → pull live state immediately
      void boot({ soft: true })
    })

    // Auto-refresh: faster while live, slower while waiting.
    const delay = state.phase.kind === 'live' ? 25_000 : 45_000
    schedulePoll(delay)
  } finally {
    booting = false
  }
}

void boot()

// Recover if the tab was backgrounded through a game start.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') void boot({ soft: true })
})
