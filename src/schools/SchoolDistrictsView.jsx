import { PlaceLinks } from '../places/PlaceLinks.jsx'
import { datesInText } from '../site/dates.js'
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ArtworkComparison } from '../site/ArtworkComparison.jsx'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { HistoryTimeline } from '../site/HistoryTimeline.jsx'
import { Lineage } from '../site/Lineage.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { schoolLaw } from '../laws/listedEmployers.js'
import { writeHistory } from '../site/browserHistory.js'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools, ShowMore, useShowMore } from '../site/ui/Directory.jsx'
import { useSiteTheme } from '../site/useTheme.js'
import { CURRENT_DISTRICTS, SCHOOL_DISTRICTS, districtNameOn, SCHOOL_DIRECTORY_SOURCE, SCHOOL_DISTRICTS_AS_OF, DISTRICT_COUNTS, districtById, districtPlace, searchDistricts, connectionsOf, districtHistory, districtSources, formatHistoryDate, establishmentLabel, primaryDistrictLogo } from './districts.js'
import './schools.css'
import { SourceList } from '../site/SourceList.jsx'
import { Disclosure } from '../site/Disclosure.jsx'
import { assetUrl } from '../site/assetUrl.js'

const External = ({ children, ...props }) => <a {...props} target="_blank" rel="noreferrer">{children}<span aria-hidden="true"> ↗</span></a>
const readPlace = () => {
  const params = new URLSearchParams(globalThis.location?.search ?? '')
  return { district: params.get('district') ?? '', query: params.get('school-query') ?? '', scope: ['all', 'historical'].includes(params.get('school-scope')) ? params.get('school-scope') : 'current' }
}
const preserved = (place) => ({ ...(place.query ? { 'school-query': place.query } : {}), ...(place.scope !== 'current' ? { 'school-scope': place.scope } : {}) })
const sourceLink = (event) => event.sourceUrl && <External href={event.sourceUrl}>{event.sourceTitle ?? 'Source'}{event.locator ? ` · ${event.locator}` : ''}</External>
// The gallery's own drawing of each district's logos (gallery/districtLogos.js), loaded once with the
// view: the same preferred vector or labelled reconstruction, and the same display copy for the page's
// theme, that the gallery shows. Until it loads, or for a district it holds no collection for, the
// district's primary file is shown as found.
const GalleryLogos = createContext(() => null)
const useGalleryLogos = (theme) => {
  const [draw, setDraw] = useState(null)
  useEffect(() => {
    let live = true
    import('../gallery/districtLogos.js').then(({ districtLogos }) => { if (live) setDraw(() => districtLogos) }, () => {})
    return () => { live = false }
  }, [])
  return useMemo(() => {
    const drawn = new Map()
    return (district) => {
      if (!draw) return null
      if (!drawn.has(district.id)) drawn.set(district.id, draw(district.id, theme))
      return drawn.get(district.id)
    }
  }, [draw, theme])
}
const Art = ({ entry }) => <span className="gallery__art schools__art" data-ground={entry.ground} data-image={entry.image || undefined}
  // Built by the gallery's tile renderer; every value is escaped where written.
  dangerouslySetInnerHTML={{ __html: entry.html }} />

const Logo = ({ district, className = '' }) => {
  const drawn = useContext(GalleryLogos)(district)?.entries[0]
  if (drawn) return <div className={`schools__logo schools__logo--art ${className}`} data-ground={drawn.ground} title={drawn.kind === 'Reconstruction' ? 'Vector reconstruction' : undefined}><Art entry={drawn} /></div>
  const asset = primaryDistrictLogo(district)
  return <div className={`schools__logo ${className}`} data-dark={asset?.darkBackground || asset?.displayBackground || undefined} data-empty={asset ? undefined : ''}>
    {asset ? <img src={assetUrl(asset.previewFile ?? asset.file)} alt={`${district.name} logo`} loading="lazy" /> : <span className="schools__number" aria-label="Logo not yet collected">{district.number == null ? '—' : <>SD<span>{district.number}</span></>}</span>}
  </div>
}

const cardDate = (district) => {
  if (district.established?.date) return `${establishmentLabel(district)} ${formatHistoryDate(district.established.date)}`
  const successors = connectionsOf(district.id).successors
  if (successors.length > 1) {
    const names = successors.map((link) => districtNameOn(link.district, link.date)).sort()
    return `Divided between ${names.join(' and ')} on ${formatHistoryDate(successors[0].date)}`
  }
  const [merged] = successors
  if (merged?.type === 'asset-transfer-approved') {
    return `Assets to ${districtNameOn(merged.district, merged.date)} · Approved ${formatHistoryDate(merged.date)}`
  }
  return merged ? `Merged into ${districtNameOn(merged.district, merged.date)} ${formatHistoryDate(merged.date)}` : 'Establishment date not yet verified'
}

const DistrictCard = ({ district, place }) => <SiteLink className="schools__card" to={districtPlace(district, preserved(place))}>
  <Logo district={district} />
  <div className="schools__card-copy">
    <span className="schools__eyebrow">{district.number == null ? 'Former district' : <>SD {district.number}{district.current ? '' : ' · Former district'}</>}</span>
    <h3>{district.name}</h3>
    <p>{cardDate(district)}</p>
  </div>
</SiteLink>

// A neighbouring district in the site's shared lineage (site/Lineage.jsx).
const connection = (link, place, relation) => ({
  key: link.from + link.to,
  eyebrow: link.district.number == null ? 'Former district' : `SD ${link.district.number}`,
  name: <SiteLink to={districtPlace(link.district, preserved(place))}>{districtNameOn(link.district, link.date)}</SiteLink>,
  relation: link.type === 'asset-transfer-approved' ? 'Transfer of assets approved' : relation,
  date: formatHistoryDate(link.date),
  note: link.type === 'asset-transfer-approved'
    ? 'The land was already part of Alberni. The date it joined is unknown.'
    : link.financialDate && `Assets and liabilities transferred on ${formatHistoryDate(link.financialDate)}.`
})

const DistrictConnections = ({ district, place }) => {
  const { predecessors, successors } = connectionsOf(district.id)
  return <section className="schools__section" id="district-connections" aria-labelledby="district-connections-title">
    <div className="schools__section-heading"><h3 id="district-connections-title">Predecessors and successors</h3></div>
    {predecessors.length || successors.length
      ? <Lineage level={4}
          predecessors={predecessors.map((link) => connection(link, place, link.type === 'partial-amalgamation' ? 'Part joined this district' : 'Merged into this district'))}
          successors={successors.map((link) => connection(link, place, link.type === 'partial-amalgamation' ? 'Received part of this district' : 'This district merged into it'))}
          emptyPredecessors="No earlier district recorded."
          emptySuccessors={district.current ? 'This is a current district.' : 'No later district recorded.'} />
      : <p className="schools__empty">No earlier or later district recorded.</p>}
  </section>
}

// The same district can receive territory or assets on different dates.
const changes = SCHOOL_DISTRICTS.flatMap(district => {
  const groups = new Map()
  for (const link of connectionsOf(district.id).predecessors) {
    const id = [district.id, link.date, link.type].join(':')
    if (!groups.has(id)) groups.set(id, { id, district, date: link.date, type: link.type, links: [] })
    groups.get(id).links.push(link)
  }
  return [...groups.values()]
}).sort((a, b) => a.date.localeCompare(b.date))

const AmalgamationOverview = ({ place }) => {
  return <Disclosure className="schools__amalgamations" summary="District changes" hint={`${DISTRICT_COUNTS.historical} former districts · ${DISTRICT_COUNTS.connections} links`}>
    <ul>{changes.map(({ id, district, links, type, date }) => <li key={id}>
      <div className="schools__merger-predecessors">{links.map((link) => <SiteLink key={link.from} to={districtPlace(link.district, preserved(place))}>{link.district.title}</SiteLink>)}</div>
      <span className="schools__merger-arrow" aria-hidden="true">→</span>
      <div className="schools__merger-successor">
        <SiteLink to={districtPlace(district, preserved(place))}>SD{district.number} · {districtNameOn(district, date)}</SiteLink>
        <span>{type === 'asset-transfer-approved' ? 'Asset transfer approved' : type === 'partial-amalgamation' ? 'Part joined' : 'Amalgamated'} {formatHistoryDate(date)}</span>
      </div>
    </li>)}</ul>
  </Disclosure>
}

const DATE_NOTES = { year: 'Year recorded', month: 'Month recorded', 'report-period': 'Report period' }

const DistrictTimeline = ({ district }) => {
  const events = districtHistory(district)
  return <section className="schools__section" id="district-history" aria-labelledby="district-history-title">
    <div className="schools__section-heading"><div className="ui-titled">
      <h3 id="district-history-title">History</h3>
      {district.notes.length > 0 && <InfoDialog title="Research notes and remaining questions"><ul className="schools__notes">{district.notes.map((note, i) => <li key={i}>{datesInText(note)}</li>)}</ul></InfoDialog>}
    </div></div>
    {events.length ? <HistoryTimeline events={events.map((event, i) => ({
      key: `${event.type}-${event.date}-${i}`,
      date: formatHistoryDate(event.date),
      dateTime: event.precision === 'report-period' ? undefined : event.date,
      dateNote: DATE_NOTES[event.precision] ?? (event.evidenceType?.includes('financial-statement') ? 'District-reported date' : undefined),
      title: event.title,
      body: <>
        {event.detail && <p>{datesInText(event.detail)}</p>}
        {event.notes && <p className="history-timeline__muted">{Array.isArray(event.notes) ? event.notes.join(' ') : event.notes}</p>}
      </>,
      sources: sourceLink(event)
    }))} /> : <p className="schools__empty">No establishment date verified yet. The sources below are the starting points.</p>}
  </section>
}

/** A design as the gallery draws it, with the record of the file it was collected as. */
const DrawnLogo = ({ district, entry, collection }) => {
  const design = district.assets.find((asset) => asset.id === entry.id) ?? entry.asset
  const shown = entry.asset ?? design
  const source = shown.sourcePage ?? shown.sourceUrl ?? design.sourcePage ?? design.sourceUrl
  return <figure className="schools__artwork">
    {shown.reconstruction && design.file && !design.isVector
      ? <ArtworkComparison key={shown.id} title={entry.label} drawing={assetUrl(shown.file)}
          preview={entry.preview && assetUrl(entry.preview)} reference={assetUrl(design.file)}
          reverse={shown.darkBackground} aligned={Boolean(shown.alignedWithSource)} />
      : <div className="schools__artwork-image schools__artwork-image--art" data-ground={entry.ground}><Art entry={entry} /></div>}
    <figcaption><div className="schools__artwork-meta"><strong>{entry.label}</strong><span className="schools__badge">{entry.kind} · {shown.format.toUpperCase()}{entry.versions > 1 ? ` · ${entry.versions} versions` : ''}</span></div>
      <p>{datesInText(design.notes ?? entry.note)}</p>
      {entry.kind === 'Reconstruction' && <p className="schools__muted">Independent reconstruction. {datesInText(shown.fidelityNote)}</p>}
      <p className="schools__muted">{datesInText(entry.years)}{design.adoptionSource && <> · <External href={design.adoptionSource}>Announcement</External></>}</p>
      {design.sourcePeriod && <p className="schools__muted">Documented in the {design.sourcePeriod} report.</p>}
      {design.rightsReview && <p className="schools__muted">{datesInText(design.rightsReview.note)} <External href={design.rightsReview.sourceUrl}>Source terms</External></p>}
      <div className="schools__artwork-links">
        <SiteLink to={{ view: 'gallery', logos: collection, mark: entry.id }}>Open in Logos →</SiteLink>
        <a href={assetUrl(shown.file)} download>Download {shown.format.toUpperCase()}</a>
        {design !== shown && design.file && <a href={assetUrl(design.file)} download>Published {design.format.toUpperCase()}</a>}
        {source && <External href={source}>{design.sourceKind === 'district-recruitment-profile' ? 'District employer profile' : shown.reconstruction ? 'Source reference' : 'Official source'}</External>}
      </div>
    </figcaption>
  </figure>
}

const DistrictLogos = ({ district }) => {
  const drawn = useContext(GalleryLogos)(district)
  return <section className="schools__section" id="district-logos" aria-labelledby="district-logos-title">
  <div className="schools__section-heading"><div className="ui-titled">
    <h3 id="district-logos-title">Logos</h3>
    <InfoDialog title="About these logos">
      <p>Each design opens with the same SVG as the Logos gallery. Some preview colours change with the page theme. Downloads keep the original inks. Website capture dates record when the artwork was seen.</p>
    </InfoDialog>
  </div>{district.assets.length > 0 && <SiteLink to={{ view: 'gallery', logos: `collected-${district.id}` }}>Open in Logos →</SiteLink>}</div>
  {drawn ? <div className="schools__artworks">{drawn.entries.map((entry) => <DrawnLogo key={entry.id} district={district} entry={entry} collection={drawn.collection} />)}</div> : district.assets.length ? <div className="schools__artworks">{district.assets.map((asset) => <figure key={asset.id} className="schools__artwork">
    <div className="schools__artwork-image" data-dark={asset.darkBackground || asset.displayBackground || undefined}><img src={assetUrl(asset.previewFile ?? asset.file)} alt={asset.label} loading="lazy" /></div>
    <figcaption><div className="schools__artwork-meta"><strong>{asset.label}</strong><span className="schools__badge">{asset.reconstruction ? 'Reconstruction' : asset.isVector ? 'Source vector' : 'Published image'} · {asset.format.toUpperCase()}</span></div>
      <p>{datesInText(asset.notes)}</p>
      {asset.adoptionDate && <p>{asset.adoptionDatePrecision === 'announcement' ? 'Announced' : 'Introduced'} {formatHistoryDate(asset.adoptionDate)}{asset.adoptionSource && <> · <External href={asset.adoptionSource}>Announcement</External></>}</p>}
      {asset.sourceDate && <p className="schools__muted">Source date: {asset.sourceDate}</p>}
      {asset.sourcePeriod && <p className="schools__muted">Documented in the {asset.sourcePeriod} report.</p>}
      {asset.rightsReview && <p className="schools__muted">{datesInText(asset.rightsReview.note)} <External href={asset.rightsReview.sourceUrl}>Source terms</External></p>}
      <div className="schools__artwork-links"><a href={assetUrl(asset.file)} download>Download {asset.format.toUpperCase()}</a><External href={asset.sourcePage ?? asset.sourceUrl}>{asset.sourceKind === 'district-recruitment-profile' ? 'District employer profile' : asset.reconstruction ? 'Source reference' : 'Official source'}</External></div>
    </figcaption>
  </figure>)}</div> : <p className="schools__empty">{district.logoNotes || 'An original logo or seal has not yet been collected for this district.'}</p>}
</section>
}

const LabourSchedule = ({ id }) => {
  const entry = schoolLaw(id)
  return entry && <div className="schools__actions">
    <SiteLink to={entry.to}>{entry.label} →</SiteLink>
  </div>
}

const DistrictDetail = ({ district, place }) => <article className="schools__detail">
  <Breadcrumbs label="School Districts" steps={[{ label: 'All school districts', to: districtPlace(null, preserved(place)) }, { label: district.name }]} />
  <header className="schools__detail-head"><div><p className="schools__eyebrow">{district.current ? 'School district' : 'Former school district'}</p><h2>{district.name}</h2>{district.number != null && <p className="schools__detail-subtitle">School District No. {district.number}</p>}{district.legalName && <p className="schools__muted">{district.legalName}</p>}
    <div className="schools__detail-facts"><div><span>{district.established?.date ? establishmentLabel(district) : 'Established'}</span><strong>{district.established?.date ? formatHistoryDate(district.established.date) : 'Not yet verified'}</strong></div>{district.ended?.date && <div><span>Abolished</span><strong>{formatHistoryDate(district.ended.date)}</strong></div>}<div><span>Logos</span><strong>{district.assets.length ? `${district.assets.length} ${district.assets.length === 1 ? 'file' : 'files'}` : 'None collected yet'}</strong></div></div>
    {district.established?.disputed && <p className="schools__date-note">Sources give different dates. See the dated claims and evidence in the history below.</p>}
    {district.established?.kind === 'institutional-origin' && <p className="schools__date-note">This records an institutional origin; the formation of the modern numbered district is a separate research question.</p>}
    <div className="schools__actions">{district.officialUrl && <External href={district.officialUrl}>Official website</External>}{district.employerSlug && <SiteLink to={{ view: 'salaries', employer: district.employerSlug }}>Open in Salaries →</SiteLink>}{district.current && <SiteLink to={{ view: 'government', mode: 'related', node: district.id }}>Open in Government →</SiteLink>}</div>
    {district.current && <div className="schools__actions">
      {district.number === 93
        ? <SiteLink to={{ view: 'laws', law: '213_99', section: 'body:3', lawTab: 'sections' }}>Francophone school district · Section 3 →</SiteLink>
        : <SiteLink to={{ view: 'laws', law: '213_99', section: 'body:5', lawDistrict: String(district.number) }}>Francophone trustee elections · Schedule A →</SiteLink>}
      <SiteLink to={{ view: 'laws', law: '96412', section: 'body:65' }}>School Act · Boards of education →</SiteLink>
    </div>}
    <PlaceLinks view="school-districts" field="district" id={district.id} />
    <LabourSchedule id={district.id} />
  </div><Logo district={district} className="schools__hero-logo" /></header>
  <nav className="schools__section-nav" aria-label="District sections"><a href="#district-connections">Connections</a><a href="#district-history">History</a><a href="#district-logos">Logos</a><a href="#district-sources">Sources</a></nav>
  <DistrictConnections district={district} place={place} /><DistrictTimeline district={district} /><DistrictLogos district={district} />
  <section className="schools__section" id="district-sources" aria-labelledby="district-sources-title"><div className="schools__section-heading"><h3 id="district-sources-title">Sources</h3></div><SourceList sources={districtSources(district)} /></section>
</article>

export const SchoolDistrictsView = () => {
  const drawLogos = useGalleryLogos(useSiteTheme().name)
  return <GalleryLogos.Provider value={drawLogos}><SchoolDistricts /></GalleryLogos.Provider>
}

const SchoolDistricts = () => {
  const [place, setPlace] = useState(readPlace)
  const selected = districtById(place.district)
  useEffect(() => {
    const restore = () => setPlace(readPlace())
    globalThis.addEventListener('popstate', restore)
    return () => globalThis.removeEventListener('popstate', restore)
  }, [])
  usePageTitle(selected?.title ?? (place.district && 'District not found'), 'Explore B.C. school districts through their formation, predecessor connections, original logos and public salary disclosures.')
  const changeFilters = (patch) => {
    const next = { ...place, ...patch }; setPlace(next); page.reset()
    const url = new URL(globalThis.location.href); url.search = new URLSearchParams(districtPlace(null, preserved(next))).toString(); url.hash = ''
    writeHistory(url, { replace: true })
  }
  const results = searchDistricts(place)
  const page = useShowMore(results)
  if (place.district && !selected) return <div className="schools"><RecordNotFound noun="District"><SiteLink to={districtPlace()}>Browse all districts →</SiteLink></RecordNotFound></div>
  if (selected) return <div className="schools"><DistrictDetail district={selected} place={place} /></div>
  return <div className="schools">
    <DirectoryTools label="Find school districts">
      <DirectorySearch label="Search districts" value={place.query} placeholder="Name, district number or earlier name" onChange={(query) => changeFilters({ query })} />
      <DirectoryFilter label="Show" value={place.scope} onChange={(scope) => changeFilters({ scope })}>
        <option value="current">Current districts</option><option value="historical">Former districts</option><option value="all">All districts</option>
      </DirectoryFilter>
    </DirectoryTools>
    <DirectoryStatus count={`${results.length} ${results.length === 1 ? 'district' : 'districts'}`}
      onClear={(place.query || place.scope !== 'current') && (() => changeFilters({ query: '', scope: 'current' }))}>
      <time dateTime={SCHOOL_DISTRICTS_AS_OF}>Checked {formatHistoryDate(SCHOOL_DISTRICTS_AS_OF)}</time>
    </DirectoryStatus>
    <h2 className="visually-hidden">School districts</h2>
    <div className="schools__grid" ref={page.list}>{page.shown.map((district) => <DistrictCard key={district.id} district={district} place={place} />)}</div>
    <ShowMore page={page} noun="districts" />
    {!results.length && <div className="schools__empty"><h3>No matching districts</h3><p>Try an earlier name or district number, or include former districts.</p><button type="button" onClick={() => changeFilters({ query: '', scope: 'all' })}>Show all districts</button></div>}
    <AmalgamationOverview place={place} />
    <footer className="schools__about"><div><p className="schools__muted">All {CURRENT_DISTRICTS.length} current districts link to existing salary disclosures.</p></div><div className="schools__about-links"><External href={SCHOOL_DIRECTORY_SOURCE}>Provincial district directory</External><a href={assetUrl('education/school-districts/catalogue.json')} download>Download the sourced catalogue</a><SiteLink to={{ view: 'gallery', coverage: '1', 'identity-family': 'school-districts' }}>School district identity register →</SiteLink></div></footer>
  </div>
}
