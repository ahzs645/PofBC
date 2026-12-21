// The publications: books, handbooks and reports connected with the Province, as the objects they
// are. The index shows them two ways, their covers in a grid or their spines on shelves, and can
// be searched, narrowed (by kind, issuer, decade, binding: each offered once the collection holds
// two or more of its values), sorted, and shelved by decade, series or issuer. One opens on its own
// page: the book in 3D, turned to any side, beside its record, with the way to the books either
// side of it and to the rest of its series.
//
// The open book is kept in the address (`?view=publications&publication=wilderness-survival`), so
// a link opens it. On the shelf a book can also be taken down where it stands (Lectern.jsx): it
// comes forward, its cover opens and closes, and it goes back, without leaving the shelf. That
// book is in the address too (`?view=publications&open=<id>`), replaced rather than added to the
// history, so a link opens the shelf with it down and Back still leaves the shelf. How the index was being browsed is kept with its history entry, so coming back
// from a book finds the index as it was left. The page follows the site's light or dark theme
// throughout; the covers keep their own printed colours in both.

import { datesInText } from '../site/dates.js'
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { writeHistory } from '../site/browserHistory.js'
import { NavigationContext, SiteLink, useNavigate } from '../site/navigation.jsx'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { readAddressText, SEARCH_KEY, writeAddressText } from '../site/useAddressText.js'
import { useSiteTheme } from '../site/useTheme.js'
import { holdScroll } from '../site/holdScroll.js'
import { Select } from '../site/ui/Select.jsx'
import {
  BINDINGS, EVIDENCE, GROUPINGS, MEASURE, RELATIONSHIPS, SORTS, SURFACES, SURFACE_LABELS,
  facetOptions, groupRecords, matchesFilters, matchesQuery, proportionsOf, seriesMembers, surfaceChoicesOf, surfacesOf, wrapRegions
} from './catalogue.js'
import { LISTED, PUBLICATIONS } from './records.js'
import { assetUrl, previewOf } from './assets.js'
import { CssBook, FlatCover } from './CssBook.jsx'
import { Lectern } from './Lectern.jsx'
import '../posters/shelfTools.css'
import './publications.css'

const BookStage = lazy(() => import('./BookStage.jsx'))
const loadStage = () => import('./BookStage.jsx').catch(() => {})

const PARAM = 'publication'
const OPEN = 'open'
const DESCRIPTION = 'Books, handbooks and reports issued by or about the Province, with their covers, spines and backs in 3D'
const LAYOUTS = [
  { value: 'covers', label: 'Covers' },
  { value: 'shelf', label: 'Shelf' }
]
const BROWSE_DEFAULTS = { layout: 'covers', query: '', filters: {}, sort: 'date', grouping: 'decade' }

const readPlace = () => {
  const id = new URLSearchParams(globalThis.location?.search ?? '').get(PARAM)
  return PUBLICATIONS[id] ? id : null
}
/** The book taken down on the shelf, if the address names one. */
const readOpen = () => {
  const id = new URLSearchParams(globalThis.location?.search ?? '').get(OPEN)
  return PUBLICATIONS[id] ? id : null
}
// A link to a book taken down opens the shelf, whatever layout was last used.
const readBrowse = () => ({ ...BROWSE_DEFAULTS, ...(globalThis.history?.state?.publicationsIndex ?? {}), query: readAddressText(), ...(readOpen() ? { layout: 'shelf' } : {}) })

const kindLine = (record) => [record.kind, BINDINGS[record.binding]?.label, record.when].filter(Boolean).join(' · ')
const ratio = (value) => value.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')
const plural = (n) => `${n} ${n === 1 ? 'publication' : 'publications'}`
const linkTo = (id) => ({ view: 'publications', [PARAM]: id })
/** A series member in its series' list: its number where the title doesn't already carry it (a handbook's, not a report's year). */
const memberLabel = (member) => {
  const number = member.series?.number
  const prefix = number && !member.title.includes(String(number)) ? `No. ${number} · ` : ''
  return `${prefix}${member.title}${member.edition ? ` · ${member.edition}` : ''}`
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
      globalThis.history?.replaceState?.(state, '', globalThis.location.href)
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
    url.searchParams.delete(SEARCH_KEY)
    setOpenId(null)
    writeHistory(url)
    globalThis.scrollTo?.({ top: 0 })
  }, [])

  // Links to this view land here; links elsewhere go to the App.
  const navigate = useCallback((params) => {
    if (params.view === 'publications') go(PUBLICATIONS[params[PARAM]] ? params[PARAM] : null)
    else parentNavigate?.(params)
  }, [go, parentNavigate])

  const record = id ? PUBLICATIONS[id] : null
  const missing = !record && Boolean(readAddressText(PARAM))
  usePageTitle(record?.title ?? (missing && 'Publication not found'),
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
  const { layout, query, filters, sort, grouping } = browse
  const facets = useMemo(() => facetOptions(LISTED), [])
  const found = useMemo(() => LISTED
    .filter((record) => matchesQuery(record, query) && matchesFilters(record, filters))
    .sort(SORTS[sort]?.compare ?? SORTS.date.compare), [query, filters, sort])
  const narrowed = Boolean(query.trim()) || Object.values(filters).some(Boolean)
  // A book taken down goes back when the shelf stops showing it (another layout, or a search that leaves it out).
  const shown = layout === 'shelf' && found.some((record) => record.id === openId)
  useEffect(() => { if (openId && !shown) onOpen(null) }, [openId, shown, onOpen])
  // Changing how the index is laid out redraws everything under the toolbar; the toolbar stays put.
  const change = (patch) => {
    holdScroll(tools.current)
    onBrowse(patch)
  }
  const clear = () => change({ query: '', filters: {} })

  return (
    <section className="pubs" aria-label="Publications">
      <div className="shelf-tools" role="group" aria-label="Browse the publications" ref={tools}>
        <div className="shelf-tools__toggle" role="group" aria-label="Layout">
          {LAYOUTS.map(({ value, label }) => (
            <button key={value} type="button" aria-pressed={layout === value} onClick={() => change({ layout: value })}>{label}</button>
          ))}
        </div>
        <input
          type="search"
          className="shelf-tools__search"
          aria-label="Search the publications"
          placeholder="Title, issuer, series, year…"
          value={query}
          onChange={(event) => onBrowse({ query: event.target.value })}
        />
        {facets.map(({ key, label, values }) => (
          <label key={key} className="shelf-tools__filter">
            <span>{label}</span>
            <Select keepPlace value={filters[key] ?? ''} onChange={(value) => change({ filters: { ...filters, [key]: value || null } })}>
              <option value="">All</option>
              {values.map((value) => <option key={value} value={value}>{value}</option>)}
            </Select>
          </label>
        ))}
        {layout === 'covers'
          ? (
            <label className="shelf-tools__filter">
              <span>Sort</span>
              <Select keepPlace value={sort} onChange={(value) => change({ sort: value })}>
                {Object.entries(SORTS).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
              </Select>
            </label>
          )
          : (
            <label className="shelf-tools__filter">
              <span>Shelve by</span>
              <Select keepPlace value={grouping} onChange={(value) => change({ grouping: value })}>
                {Object.entries(GROUPINGS).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
              </Select>
            </label>
          )}
        <p className="shelf-tools__count" role="status">
          {narrowed ? `${found.length} of ${plural(LISTED.length)}` : plural(LISTED.length)}
          {narrowed && <> · <button type="button" className="shelf-tools__clear" onClick={clear}>Clear</button></>}
        </p>
      </div>
      {!found.length
        ? <div className="pubs__panel"><p className="pubs__none">No publication matches. <button type="button" className="shelf-tools__clear" onClick={clear}>Clear the search and filters</button></p></div>
        : layout === 'shelf' ? <Shelves records={found} grouping={grouping} openId={openId} onOpen={onOpen} /> : <Covers records={found} />}
    </section>
  )
}

const Covers = ({ records }) => (
  <div className="pubs__panel">
    <div className="pubs__grid">
      {records.map((record) => (
        <SiteLink key={record.id} to={linkTo(record.id)} className="pubs__card" onPointerEnter={loadStage} onFocus={loadStage}>
          <span className="pubs__thumb"><FlatCover record={record} surfaces={surfacesOf(record)} /></span>
          <span className="pubs__card-text">
            <span className="pubs__title">{record.title}{record.edition ? <span className="pubs__edition"> · {record.edition}</span> : null}</span>
            {record.issuers[0] && !record.title.includes(record.issuers[0].name) && <span className="pubs__issuer">{record.issuers[0].name}</span>}
            <span className="pubs__dated">{[record.kind, record.when].filter(Boolean).join(' · ')}</span>
          </span>
        </SiteLink>
      ))}
    </div>
  </div>
)

const Shelves = ({ records, grouping, openId, onOpen }) => {
  const groups = groupRecords(records, grouping)
  // When a book goes back, the reader's place returns to its spine.
  const putBack = useRef(null)
  const take = (id) => {
    if (!id) putBack.current = openId
    onOpen(id)
  }
  useEffect(() => {
    if (openId || !putBack.current) return
    globalThis.document?.querySelector(`[data-book="${putBack.current}"]`)?.focus({ preventScroll: true })
    putBack.current = null
  }, [openId])
  return (
    <div className="pubs__panel">
      {groups.map((group) => {
        const at = group.records.findIndex((record) => record.id === openId)
        const down = at >= 0 ? group.records[at] : null
        return (
          <section key={group.id} className="pubs__shelf" data-open={down ? true : undefined} aria-label={group.title}>
            {grouping !== 'none' && (
              <header className="pubs__shelf-head">
                <h3>{group.title}</h3>
                <span>{plural(group.records.length)}</span>
              </header>
            )}
            <div className="pubs__row">
              {group.records.map((record) => (
                <SiteLink
                  key={record.id}
                  to={linkTo(record.id)}
                  className="pubs__book"
                  data-book={record.id}
                  data-out={record.id === openId || undefined}
                  aria-label={`${record.title}, ${kindLine(record)}`}
                  aria-expanded={record.id === openId}
                  onPointerEnter={loadStage}
                  onFocus={loadStage}
                  // A plain click takes the book down here; a click with a modifier still opens its page.
                  onClick={(event) => {
                    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                    event.preventDefault()
                    take(record.id === openId ? null : record.id)
                  }}
                >
                  <CssBook record={record} surfaces={surfacesOf(record)} size="shelf" />
                  <span className="pubs__book-label" aria-hidden="true">{record.title}</span>
                </SiteLink>
              ))}
            </div>
            {down && (
              <Lectern
                record={down}
                surfaces={surfacesOf(down)}
                previous={group.records[at - 1] ?? null}
                next={group.records[at + 1] ?? null}
                kindLine={kindLine(down)}
                onOpen={take}
              />
            )}
          </section>
        )
      })}
      <p className="pubs__shelf-note">Each book stands at its own proportions, and a measured one at its true height. Select a spine to take the book down: open its cover, turn it over, or step along the shelf, then put it back. Its record and 3D view are a link away.</p>
    </div>
  )
}

const Evidence = ({ value }) => <span className={`pub-evidence pub-evidence--${value}`}>{EVIDENCE[value]}</span>
const extensionOf = (file) => file.split('.').at(-1).toUpperCase()

const PublicationPage = ({ record }) => {
  const theme = useSiteTheme()
  const [selectedArtwork, setSelectedArtwork] = useState({})
  const surfaces = useMemo(() => surfacesOf(record, selectedArtwork), [record, selectedArtwork])
  const p = proportionsOf(record)
  const wrap = assetUrl(record, record.wrap?.file)
  const at = LISTED.indexOf(record)
  const previous = at > 0 ? LISTED[at - 1] : null
  const next = at >= 0 && at < LISTED.length - 1 ? LISTED[at + 1] : null
  const series = seriesMembers(record, LISTED)
  const binding = BINDINGS[record.binding]
  return (
    <article className="pub" aria-labelledby="pub-title">
      <nav className="pub__crumb" aria-label="Publications">
        <SiteLink to={{ view: 'publications' }} className="pub__back"><span aria-hidden="true">←</span> All publications</SiteLink>
        {at >= 0 && LISTED.length > 1 && (
          <span className="pub__steps">
            {previous
              ? <SiteLink to={linkTo(previous.id)} className="pub__step" title={previous.title} aria-label={`Previous: ${previous.title}`}>‹</SiteLink>
              : <span className="pub__step" aria-hidden="true">‹</span>}
            <span className="pub__step-at">{at + 1} / {LISTED.length}</span>
            {next
              ? <SiteLink to={linkTo(next.id)} className="pub__step" title={next.title} aria-label={`Next: ${next.title}`}>›</SiteLink>
              : <span className="pub__step" aria-hidden="true">›</span>}
          </span>
        )}
      </nav>
      <div className="pub__layout">
        <div className="pub__stage">
          <Suspense fallback={<div className="pub-stage"><div className="pub-stage__frame"><p className="pub-stage__status" role="status">Loading the 3D view…</p></div></div>}>
            <BookStage record={record} surfaces={surfaces} theme={theme.name} />
          </Suspense>
          {binding && !binding.built && (
            <p className="pub__model-note">{record.binding === 'unknown'
              ? 'The binding is not recorded; the 3D preview uses a plain block.'
              : `The 3D view does not build a ${binding.label.toLowerCase()} yet; it shows the covers on a plain block.`}</p>
          )}
        </div>
        <div className="pub__info">
          <header className="pub__head">
            <p className="pub__eyebrow">{[record.kind, record.when].filter(Boolean).join(' · ')}</p>
            <h2 id="pub-title">{record.title}</h2>
            {(record.subtitle || record.edition) && <p className="pub__subtitle">{[record.subtitle, record.edition].filter(Boolean).join(' · ')}</p>}
            {record.blurb && <p className="pub__lede">{datesInText(record.blurb)}</p>}
          </header>

          <dl className="pub__facts">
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
            {record.when && (
              <div>
                <dt>Date</dt>
                <dd>{datesInText(record.when)}{record.dateNote && <span className="pub__small">{datesInText(record.dateNote)}</span>}</dd>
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

          {series.length > 1 && (
            <section className="pub__section" aria-labelledby="pub-series">
              <h3 id="pub-series">In this series</h3>
              <ol className="pub__series">
                {series.map((member) => (
                  <li key={member.id}>
                    {member === record
                      ? <span aria-current="page">{memberLabel(member)}</span>
                      : <SiteLink to={linkTo(member.id)}>{memberLabel(member)}</SiteLink>}
                    {member.when && <span className="pub__small">{datesInText(member.when)}</span>}
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className="pub__section" aria-labelledby="pub-surfaces">
            <h3 id="pub-surfaces">Covers</h3>
            <ul className="pub__surfaces">
              {SURFACES.map((name) => {
                const surface = surfaces[name]
                const choices = surfaceChoicesOf(record, name)
                const preview = previewOf(record, name, surface)
                const original = surface.from === 'file' ? assetUrl(record, surface.file) : null
                // A spine drawn lying down is shown lying down, where it can be read.
                const wide = name === 'spine' && !preview?.cropped && surface.orientation === 'horizontal'
                const shape = name === 'spine' ? [record.size.thickness, record.size.height] : [record.size.width, record.size.height]
                // A face cut from a flattened wrap is shown as its slice of it.
                const part = surface.from === 'wrap' && !preview?.cropped ? wrapRegions(record)[name] : null
                return (
                  <li key={name} className={`pub__surface${wide ? ' pub__surface--wide' : ''}`}>
                    <span
                      className={`pub__surface-thumb${preview ? '' : ' pub__surface-thumb--none'}${name === 'spine' && !wide ? ' pub__surface-thumb--upright' : ''}`}
                      style={{
                        aspectRatio: wide ? `${shape[1]} / ${shape[0]}` : `${shape[0]} / ${shape[1]}`,
                        ...(part && preview ? { backgroundImage: `url("${preview.url}")`, backgroundSize: `${100 / part.w}% 100%`, backgroundPosition: `${part.w < 1 ? (part.x / (1 - part.w)) * 100 : 0}% 0`, backgroundRepeat: 'no-repeat' } : {})
                      }}
                    >
                      {preview && !part && <img src={preview.url} alt="" loading="lazy" decoding="async" />}
                    </span>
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
                      {original && <a className="pub__download" href={original} download={`${record.id}-${name}.${surface.file.split('.').at(-1)}`}>Download {extensionOf(surface.file)}</a>}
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
    </article>
  )
}
