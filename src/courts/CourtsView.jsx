import { courtToLean } from '../laws/recordLinks.js'
import { datesInText, formatDate } from '../site/dates.js'
import { useEffect, useMemo, useRef, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { ExternalLink } from '../site/SourceList.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { Select } from '../site/ui/Select.jsx'
import { writeHistory } from '../site/browserHistory.js'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { REVIEWED_AT, SOURCES, COURT_BODIES, COURT_ROUTES, COURT_SCENARIOS } from './courtsData.js'
import { ROUTE_TYPE_LABELS, getFilteredBodies, getScenarioGraph, getBodyGraph, readCourtsPlace, courtsPlaceUrl, makeCourtsExport } from './courtsModel.js'
import { CourtsGraph } from './CourtsGraph.jsx'
import './courts.css'

const bodiesById = new Map(COURT_BODIES.map((body) => [body.id, body]))
const routesById = new Map(COURT_ROUTES.map((route) => [route.id, route]))
const kindLabels = { court: 'Court', tribunal: 'Tribunal', 'administrative-body': 'Decision / review body' }
const scopeLabels = { bc: 'British Columbia', federal: 'Federal context', all: 'BC and federal context' }
const readPlace = () => readCourtsPlace(globalThis.location?.search || '')

const Sources = ({ sourceIds = [] }) => {
  const sources = [...new Set(sourceIds)].map((id) => SOURCES[id]).filter(Boolean)
  return sources.length > 0 ? <ol className="courts__sources">{sources.map((source) => <li key={source.id || source.url}>
    <ExternalLink href={source.url}>{source.title}</ExternalLink>
    {source.publisher && <span>{source.publisher}</span>}
    {courtToLean[source.id] && <span>Open in Laws{' '}
      {courtToLean[source.id].sections.map(site =>
        <SiteLink key={site} to={{ view: 'laws', law: courtToLean[source.id].key, section: site }}>§ {site.slice(5)}{' '}</SiteLink>)}
    </span>}
  </li>)}</ol> : null
}

const RouteTag = ({ type }) => <span className={`courts__route-tag courts-route--${type}`}><span aria-hidden="true" />{ROUTE_TYPE_LABELS[type] || type}</span>

const RouteCard = ({ route, onSelect, selected = false, compact = false }) => (
  <button type="button" className={`courts__route-card${compact ? ' courts__route-card--compact' : ''}`} aria-pressed={selected} onClick={() => onSelect(route.id)}>
    <RouteTag type={route.type} />
    <strong>{route.label}</strong>
    <span className="courts__route-endpoints">{bodiesById.get(route.from)?.shortLabel || bodiesById.get(route.from)?.label}<span aria-hidden="true"> → </span><span className="courts__sr-only"> to </span>{bodiesById.get(route.to)?.shortLabel || bodiesById.get(route.to)?.label}</span>
    {!compact && <span className="courts__route-summary">{datesInText(route.summary)}</span>}
    <span className="courts__route-read">Read conditions and sources <span aria-hidden="true">↗</span></span>
  </button>
)

const RouteDetail = ({ route, visibleRoutes = COURT_ROUTES, onSelectBody, onSelectRoute, onClose, headingRef }) => {
  const from = bodiesById.get(route.from)
  const to = bodiesById.get(route.to)
  const siblings = visibleRoutes.filter((entry) => entry.id !== route.id && entry.from === route.from && entry.to === route.to)
  return <article className="courts__detail" aria-labelledby="court-detail-title">
    <div className="courts__detail-top"><RouteTag type={route.type} /><button type="button" onClick={onClose} className="courts__text-button">Close</button></div>
    <h3 id="court-detail-title" tabIndex={-1} ref={headingRef}>{route.label}</h3>
    <div className="courts__route-chain"><button type="button" onClick={() => onSelectBody(from.id)}>{from.label}</button><span aria-hidden="true">↓</span><span className="courts__sr-only">To</span><button type="button" onClick={() => onSelectBody(to.id)}>{to.label}</button></div>
    <p className="courts__detail-summary">{datesInText(route.summary)}</p>
    <section className="courts__detail-section"><h4>When this route applies</h4><ul className="courts__conditions">{route.conditions.map((condition, index) => <li key={index}>{condition}</li>)}</ul></section>
    <section className="courts__detail-section"><h4>Sources for this route</h4><Sources sourceIds={route.sourceIds} /></section>
    {siblings.length > 0 && <section className="courts__detail-section"><h4>Other routes between these bodies</h4><div className="courts__route-cards">{siblings.map((entry) => <RouteCard key={entry.id} route={entry} compact onSelect={onSelectRoute} />)}</div></section>}
  </article>
}

const BodyDetail = ({ body, visibleRoutes = COURT_ROUTES, restricted = false, onExploreAll, onSelectRoute, onClose, headingRef }) => {
  const outgoing = visibleRoutes.filter((route) => route.from === body.id)
  const incoming = visibleRoutes.filter((route) => route.to === body.id && route.from !== body.id)
  return <article className="courts__detail" aria-labelledby="court-detail-title">
    <div className="courts__detail-top"><p className="courts__eyebrow">{kindLabels[body.kind]}</p><button type="button" onClick={onClose} className="courts__text-button">Close</button></div>
    <h3 id="court-detail-title" tabIndex={-1} ref={headingRef}>{body.label}</h3>
    <p className="courts__detail-summary">{datesInText(body.summary)}</p>
    {body.topics?.length > 0 && <ul className="courts__topics">{body.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>}
    <div className="courts__detail-links">{body.website && <ExternalLink href={body.website}>Official website</ExternalLink>}{body.relatedBodyId && <SiteLink to={{ view: 'government', node: body.relatedBodyId }}>Government record</SiteLink>}</div>
    {restricted && <p className="courts__stop-note">Connections here are limited to the selected pathway. <button type="button" className="courts__text-button" onClick={() => onExploreAll(body.id)}>Explore all routes for this body</button></p>}
    <section className="courts__detail-section"><h4>Routes from this body</h4>{outgoing.length ? <div className="courts__route-cards">{outgoing.map((route) => <RouteCard key={route.id} route={route} compact onSelect={onSelectRoute} />)}</div> : <p className="courts__muted">{restricted ? 'No onward route is included for this body in the selected pathway.' : 'No onward route is documented in this catalogue for this body.'}</p>}</section>
    {incoming.length > 0 && <section className="courts__detail-section"><h4>Routes arriving here</h4><div className="courts__route-cards">{incoming.map((route) => <RouteCard key={route.id} route={route} compact onSelect={onSelectRoute} />)}</div></section>}
    <section className="courts__detail-section"><h4>Sources for this body</h4><Sources sourceIds={body.sourceIds} /></section>
  </article>
}

const Overview = () => <article className="courts__detail courts__overview">
  <h3>How to read a route</h3>
  <p className="courts__detail-summary">An arrow points to the body that may review a decision. Select it for conditions and sources.</p>
  <p className="courts__muted">The available routes depend on the decision and the law that applies.</p>
</article>

export const CourtsView = () => {
  const [place, setPlace] = useState(readPlace)
  const [notice, setNotice] = useState('')
  const headingRef = useRef(null)
  const selectedBody = bodiesById.get(place.bodyId)
  const selectedRoute = routesById.get(place.routeId)
  const bodyGraphFocus = selectedBody && (!selectedRoute || selectedRoute.from === selectedBody.id || selectedRoute.to === selectedBody.id) ? selectedBody : null
  const notFound = (place.bodyId && !selectedBody) || (place.routeId && !selectedRoute)
  const restricted = !['overview', 'all'].includes(place.scenario)
  const directory = useMemo(() => getFilteredBodies({ scope: place.scope, query: place.query }), [place.scope, place.query])
  const scopedBodies = useMemo(() => getFilteredBodies({ scope: place.scope }), [place.scope])
  const scenario = getScenarioGraph(place.scenario).scenario
  const graph = useMemo(() => {
    if (restricted) return getScenarioGraph(place.scenario)
    if (bodyGraphFocus) return getBodyGraph(bodyGraphFocus.id)
    if (selectedRoute) return getBodyGraph(selectedRoute.from)
    const result = getScenarioGraph(place.scenario === 'overview' && place.scope !== 'bc' ? 'all' : place.scenario)
    if (place.scenario !== 'all' && !(place.scenario === 'overview' && place.scope !== 'bc')) return result
    const allowed = new Set(scopedBodies.map((body) => body.id))
    return { ...result, nodes: result.nodes.filter((body) => allowed.has(body.id)), routes: result.routes.filter((route) => allowed.has(route.from) && allowed.has(route.to)) }
  }, [bodyGraphFocus, selectedRoute, place.scenario, place.scope, scopedBodies, restricted])

  useEffect(() => {
    const restore = () => { setPlace(readPlace()); setNotice('') }
    globalThis.addEventListener?.('popstate', restore)
    return () => globalThis.removeEventListener?.('popstate', restore)
  }, [])

  usePageTitle(selectedRoute?.label || selectedBody?.label || (notFound && 'Court or route not found'),
    selectedRoute?.summary || selectedBody?.summary || 'Explore British Columbia courts and tribunals, with sourced appeal routes, judicial review and internal review pathways.')

  const changePlace = (patch, replace = false) => {
    const url = courtsPlaceUrl({ ...place, ...patch }, globalThis.location?.href)
    const next = readCourtsPlace(new URL(url).search)
    setPlace(next)
    setNotice('')
    if (globalThis.location?.href) writeHistory(courtsPlaceUrl(next, globalThis.location.href), { replace })
  }
  const focusDetail = () => globalThis.requestAnimationFrame?.(() => {
    headingRef.current?.focus({ preventScroll: true })
    if (globalThis.matchMedia?.('(max-width: 760px)').matches) headingRef.current?.scrollIntoView?.({ block: 'start', behavior: 'auto' })
  })
  const selectBody = (bodyId) => { changePlace({ bodyId, routeId: '' }); focusDetail() }
  const exploreBody = (bodyId) => { changePlace({ bodyId, routeId: '', scenario: 'overview' }); focusDetail() }
  const selectRoute = (routeId) => { changePlace({ routeId }); focusDetail() }
  const closeDetail = () => changePlace({ bodyId: '', routeId: '' })
  const selectScenario = (id) => {
    const chosen = getScenarioGraph(id)
    const hasBc = chosen.nodes.some((body) => body.jurisdiction === 'bc')
    const hasFederal = chosen.nodes.some((body) => body.jurisdiction === 'federal')
    changePlace({ scenario: id, bodyId: '', routeId: '', scope: id === 'all' ? place.scope : hasFederal ? (hasBc ? 'all' : 'federal') : 'bc' })
  }
  const download = () => {
    const blob = new Blob([JSON.stringify(makeCourtsExport(graph), null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'pofbc-courts-and-tribunals.json'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setNotice('Downloaded the visible bodies, routes and their source records.')
  }
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(globalThis.location.href); setNotice('Link copied.') }
    catch { setNotice('Copy the address from your browser to share this selection.') }
  }
  const graphTitle = restricted ? scenario.label : bodyGraphFocus ? `Connections: ${bodyGraphFocus.shortLabel || bodyGraphFocus.label}` : selectedRoute ? `Route: ${selectedRoute.label}` : place.scenario === 'overview' && place.scope !== 'bc' ? scopeLabels[place.scope] : scenario?.label || 'All documented routes'

  return <div className="courts">
    <h2 className="courts__sr-only">Courts &amp; tribunals</h2>

    <section className="courts__controls" aria-label="Explore court pathways">
      <label className="courts__scenario-label"><span>Case or pathway</span><Select value={place.scenario} onChange={selectScenario} aria-label="Explore a pathway">{COURT_SCENARIOS.map((entry) => <option key={entry.id} value={entry.id}>{entry.label}</option>)}{!COURT_SCENARIOS.some((entry) => entry.id === 'all') && <option value="all">All documented connections</option>}</Select></label>
      <label className="courts__scope-label"><span>Jurisdiction</span><Select value={place.scope} onChange={(scope) => changePlace({ scope, scenario: scope === 'bc' ? 'overview' : 'all', bodyId: '', routeId: '' })} aria-label="Jurisdiction">{Object.entries(scopeLabels).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</Select></label>
      <Segmented ariaLabel="Court view" compact value={place.mode} onChange={(mode) => changePlace({ mode })} options={[{ value: 'graph', label: 'Graph' }, { value: 'list', label: 'Route list' }]} />
      <div className="courts__actions"><button type="button" className="courts__button" onClick={copyLink}>Share link</button><button type="button" className="courts__button" onClick={download}>Export JSON</button></div>
    </section>
    <p className="courts__notice" role="status" aria-live="polite">{notice}</p>

    <div className="courts__workspace">
      <aside className="courts__sidebar" aria-label="Court and route details">
        {notFound ? <RecordNotFound noun="Court or route"><button type="button" className="courts__text-button" onClick={closeDetail}>Return to the pathway</button></RecordNotFound> : selectedRoute ? <RouteDetail route={selectedRoute} visibleRoutes={restricted ? graph.routes : COURT_ROUTES} onSelectBody={selectBody} onSelectRoute={selectRoute} onClose={closeDetail} headingRef={headingRef} /> : selectedBody ? <BodyDetail body={selectedBody} visibleRoutes={restricted ? graph.routes : COURT_ROUTES} restricted={restricted} onExploreAll={exploreBody} onSelectRoute={selectRoute} onClose={closeDetail} headingRef={headingRef} /> : <Overview />}
        <section className="courts__directory" aria-labelledby="courts-directory-title">
          <div className="courts__directory-heading"><h3 id="courts-directory-title">Find a body</h3><span>{directory.length}</span></div>
          <label className="courts__search"><span className="courts__sr-only">Search courts and tribunals</span><input type="search" placeholder="Name, abbreviation or subject…" value={place.query} onChange={(event) => changePlace({ query: event.target.value }, true)} /></label>
          <p className="courts__directory-context">{scopeLabels[place.scope]}</p>
          {directory.length > 0 ? <ul className="courts__body-list">{directory.map((body) => <li key={body.id}><button type="button" aria-pressed={body.id === place.bodyId} onClick={() => exploreBody(body.id)}><span>{kindLabels[body.kind]}</span><strong>{body.label}</strong><span aria-hidden="true" className="courts__body-open">↗</span></button></li>)}</ul> : <div className="courts__empty"><p>No bodies match “{place.query}” in this jurisdiction.</p><button type="button" className="courts__text-button" onClick={() => changePlace({ query: '', scope: 'all' }, true)}>Search all bodies</button></div>}
        </section>
      </aside>

      <section className="courts__canvas" aria-labelledby="courts-graph-title">
        <header className="courts__canvas-header"><div><p className="courts__eyebrow">{graph.nodes.length} bodies · {graph.routes.length} documented routes</p><h3 id="courts-graph-title">{graphTitle}</h3></div>{(place.bodyId || place.routeId) && <button type="button" className="courts__text-button" onClick={closeDetail}>Back to pathway</button>}</header>
        {(restricted || (!selectedBody && !selectedRoute)) && scenario?.summary && <p className="courts__scenario-summary">{place.scope !== 'bc' && place.scenario === 'overview' ? 'Federal courts and tribunals have their own review routes. Select a connection for the governing conditions.' : scenario.summary}</p>}
        {(restricted || (!selectedBody && !selectedRoute)) && scenario?.stopNote && <p className="courts__stop-note courts__stop-note--canvas">{scenario.stopNote}</p>}
        <ul className="courts__legend" aria-label="Route types">{Object.entries(ROUTE_TYPE_LABELS).map(([type, label]) => <li key={type}><RouteTag type={type} /></li>)}</ul>
        {place.mode === 'graph' ? <CourtsGraph nodes={graph.nodes} routes={graph.routes} selectedBodyId={place.bodyId} selectedRouteId={place.routeId} onSelectBody={selectBody} onSelectRoute={selectRoute} onShowRoutes={() => changePlace({ mode: 'list' })} /> : <div className="courts__route-list" aria-label="Documented routes">{graph.routes.length ? graph.routes.map((route) => <RouteCard key={route.id} route={route} selected={route.id === place.routeId} onSelect={selectRoute} />) : <p className="courts__empty">No routes are documented in this selection.</p>}</div>}
      </section>
    </div>
    <footer className="courts__footer"><p>This is an educational map of selected pathways. The linked legislation and official guidance give the eligibility rules, time limits and procedures for a particular decision. Sources checked {formatDate(REVIEWED_AT)}.</p><p>Tribunals are shown by their review routes. Their position in the diagram does not place them under a court’s administration.</p><SiteLink to={{ view: 'government' }}>Explore the government graph <span aria-hidden="true">↗</span></SiteLink></footer>
  </div>
}
