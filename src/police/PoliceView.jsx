import { RelatedFlags } from '../flags/RelatedFlags.jsx'
import { useEffect, useMemo, useRef, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { writeHistory } from '../site/browserHistory.js'
import { documentTitle, setDocumentMeta } from '../site/documentMeta.js'
import { ExternalLink } from '../site/SourceList.jsx'
import { Disclosure } from '../site/Disclosure.jsx'
import {
  POLICE_AS_OF, POLICE_RECORDS, POLICE_COUNTS, POLICE_CATEGORIES, POLICE_BOUNDARY_REFERENCE,
  policeRecordById, policeSources, searchPoliceRecords, policeCsv, policeExport,
  POLICE_FAMILIES, POLICE_EVENT_TYPES, POLICE_EVENT_STATUSES, policeFamiliesFor, policeEventById
} from './catalogue.js'
import { PoliceHistory, PoliceEventCard } from './PoliceHistory.jsx'
import { policePlaceForRecord } from './place.js'
import { ARTWORK_FILTERS, artworkLabel } from './artwork.js'
import { PoliceArtwork, ArtworkIndex, Preview } from './PoliceArtwork.jsx'
import { areasForRecord, areaById } from './serviceAreas.js'
import { PoliceMap } from './PoliceMap.jsx'
import { TabList } from '../site/ui/TabList.jsx'
import { Select } from '../site/ui/Select.jsx'
import '../site/ui/directory.css'
import './police.css'

const MODES = [
  { id: 'directory', label: 'Directory' },
  { id: 'map', label: 'Service map' },
  { id: 'history', label: 'History' }
]

const PAGE_SIZE = 30
const categoryLabels = new Map(POLICE_CATEGORIES.map(({ id, label }) => [id, label]))
const statusLabels = { current: 'Current', historical: 'Historical', 'directory-referral': 'Directory entry' }
const recordKindLabels = {
  'detachment-directory-entry': 'Detachment directory entry',
  'regional-detachment': 'Regional detachment',
  'regional-subunit': 'Unit of a regional detachment',
  'satellite-office': 'Satellite office',
  'directory-referral': 'Directory referral'
}

const readPlace = () => {
  const params = new URLSearchParams(globalThis.location?.search ?? '')
  const category = params.get('police-category') ?? 'all'
  const art = params.get('police-art')
  const mode = params.get('police-mode')
  const family = params.get('police-family') ?? 'all'
  const change = params.get('police-change') ?? 'all'
  const historyStatus = params.get('police-status') ?? 'all'
  return {
    id: params.get('police') ?? '',
    query: params.get('police-query') ?? '',
    category: categoryLabels.has(category) ? category : 'all',
    mode: ['history', 'map'].includes(mode) ? mode : 'directory',
    art: Object.hasOwn(ARTWORK_FILTERS, art) ? art : 'all',
    area: params.get('area') ?? '',
    family: POLICE_FAMILIES.some((entry) => entry.id === family) ? family : 'all',
    event: params.get('police-event') ?? '',
    change: POLICE_EVENT_TYPES.some((entry) => entry.id === change) ? change : 'all',
    historyStatus: Object.hasOwn(POLICE_EVENT_STATUSES, historyStatus) ? historyStatus : 'all'
  }
}

const placeParams = ({ area, art = 'all', id = '', query = '', category = 'all', mode = 'directory', family = 'all', event = '', change = 'all', historyStatus = 'all' } = {}) => {
  const params = new URLSearchParams({ view: 'police' })
  if (mode === 'map') {
    params.set('police-mode', mode)
    if (area) params.set('area', area)
    return params
  }
  if (mode === 'directory' && art !== 'all') params.set('police-art', art)
  if (id) params.set('police', id)
  if (query) params.set('police-query', query)
  if (category && category !== 'all') params.set('police-category', category)
  if (mode === 'history') params.set('police-mode', 'history')
  if (family !== 'all') params.set('police-family', family)
  if (event) params.set('police-event', event)
  if (change !== 'all') params.set('police-change', change)
  if (historyStatus !== 'all') params.set('police-status', historyStatus)
  return params
}

const placeHref = (place) => `?${placeParams(place)}`
const changeAddress = (place, replace = false) => {
  if (!globalThis.location?.href) return
  const url = new URL(globalThis.location.href)
  url.search = placeParams(place).toString()
  url.hash = ''
  writeHistory(url, { replace })
}

const formatDate = (date) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? '')) return date
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-CA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

const plainClick = (event) => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey

const RecordLink = ({ record, place, onSelect, className, children }) => (
  <a className={className} data-record={record.id} href={placeHref({ ...place, id: record.id })} aria-current={place.id === record.id ? 'true' : undefined}
    onClick={(event) => {
      if (!plainClick(event)) return
      event.preventDefault()
      onSelect(record.id)
    }}>
    {children ?? record.name}
  </a>
)

const PoliceRecordDetail = ({ record, place, onSelect, onClose, onHistory, onFocusEvent, headingRef }) => {
  const sources = policeSources(record)
  const families = policeFamiliesFor(record.id)
  const places = [...new Set([...(record.municipalities ?? []), ...(record.communities ?? [])])]
  const related = [...new Map((record.relatedServices ?? []).map((link) => [`${link.id}:${link.type ?? link.relation}:${link.eventId ?? ''}`, { ...link, record: policeRecordById(link.id) }])).values()].filter((link) => link.record)
  const mapped = areasForRecord(record.id)
  return (
    <article className="police__detail" aria-labelledby="police-detail-title">
      <header className="police__detail-header">
        <div className="police__detail-topline">
          <p className="police__eyebrow">{categoryLabels.get(record.category) ?? record.category}</p>
          <button className="police__text-button" type="button" onClick={onClose}>Back to directory</button>
        </div>
        <h3 id="police-detail-title" ref={headingRef} tabIndex={-1}>{record.name}</h3>
        <div className="police__record-meta">
          <span className="police__status" data-status={record.status}>{statusLabels[record.status] ?? record.status}</span>
          {record.shortName && <span>{record.shortName}</span>}
          {record.district && <span>{record.district}</span>}
        </div>
        <p className="police__lead">{record.jurisdictionSummary}</p>
        <div className="police__actions">
          {mapped.length > 0 && <SiteLink to={{ view: 'police', 'police-mode': 'map', area: mapped[0].number ? 'reserves' : mapped[0].id }}>
            {mapped[0].number ? 'Map scheduled reserves' : 'View on service map'}
          </SiteLink>}
          {record.website && <ExternalLink href={record.website}>{record.status === 'historical' ? 'Reference website' : 'Official website'}</ExternalLink>}
        </div>
      </header>
      <RelatedFlags view="police" id={record.id} />
      <PoliceArtwork record={record} />

      <section className="police__detail-section" aria-labelledby="police-service-area-title">
        <h4 id="police-service-area-title">Service area and role</h4>
        <dl className="police__facts">
          {record.recordKind && <div><dt>Directory record</dt><dd>{recordKindLabels[record.recordKind] ?? record.recordKind}</dd></div>}
          {record.type?.startsWith('rcmp-historical-') && <div><dt>Historical role</dt><dd>Former unit of the RCMP; not an independent municipal police department.</dd></div>}
          {['transit-security', 'indigenous-security-program', 'indigenous-peacekeeping-program', 'indigenous-policing-pilot', 'transit-special-constable-unit'].includes(record.type) && <div><dt>Historical role</dt><dd>Earlier security, peacekeeping or special-constable program. Its powers and relationship to later police services are described in the dated history.</dd></div>}
          {record.parentUnitName && <div><dt>Regional relationship</dt><dd>{record.parentUnitName}</dd></div>}
          {places.length > 0 && <div><dt>{record.category === 'historical' ? 'Documented communities' : 'Named communities'}</dt><dd>{places.join(' · ')}</dd></div>}
          {mapped.length > 1 && !record.reserveSchedule && <div><dt>Municipal maps</dt><dd className="police__actions">
            {mapped.map((area) => <SiteLink key={area.id} to={{ view: 'police', 'police-mode': 'map', area: area.id }}>{area.name}</SiteLink>)}
          </dd></div>}
          {mapped.filter((area) => area.source).map((area) => <div key={area.id}><dt>Municipal source</dt>
            <dd><ExternalLink href={area.source.url}>{area.name}</ExternalLink> · {area.source.note}</dd></div>)}
          {record.boardName && <div><dt>Governance</dt><dd>{record.boardName}</dd></div>}
          {record.aliases?.length > 0 && <div><dt>Also recorded as</dt><dd>{record.aliases.join(' · ')}</dd></div>}
        </dl>
        <p className="police__authority-note">The listed places describe service responsibility. They are not a legal limit on every officer’s powers. Specialized and supporting services can overlap the local police service.</p>
        {record.verification === 'directory-only' && <p className="police__muted">The official directory confirms this entry; its complete service area has not yet been verified.</p>}
        {record.jurisdictionNotes?.length > 0 && <ul className="police__notes">{record.jurisdictionNotes.map((note, index) => <li key={`${record.id}-note-${index}`}>{note}</li>)}</ul>}
        {record.reserveSchedule?.length > 0 && <Disclosure summary="Designated reserve schedule" hint="10 communities · source band names and reserve identifiers">
          <p>The identifiers below are transcribed from the regulation. They identify designated reserves, not the whole traditional territory.</p>
          <dl className="police__reserve-schedule">{record.reserveSchedule.map((entry) => <div key={entry.bandNumber}>
            <dt>{entry.currentName} · band {entry.bandNumber}</dt>
            <dd>{entry.regulatoryName}<br /><span>Reserves: {entry.reserveNumbers.join(', ')}</span></dd>
          </div>)}</dl>
        </Disclosure>}
      </section>

      <section className="police__detail-section" aria-labelledby="police-history-title">
        <h4 id="police-history-title">History and transitions</h4>
        <p className="police__muted">{record.history.length ? 'Selected sourced events. Shared transitions appear on every participating service’s page; the historical account remains open to further research.' : 'A dated organizational history has not yet been documented for this entry. This does not imply that it had no predecessors or changes.'}</p>
        {families.length > 0 && <div className="police__actions police-history__family-links">{families.map((family) => <a key={family.id} href={`?view=police&police-mode=history&police-family=${family.id}`} onClick={(e) => { if (plainClick(e)) { e.preventDefault(); onHistory(family.id) } }}>Follow {family.title}</a>)}</div>}
        {record.history.length > 0 && <ol className="police-history__events police-history__events--detail">{record.history.map((event) => <li key={event.id}><PoliceEventCard event={event} currentId={record.id} onSelect={onSelect} onFocus={onFocusEvent} compact /></li>)}</ol>}
        {record.historyGaps.length > 0 && <Disclosure summary="History gaps and source disagreements"><ul className="police__notes">{record.historyGaps.map((note, index) => <li key={index}>{note}</li>)}</ul></Disclosure>}
      </section>

      {related.length > 0 && <section className="police__detail-section" aria-labelledby="police-connections-title">
        <h4 id="police-connections-title">Connected services</h4>
        <ul className="police__connections">{related.map((link, index) => <li key={`${link.id}-${index}`}>
          <RecordLink record={link.record} place={place} onSelect={onSelect} />
          {link.relation && <span>{link.relation}</span>}
          {link.eventId && <a href={`?view=police&police-mode=history&police-event=${link.eventId}`} onClick={(e) => { if (plainClick(e)) { e.preventDefault(); onFocusEvent(link.eventId) } }}>{formatDate(link.date)} · {link.area}{link.status !== 'completed' ? ` · ${POLICE_EVENT_STATUSES[link.status]}` : ''}</a>}
        </li>)}</ul>
      </section>}

      <section className="police__detail-section" aria-labelledby="police-sources-title">
        <h4 id="police-sources-title">Sources</h4>
        <p className="police__source-date">Directory checked {formatDate(POLICE_AS_OF)}. Source dates and the periods they describe may differ.</p>
        {sources.length > 0 ? <ol className="police__sources">{sources.map((source, index) => <li key={`${source.id ?? source.url}-${index}`}>
          <ExternalLink href={source.url}>{source.title || source.url}</ExternalLink>
          {(source.note || source.supports) && <p>{source.note || source.supports}</p>}
        </li>)}</ol> : <p className="police__muted">Source details are not yet available for this entry.</p>}
      </section>
    </article>
  )
}

export const PoliceView = () => {
  const [place, setPlace] = useState(readPlace)
  const [limit, setLimit] = useState(() => globalThis.history?.state?.policeLimit || PAGE_SIZE)
  const [downloadNotice, setDownloadNotice] = useState('')
  const headingRef = useRef(null)
  const directoryRef = useRef(null)
  const listRef = useRef(null)
  const historyRef = useRef(null)
  const pendingFocus = useRef(null)
  const selected = policeRecordById(place.id)
  const results = useMemo(() => searchPoliceRecords({ query: place.query, category: place.category, art: place.art }), [place.query, place.category, place.art])
  const visible = results.slice(0, limit)
  const category = POLICE_CATEGORIES.find(({ id }) => id === place.category)

  const focusRecord = (id) => {
    const link = [...(listRef.current?.querySelectorAll('a') ?? [])].find((item) => item.dataset.record === id)
    const target = link ?? directoryRef.current
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'nearest' })
  }

  // App remounts the view on Back/Forward, so keep the expanded batch and the
  // return link on the directory's browser history entry.
  useEffect(() => {
    const id = globalThis.history?.state?.policeReturn
    if (id) focusRecord(id)
  }, [])

  // Wait for the requested view or batch to commit before looking up the target.
  useEffect(() => {
    const target = pendingFocus.current
    if (!target) return
    pendingFocus.current = null
    if (target.record) focusRecord(target.record)
    else {
      target.current?.focus({ preventScroll: true })
      target.current?.scrollIntoView({ block: 'nearest' })
    }
  }, [place, limit])

  const showMore = () => {
    pendingFocus.current = { record: results[limit].id }
    setLimit(limit + PAGE_SIZE)
  }

  useEffect(() => {
    setDocumentMeta({
      title: documentTitle(place.mode === 'map' ? areaById.get(place.area)?.name ?? 'Service map' : place.mode === 'history' ? policeEventById(place.event)?.title ?? 'Connected police history' : selected?.name, 'Police services'),
      description: selected?.jurisdictionSummary ?? 'Explore British Columbia police departments, RCMP directory entries, specialized services, jurisdictions, documented history and original identity records.'
    })
  }, [selected, place.mode, place.event, place.area])

  const changePlace = (patch, replace = false) => {
    const next = { ...place, ...patch }
    setPlace(next)
    setDownloadNotice('')
    changeAddress(next, replace)
  }

  const switchMode = (mode, area = '') => {
    if (mode === place.mode) return
    setLimit(PAGE_SIZE)
    changePlace({ mode, area, id: '', category: 'all', query: '', art: 'all', family: 'all', change: 'all', historyStatus: 'all', event: '' })
  }

  const openHistory = (family = 'all', event = '') => {
    changePlace({ mode: 'history', art: 'all', area: '', id: '', family, event, query: '', change: 'all', historyStatus: 'all', category: 'all' })
    pendingFocus.current = historyRef
  }

  const updateFilters = (patch) => {
    const next = { ...place, ...patch, id: '' }
    setPlace(next)
    setLimit(PAGE_SIZE)
    setDownloadNotice('')
    writeHistory(placeHref(next), { replace: true, state: null })
  }

  const selectRecord = (id, fromHistory = false) => {
    if (!place.id && place.mode === 'directory') {
      writeHistory(location.href, { replace: true, state: { policeLimit: limit, policeReturn: id } })
    }
    const next = policePlaceForRecord(place, id, fromHistory)
    setPlace(next)
    changeAddress(next)
    pendingFocus.current = headingRef
  }

  const closeRecord = () => {
    const next = { ...place, id: '' }
    setPlace(next)
    changeAddress(next)
    pendingFocus.current = { record: place.id }
  }

  const download = (format) => {
    try {
      const payload = format === 'csv' ? policeCsv(results) : JSON.stringify({
        ...policeExport(results),
        title: 'PofBC — British Columbia police services',
        asOf: POLICE_AS_OF,
        filters: { query: place.query, category: place.category, art: place.art },
        recordCount: results.length,
        scope: 'Current services, RCMP directory entries and documented historical examples. Service descriptions are not certified boundary geometry.',
        boundaryReference: POLICE_BOUNDARY_REFERENCE,
        records: results
      }, null, 2)
      const objectUrl = URL.createObjectURL(new Blob([payload], { type: format === 'csv' ? 'text/csv;charset=utf-8' : 'application/json;charset=utf-8' }))
      const anchor = document.createElement('a')
      anchor.href = objectUrl
      anchor.download = `pofbc-police-${place.category || 'all'}-${POLICE_AS_OF}.${format}`
      document.body.append(anchor)
      anchor.click()
      anchor.remove()
      globalThis.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
      setDownloadNotice(`Downloaded ${results.length} ${results.length === 1 ? 'entry' : 'entries'} as ${format.toUpperCase()}.`)
    } catch {
      setDownloadNotice('The download could not be created. Please try again in a browser that supports file downloads.')
    }
  }

  return (
    <main className="police">
      <h2 className="visually-hidden">Police in British Columbia</h2>
      <TabList idPrefix="police" label="Explore police services" tabs={MODES} selected={place.mode}
        onChange={(mode) => {
          if (mode === 'directory' && selected) closeRecord()
          else if (mode === 'map') switchMode(mode, selected?.reserveSchedule ? 'reserves' : areasForRecord(place.id)[0]?.id)
          else switchMode(mode)
        }} />
      <div role="tabpanel" id="police-panel-map" aria-labelledby="police-tab-map" hidden={place.mode !== 'map'}>
        {place.mode === 'map' && <PoliceMap areaId={place.area} onSelect={(area) => changePlace({ area }, true)} />}
      </div>
      <div role="tabpanel" id="police-panel-history" aria-labelledby="police-tab-history" hidden={place.mode !== 'history'}>
        {place.mode === 'history' && <PoliceHistory place={place} onChange={changePlace} onSelect={selectRecord} onFocus={(id) => openHistory('all', id)} headingRef={historyRef} />}
      </div>
      <div role="tabpanel" id="police-panel-directory" aria-labelledby="police-tab-directory" hidden={place.mode !== 'directory'}>
        {place.mode === 'directory' && <section className="police__browse" aria-labelledby="police-directory-title">
          <div className="panel directory-tools" role="search" aria-label="Find police services">
            <label className="police__search">Search services and places
              <input type="search" value={place.query} placeholder="Name, community or former service" onChange={(event) => updateFilters({ query: event.target.value })} />
            </label>
            <label className="police__filter"><span id="police-type">Type of service</span>
              <Select aria-labelledby="police-type" value={place.category} onChange={(category) => updateFilters({ category })}>
                <option value="all">All services</option>
                {POLICE_CATEGORIES.filter(({ id }) => id !== 'all').map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
              </Select>
            </label>
            <label className="police__filter"><span id="police-art">Artwork</span>
              <Select aria-labelledby="police-art" value={place.art} onChange={(art) => updateFilters({ art })}>
                <option value="all">All artwork</option>
                {Object.entries(ARTWORK_FILTERS).map(([kind, label]) => <option key={kind} value={kind}>{label}</option>)}
              </Select>
            </label>
            <div className="police__exports" aria-label="Download the filtered directory">
              <button className="button button--ghost" type="button" aria-label="Download filtered directory as CSV" disabled={!results.length} onClick={() => download('csv')}>CSV</button>
              <button className="button button--ghost" type="button" aria-label="Download filtered directory as JSON" disabled={!results.length} onClick={() => download('json')}>JSON</button>
            </div>
          </div>
          <div className="directory-status">
            <p role="status">{results.length} {results.length === 1 ? 'entry' : 'entries'}{place.query ? ` matching “${place.query}”` : ''}</p>
            {(place.query || place.category !== 'all' || place.art !== 'all') && <button type="button" className="button button--ghost" onClick={() => updateFilters({ query: '', category: 'all', art: 'all' })}>Clear filters</button>}
            <time dateTime={POLICE_AS_OF}>Checked {formatDate(POLICE_AS_OF)}</time>
          </div>
          {category?.description && <p className="police__category-note">{category.description}</p>}
          {place.category === 'historical' && <p className="police__category-note">These are documented examples. The historical inventory is still being expanded.</p>}
          {downloadNotice && <p className="police__download-notice" role="status">{downloadNotice}</p>}

          <div className={`police__workspace${place.id ? ' police__workspace--selected' : ''}`}>
            <div className="police__directory">
              <h3 id="police-directory-title" ref={directoryRef} tabIndex={-1}>Service directory</h3>
              {visible.length > 0 ? <ul ref={listRef} className="police__records" aria-label="Police services">{visible.map((record) => <li key={record.id}>
                <RecordLink record={record} place={place} onSelect={selectRecord} className={`police__record${selected?.id === record.id ? ' police__record--selected' : ''}`}>
                  {record.category !== 'rcmp' && <Preview record={record} />}
                  <span className="police__record-type">{categoryLabels.get(record.category) ?? record.category}{record.category === 'rcmp' && record.recordKind ? ` · ${recordKindLabels[record.recordKind] ?? record.recordKind}` : ''}{record.status === 'historical' && record.category !== 'historical' ? ' · Historical' : ''}</span>
                  <strong>{record.name} <span aria-hidden="true">→</span></strong>
                  <span className="police__record-art">{artworkLabel(record)}</span>
                  <span className="police__record-area">{record.jurisdictionSummary}</span>
                </RecordLink>
              </li>)}</ul> : <div className="police__empty">
                <h4>No services match these filters</h4>
                <p>Try another community, a shorter name, or all service types.</p>
                <button className="button button--ghost" type="button" onClick={() => updateFilters({ query: '', category: 'all', art: 'all' })}>Show all services</button>
              </div>}
              {visible.length < results.length && <button className="button button--ghost police__more" type="button" onClick={showMore}>Show {Math.min(PAGE_SIZE, results.length - visible.length)} more services</button>}
              {results.length > PAGE_SIZE && <p className="police__pagination">Showing {visible.length} of {results.length}. Downloads include all matching entries.</p>}
            </div>

            <div className="police__detail-column">
              {selected ? <PoliceRecordDetail key={selected.id} record={selected} place={place} onSelect={selectRecord} onClose={closeRecord} onHistory={openHistory} onFocusEvent={(id) => openHistory('all', id)} headingRef={headingRef} />
                : place.id ? <div className="police__empty police__selection-empty"><h3 ref={headingRef} tabIndex={-1}>Service not found</h3><p>This address does not identify an entry in the directory.</p><button className="button button--ghost" type="button" onClick={closeRecord}>Browse the directory</button></div>
                  : <ArtworkIndex results={results} onSelect={selectRecord} />}
            </div>
          </div>
        </section>}
      </div>

      <footer className="police__footer">
        <Disclosure summary="About jurisdiction boundaries" hint="Official references, coverage changes and reuse limits">
          <p>The directory covers {POLICE_COUNTS.municipal} municipal departments serving {POLICE_COUNTS.municipalities} municipalities, {POLICE_COUNTS.indigenous} self-administered Indigenous police service, {POLICE_COUNTS.rcmpDirectory} RCMP directory entries and {POLICE_COUNTS.historical} historical examples.</p>
          <p>Service descriptions in this directory are sourced records, not certified boundaries or an address lookup.</p>
          <p><ExternalLink href={POLICE_BOUNDARY_REFERENCE.url}>{POLICE_BOUNDARY_REFERENCE.title}</ExternalLink>{POLICE_BOUNDARY_REFERENCE.serviceUrl && <> · <ExternalLink href={POLICE_BOUNDARY_REFERENCE.serviceUrl}>View the source map service</ExternalLink></>}</p>
          <ul>{(POLICE_BOUNDARY_REFERENCE.notes ?? []).map((note, index) => <li key={index}>{note}</li>)}</ul>
          <p><ExternalLink href={POLICE_BOUNDARY_REFERENCE.licenceUrl}>Provincial dataset licence guidance</ExternalLink></p>
          <p>The historical entries are documented examples, not a complete list of every former police organization in B.C.</p>
        </Disclosure>
      </footer>
    </main>
  )
}
