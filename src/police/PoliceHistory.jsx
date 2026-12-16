import { useEffect, useMemo, useRef, useState } from 'react'
import { ExternalLink } from '../site/SourceList.jsx'
import { Select } from '../site/ui/Select.jsx'
import { Disclosure } from '../site/Disclosure.jsx'
import {
  POLICE_EVENTS, POLICE_FAMILIES, POLICE_EVENT_TYPES, POLICE_EVENT_STATUSES,
  POLICE_HISTORY_GAPS, policeRecordById, policeEventById, policeEventSources,
  policeHistoryCsv, policeHistoryExport, searchPoliceEvents
} from './catalogue.js'
import { policeEventSides } from './historyModel.js'

const typeLabels = new Map(POLICE_EVENT_TYPES.map((type) => [type.id, type.label]))
const plainClick = (event) => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
export const formatPoliceDate = (date) => {
  if (!/^\d{4}-\d{2}(?:-\d{2})?$/.test(date ?? '')) return date
  const options = { month: 'long', year: 'numeric', timeZone: 'UTC', ...(date.length === 10 ? { day: 'numeric' } : {}) }
  return new Date(`${date.length === 7 ? `${date}-15` : date}T12:00:00Z`).toLocaleDateString('en-CA', options)
}

const Service = ({ participant, onSelect, currentId }) => {
  const record = policeRecordById(participant.id)
  if (!record) return null
  return <a className="police-history__service" data-current={record.id === currentId || undefined}
    href={`?view=police&police=${encodeURIComponent(record.id)}`}
    onClick={(event) => { if (plainClick(event)) { event.preventDefault(); onSelect(record.id, true) } }}>
    <strong>{participant.label ?? record.name}</strong>
    <span>{record.type?.startsWith('rcmp-historical-') ? 'Former RCMP unit' : record.type === 'transit-security' || record.type === 'indigenous-security-program' ? 'Earlier security program' : record.type === 'indigenous-peacekeeping-program' ? 'Earlier peacekeeping program' : record.type === 'indigenous-policing-pilot' ? 'Historical policing pilot' : record.type === 'transit-special-constable-unit' ? 'Former special-constable unit' : record.status === 'historical' ? 'Historical service' : record.category === 'rcmp' ? 'RCMP unit' : 'Service record'} <span aria-hidden="true">↗</span></span>
  </a>
}

export const PoliceEventCard = ({ event, onSelect, onFocus, currentId, compact = false }) => {
  const Heading = compact ? 'h5' : 'h4'
  const { before, after, others, beforeLabel, afterLabel } = policeEventSides(event)
  const sources = policeEventSources(event)
  const flow = before.length > 0 && after.length > 0
  const involved = flow ? others : event.participants
  return <article className={`police-history__event${compact ? ' police-history__event--compact' : ''}`} data-event-id={event.id} data-event-status={event.status}>
    <div className="police-history__event-meta">
      <time dateTime={event.date}>{formatPoliceDate(event.date)}</time>
      <span>{typeLabels.get(event.type) ?? event.type}</span>
      <span className="police-history__status" data-status={event.status}>{POLICE_EVENT_STATUSES[event.status]}</span>
    </div>
    <Heading>{event.title}</Heading>
    <p className="police-history__area">{event.area}</p>
    {event.newName && <dl className="police-history__names">{event.previousName && <div><dt>Earlier name</dt><dd>{event.previousName}</dd></div>}<div><dt>{event.nameKind === 'public-working-name' ? 'Public working name' : 'Continued as'}</dt><dd>{event.newName}</dd></div></dl>}
    {flow && <div className="police-history__flow" aria-label={`Organizations involved in ${event.title}`}>
      <div className="police-history__side"><span className="police-history__role">{event.status === 'completed' ? beforeLabel : 'Existing arrangement'}</span>{before.map((p) => <Service key={p.id} participant={p} onSelect={onSelect} currentId={currentId} />)}</div>
      <span className="police-history__arrow" aria-label={event.status === 'completed' ? 'changed to' : 'proposed or planned change'}>→</span>
      <div className="police-history__side"><span className="police-history__role">{event.status === 'completed' ? afterLabel : 'Proposed or planned arrangement'}</span>{after.map((p) => <Service key={p.id} participant={p} onSelect={onSelect} currentId={currentId} />)}</div>
    </div>}
    <p className="police-history__summary">{event.summary}</p>
    {event.reason && <p className="police-history__reason"><strong>Recorded reason.</strong> {event.reason}</p>}
    {event.outcomeNote && <p className="police-history__reason"><strong>Recorded outcome.</strong> {event.outcomeNote}{event.resolvedBy && <>{' '}<a href={`?view=police&police-mode=history&police-event=${encodeURIComponent(event.resolvedBy)}`} onClick={(e) => { if (onFocus && plainClick(e)) { e.preventDefault(); onFocus(event.resolvedBy) } }}>View the decision</a>.</>}</p>}
    {event.notes?.length > 0 && <ul className="police-history__notes">{event.notes.map((note, index) => <li key={index}>{note}</li>)}</ul>}
    {involved.length > 0 && <div className="police-history__participants" aria-label="Other participants">{involved.map((p) => <Service key={p.id} participant={p} onSelect={onSelect} currentId={currentId} />)}</div>}
    <div className="police__event-sources">{sources.map((source) => <ExternalLink key={source.id} href={source.url}>{source.title}</ExternalLink>)}</div>
    {onFocus && <a className="police-history__permalink" href={`?view=police&police-mode=history&police-event=${encodeURIComponent(event.id)}`} onClick={(e) => { if (plainClick(e)) { e.preventDefault(); onFocus(event.id) } }}>View this transition</a>}
  </article>
}

export const PoliceHistory = ({ place, onChange, onSelect, onFocus, headingRef }) => {
  const [limit, setLimit] = useState(24)
  const [notice, setNotice] = useState('')
  const family = POLICE_FAMILIES.find((entry) => entry.id === place.family)
  const focused = policeEventById(place.event)
  const results = useMemo(() => searchPoliceEvents({ query: place.query, type: place.change, status: place.historyStatus, familyId: place.family }), [place.query, place.change, place.historyStatus, place.family])
  const listRef = useRef(null)
  const showMore = () => setLimit(limit + 24)
  useEffect(() => {
    if (limit <= 24) return
    const item = listRef.current?.children[limit - 24]
    item?.focus({ preventScroll: true })
    item?.scrollIntoView({ block: 'start' })
  }, [limit])
  const shown = focused ? [focused] : results.slice(0, limit)
  const gaps = family ? POLICE_HISTORY_GAPS.filter((gap) => family.serviceIds.includes(gap.serviceId)) : POLICE_HISTORY_GAPS
  useEffect(() => { setLimit(24); setNotice('') }, [place.query, place.change, place.historyStatus, place.family, place.event])
  const filter = (patch) => onChange({ ...patch, event: '' }, true)
  const exportEvents = place.event ? (focused ? [focused] : []) : results
  const download = (format) => {
    try {
      const value = format === 'csv' ? policeHistoryCsv(exportEvents) : JSON.stringify(policeHistoryExport(exportEvents), null, 2)
      const url = URL.createObjectURL(new Blob([value], { type: format === 'csv' ? 'text/csv;charset=utf-8' : 'application/json;charset=utf-8' }))
      const a = document.createElement('a')
      a.href = url
      a.download = `pofbc-police-history-${place.family || 'all'}.${format}`
      document.body.append(a); a.click(); a.remove()
      globalThis.setTimeout(() => URL.revokeObjectURL(url), 1000)
      setNotice(`Downloaded ${exportEvents.length} sourced transitions as ${format.toUpperCase()}.`)
    } catch { setNotice('The history download could not be created. Please try again.') }
  }
  return <section className="police-history" aria-labelledby="police-history-heading">
    <header className="police-history__header">
      <p className="police__eyebrow">Organizations through time</p>
      <h3 id="police-history-heading" ref={headingRef} tabIndex={-1}>{focused?.title ?? family?.title ?? 'Connected police history'}</h3>
      <p>{family?.description ?? 'Follow the services involved in an amalgamation, separation, name change or transfer of responsibility. Each transition carries its own date and evidence, and appears on every participating service’s page.'}</p>
      <p className="police__muted">{POLICE_EVENTS.length} sourced events. These are documented histories, not a complete census of every former department. A transfer of local service does not establish the creation of its new provider.</p>
    </header>
    <div className="panel directory-tools police-history__toolbar">
      <label className="police__search">Search history<input type="search" value={place.query} placeholder="Name, place, change or year" onChange={(e) => filter({ query: e.target.value })} /></label>
      <label className="police__filter"><span id="police-family">Connected history</span>
        <Select aria-labelledby="police-family" value={place.family} onChange={(family) => filter({ family })}>
          <option value="all">All connected histories</option>{POLICE_FAMILIES.map((entry) => <option key={entry.id} value={entry.id}>{entry.title}</option>)}
        </Select>
      </label>
      <label className="police__filter"><span id="police-change">Type of change</span>
        <Select aria-labelledby="police-change" value={place.change} onChange={(change) => filter({ change })}>
          <option value="all">All changes</option>{POLICE_EVENT_TYPES.map((entry) => <option key={entry.id} value={entry.id}>{entry.label}</option>)}
        </Select>
      </label>
      <label className="police__filter"><span id="police-historyStatus">Status</span>
        <Select aria-labelledby="police-historyStatus" value={place.historyStatus} onChange={(historyStatus) => filter({ historyStatus })}>
          <option value="all">All statuses</option>{Object.entries(POLICE_EVENT_STATUSES).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </Select>
      </label>
    </div>
    <div className="directory-status">
      <p role="status">{focused ? 'One shared transition' : `${exportEvents.length} ${exportEvents.length === 1 ? 'event' : 'events'}`}</p>
      {(place.query || place.family !== 'all' || place.change !== 'all' || place.historyStatus !== 'all' || place.event) && <button className="police__text-button" type="button" onClick={() => filter({ query: '', family: 'all', change: 'all', historyStatus: 'all' })}>Show all history</button>}
      <div className="police__exports"><button className="button button--ghost" type="button" disabled={!exportEvents.length} onClick={() => download('csv')}>History CSV</button><button className="button button--ghost" type="button" disabled={!exportEvents.length} onClick={() => download('json')}>History JSON</button></div>
    </div>
    {notice && <p className="police__download-notice" role="status">{notice}</p>}
    {place.event && !focused ? <div className="police__empty"><h4>Transition not found</h4><p>This address does not identify a documented transition. Choose a connected history or clear the filters.</p></div>
      : shown.length ? <ol ref={listRef} className="police-history__events">{shown.map((event) => <li key={event.id} tabIndex={-1}><PoliceEventCard event={event} onSelect={onSelect} onFocus={focused ? undefined : onFocus} /></li>)}</ol>
        : <div className="police__empty"><h4>No transitions match these filters</h4><p>Try a service name, another change type, or all connected histories.</p></div>}
    {!place.event && shown.length < results.length && <button className="button button--ghost police__more" type="button" onClick={showMore}>Show {Math.min(24, results.length - shown.length)} more events</button>}
    <Disclosure summary="How to read the connections" hint="Types, dates and unresolved history">
      <dl className="police__scope-guide">{POLICE_EVENT_TYPES.map((type) => <div key={type.id}><dt>{type.label}</dt><dd>{type.description}</dd></div>)}</dl>
      <p>Year-only and month-only dates retain their source’s precision. An appointment, legal designation, operational start and later artwork sighting can be different events. Planned and proposed changes do not establish completed successors.</p>
      <p>Historical badges and logos remain attached to their own service records and source dates. A service transition alone does not date the adoption of an identity.</p>
      {gaps.length > 0 && <><h4>Documented gaps and disagreements</h4><ul className="police__notes">{gaps.map((gap, index) => <li key={`${gap.serviceId}-${index}`}><strong>{policeRecordById(gap.serviceId)?.name ?? gap.serviceId}.</strong> {gap.note}{gap.sourceIds?.length > 0 && <div className="police__event-sources">{policeEventSources(gap).map((source) => <ExternalLink key={source.id} href={source.url}>{source.title}</ExternalLink>)}</div>}</li>)}</ul></>}
    </Disclosure>
  </section>
}
