import { useState } from 'react'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { usePageTitle } from '../site/pageTitle.js'
import { readAddressText, writeAddressText } from '../site/useAddressText.js'
import { Checkbox } from '../site/ui/Checkbox.jsx'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools, ShowMore, useShowMore } from '../site/ui/Directory.jsx'
import priorityResearch from '../../research/identity/airports-2026-11-25/branding-sources.json'
import communityResearch from '../../research/identity/airports-2026-11-25/community-branding-sources.json'
import inventory from './facilities.json'
import airportCareers from './airportCareers.json'
import { airportHallPlace } from './fireHalls.js'
import { AIRPORT_BODIES, airportCollectionId } from './airportArtwork.js'
import { assetUrl, collectedEntriesOf } from '../gallery/collectedCollections.js'
import { collectedDisplay, defaultCollectedAsset } from '../gallery/tileArt.js'
import { SiteLink } from '../site/navigation.jsx'
import { TabList } from '../site/ui/TabList.jsx'
import { useSiteTheme } from '../site/useTheme.js'
import './airports.css'

const research = new Map([...priorityResearch.airports, ...communityResearch.airports]
  .map((record) => [record.locationIdentifier, record]))
const brands = new Map(AIRPORT_BODIES.map((body) => {
  const code = body.id.slice('airport-'.length).toUpperCase()
  const entries = collectedEntriesOf(body.id)
  return [code, { cover: entries.find(({ id }) => id === body.cover), count: entries.length }]
}))

const types = { land: 'Land airport or airstrip', water: 'Water aerodrome', heli: 'Heliport or helipad', other: 'Unclassified' }
const statusLabels = {
  'operator-brand-only': 'Operator identity',
  'shared-identity': 'Shared branding',
  'carrier-brand-only': 'Carrier branding',
  'no-separate-mark-found': 'Separate mark unverified',
  'branding-in-development': 'Branding in development'
}
const fold = (value) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')

const facilities = inventory.map(({ code, name, iata, locality, ...site }) => {
  const finding = research.get(code)
  const title = finding?.name ?? name
  const codes = [...new Set([finding?.iata ?? iata, code].filter(Boolean))]
  const search = fold([title, name, locality, ...codes, finding?.publisher].filter(Boolean).join(' '))
  return { ...site, code, title, locality, codes, search, finding, brand: brands.get(code) }
}).sort((a, b) => a.title.localeCompare(b.title))

const published = facilities.filter(({ brand }) => brand)
const listed = facilities.filter(({ lead }) => !lead)
const hasLead = facilities.some(({ lead }) => lead)
const tabs = [
  { id: 'artwork', label: `Artwork (${published.length})` },
  { id: 'directory', label: `Directory (${listed.length})` }
]

/** Whether a facility answers a search: every word of it, in its names, place or codes. */
const matcher = (query) => {
  const words = fold(query).trim().split(/\s+/)
  return ({ search }) => words.every((word) => search.includes(word))
}

const galleryLink = ({ code }) => ({ view: 'gallery', logos: airportCollectionId(code) })

const AirportCard = ({ facility, theme }) => {
  const { brand, codes, finding, title } = facility
  const art = defaultCollectedAsset(brand.cover, theme)
  const display = collectedDisplay(art, theme)
  return (
    <SiteLink className="airport-card" to={galleryLink(facility)}>
      <div className="airport-card__art" data-plate={display?.plate ? 'light' : !display ? art.darkBackground ? 'dark' : 'light' : undefined}>
        <img src={assetUrl(display?.file ?? art.preview ?? art.file)} alt="" loading="lazy" />
      </div>
      <div className="airport-card__description">
        <span className="airport-card__code">{codes.join(' · ')}</span>
        <strong>{title}</strong>
        <span className="airport-card__detail">
          {statusLabels[finding?.brandingStatus] ?? (brand.count === 1 ? '1 design' : `${brand.count} designs`)}
        </span>
      </div>
    </SiteLink>
  )
}

const DirectoryRow = ({ facility }) => {
  const { code, codes, finding, brand, group, lead, locality, title } = facility
  const shared = finding?.relatedLocationIdentifier
  const hall = airportHallPlace(code)
  const link = brand ? galleryLink(facility) : shared && brands.has(shared) ? galleryLink({ code: shared }) : null
  return (
    <tr role="row">
      <th scope="row" role="rowheader">
        {link ? <SiteLink to={link}>{title}</SiteLink> : title}
        {locality && <span className="airports__location">{locality}</span>}
        {airportCareers[code] && <span className="airports__location"><SiteLink to={{ view: 'careers', q: airportCareers[code] }} aria-label={`Careers, ${title}`}>Careers →</SiteLink></span>}
        {hall && <span className="airports__location"><SiteLink to={hall} aria-label={`Fire hall, ${title}`}>Fire hall →</SiteLink></span>}
      </th>
      <td role="cell" className="airports__codes" data-empty={codes.length ? undefined : ''}>{codes.join(' · ') || '—'}</td>
      <td role="cell">{types[group]}{lead && <span className="airports__location">Supplemental listing</span>}</td>
      <td role="cell" data-empty={link || finding ? undefined : ''}>
        {link ? <SiteLink to={link}>{statusLabels[finding?.brandingStatus] ?? 'Artwork'}</SiteLink>
          : finding ? <a href={finding.sourcePageUrl}>{statusLabels[finding.brandingStatus] ?? 'Source lead'}</a>
            : '—'}
      </td>
    </tr>
  )
}

/**
 * The facility a link names (`?view=airports&airport=CYXX`, from the site-wide search), by its
 * identifier or, for one without, its inventory id. It opens the directory already narrowed to it.
 */
const requestedFacility = () => {
  const wanted = new URLSearchParams(globalThis.location?.search ?? '').get('airport')
  return wanted ? facilities.find(({ code, id }) => code === wanted || id === wanted) ?? null : null
}

export const AirportsView = () => {
  const { name: theme } = useSiteTheme()
  const [requested, setRequested] = useState(requestedFacility)
  const [query, setQuery] = useState(() => readAddressText() || (requested ? requested.code || requested.title : ''))
  // A shared search opens on the list that answers it.
  const [tab, setTab] = useState(() => requested || (query && !published.some(matcher(query))) ? 'directory' : 'artwork')
  const [type, setType] = useState('')
  const [includeLeads, setIncludeLeads] = useState(Boolean(requested?.lead))
  const missing = !requested && Boolean(readAddressText('airport'))
  usePageTitle(requested?.title ?? (missing && 'Airport not found'))
  const update = (setter) => (value) => {
    setter(value)
    page.reset()
  }
  // Searching leaves the airport a link opened on: the address then names the search instead.
  const search = update((value) => {
    writeAddressText('', 'airport')
    writeAddressText(value)
    setRequested(null)
    setQuery(value)
  })
  const found = matcher(query)
  const candidates = tab === 'artwork' ? published : includeLeads ? facilities : listed
  const matches = candidates.filter(({ search, group }) => (!type || group === type) && found({ search }))
  const page = useShowMore(matches)
  const visible = page.shown

  return (
    <div className="airports" role="region" aria-label="British Columbia airports">
      {missing && <RecordNotFound noun="Airport" />}
      <TabList idPrefix="airport-view" label="Airport collection" tabs={tabs} selected={tab} onChange={update(setTab)} />
      <section role="tabpanel" id={`airport-view-panel-${tab}`} aria-labelledby={`airport-view-tab-${tab}`}>
        <DirectoryTools label="Find airports">
          <DirectorySearch label="Search airports" value={query} placeholder="Name, place or code" onChange={search} />
          <DirectoryFilter label="Facility type" value={type} onChange={update(setType)}>
            <option value="">All types</option>
            {Object.entries(types).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
          </DirectoryFilter>
          {tab === 'directory' && hasLead && (
            <label className="airports__supplement">
              <Checkbox checked={includeLeads} onChange={update(setIncludeLeads)} />
              Include supplemental listings
            </label>
          )}
        </DirectoryTools>
        <DirectoryStatus count={`${matches.length} ${matches.length === 1 ? 'facility' : 'facilities'}`} onClear={(query || type) && (() => { search(''); setType('') })} />
        <h2 className="visually-hidden">{tab === 'artwork' ? 'Airport artwork' : 'Airport directory'}</h2>
        {visible.length ? (tab === 'artwork'
          ? <div className="airports__grid" ref={page.list}>{visible.map((facility) => <AirportCard key={facility.code} facility={facility} theme={theme} />)}</div>
          : <div className="airports__table-wrap">
            {/* Stacked on a phone (airports.css), where display: grid would drop a table's own roles; so they are written out. */}
            <table className="airports__table" role="table">
              <thead role="rowgroup"><tr role="row">{['Facility', 'Codes', 'Type', 'Branding'].map((name) => <th key={name} scope="col" role="columnheader">{name}</th>)}</tr></thead>
              <tbody role="rowgroup" ref={page.list}>{visible.map((facility) => <DirectoryRow key={facility.code} facility={facility} />)}</tbody>
            </table>
          </div>) : <p className="airports__empty">No airports match these filters.</p>}
        <ShowMore page={page} noun="airports" />
      </section>
      <footer className="airports__source">
        Facility records from the <a href="https://catalogue.data.gov.bc.ca/dataset/bc-airports">BC Airports data catalogue</a>.
        Supplemental listings from <a href="https://ourairports.com/data/">OurAirports</a> may include duplicate locations.
      </footer>
    </div>
  )
}
