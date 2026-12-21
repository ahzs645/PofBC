import { useCallback, useState } from 'react'
import { writeHistory } from './browserHistory.js'

/** The address key of a view's search, cleared when another view opens (App.jsx). */
export const SEARCH_KEY = 'q'

export const readAddressText = (key = SEARCH_KEY) =>
  (new URLSearchParams(globalThis.location?.search ?? '').get(key) ?? '').slice(0, 200)

/** Puts a search in the address, so the page can be shared or returned to as it stands. */
export const writeAddressText = (text, key = SEARCH_KEY) => {
  if (!globalThis.location?.href) return
  const url = new URL(globalThis.location.href)
  if (text.trim()) url.searchParams.set(key, text)
  else url.searchParams.delete(key)
  if (url.href !== globalThis.location.href) writeHistory(url, { replace: true })
}

/** A search box's text, kept in the address. */
export const useAddressText = (key = SEARCH_KEY) => {
  const [text, setText] = useState(() => readAddressText(key))
  const change = useCallback((next) => {
    setText(next)
    writeAddressText(next, key)
  }, [key])
  return [text, change]
}
