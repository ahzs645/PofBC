import { useEffect, useState } from 'react'
import { loadAsset } from './LawParts.jsx'
import { phrase, scanPassages } from './fullText.js'

const blank = { rows: [], done: 0, total: 0, failed: 0 }
// Keep the last complete result for Back from a passage.
let recent

export function useFullText(input) {
  const query = phrase(input)
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState(null)
  const enough = query.length >= 2
  const cached = recent?.query === query ? recent : null
  useEffect(() => {
    if (!enough || recent?.query === query) return
    const controller = new AbortController()
    const timer = setTimeout(() => {
      recent = null
      scanPassages(query, loadAsset, controller.signal, result => {
        if (controller.signal.aborted) return
        const next = { ...result, query }
        if (result.done === result.total && !result.failed) recent = next
        setState(next)
      }).catch(() => {
        if (!controller.signal.aborted) setState({ ...blank, query, failed: 1 })
      })
    }, 380)
    return () => { clearTimeout(timer); controller.abort() }
  }, [query, enough, attempt])
  const current = cached || (state?.query === query ? state : blank)
  const searching = enough && (!current.total ? !current.failed : current.done < current.total)
  const retry = () => { setState(null); setAttempt(n => n + 1) }
  return { ...current, query, enough, searching, retry }
}
