/** Page changes get a Back/Forward entry; edits to the current page replace its entry. */
export const writeHistory = (url, { replace = false, state } = {}) => {
  if (!globalThis.history?.pushState) return false
  const href = String(url)
  if (!replace && href === globalThis.location.href) return false
  globalThis.history[replace ? 'replaceState' : 'pushState'](
    state === undefined ? (replace ? globalThis.history.state : null) : state,
    '', href
  )
  return true
}

/**
 * The government view's Budget and Money flows modes keep their own place beside the view's: the
 * fiscal year, and the Money flows mode's perspective, direction, year compared, display options,
 * open evidence, flow or table, and data date (moneyFlows.js moneyParams). Moving to another view leaves them behind
 * with the rest of the view's place (App.jsx writeView).
 */
export const GOVERNMENT_MODE_PLACE_KEYS = ['fy', 'measure', 'dir', 'vs', 'per100', 'all', 'edge', 'show', 'data']
