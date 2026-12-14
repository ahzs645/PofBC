import { useEffect, useLayoutEffect, useState } from 'react'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { INITIATIVES, initiativeAncestors, initiativeById, initiativeParts, loadInitiative } from './initiatives.js'
import { InitiativeDetail } from './InitiativeDetail.jsx'
import { initiativePlaceUrl, readInitiativePlace } from './initiativePlace.js'
import { indexGroups, searchInitiatives } from './initiativeModel.js'
import { InitiativeParts, coverFile, coverUrl } from './InitiativeParts.jsx'
import { writeHistory } from '../site/browserHistory.js'
import { SiteLink } from '../site/navigation.jsx'
import { documentTitle, setDocumentMeta } from '../site/documentMeta.js'
import { useCatalogueIndex } from '../site/useCatalogueIndex.js'
import { useSiteTheme } from '../site/useTheme.js'
import './initiatives.css'

const plainClick = (event) => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
const INDEX_DESCRIPTION = 'Explore British Columbia’s public programs, campaigns and services through their websites, identities, publications and source records.'

export const InitiativesView = () => {
  const [place, setPlace] = useState(() => readInitiativePlace())
  const [detail, setDetail] = useState(null)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [expandedPrograms, setExpandedPrograms] = useState(() => {
    const saved = globalThis.history?.state?.catalogueIndex
    return saved?.view === 'initiatives' ? saved.expandedPrograms ?? [] : []
  })
  const { name: theme } = useSiteTheme()
  const { cards, query, setQuery, openCard, closeCard } = useCatalogueIndex('initiatives')
  const initiative = initiativeById(place.initiative)
  const ancestors = initiative ? initiativeAncestors(initiative.id) : []

  useLayoutEffect(() => {
    const saved = globalThis.history?.state?.catalogueIndex
    if (!place.initiative && saved?.view === 'initiatives') cards.current[saved.card]?.focus()
  }, [place.initiative, cards])

  useEffect(() => {
    const restore = () => setPlace(readInitiativePlace())
    globalThis.addEventListener('popstate', restore)
    return () => globalThis.removeEventListener('popstate', restore)
  }, [])

  useEffect(() => {
    let cancelled = false
    setDetail(null)
    setError(false)
    if (initiative) loadInitiative(initiative.id).then((value) => {
      if (!cancelled) setDetail(value)
    }).catch(() => { if (!cancelled) setError(true) })
    return () => { cancelled = true }
  }, [initiative, attempt])

  useEffect(() => {
    setDocumentMeta({
      title: documentTitle(initiative?.title, 'Initiatives'),
      description: initiative?.summary ?? INDEX_DESCRIPTION
    })
  }, [initiative])

  const open = (event, id) => {
    if (!plainClick(event)) return
    event.preventDefault()
    openCard(initiativePlaceUrl(location.href, { initiative: id }), id, { expandedPrograms })
    setPlace(readInitiativePlace())
    globalThis.scrollTo?.({ top: 0 })
  }

  const back = (event) => {
    if (!plainClick(event)) return
    event.preventDefault()
    closeCard(place.initiative, () => {
      if (ancestors.length) setExpandedPrograms([ancestors[0].id])
      writeHistory(initiativePlaceUrl(location.href))
      setPlace(readInitiativePlace())
      globalThis.scrollTo?.({ top: 0 })
    })
  }

  const changeSection = (section, record = null, page = null) => {
    writeHistory(initiativePlaceUrl(location.href, { initiative: initiative.id, section, record, page }), { replace: true })
    setPlace(readInitiativePlace())
  }

  if (place.initiative) return <main className="initiatives">
    <Breadcrumbs label="Initiatives" steps={[
      { label: 'All initiatives', href: '?view=initiatives', onClick: back },
      ...ancestors.map((program) => ({ label: program.title, to: { view: 'initiatives', initiative: program.id } })),
      { label: initiative?.title ?? 'Unknown initiative' }
    ]} />
    {!initiative ? <div className="initiatives__empty"><h2>Initiative not found</h2><p>This initiative is not in the catalogue. Browse the available initiatives using the link above.</p></div>
      : error ? <div className="initiatives__empty" role="alert"><h2>The initiative could not load</h2><p>Please try again.</p><button type="button" onClick={() => setAttempt((value) => value + 1)}>Try again</button></div>
        : detail?.id === initiative.id ? <InitiativeDetail key={detail.id} initiative={detail} entry={initiative} parent={ancestors.at(-1)} parts={initiativeParts(initiative.id)} place={place} onChange={changeSection} />
          : <p className="initiatives__loading" role="status">Loading {initiative.title}…</p>}
  </main>

  const results = searchInitiatives(query, INITIATIVES)
  const groups = indexGroups(results, INITIATIVES)
  const searching = Boolean(query.trim())
  const programs = groups.filter(({ parts }) => parts.length).map(({ program }) => program.id)
  const allExpanded = programs.every((id) => expandedPrograms.includes(id))
  const linkRef = (id) => (element) => { cards.current[id] = element }
  const toggle = (id) => setExpandedPrograms((current) => current.includes(id)
    ? current.filter((item) => item !== id) : [...current, id])

  return <main className="initiatives">
    <div className="initiatives__toolbar">
      <h2 aria-live="polite">{results.length} {results.length === 1 ? 'initiative' : 'initiatives'}</h2>
      {!searching && programs.length > 0 &&
        <button type="button" className="initiatives__expand" onClick={() => setExpandedPrograms(allExpanded ? [] : programs)}>
          {allExpanded ? 'Collapse all' : 'Expand all'}
        </button>}
      <label className="initiatives__search">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="8.5" cy="8.5" r="5.8" /><path d="m13 13 5 5" /></svg>
        <span className="initiatives__sr-only">Search initiatives</span>
        <input type="search" placeholder="Search initiatives or programs" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
    </div>
    {groups.length > 0 && <div className="initiatives__list">
      {groups.map(({ program, parts, matched }) => {
        const { id, title, cover } = program
        const noun = program.parts?.noun ?? ['part', 'parts']
        const expanded = searching || expandedPrograms.includes(id)
        return <article key={id} className="initiatives__row" aria-labelledby={`title-${id}`}>
          <SiteLink className="initiatives__card" to={{ view: 'initiatives', initiative: id }} ref={linkRef(id)} onClick={(event) => open(event, id)}>
            {cover && <span className="initiatives__art" data-themed={cover.displayId ? true : undefined} data-dark={cover.darkBackground ? true : undefined}>
              <img src={coverUrl(coverFile(cover, theme))} alt="" />
            </span>}
            <div className="initiatives__card-copy">
              <h3 id={`title-${id}`}>{title}</h3>
              <p>{matched ? program.subtitle : 'Parent initiative'}</p>
            </div>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 10h15m-6-6 6 6-6 6" /></svg>
          </SiteLink>
          {parts.length > 0 && <>
            {!searching && <button type="button" className="initiatives__toggle" aria-expanded={expanded}
              aria-controls={`parts-${id}`} onClick={() => toggle(id)}>
              {parts.length} {noun[parts.length === 1 ? 0 : 1]}
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m3 6 5 5 5-5" /></svg>
            </button>}
            <div className="initiatives__children" id={`parts-${id}`} hidden={!expanded}>
              <InitiativeParts program={program} parts={parts} theme={theme} onOpen={open} linkRef={linkRef} compact />
            </div>
          </>}
        </article>
      })}
    </div>}
    {!results.length && <div className="initiatives__empty"><h3>No matching initiatives</h3><p>Try a program, campaign or organization name.</p><button type="button" onClick={() => setQuery('')}>Show all initiatives</button></div>}
  </main>
}
