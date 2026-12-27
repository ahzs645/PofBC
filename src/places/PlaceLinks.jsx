import { SiteLink, searchFor } from '../site/navigation.jsx'
import { placeLinks } from './municipalities.js'
import { placesForLogo, placesForRecord } from './localObjects.js'
import './places.css'

export function PlaceLinks({ view, field, id, collection, mark, subjects, existing = [] }) {
  const ids = subjects ?? (collection ? placesForLogo(collection, mark) : placesForRecord(view, field, id))
  const links = placeLinks(ids).filter(({ to }) => !existing.some(({ url }) => url === searchFor(to)))
  if (!links.length) return null
  return (
    <nav className="place-links" aria-label="Municipal collections">
      {links.map(({ label, to }) => (
        <SiteLink key={label} to={to}>{label} collection <span aria-hidden="true">→</span></SiteLink>
      ))}
    </nav>
  )
}
