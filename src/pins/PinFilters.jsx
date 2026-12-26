import { useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { DirectoryFilter, DirectorySearch } from '../site/ui/Directory.jsx'
import { objectPlace, photoFields, widths, widthBand } from './photoRecords.js'

const facets = [
  ['topic', 'Series'], ['family', 'Set'], ['construction', 'Made as'],
  ['width', 'Width', widths]
]

const contains = (text, query) => query.toLowerCase().trim().split(/\s+/).every(word => text.includes(word))
export function matchesPin(item, filters) {
  return Object.entries(filters).every(([key, value]) => {
    if (!value) return true
    if (key === 'search') return contains(item.search, value)
    if (key === 'width') return widthBand(item.size, value)
    return item[key] === value
  })
}

/** The pins' search and extra filters. `children` are the shelf's own filters, which sit between them. */
export function PinFilters({ filters, setFilters, items, children }) {
  const active = facets.filter(([key]) => filters[key]).length
  const [more, setMore] = useState(active > 0)
  const change = (key, value) => setFilters(before => ({ ...before, [key]: value }))
  return <>
    <DirectorySearch label="Search pins" placeholder="Name, place, maker or year"
      value={filters.search ?? ''} onChange={value => change('search', value)} />
    {children}
    <button type="button" className="button button--ghost" aria-expanded={more} onClick={() => setMore(!more)}>
      {more ? 'Fewer filters' : 'More filters'}{active ? ' (' + active + ')' : ''}
    </button>
    {more && facets.map(([key, label, options]) => (
      <DirectoryFilter key={key} label={label} keepPlace value={filters[key] ?? ''} onChange={value => change(key, value)}>
        <option value="">All</option>
        {(options ?? [...new Set(Object.values(items).map(item => item[key]).filter(Boolean))]).map(value =>
          <option key={value} value={value}>{value}</option>)}
      </DirectoryFilter>
    ))}
  </>
}

/** The patches and badges a search on the pins' shelf also finds. */
export function AlsoElsewhere({ data, filters }) {
  if (!filters.search?.trim()) return null
  const other = data.items.filter(item => objectPlace(item.id).view !== 'pins' && matchesPin(photoFields(item), filters))
  return other.length > 0 && <nav className="object-links" aria-label="Matching patches and badges">
    <strong>Also in Patches and Badges</strong>
    <div>{other.map(item => <SiteLink key={item.id} to={objectPlace(item.id)}>
      <img src={import.meta.env.BASE_URL + 'pins/svg/' + item.id + '.svg'} alt="" />
      <span>{item.title}</span>
    </SiteLink>)}</div>
  </nav>
}
