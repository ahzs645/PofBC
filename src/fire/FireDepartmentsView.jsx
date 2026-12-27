import { PlaceLinks } from '../places/PlaceLinks.jsx'
import { placesForRecord } from '../places/localObjects.js'
import { datesInText, formatDate } from '../site/dates.js'
import { useEffect, useState } from 'react'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { ExternalLink, SourceList } from '../site/SourceList.jsx'
import { writeHistory } from '../site/browserHistory.js'
import { assetUrl } from '../site/assetUrl.js'
import { useSiteTheme } from '../site/useTheme.js'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools, ShowMore, useShowMore } from '../site/ui/Directory.jsx'
import './fire.css'
import { fireDepartmentLinks } from './departmentLinks.js'
import {
  FIRE_COUNTS, FIRE_REGIONS, FIRE_ROSTER_AS_OF, FIRE_ROSTER_SOURCE, FIRE_SHOW_OPTIONS, FIRE_SORT_OPTIONS, LOGO_STATUS_NOTES,
  fireDepartmentById, fireDepartmentPlace, fireDepartmentPlaceLine, fireDepartmentSources, primaryFireLogo, searchFireDepartments
} from './departments.js'

const DESCRIPTION = 'British Columbia’s fire departments, from the Province’s roster of fire halls, with their operators, halls and published emblems.'
const plural = (count, one, many = `${one}s`) => `${count} ${count === 1 ? one : many}`

const readPlace = () => {
  const params = new URLSearchParams(globalThis.location?.search ?? '')
  const show = params.get('fire-show')
  const sort = params.get('fire-sort')
  const region = params.get('fire-region') ?? ''
  return {
    fire: params.get('fire') ?? '', query: params.get('fire-query') ?? '', specimen: params.get('specimen') ?? '',
    region: FIRE_REGIONS.includes(region) ? region : '',
    show: FIRE_SHOW_OPTIONS.some((option) => option.value === show) ? show : 'all',
    sort: FIRE_SORT_OPTIONS.some((option) => option.value === sort) ? sort : 'emblem'
  }
}
// The directory's filters travel with a department's address, so the way back keeps them.
const preserved = (place) => ({
  ...(place.query ? { 'fire-query': place.query } : {}), ...(place.region ? { 'fire-region': place.region } : {}),
  ...(place.show !== 'all' ? { 'fire-show': place.show } : {}), ...(place.sort !== 'emblem' ? { 'fire-sort': place.sort } : {})
})

// A published emblem keeps its own colours on a white plate in either theme: most are full-colour
// crests drawn for a light ground. A department without one shows a plain cross.
const MalteseCross = () => (
  <svg className="fire__cross" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 26c-3-6-8-13-13-18 8-4 18-4 26 0-5 5-10 12-13 18Zm6 6c6-3 13-8 18-13 4 8 4 18 0 26-5-5-12-10-18-13Zm-6 6c3 6 8 13 13 18-8 4-18 4-26 0 5-5 10-12 13-18Zm-6-6c-6 3-13 8-18 13-4-8-4-18 0-26 5 5 12 10 18 13Z" fill="currentColor" />
  </svg>
)
// A drawn emblem is shown by its display copy for the page's theme, with no ground of its own, as the
// gallery shows its vectors; a raster keeps a ground, since its own background cannot be recoloured.
const emblemSrc = (logo, theme) => assetUrl(logo.display ? logo.display[theme].file : logo.previewFile)

const Logo = ({ department, className = '' }) => {
  const logo = primaryFireLogo(department)
  const theme = useSiteTheme().name
  return <div className={`fire__logo ${className}`} data-empty={logo ? undefined : ''} data-drawn={logo?.display ? '' : undefined}>
    {logo
      ? <img src={emblemSrc(logo, theme)} alt={`${department.name} ${logo.kindLabel.toLowerCase()}`} loading="lazy" />
      : <span role="img" aria-label="Emblem not yet collected"><MalteseCross /></span>}
  </div>
}

const DepartmentCard = ({ department, place }) => <SiteLink className="fire__card" to={fireDepartmentPlace(department, preserved(place))}>
  <Logo department={department} />
  <div className="fire__card-copy">
    <span className="fire__eyebrow">{department.operator.typeLabel}</span>
    <h3>{department.name}</h3>
    <p>{fireDepartmentPlaceLine(department) || department.region}{department.halls.length > 1 ? ` · ${department.halls.length} halls` : ''}</p>
  </div>
</SiteLink>

const sourceBadge = (logo) => `${logo.isVector ? 'Source vector' : 'Published image'} · ${logo.format.toUpperCase()}${logo.width ? ` · ${logo.width} × ${logo.height}` : ''}`

const Emblems = ({ department, places }) => {
  const theme = useSiteTheme().name
  return <section className="fire__section" id="department-emblems" aria-labelledby="department-emblems-title">
  <div className="fire__section-heading"><div className="ui-titled">
    <h3 id="department-emblems-title">Emblems</h3>
    {(department.logos.length > 0 || department.leads.length > 0) && <InfoDialog title="About these emblems">
      {department.logos.length > 0 && <p>Each file is kept as its publisher served it. The date is when the file was seen on the source, not when the emblem was adopted.</p>}
      {department.leads.length > 0 && <><h3>Leads for further research</h3><ul className="fire__notes">{department.leads.map((lead, at) => <li key={at}>{lead}</li>)}</ul></>}
    </InfoDialog>}
  </div>{department.operatorCollection && !places.some(id => `collected-${id}` === department.operatorCollection) && <SiteLink to={{ view: 'gallery', logos: department.operatorCollection }}>{department.operator.name} in Logos →</SiteLink>}</div>
  {department.logos.length
    ? <div className="fire__artworks">{department.logos.map((logo) => <figure key={logo.id} id={`fire-emblem-${logo.id}`} tabIndex={-1} className="fire__artwork">
        <div className="fire__artwork-image" data-drawn={logo.display ? '' : undefined}><img src={emblemSrc(logo, theme)} alt={logo.label} loading="lazy" /></div>
        <figcaption>
          <div className="fire__artwork-meta"><strong>{logo.kindLabel}</strong><span className="fire__badge">{sourceBadge(logo)}</span></div>
          <p>{datesInText(logo.description)}</p>
          {logo.notes && <p className="fire__muted">{datesInText(logo.notes)}</p>}
          {logo.derivation && <p className="fire__muted">{logo.derivation}</p>}
          {logo.display?.[theme].recoloured && <p className="fire__muted">Shown here with ink that would disappear into the {theme} page {theme === 'dark' ? 'lightened' : 'darkened'}; the download keeps the published colours.</p>}
          <p className="fire__muted">Seen {formatDate(logo.observedDate)} · published by {logo.publisher}{logo.sourceLocator ? ` · ${logo.sourceLocator}` : ''}</p>
          <div className="fire__artwork-links">
            <a href={assetUrl(logo.file)} download>Download {logo.format.toUpperCase()}</a>
            <ExternalLink href={logo.sourcePage}>Official source</ExternalLink>
          </div>
        </figcaption>
      </figure>)}</div>
    : <p className="fire__empty">{LOGO_STATUS_NOTES[department.logoStatus]}</p>}
</section>
}

const Halls = ({ department }) => <section className="fire__section" id="department-halls" aria-labelledby="department-halls-title">
  <div className="fire__section-heading"><h3 id="department-halls-title">Halls</h3><span className="fire__muted">As listed by the Province, {formatDate(FIRE_ROSTER_AS_OF)}</span></div>
  <ul className="fire__halls">{department.halls.map((hall) => <li key={hall.id}>
    <strong>{hall.name}</strong>
    <span>{hall.address ?? hall.locality}</span>
    <span className="fire__muted">{[hall.municipality, hall.regionalDistrict].filter(Boolean).join(' · ')}</span>
  </li>)}</ul>
  {department.folded.length > 0 && <ul className="fire__folded">{department.folded.map((row) => <li key={row.rosterName}>
    The Province lists “{row.rosterName}” separately. {datesInText(row.reason)} <ExternalLink href={row.source.url}>{row.source.title ?? 'Source'}</ExternalLink>
  </li>)}</ul>}
</section>

const STATUS_NOTES = { renamed: 'Renamed since the Province’s listing', merged: 'Merged since the Province’s listing', closed: 'Reported closed', unverified: 'Not yet verified against a first-party source' }

const DepartmentDetail = ({ department, place, places }) => <article className="fire__detail">
  <Breadcrumbs label="Fire Departments" steps={[{ label: 'All fire departments', to: fireDepartmentPlace(null, preserved(place)) }, { label: department.name }]} />
  <header className="fire__detail-head"><div>
    <p className="fire__eyebrow">Fire department · {department.operator.typeLabel}</p>
    <h2>{department.name}</h2>
    {department.operator.name && department.operator.name !== department.name && <p className="fire__detail-subtitle">{department.operator.name}</p>}
    {department.rosterNames.some((name) => name !== department.name) && <p className="fire__muted">Listed by the Province as {department.rosterNames.map((name) => `“${name}”`).join(', ')}</p>}
    <div className="fire__detail-facts">
      <div><span>Halls</span><strong>{department.halls.length}</strong></div>
      <div><span>Region</span><strong>{department.region}</strong></div>
      <div><span>Emblems</span><strong>{department.logos.length ? plural(department.logos.length, 'file') : 'None collected yet'}</strong></div>
    </div>
    {department.status !== 'active' && <p className="fire__date-note">{STATUS_NOTES[department.status]}{department.statusNote ? `. ${department.statusNote}` : '.'}</p>}
    <PlaceLinks subjects={places} />
    <div className="fire__actions">
      {department.website && <ExternalLink href={department.website}>Official website</ExternalLink>}
      {department.operatorSource && <ExternalLink href={department.operatorSource.url}>Operator’s page</ExternalLink>}
      {fireDepartmentLinks(department).map((link) => <SiteLink key={link.label} to={link.to}>{link.label} →</SiteLink>)}
    </div>
  </div><Logo department={department} className="fire__hero-logo" /></header>
  <nav className="fire__section-nav" aria-label="Department sections"><a href="#department-emblems">Emblems</a><a href="#department-halls">Halls</a><a href="#department-sources">Sources</a></nav>
  {place.specimen && !department.logos.some(logo => logo.id === place.specimen) && <RecordNotFound noun="Emblem" />}
  <Emblems department={department} places={places} /><Halls department={department} />
  <section className="fire__section" id="department-sources" aria-labelledby="department-sources-title">
    <div className="fire__section-heading"><div className="ui-titled">
      <h3 id="department-sources-title">Sources</h3>
      {department.notes.length > 0 && <InfoDialog title="Research notes"><ul className="fire__notes">{department.notes.map((note, at) => <li key={at}>{note}</li>)}</ul></InfoDialog>}
    </div></div>
    <SourceList sources={fireDepartmentSources(department)} />
  </section>
</article>

export const FireDepartmentsView = () => {
  const [place, setPlace] = useState(readPlace)
  const selected = fireDepartmentById(place.fire)
  useEffect(() => {
    const restore = () => setPlace(readPlace())
    globalThis.addEventListener('popstate', restore)
    return () => globalThis.removeEventListener('popstate', restore)
  }, [])
  useEffect(() => {
    if (!selected || !place.specimen) return
    const emblem = document.getElementById(`fire-emblem-${place.specimen}`)
    emblem?.focus({ preventScroll: true })
    emblem?.scrollIntoView({ block: 'center' })
  }, [selected, place.specimen])
  usePageTitle(selected?.name ?? (place.fire && 'Fire department not found'), DESCRIPTION)
  const changeFilters = (patch) => {
    const next = { ...place, ...patch }; setPlace(next); page.reset()
    const url = new URL(globalThis.location.href); url.search = new URLSearchParams(fireDepartmentPlace(null, preserved(next))).toString(); url.hash = ''
    writeHistory(url, { replace: true })
  }
  const results = searchFireDepartments(place)
  const page = useShowMore(results)
  if (place.fire && !selected) return <div className="fire"><RecordNotFound noun="Fire department"><SiteLink to={fireDepartmentPlace()}>Browse all fire departments →</SiteLink></RecordNotFound></div>
  if (selected) {
    const places = placesForRecord('fire-departments', 'fire', selected.id)
    return <div className="fire"><DepartmentDetail department={selected} place={place} places={places} /></div>
  }
  const withEmblem = results.filter(({ logos }) => logos.length).length
  const emblemsFirst = place.sort === 'emblem' && withEmblem > 0 && withEmblem < results.length
  const filtered = Boolean(place.query || place.region || place.show !== 'all')
  return <div className="fire">
    <DirectoryTools label="Find fire departments">
      <DirectorySearch label="Search departments and places" value={place.query} placeholder="Name, community or operator" onChange={(query) => changeFilters({ query })} />
      <DirectoryFilter label="Region" value={place.region} onChange={(region) => changeFilters({ region })}>
        <option value="">All regions</option>
        {FIRE_REGIONS.map((region) => <option key={region} value={region}>{region}</option>)}
      </DirectoryFilter>
      <DirectoryFilter label="Emblem" value={place.show} onChange={(show) => changeFilters({ show })}>
        {FIRE_SHOW_OPTIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
      </DirectoryFilter>
      {/* With only emblems, or only departments without one, both orders are the same. */}
      <DirectoryFilter label="Sort" value={place.sort} disabled={place.show !== 'all'} onChange={(sort) => changeFilters({ sort })}>
        {FIRE_SORT_OPTIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
      </DirectoryFilter>
    </DirectoryTools>
    <DirectoryStatus count={`${plural(results.length, 'department')}${place.query ? ` matching “${place.query}”` : ''}${emblemsFirst ? ` · ${withEmblem} with an emblem, shown first` : ''}`}
      onClear={filtered && (() => changeFilters({ query: '', region: '', show: 'all' }))}>
      <time dateTime={FIRE_ROSTER_AS_OF}>Roster updated {formatDate(FIRE_ROSTER_AS_OF)}</time>
    </DirectoryStatus>
    <h2 className="visually-hidden">Fire departments</h2>
    <div className="fire__grid" ref={page.list}>{page.shown.map((department) => <DepartmentCard key={department.id} department={department} place={place} />)}</div>
    <ShowMore page={page} noun="departments" />
    {!results.length && <div className="fire__empty"><h3>No matching departments</h3><p>Try a community, a regional district or the name of the local government that runs the department.</p></div>}
    <footer className="fire__about">
      <p className="fire__muted">{FIRE_COUNTS.departments} departments, grouped from the {FIRE_COUNTS.halls} fire halls in the Province’s First Responders data. {FIRE_COUNTS.withLogos} have an emblem collected from a first-party source; the rest record what was checked.</p>
      <div className="fire__about-links"><ExternalLink href={FIRE_ROSTER_SOURCE.url}>Provincial First Responders data</ExternalLink><a href={assetUrl('fire-departments/catalogue.json')} download>Download the sourced catalogue</a></div>
    </footer>
  </div>
}
