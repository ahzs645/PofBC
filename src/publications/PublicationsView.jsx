// The publications: books, handbooks and reports connected with the Province, as the objects they
// are. The index shows spines or covers on shelves, or a grid of labelled covers. It can
// be searched, narrowed (by kind, issuer, decade, binding, series and artwork, each offered once the collection holds
// two or more of its values), sorted, and shelved by decade, series or issuer. One opens on its own
// page: the book in 3D, turned to any side, beside its record, with the way to the books either
// side of it and to the rest of its series.
//
// The open book is kept in the address (`?view=publications&publication=wilderness-survival`), so
// a link opens it. On the shelf a book can also be taken down where it stands (Lectern.jsx): it
// comes forward, its cover opens and closes, and it goes back, without leaving the shelf. Selecting
// it again fills the window with it (FullBook.jsx). A book held in several printings is listed once. That
// book is in the address too (`?view=publications&open=<id>`), replaced rather than added to the
// history, so a link opens the shelf with it down and Back still leaves the shelf. How the index was being browsed is kept with its history entry, so coming back
// from a book finds the index as it was left. The page follows the site's light or dark theme
// throughout; the covers keep their own printed colours in both.

import { datesInText, formatDate } from '../site/dates.js'
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { writeHistory } from '../site/browserHistory.js'
import { NavigationContext, SiteLink, useNavigate } from '../site/navigation.jsx'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { readAddressText, SEARCH_KEY, writeAddressText } from '../site/useAddressText.js'
import { useSiteTheme } from '../site/useTheme.js'
import { holdScroll } from '../site/holdScroll.js'
import { Disclosure } from '../site/Disclosure.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { Select } from '../site/ui/Select.jsx'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools } from '../site/ui/Directory.jsx'
import { TabList } from '../site/ui/TabList.jsx'
import { SearchIcon } from '../site/icons.jsx'
import { Segmented } from '../site/Segmented.jsx'
import {
  BINDINGS, EVIDENCE, GROUPINGS, MEASURE, RELATIONSHIPS, SORTS, SURFACES, SURFACE_LABELS,
  bylineOf, facetOptions, groupRecords, matchesFilters, matchesQuery, proportionsOf, seriesMembers, surfaceChoicesOf, surfacesOf, worksOf, wrapRegions
} from './catalogue.js'
import { LISTED, PUBLICATIONS } from './records.js'
import { assetUrl, previewOf } from './assets.js'
import { FlatCover } from './CssBook.jsx'
import { ArtworkDialog, artworkShape, fileName, inspectable } from './Artwork.jsx'
import { canUnfold } from './handbook.js'
import { CoverGrid, CoverGridTools, PARTS } from './CoverGrid.jsx'
import { FullBook } from './FullBook.jsx'
import { printingLabel } from './Printings.jsx'
import { LayoutIcon, Shelf } from './Shelf.jsx'
import './publications.css'

const BookStage = lazy(() => import('./BookStage.jsx'))
const loadStage = () => import('./BookStage.jsx').catch(() => {})

const PARAM = 'publication'
const OPEN = 'open'
const COPIES = 'printings'
const DESCRIPTION = 'Books, handbooks and reports issued by or about the Province, with their covers, spines and backs in 3D'
const KIND_LABELS = { Handbook: 'Handbooks', 'Annual report': 'Annual reports', Brochure: 'Brochures' }
const kindId = (kind) => kind ? encodeURIComponent(kind) : 'all'
const LAYOUTS = ['shelf', 'covers', 'grid'].map((value) => {
  const name = value[0].toUpperCase() + value.slice(1)
  return { value, title: name, ariaLabel: name, label: <><LayoutIcon layout={value} /><span>{name}</span></> }
})
const BROWSE_DEFAULTS = { layout: 'shelf', part: 'front', printings: 'one', query: '', filters: {}, sort: 'series', grouping: 'series', facing: {} }

const readPlace = () => {
  const id = new URLSearchParams(globalThis.location?.search ?? '').get(PARAM)
  return PUBLICATIONS[id] ? id : null
}
/** The book taken down on the shelf, if the address names one. */
const readOpen = () => {
  const id = new URLSearchParams(globalThis.location?.search ?? '').get(OPEN)
  return PUBLICATIONS[id] ? id : null
}
// A shared selection opens on a shelf. Back also restores the cover orientation.
const readBrowse = () => {
  const saved = globalThis.history?.state?.publicationsIndex
  const browse = { ...BROWSE_DEFAULTS, ...saved, query: readAddressText() }
  const part = readAddressText('part')
  if (PARTS.some(option => option.value === part)) {
    browse.layout = 'grid'
    browse.part = part
    browse.printings = readAddressText(COPIES) === 'all' ? 'all' : 'one'
  }
  if (readOpen() && browse.layout === 'grid') browse.layout = 'shelf'
  return browse
}

/** The grid's part and printings, in the address while the grid is showing. */
const writeGrid = (url, browse) => {
  url.searchParams.delete('part')
  url.searchParams.delete(COPIES)
  if (browse?.layout !== 'grid') return
  url.searchParams.set('part', browse.part)
  if (browse.printings === 'all') url.searchParams.set(COPIES, 'all')
}

const kindOf = (record) => record.kind === 'Handbook' && record.series?.number ? 'Handbook ' + record.series.number : record.kind
const kindLine = (record) => [kindOf(record), BINDINGS[record.binding]?.label, formatDate(record.when)].filter(Boolean).join(' · ')
const ratio = (value) => value.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')
const plural = (n, noun = 'publication') => `${n} ${noun}${n === 1 ? '' : 's'}`
const linkTo = (id) => ({ view: 'publications', [PARAM]: id })
/** A series member in its series' list: its number where the title doesn't already carry it (a handbook's, not a report's year). */
const memberLabel = (member) => {
  const number = member.series?.number
  const prefix = number && !member.title.includes(String(number)) ? `No. ${number} · ` : ''
  return `${prefix}${member.title}`
}

export const PublicationsView = () => {
  const [id, setId] = useState(readPlace)
  const [browse, setBrowse] = useState(readBrowse)
  const [openId, setOpenId] = useState(readOpen)
  const parentNavigate = useNavigate()

  // Taking a book down or putting it back changes the address in place: no history entry.
  const openOnShelf = useCallback((next) => {
    setOpenId(next)
    const url = new URL(globalThis.location.href)
    if (next) url.searchParams.set(OPEN, next)
    else url.searchParams.delete(OPEN)
    writeHistory(url, { replace: true })
  }, [])

  // How the index is being browsed lives with this history entry; its search is in the address too.
  const changeBrowse = useCallback((patch) => {
    if ('query' in patch) writeAddressText(patch.query)
    setBrowse((before) => {
      const next = { ...before, ...patch }
      const state = { ...(globalThis.history?.state ?? {}), publicationsIndex: next }
      const url = new URL(globalThis.location.href)
      writeGrid(url, next)
      writeHistory(url, { state, replace: true })
      return next
    })
  }, [])

  const go = useCallback((next) => {
    setId(next)
    const url = new URL(globalThis.location.href)
    url.searchParams.set('view', 'publications')
    if (next) url.searchParams.set(PARAM, next)
    else url.searchParams.delete(PARAM)
    url.searchParams.delete(OPEN)
    writeGrid(url, next ? null : browse)
    url.searchParams.delete(SEARCH_KEY)
    if (!next) {
      if (browse.query) url.searchParams.set(SEARCH_KEY, browse.query)
    }
    setOpenId(null)
    writeHistory(url)
    globalThis.scrollTo?.({ top: 0 })
  }, [browse])

  // Links to this view land here; links elsewhere go to the App.
  const navigate = useCallback((params) => {
    if (params.view === 'publications') go(PUBLICATIONS[params[PARAM]] ? params[PARAM] : null)
    else parentNavigate?.(params)
  }, [go, parentNavigate])

  const record = id ? PUBLICATIONS[id] : null
  const missing = !record && Boolean(readAddressText(PARAM))
  usePageTitle(record?.title ?? PUBLICATIONS[openId]?.title ?? (missing && 'Publication not found'),
    record ? `${record.title}${record.blurb ? `: ${record.blurb}` : ''}` : `${DESCRIPTION}.`)

  return (
    <NavigationContext.Provider value={navigate}>
      {missing && <RecordNotFound noun="Publication" />}
      {record
        ? <PublicationPage key={record.id} record={record} />
        : <PublicationIndex browse={browse} onBrowse={changeBrowse} openId={openId} onOpen={openOnShelf} />}
    </NavigationContext.Provider>
  )
}

const PublicationIndex = ({ browse, onBrowse, openId, onOpen }) => {
  const tools = useRef(null)
  const { layout, query, filters, sort, grouping, facing } = browse
  const [expanded, setExpanded] = useState(false)
  const facets = useMemo(() => facetOptions(LISTED), [])
  const kinds = facets.find(({ key }) => key === 'kind')?.values ?? []
  const ordered = [...new Set([...Object.keys(KIND_LABELS), ...kinds])].filter(value => kinds.includes(value))
  const { kind, ...otherFilters } = filters
  const filtered = LISTED.filter((record) => matchesQuery(record, query) && matchesFilters(record, otherFilters))
  const found = filtered.filter((record) => !kind || kind === record.kind)
  // A book held in several printings is listed once. Only the grid can lay every printing out.
  const separate = layout === 'grid' && browse.printings === 'all'
  const gather = (records) => separate ? records.map((record) => ({ lead: record, printings: [record] })) : worksOf(records)
  const works = gather(found)
  if (layout === 'grid') {
    const { compare } = SORTS[sort] ?? SORTS.date
    works.sort((a, b) => compare(a.lead, b.lead))
  }
  const active = Object.values(otherFilters).filter(Boolean).length
  const narrowed = Boolean(query.trim() || kind || active)
  const selected = kindId(kind)
  const tabs = [null, ...ordered].map((value) => {
    const count = gather(value ? filtered.filter((record) => record.kind === value) : filtered).length
    const label = value ? KIND_LABELS[value] ?? value : 'All'
    return { id: kindId(value), label: <>{label}<sup>{count}</sup></> }
  })

  // Keep the book open between spine and cover views, unless a filter has removed it.
  const shown = layout !== 'grid' && found.some((record) => record.id === openId)
  useEffect(() => { if (openId && !shown) onOpen(null) }, [openId, shown, onOpen])
  const change = (patch) => {
    holdScroll(tools.current)
    onBrowse(patch)
  }
  const clear = () => change({ query: '', filters: {} })

  return (
    <section className="pubs" aria-label="Publications">
      <DirectoryTools label="Find publications" className="pubs__tools" ref={tools}>
        <h2>Publications</h2>
        <Segmented compact ariaLabel="Layout" options={LAYOUTS} value={layout} onChange={(value) => change({ layout: value, facing: {} })} />
        <div className="pubs__browse">
          <TabList label="Publication kind" idPrefix="pub-kind" tabs={tabs}
            selected={selected} onChange={(id) => change({ filters: { ...filters, kind: kinds.find((value) => kindId(value) === id) ?? null } })} />
          <div className="pubs__find">
            <SearchIcon />
            <DirectorySearch label="Search the publications" placeholder="Title, author or number" value={query} onChange={(value) => onBrowse({ query: value })} />
          </div>
          <button type="button" className="pubs__filters" aria-controls="pub-filters" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M2 6h3m4 0h9M2 14h9m4 0h3" /><circle cx="7" cy="6" r="2" /><circle cx="13" cy="14" r="2" />
            </svg>
            Filters{active > 0 && <span>{active}</span>}
          </button>
        </div>
        <div id="pub-filters" className="pubs__options" hidden={!expanded}>
          {facets.filter(({ key }) => key !== 'kind').map(({ key, label, values }) => (
            <DirectoryFilter key={key} label={label} keepPlace value={filters[key] ?? ''} onChange={(value) => change({ filters: { ...filters, [key]: value || null } })}>
              <option value="">All</option>
              {values.map((value) => <option key={value} value={value}>{value}</option>)}
            </DirectoryFilter>
          ))}
          {layout === 'grid'
            ? <DirectoryFilter label="Sort" keepPlace value={sort} onChange={(value) => change({ sort: value })}>
                {Object.entries(SORTS).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
              </DirectoryFilter>
            : <DirectoryFilter label="Shelve by" keepPlace value={grouping} onChange={(value) => change({ grouping: value, facing: {} })}>
                {Object.entries(GROUPINGS).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
              </DirectoryFilter>}
        </div>
      </DirectoryTools>
      <div role="tabpanel" id={`pub-kind-panel-${selected}`} aria-labelledby={`pub-kind-tab-${selected}`}>
        {narrowed && <DirectoryStatus count={`${works.length} of ${plural(gather(LISTED).length, separate ? 'printing' : 'publication')}`} onClear={clear} />}
        {layout === 'grid' && <CoverGridTools records={found} part={browse.part} printings={browse.printings} onChange={change} />}
        {!found.length
          ? <div className="pubs__panel"><p className="pubs__none">No publication matches.</p></div>
          : layout === 'grid'
            ? browse.part === 'front' ? <Covers works={works} /> : <CoverGrid works={works} part={browse.part} linkTo={linkTo} />
            : <Shelves works={works} grouping={grouping} covers={layout === 'covers'} openId={openId} onOpen={onOpen}
                facing={facing} onFace={(id, face) => onBrowse({ facing: { ...facing, [id]: face } })} />}
      </div>
    </section>
  )
}

const Covers = ({ works }) => (
  <div className="pubs__panel">
    <div className="pubs__grid">
      {works.map(({ lead: record, printings }) => (
        <SiteLink key={record.id} to={linkTo(record.id)} className="pubs__card" onPointerEnter={loadStage} onFocus={loadStage}>
          <span className="pubs__thumb"><FlatCover record={record} surfaces={surfacesOf(record)} /></span>
          <span className="pubs__card-text">
            <span className="pubs__title">{record.title}{record.edition && printings.length === 1 ? <span className="pubs__edition"> · {datesInText(record.edition)}</span> : null}</span>
            {record.authors.length > 0 ? <span className="pubs__issuer">{bylineOf(record)}</span> :
              record.issuers[0] && !record.title.includes(record.issuers[0].name) && <span className="pubs__issuer">{record.issuers[0].name}</span>}
            <span className="pubs__dated">{(printings.length > 1
              ? [kindOf(record), plural(printings.length, 'printing')]
              : [record.artworkCode ?? kindOf(record), formatDate(record.when)]).filter(Boolean).join(' · ')}</span>
          </span>
        </SiteLink>
      ))}
    </div>
  </div>
)

const Shelves = ({ works, grouping, covers, openId, onOpen, facing, onFace }) => {
  const groups = groupRecords(works.map(({ lead }) => lead), grouping)
  const byLead = new Map(works.map((work) => [work.lead, work.printings]))
  const printingsOf = (lead) => byLead.get(lead)
  // When a book goes back, the reader's place returns to its spine.
  const putBack = useRef(null)
  const take = (id) => {
    if (!id) putBack.current = works.find(({ printings }) => printings.some((record) => record.id === openId))?.lead.id
    onOpen(id)
  }
  useEffect(() => {
    if (openId || !putBack.current) return
    globalThis.document?.querySelector(`[data-book="${putBack.current}"]`)?.focus({ preventScroll: true })
    putBack.current = null
  }, [openId])
  return (
    <div className="pubs__shelves">
      {groups.map((group) => (
        <Shelf key={group.id} group={group} covers={covers} openId={openId} onOpen={take}
          face={facing[group.id]} onFace={onFace} kindLine={kindLine} printingsOf={printingsOf} />
      ))}
      <div className="pubs__shelf-info">
        <InfoDialog title="How the shelf works" label="How the shelf works">
          <p>Swipe or drag a row to browse. Select a book to see its cover and details, and select it again to see it full screen. Use the arrow keys to move between books. Escape puts it back.</p>
          <p>A handbook printed more than once stands on the shelf once. Take it down to switch between its printings.</p>
          <p>Search for HB11 to see the covers of Handbook 11. Use the artwork code HB11B to find the April 1960 copy with a handwritten title on its spine.</p>
          <p>Search for HB and choose Grid to compare fronts, spines, backs and full covers. Every printing lays them all out side by side. Filters can separate documented sides from inferred designs. Plain and inferred spines have browsing labels on the shelf. Open the book for the drawings, sources and estimates.</p>
        </InfoDialog>
      </div>
    </div>
  )
}

const Evidence = ({ value }) => <span className={`pub-evidence pub-evidence--${value}`}>{EVIDENCE[value]}</span>
const extensionOf = (file) => file.split('.').at(-1).toUpperCase()

const PublicationPage = ({ record }) => {
  const theme = useSiteTheme()
  const [selectedArtwork, setSelectedArtwork] = useState({})
  const [inspect, setInspect] = useState(null)
  const [full, setFull] = useState(false)
  const surfaces = useMemo(() => surfacesOf(record, selectedArtwork), [record, selectedArtwork])
  const p = proportionsOf(record)
  const wrap = assetUrl(record, record.wrap?.file)
  const series = seriesMembers(record, LISTED)
  // The steps and the series list go book by book; this book's other printings have their own list.
  const seriesWorks = worksOf(series)
  const inSeries = seriesWorks.length > 1
  const sequence = inSeries ? seriesWorks : worksOf(LISTED)
  const at = sequence.findIndex(({ printings }) => printings.includes(record))
  const printings = sequence[at]?.printings ?? [record]
  const otherCopies = printings.filter(other => other !== record)
  const previous = sequence[at - 1]?.lead
  const next = at >= 0 ? sequence[at + 1]?.lead : null
  const available = SURFACES.filter(name => inspectable(record, surfaces[name]))
  const binding = BINDINGS[record.binding]
  return (
    <article className="pub" aria-labelledby="pub-title">
      <nav className="pub__crumb" aria-label="Publications">
        <SiteLink to={{ view: 'publications' }} className="pub__back"><span aria-hidden="true">←</span> All publications</SiteLink>
        {at >= 0 && sequence.length > 1 && (
          <span className="pub__steps">
            {previous
              ? <SiteLink to={linkTo(previous.id)} className="pub__step" title={previous.title} aria-label={`Previous: ${previous.title}`}>‹</SiteLink>
              : <span className="pub__step" aria-hidden="true">‹</span>}
            <span className="pub__step-at">{inSeries ? 'Series · ' : ''}{at + 1} / {sequence.length}</span>
            {next
              ? <SiteLink to={linkTo(next.id)} className="pub__step" title={next.title} aria-label={`Next: ${next.title}`}>›</SiteLink>
              : <span className="pub__step" aria-hidden="true">›</span>}
          </span>
        )}
      </nav>
      <div className="pub__layout">
        <div className="pub__stage">
          <Suspense fallback={<div className="pub-stage"><div className="pub-stage__frame"><p className="pub-stage__status" role="status">Loading the 3D view…</p></div></div>}>
            <BookStage record={record} surfaces={surfaces} theme={theme.name} onExpand={() => setFull(true)} />
          </Suspense>
          <div className="pub__stage-links" role="group" aria-label="Inspect artwork">
            <button type="button" aria-haspopup="dialog" onClick={() => setFull(true)}>Full screen</button>
            {canUnfold(record, surfaces) && <button type="button" aria-haspopup="dialog" onClick={() => setInspect('binding')}>Full cover</button>}
            {available.map(name => <button type="button" key={name} aria-haspopup="dialog" onClick={() => setInspect(name)}>View {SURFACE_LABELS[name].toLowerCase()}</button>)}
          </div>
          {binding && !binding.built && (
            <p className="pub__model-note">{record.binding === 'unknown'
              ? 'Binding unknown. The model uses a plain page block.'
              : `The model shows a plain page block for this ${binding.label.toLowerCase()}.`}</p>
          )}
        </div>
        <div className="pub__info">
          <header className="pub__head">
            <p className="pub__eyebrow">{[kindOf(record), formatDate(record.when)].filter(Boolean).join(' · ')}</p>
            <h2 id="pub-title">{record.title}</h2>
            {(record.subtitle || record.edition) && <p className="pub__subtitle">{[record.subtitle, datesInText(record.edition)].filter(Boolean).join(' · ')}</p>}
            {record.blurb && <p className="pub__lede">{datesInText(record.blurb)}</p>}
          </header>

          {otherCopies.length > 0 && (
            <nav className="pub__copies" aria-label={'Other covers of No. ' + record.series.number}>
              <h3>Other covers of No. {record.series.number}</h3>
              <div>
                {otherCopies.map(other => (
                  <SiteLink key={other.id} to={linkTo(other.id)}>
                    <FlatCover record={other} surfaces={surfacesOf(other)} />
                    <span>{printingLabel(other)}</span>
                  </SiteLink>
                ))}
              </div>
            </nav>
          )}
          <dl className="pub__facts">
            {record.authors.length > 0 && <div><dt>{record.authors.length === 1 ? 'Author' : 'Authors'}</dt><dd>{bylineOf(record)}</dd></div>}
            {record.issuers.length > 0 && (
              <div>
                <dt>Issued by</dt>
                <dd>
                  <ul className="pub__issuers">
                    {record.issuers.map((issuer) => (
                      <li key={issuer.name}>
                        <span className="pub__relationship">{RELATIONSHIPS[issuer.relationship]}</span>{' '}
                        {issuer.node ? <SiteLink to={{ view: 'government', node: issuer.node }}>{issuer.name}</SiteLink> : issuer.name}
                        {issuer.evidence && <span className="pub__small">{issuer.evidence}</span>}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
            {record.series && (
              <div>
                <dt>Series</dt>
                <dd>{record.series.title}{record.series.number ? `, no. ${record.series.number}` : ''}</dd>
              </div>
            )}
            {record.artworkCode && (
              <div>
                <dt>Artwork code</dt>
                <dd>{record.artworkCode}<span className="pub__small">Identifies this copy in the vector collection.</span></dd>
              </div>
            )}
            {record.when && (
              <div>
                <dt>Date</dt>
                <dd>{formatDate(record.when)}{record.dateNote && <span className="pub__small">{datesInText(record.dateNote)}</span>}</dd>
              </div>
            )}
            {record.pageCount && <div><dt>Pages</dt><dd>{record.pageCount}</dd></div>}
            <div>
              <dt>Binding</dt>
              <dd>{binding?.label ?? 'Not recorded'}{binding && <span className="pub__small">{datesInText(binding.detail)}</span>}</dd>
            </div>
            <div>
              <dt>Size</dt>
              <dd>
                {record.size.unit === 'mm'
                  ? `${record.size.width} × ${record.size.height} mm, ${record.size.thickness} mm thick`
                  : `${ratio(p.width)} wide × 1 high × ${ratio(p.thickness)} thick`}
                <span className="pub__small">{MEASURE[record.size.measure]}.{record.size.note ? ` ${record.size.note}` : ''}</span>
              </dd>
            </div>
            {record.distribution && <div><dt>Distribution</dt><dd>{record.distribution}</dd></div>}
          </dl>

          <section className="pub__section" aria-labelledby="pub-surfaces">
            <h3 id="pub-surfaces">Covers</h3>
            <ul className="pub__surfaces">
              {SURFACES.map((name) => {
                const surface = surfaces[name]
                const model = surface.modelCode && series.find(other => other.artworkCode === surface.modelCode)
                const choices = surfaceChoicesOf(record, name)
                const preview = previewOf(record, name, surface)
                const original = surface.from === 'file' ? assetUrl(record, surface.file) : null
                const canInspect = available.includes(name)
                const Thumb = canInspect ? 'button' : 'span'
                const wide = name === 'spine' && (canInspect || (preview && !preview.cropped && surface.orientation === 'horizontal'))
                const rotate = wide && (surface.orientation !== 'horizontal' || (surface.crop && preview.cropped))
                const shape = name === 'spine' ? [record.size.thickness, record.size.height] : [record.size.width, record.size.height]
                // A face cut from a flattened wrap is shown as its slice of it.
                const part = surface.from === 'wrap' && !preview?.cropped ? wrapRegions(record)[name] : null
                return (
                  <li key={name} className={`pub__surface${wide ? ' pub__surface--wide' : ''}`}>
                    <Thumb
                      {...(canInspect ? { type: 'button', 'aria-haspopup': 'dialog', 'aria-label': 'Enlarge ' + SURFACE_LABELS[name].toLowerCase(), onClick: () => setInspect(name) } : {})}
                      className={`pub__surface-thumb${preview ? '' : ' pub__surface-thumb--none'}${name === 'spine' && !wide ? ' pub__surface-thumb--upright' : ''}`}
                      style={{
                        ...(wide ? artworkShape(record, name, rotate) : { aspectRatio: `${shape[0]} / ${shape[1]}` }),
                        ...(part && preview ? { backgroundImage: `url("${preview.url}")`, backgroundSize: `${100 / part.w}% 100%`, backgroundPosition: `${part.w < 1 ? (part.x / (1 - part.w)) * 100 : 0}% 0`, backgroundRepeat: 'no-repeat' } : {})
                      }}
                    >
                      {preview && !part && <img src={preview.url} alt="" loading="lazy" decoding="async" data-rotate={rotate || undefined} />}
                    </Thumb>
                    <span className="pub__surface-text">
                      <span className="pub__surface-name">{SURFACE_LABELS[name]} <Evidence value={surface.evidence} /></span>
                      {choices.length > 1 && (
                        <span className="pub__artwork-choice">
                          <Select
                            aria-label={`${SURFACE_LABELS[name]} artwork`}
                            value={surface.variantId ?? 'default'}
                            onChange={(value) => setSelectedArtwork((before) => ({ ...before, [name]: value }))}
                            options={choices.map(({ id, label }) => ({ value: id, label }))}
                            keepPlace
                          />
                        </span>
                      )}
                      {surface.note && <span className="pub__small">{datesInText(surface.note)}</span>}
                      {model && <SiteLink to={linkTo(model.id)} className="pub__download">Compare with {model.artworkCode} · {model.title}</SiteLink>}
                      {original && <span className="pub__art-actions">
                        {canInspect && <button type="button" className="pub__download" onClick={() => setInspect(name)} aria-haspopup="dialog">Enlarge</button>}
                        <a className="pub__download" href={original} download={fileName(record, name, surface)}>Download {extensionOf(surface.file)}</a>
                      </span>}
                      {(surface.downloads ?? []).map((item) => {
                        const url = assetUrl(record, item.file)
                        return url ? <a key={item.file} className="pub__download" href={url} download={`${record.id}-${item.file}`}>{item.label}</a> : null
                      })}
                    </span>
                  </li>
                )
              })}
            </ul>
            {wrap && (
              <p className="pub__wrap">
                <a className="pub__download" href={wrap} download={`${record.id}-wrap.${record.wrap.file.split('.').at(-1)}`}>Download the flattened cover ({extensionOf(record.wrap.file)})</a>
                {record.wrap.note && <span className="pub__small"> {datesInText(record.wrap.note)}</span>}
              </p>
            )}
          </section>

          {record.notes.length > 0 && (
            <section className="pub__section" aria-labelledby="pub-notes">
              <h3 id="pub-notes">Notes</h3>
              <ul className="pub__notes">{record.notes.map((note) => <li key={note}>{note}</li>)}</ul>
            </section>
          )}

          {record.sources.length > 0 && (
            <section className="pub__section" aria-labelledby="pub-sources">
              <h3 id="pub-sources">Sources</h3>
              <ul className="pub__links">
                {record.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label}</a></li>)}
              </ul>
            </section>
          )}

          {inSeries && (
            <Disclosure className="pub__section" summary={`In this series (${seriesWorks.length})`} defaultOpen={seriesWorks.length <= 8}>
              <ol className="pub__series">
                {seriesWorks.map(({ lead: member, printings: copies }) => (
                  <li key={member.id}>
                    {copies === printings
                      ? <span aria-current="page">{memberLabel(member)}</span>
                      : <SiteLink to={linkTo(member.id)}>{memberLabel(member)}</SiteLink>}
                    {(copies.length > 1 || member.when) && <span className="pub__small">{copies.length > 1 ? plural(copies.length, 'printing') : formatDate(member.when)}</span>}
                  </li>
                ))}
              </ol>
            </Disclosure>
          )}

          {record.related.length > 0 && (
            <section className="pub__section" aria-labelledby="pub-related">
              <h3 id="pub-related">Related</h3>
              <ul className="pub__links">
                {record.related.map((link) => <li key={link.label}><SiteLink to={link.to}>{link.label}</SiteLink></li>)}
              </ul>
            </section>
          )}
        </div>
      </div>
      {full && <FullBook record={record} surfaces={surfaces} printings={printings} onClose={() => setFull(false)} />}
      {inspect && <ArtworkDialog record={record} initial={inspect} surfaces={surfaces} onClose={() => setInspect(null)} />}
    </article>
  )
}
