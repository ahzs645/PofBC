import { useEffect, useMemo, useState } from 'react'
import { loadJson } from './common.jsx'
import { validateCouncilPay } from './councilPay.js'
import { councilSearch } from './councilSearch.js'

// The main search and Council pay share one cached file. Salary browsing can
// start without downloading it, and a council outage cannot block salary results.
export const useCouncilSearch = (enabled, query, filters) => {
  const [data, setData] = useState(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (!enabled) return
    let live = true
    setFailed(false)
    loadJson('salaries/council-pay.json', { reload: attempt > 0 }).then(validateCouncilPay).then(
      (value) => { if (live) setData(value) },
      () => { if (live) setFailed(true) }
    )
    return () => { live = false }
  }, [enabled, attempt])
  const results = useMemo(() => enabled ? councilSearch(data, query, filters) : null, [data, enabled, query, filters])
  return { data, results, failed: enabled && failed, retry: () => setAttempt((value) => value + 1) }
}
