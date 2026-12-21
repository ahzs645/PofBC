import { useCallback, useLayoutEffect, useRef } from 'react'
import { writeHistory } from './browserHistory.js'
import { SEARCH_KEY, useAddressText } from './useAddressText.js'

/**
 * An index and its detail pages share one return target: the search stays in the index's address,
 * and the card opened is focused again on the way back.
 */
export const useCatalogueIndex = (view) => {
  const cards = useRef({})
  const saved = globalThis.history?.state?.catalogueIndex
  const [query, setQuery] = useAddressText()
  const returnCard = useRef(saved?.view === view ? saved.card : null)

  useLayoutEffect(() => {
    if (returnCard.current) cards.current[returnCard.current]?.focus()
  }, [])

  const openCard = useCallback((url, card, indexState) => {
    writeHistory(location.href, { replace: true, state: {
      ...history.state, catalogueIndex: { ...indexState, view, card }
    } })
    // The search is the index's, not the record's.
    const record = new URL(url, location.href)
    record.searchParams.delete(SEARCH_KEY)
    writeHistory(record, { state: { catalogueFrom: view } })
  }, [view])

  const closeCard = useCallback((card, fallback) => {
    if (history.state?.catalogueFrom === view) {
      history.back()
      return
    }
    // A shared detail URL can have an unrelated site in the preceding history entry.
    fallback()
    requestAnimationFrame(() => cards.current[card]?.focus())
  }, [view])

  return { cards, query, setQuery, openCard, closeCard }
}
