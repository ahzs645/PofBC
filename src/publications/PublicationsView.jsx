// The publications: books, handbooks and reports connected with the Province, as the objects they
// are. The index shows them two ways, their covers in a grid or their spines on shelves, and can
// be searched, narrowed (by kind, issuer, decade, binding: each offered once the collection holds
// two or more of its values), sorted, and shelved by decade, series or issuer. One opens on its own
// page: the book in 3D, turned to any side, beside its record, with the way to the books either
// side of it and to the rest of its series.
//
// The open book is kept in the address (`?view=publications&publication=wilderness-survival`), so
// a link opens it. How the index was being browsed is kept with its history entry, so coming back
// from a book finds the index as it was left. The page follows the site's light or dark theme
// throughout; the covers keep their own printed colours in both.

import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { writeHistory } from '../site/browserHistory.js'
import { NavigationContext, SiteLink, useNavigate } from '../site/navigation.jsx'
import { documentTitle, setDocumentMeta } from '../site/documentMeta.js'
import { useSiteTheme } from '../site/useTheme.js'
import { holdScroll } from '../site/holdScroll.js'
import { Select } from '../site/ui/Select.jsx'
import {
  BINDINGS, EVIDENCE, GROUPINGS, MEASURE, RELATIONSHIPS, SORTS, SURFACES, SURFACE_LABELS,
  facetOptions, groupRecords, matchesFilters, matchesQuery, proportionsOf, seriesMembers, surfacesOf, wrapRegions
} from './catalogue.js'
import { LISTED, PUBLICATIONS } from './records.js'
import { assetUrl, previewOf } from './assets.js'
import { CssBook, FlatCover } from './CssBook.jsx'
import '../posters/shelfTools.css'
import './publications.css'

const BookStage = lazy(() => import('./BookStage.jsx'))
const loadStage = () => import('./BookStage.jsx').catch(() => {})

const PARAM = 'publication'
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
const readBrowse = () => ({ ...BROWSE_DEFAULTS, ...(globalThis.history?.state?.publicationsIndex ?? {}) })

const kindLine = (record) => [record.kind, BINDINGS[record.binding]?.label, record.when].filter(Boolean).join(' · ')
const ratio = (value) => value.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')
const plural = (n) => `${n} ${n === 1 ? 'publication' : 'publications'}`
const linkTo = (id) => ({ view: 'publications', [PARAM]: id })

export const PublicationsView = () => {
  const [id, setId] = useState(readPlace)
  const [browse, setBrowse] = useState(readBrowse)
  const parentNavigate = useNavigate()

  // How the index is being browsed lives with this history entry, not in the address.
  const changeBrowse = useCallback((patch) => {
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
    writeHistory(url)
    globalThis.scrollTo?.({ top: 0 })
  }, [])

  // Links to this view land here; links elsewhere go to the App.
  const navigate = useCallback((params) => {
    if (params.view === 'publications') go(PUBLICATIONS[params[PARAM]] ? params[PARAM] : null)
    else parentNavigate?.(params)
  }, [go, parentNavigate])

  const record = id ? PUBLICATIONS[id] : null
  useEffect(() => {
    setDocumentMeta({
      title: documentTitle(record?.title, 'Publications'),
      description: record ? `${record.title}${record.blurb ? `: ${record.blurb}` : ''}` : `${DESCRIPTION}.`
    })
  }, [record])

  return (
    <NavigationContext.Provider value={navigate}>
      {record
        ? <PublicationPage key={record.id} record={record} />
        : <PublicationIndex browse={browse} onBrowse={changeBrowse} />}
    </NavigationContext.Provider>
  )
}

const PublicationIndex = ({ browse, onBrowse }) => {
  const tools = useRef(null)
  const { layout, query, filters, sort, grouping } = browse
  const facets = useMemo(() => facetOptions(LISTED), [])
  const found = useMemo(() => LISTED
    .filter((record) => matchesQuery(record, query) && matchesFilters(record, filters))
    .sort(SORTS[sort]?.compare ?? SORTS.date.compare), [query, filters, sort])
  const narrowed = Boolean(query.trim()) || Object.values(filters).some(Boolean)
  // Changing how the index is laid out redraws everything under the toolbar; the toolbar stays put.
  const change = (patch) => {
    holdScroll(tools.current)
    onBrowse(patch)
  }
  const clear = () => change({ query: '', filters: {} })

  return (
    <section className="pubs" aria-label="Publications">
      <div className="pubs__intro">
        <h2>Publications</h2>
        <p>Books, handbooks and reports issued by or about the Province, kept as the objects they are: each at its own proportions, with its front, spine and back. Open one to turn it over in 3D.</p>
      </div>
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
        : layout === 'shelf' ? <Shelves records={found} grouping={grouping} /> : <Covers records={found} />}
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
            {record.issuers[0] && <span className="pubs__issuer">{record.issuers[0].name}</span>}
            <span className="pubs__dated">{kindLine(record)}</span>
          </span>
        </SiteLink>
      ))}
    </div>
  </div>
)

const Shelves = ({ records, grouping }) => {
  const groups = groupRecords(records, grouping)
  return (
    <div className="pubs__panel">
      {groups.map((group) => (
        <section key={group.id} className="pubs__shelf" aria-label={group.title}>
          {grouping !== 'none' && (
            <header className="pubs__shelf-head">
              <h3>{group.title}</h3>
              <span>{plural(group.records.length)}</span>
            </header>
          )}
          <div className="pubs__row">
            {group.records.map((record) => (
              <SiteLink key={record.id} to={linkTo(record.id)} className="pubs__book" aria-label={`${record.title}, ${kindLine(record)}`} onPointerEnter={loadStage} onFocus={loadStage}>
                <CssBook record={record} surfaces={surfacesOf(record)} size="shelf" />
                <span className="pubs__book-label" aria-hidden="true">{record.title}</span>
              </SiteLink>
            ))}
          </div>
        </section>
      ))}
      <p className="pubs__shelf-note">Each book stands at its own proportions, and a measured one at its true height. Point at a spine to draw it out; select it to open it.</p>
    </div>
  )
}

const Evidence = ({ value }) => <span className={`pub-evidence pub-evidence--${value}`}>{EVIDENCE[value]}</span>
const extensionOf = (file) => file.split('.').at(-1).toUpperCase()

const PublicationPage = ({ record }) => {
  const theme = useSiteTheme()
  const surfaces = useMemo(() => surfacesOf(record), [record])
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
            <p className="pub__model-note">The 3D view does not build a {binding.label.toLowerCase()} yet; it shows the covers on a plain block.</p>
          )}
        </div>
        <div className="pub__info">
          <header className="pub__head">
            <p className="pub__eyebrow">{[record.kind, record.when].filter(Boolean).join(' · ')}</p>
            <h2 id="pub-title">{record.title}</h2>
            {(record.subtitle || record.edition) && <p className="pub__subtitle">{[record.subtitle, record.edition].filter(Boolean).join(' · ')}</p>}
            {record.blurb && <p className="pub__lede">{record.blurb}</p>}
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
                <dd>{record.when}{record.dateNote && <span className="pub__small">{record.dateNote}</span>}</dd>
              </div>
            )}
            {record.pageCount && <div><dt>Pages</dt><dd>{record.pageCount}</dd></div>}
            <div>
              <dt>Binding</dt>
              <dd>{binding?.label ?? 'Not recorded'}{binding && <span className="pub__small">{binding.detail}</span>}</dd>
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
                      ? <span aria-current="page">{member.title}{member.edition ? ` · ${member.edition}` : ''}</span>
                      : <SiteLink to={linkTo(member.id)}>{member.title}{member.edition ? ` · ${member.edition}` : ''}</SiteLink>}
                    {member.when && <span className="pub__small">{member.when}</span>}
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
                      {surface.note && <span className="pub__small">{surface.note}</span>}
                      {original && <a className="pub__download" href={original} download={`${record.id}-${name}.${surface.file.split('.').at(-1)}`}>Download {extensionOf(surface.file)}</a>}
                    </span>
                  </li>
                )
              })}
            </ul>
            {wrap && (
              <p className="pub__wrap">
                <a className="pub__download" href={wrap} download={`${record.id}-wrap.${record.wrap.file.split('.').at(-1)}`}>Download the flattened cover ({extensionOf(record.wrap.file)})</a>
                {record.wrap.note && <span className="pub__small"> {record.wrap.note}</span>}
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
