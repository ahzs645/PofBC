import { useState } from 'react'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { DirectoryFilter, DirectorySearch } from '../site/ui/Directory.jsx'
import { objectPlace, photoFields, widths, widthBand } from './photoRecords.js'

const facets = [
  ['topic', 'Series'], ['family', 'Variant set'], ['construction', 'Construction'],
  ['width', 'Model width', widths], ['evidence', 'Size evidence'], ['outline', 'Outline']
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

const downloads = [
  ['inventory', 'Inventory'], ['overlays', 'Overlay data'], ['shape-checks', 'Shape checks'],
  ['comparisons', 'Variants'], ['sources', 'Sources']
]

export function PinReferences({ data, filters }) {
  const includeOthers = filters.search?.trim() || filters.width || filters.evidence || filters.outline
  const other = includeOthers ? data.items.filter(item =>
    objectPlace(item.id).view !== 'pins' && matchesPin(photoFields(item), filters)) : []
  return <>
    {other.length > 0 && <nav className="object-links" aria-label="Matching patches and badges">
      <strong>Also in Patches and Badges</strong>
      <div>{other.map(item => <SiteLink key={item.id} to={objectPlace(item.id)}>
        <img src={import.meta.env.BASE_URL + 'pins/svg/' + item.id + '.svg'} alt="" />
        <span>{item.title}</span>
      </SiteLink>)}</div>
    </nav>}
    <div><InfoDialog title="Photographs, measurements and source data" label="Photographs, measurements and source data">
      <p>These tables cover photographed pins, <SiteLink to={{ view: 'patches' }}>patches</SiteLink> and{' '}
        <SiteLink to={{ view: 'badges' }}>badges</SiteLink>. Model widths include estimates and illustrative sizes.</p>
      <div className="object-links"><div>{downloads.map(([file, label]) =>
        <a key={file} download href={import.meta.env.BASE_URL + 'pins/' + file + '.csv'}>{label} ↓</a>)}</div></div>
    </InfoDialog></div>
  </>
}
