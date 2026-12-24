// The generator's lockup, kept in the address bar as it is chosen.
//
// The address holds what Copy link has always made: the `s` token of shareLink.js. A readable `c`
// link still opens, and stays as written until something is changed. At the defaults there is
// neither. So a reload, a bookmark and a copied address all open the lockup on screen.
//
// Free of React, and handed its clock, codec and history by the tests, because the awkward part is
// timing: compressing is asynchronous, and the page can move on before it finishes.

import { writeHistory } from './browserHistory.js'
import { CONFIG_PARAM, buildConfigUrl, readConfigParam } from './configFormat.js'
import { DEFAULTS } from './lockupDefaults.js'
import { applyShare } from './lockupReducer.js'
import { SHARE_PARAM, buildShareUrl, decodeShare, encodeShare, readShareToken, shareKey } from './shareLink.js'

/** The address keys that hold a lockup, dropped when another view opens (App.jsx). */
export const LOCKUP_KEYS = [CONFIG_PARAM, SHARE_PARAM]

// Long enough that typing or dragging through the colour picker writes once it pauses, and that
// steady clicking stays under Safari's limit of 100 replaceState calls in 30 seconds.
export const WRITE_DELAY = 400

const DEFAULT_KEY = shareKey(DEFAULTS)

/** The part of an address that holds a lockup, or '' where there is none. */
export const lockupIn = (href) => {
  const { searchParams } = new URL(href)
  return String(new URLSearchParams([...searchParams].filter(([key]) => LOCKUP_KEYS.includes(key))))
}

/** An address holding this lockup instead of its own, with everything else in it left alone. */
export const withLockup = (href, held = '') => {
  if (lockupIn(href) === held) return href
  const url = new URL(href)
  for (const key of LOCKUP_KEYS) url.searchParams.delete(key)
  for (const [key, value] of new URLSearchParams(held)) url.searchParams.set(key, value)
  return url.href
}

/** The address of this lockup: the one the address bar settles on, without waiting for it to. */
export const lockupUrl = async (state, href = globalThis.location?.href ?? '') => (
  shareKey(state) === DEFAULT_KEY
    ? withLockup(href)
    : buildShareUrl(state, href).catch(() => buildConfigUrl(state, href))
)

/** What an address opens as: its lockup over the defaults, or null if it cannot be read. */
const openLockup = async (held, decode) => {
  const search = `?${held}`
  const patches = [readConfigParam(search), await decode(readShareToken(search))].filter(Boolean)
  if (held && !patches.length) return null
  return patches.reduce(applyShare, DEFAULTS)
}

/** A restored lockup with whatever was changed while it was being read, and the same preview surface. */
export const withEditsSince = (restored, base, current) => ({
  ...restored,
  ...Object.fromEntries(Object.entries(current).filter(([key, value]) => value !== base[key])),
  backdrop: current.backdrop
})

/**
 * Keeps the address and the lockup in step.
 *
 *   read()                  the address was opened, or returned to: restore what it holds
 *   follow(state, active)   the lockup changed, or the view did: write it once it settles
 *   leave()                 another page of the site is about to open: write what is outstanding
 *   stop()                  drop anything in progress
 *
 * @param {(restored: object, base: object) => void} options.onRestore  Given the restored state, and
 *   the state there was when reading began.
 */
export const createLockupAddress = ({
  onRestore,
  encode = encodeShare,
  decode = decodeShare,
  href = () => globalThis.location.href,
  write = (next) => writeHistory(next, { replace: true }),
  delay = WRITE_DELAY
}) => {
  let state = DEFAULTS
  let active = false
  // The lockup last read from the address or written to it, and the key of the state it stands for.
  let known = { held: '', key: DEFAULT_KEY }
  let timer
  let run = 0 // Changes whenever a write in progress is out of date.
  let reading = null

  const cancel = () => {
    run += 1
    clearTimeout(timer)
  }

  const put = (held, key) => {
    known = { held, key }
    const next = withLockup(href(), held)
    if (next === href()) return
    try {
      write(next)
    } catch (error) {
      // A browser that refuses (Safari, when there have been too many) must not take the page down;
      // the next change writes again.
      console.warn('The address could not be updated.', error)
    }
  }

  // The readable form needs no engine and no waiting, so it stands in where there is neither.
  const putReadable = (key) => put(lockupIn(buildConfigUrl(state, href())), key)

  /** Writes a lockup whose address needs no compressing. Returns whether this one did not. */
  const putAtOnce = (key) => {
    if (key === DEFAULT_KEY) put('', key)
    else if (key === known.key) put(known.held, key)
    else return false
    return true
  }

  const follow = (next, isActive) => {
    cancel()
    state = next
    active = isActive
    if (!active || reading) return
    const key = shareKey(state)
    if (putAtOnce(key)) return

    const mine = run
    const from = href()
    timer = setTimeout(async () => {
      const token = await encode(state).catch(() => null)
      // Something newer has been chosen, or Back has moved the address and App has yet to say so.
      if (mine !== run || href() !== from) return
      if (token) put(String(new URLSearchParams({ [SHARE_PARAM]: token })), key)
      else putReadable(key)
    }, delay)
  }

  const leave = () => {
    if (!active || reading) return
    cancel()
    const key = shareKey(state)
    // There is no time left to compress what has not been written yet.
    if (!putAtOnce(key)) putReadable(key)
  }

  const read = async () => {
    cancel()
    reading = null
    const held = lockupIn(href())
    // Returning to the lockup still in hand, along with any edit that had yet to be written.
    if (held === known.held) return

    const mine = reading = {}
    const base = state
    const restored = await openLockup(held, decode).catch((error) => {
      console.warn('The lockup in the address could not be opened.', error)
      return null
    })
    if (reading !== mine) return
    reading = null
    // One that cannot be read is left in the address until something is changed.
    known = { held, key: shareKey(restored ?? state) }
    if (restored) onRestore(restored, base)
  }

  const stop = () => {
    cancel()
    reading = null
  }

  return { read, follow, leave, stop }
}
