import { useEffect, useState } from 'react'
import { loadJson } from './common.jsx'

export const employerRate = (value) => value == null ? '—' : new Intl.NumberFormat('en-CA', {
  style: 'percent', maximumFractionDigits: 1, signDisplay: 'exceptZero'
}).format(value)

export const useEmployerStatistics = (years) => {
  const [data, setData] = useState(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let live = true
    setFailed(false)
    loadJson(`salaries/employer-stats.json.gzip${attempt ? `?retry=${attempt}` : ''}`).then((result) => {
      if (!live) return
      if (!result || result.schemaVersion !== 1 || !result.employers || JSON.stringify(result.years) !== JSON.stringify(years)) {
        setFailed(true)
        return
      }
      setData(result.employers)
    }, () => { if (live) setFailed(true) })
    return () => { live = false }
  }, [attempt, years])
  return { data, failed, retry: () => setAttempt((value) => value + 1) }
}
