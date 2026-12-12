import { useState } from 'react'
import { downloadBlob } from '../export/exportLogo.js'

export const reviewLabels = {
  pending: 'To review',
  revise: 'Needs work',
  source: 'Find a better source',
  checked: 'Reviewed'
}

export const ReviewFilter = ({ value, onChange }) => (
  <select aria-label="Filter by review status" value={value} onChange={(e) => onChange(e.target.value)}>
    <option value="">All statuses</option>
    {Object.entries(reviewLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
  </select>
)

export function useArtworkReview(collection) {
  const key = 'pofbc-review-' + collection
  const [saved, setSaved] = useState(true)
  const [records, setRecords] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) || {} } catch { return {} }
  })
  const update = (id, patch) => {
    const next = { ...records, [id]: { ...records[id], ...patch } }
    setRecords(next)
    try { localStorage.setItem(key, JSON.stringify(next)); setSaved(true) } catch { setSaved(false) }
  }
  const download = () => downloadBlob(new Blob([JSON.stringify(records, null, 2)], { type: 'application/json' }), collection + '-review.json')
  return { records, update, saved, download }
}

export const ArtworkReview = ({ review, id }) => {
  const record = review.records[id]
  return (
    <div className="artwork-review">
      <label>Review status
        <select value={record?.status || 'pending'} onChange={(e) => review.update(id, { status: e.target.value })}>
          {Object.entries(reviewLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      <label>Notes
        <textarea rows={3} placeholder="What needs to change?" value={record?.notes || ''} onChange={(e) => review.update(id, { notes: e.target.value })} />
      </label>
      <small>{review.saved ? 'Changes stay in this browser.' : 'Storage unavailable. Download before leaving.'}</small>
      <button className="button" type="button" onClick={review.download}>Download all review notes</button>
    </div>
  )
}
