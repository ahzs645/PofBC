import { useEffect, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { objectPlace } from './photoRecords.js'
import { objectsFor } from './objectLinks.js'
import './objectLinks.css'

const base = (import.meta.env?.BASE_URL ?? '/') + 'pins/'
let loaded
let pending
const load = () => {
  // The archive's pins are an index of their own (archiveShelf.js).
  pending ??= Promise.all(['catalogue.json', 'archive.json'].map(async file => {
    const response = await fetch(base + file)
    if (!response.ok) throw Error(file + ': ' + response.status)
    return response.json()
  }))
    .then(([data, archive]) => (loaded = { ...data, archive }))
    .finally(() => { pending = null })
  return pending
}

// Pins, Patches and Badges share one read, even when several linked objects
// are visible. A failed read still leaves the original shelves available.
const empty = { items: [] }
export function Photographs({ children }) {
  const [data, setData] = useState(loaded)
  useEffect(() => {
    if (data) return
    let current = true
    load().then(result => { if (current) setData(result) }, () => { if (current) setData(empty) })
    return () => { current = false }
  }, [data])
  if (!data) return <p role="status">Loading artwork…</p>
  return <>
    {data === empty && <p role="alert">Some photographed objects could not load. <button className="button" onClick={() => setData(undefined)}>Retry</button></p>}
    {children(data)}
  </>
}

// A reverse link goes directly to the correct record, including from a
// different site section. No catalogue download on unrelated pages.
export function RelatedObjects({ place, label = 'Related objects' }) {
  const ids = objectsFor(place)
  if (!ids.length) return null
  return <Photographs>{data => data.items.length > 0 && (
    <nav className="object-links" aria-label={label}>
      <strong>{label}</strong>
      <div>
        {ids.map(id => {
          const item = data.items.find(o => o.id === id)
          return item && <SiteLink key={id} to={objectPlace(id)}>
            <img src={base + 'svg/' + id + '.svg'} loading="lazy" alt="" />
            <span>{item.title}</span>
          </SiteLink>
        })}
      </div>
    </nav>
  )}</Photographs>
}
