import { useEffect, useRef, useState } from 'react'
import { Checkbox } from '../site/ui/Checkbox.jsx'
import { sharedPeriods } from './distribution.js'
import { employerMatcher } from './employerSearch.js'

export const EmployerPicker = ({ entries, selected, onApply, onCancel, limit }) => {
  const dialog = useRef(null)
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState(selected)
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])
  const toggle = (slug) => setDraft((list) => list.includes(slug) ? list.filter((id) => id !== slug) : [...list, slug])
  const matches = employerMatcher(query)
  const chosen = draft.map((slug) => entries.find((entry) => entry.slug === slug))
  const filtered = entries.filter((entry) => !query.trim() || matches(entry))
  const common = sharedPeriods(chosen.map((entry) => entry.cells))
  const eligible = (entry) => !chosen.length || sharedPeriods([common, entry.cells]).length > 0
  const available = []
  const unavailable = []
  for (const entry of filtered) {
    if (draft.includes(entry.slug) || eligible(entry)) available.push(entry)
    else unavailable.push(entry)
  }
  return (
    <dialog ref={dialog} className="pay-picker" aria-labelledby="picker-title" onCancel={onCancel}
      onClick={(event) => { if (event.target === dialog.current) onCancel() }}>
      <div className="pay-picker__body">
        <div className="pay-row">
          <h3 id="picker-title">Choose employers</h3>
          <button type="button" className="salaries__link" disabled={!draft.length} onClick={() => setDraft([])}>Clear all</button>
        </div>
        <input type="search" aria-label="Search employers" placeholder="Search employers" value={query} onChange={(event) => setQuery(event.target.value)} />
        <div className="pay-picker__chosen">
          {chosen.map((entry) => <button type="button" key={entry.slug} aria-label={'Remove ' + entry.label}
            onClick={() => toggle(entry.slug)}>{entry.label} <span aria-hidden="true">×</span></button>)}
        </div>
        <p role="status">{draft.length} of {limit} selected · {draft.length === limit ? 'Remove one to choose another' :
          !chosen.length ? 'Annual employee reports only' : common.length + (common.length === 1 ? ' shared period' : ' shared periods')}</p>
        <div className="pay-picker__list" key={query}>
          {!filtered.length && <p>No eligible employer matches this search.</p>}
          {[...available, ...unavailable].map((entry, i) => {
            const incompatible = i >= available.length
            const selected = draft.includes(entry.slug)
            return <label key={entry.slug}>
              <Checkbox checked={selected} disabled={!selected && (incompatible || draft.length === limit)} onChange={() => toggle(entry.slug)} />
              <span>{entry.label}<small>{incompatible ? 'No matching reporting dates' : entry.sector}</small></span>
            </label>
          })}
        </div>
        <div className="pay-row">
          <button type="button" className="button" onClick={onCancel}>Cancel</button>
          <button type="button" className="button button--primary" disabled={!common.length} onClick={() => onApply(draft)}>Apply selection</button>
        </div>
      </div>
    </dialog>
  )
}
