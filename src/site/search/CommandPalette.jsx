// The site-wide search: one box over every section's records. It opens on Cmd-K (Ctrl-K elsewhere)
// or from a SearchButton, shows results grouped by kind, and opens the chosen record's own page.
//
// Keys: Up and Down move through the results, Enter opens the chosen one, Escape closes. A result is
// a real link, so it can be opened in a new tab; an outside page (a career page) always is.

import { useDeferredValue, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { searchFor } from '../navigation.jsx'
import { SearchIcon } from '../icons.jsx'
import { isSearchShortcut, searchRecords, wordsOf } from './searchModel.js'
import { PEOPLE_SOURCE, SEARCH_TYPES, SEARCH_TYPE_ORDER, searchTypeById } from './searchSources.js'
import { loadSearchIndex, searchIndexSnapshot, subscribeSearchIndex } from './searchIndex.js'
import './commandPalette.css'

const PER_GROUP = 5
const LIMIT = 60
const count = (n) => n.toLocaleString('en-CA')
const hrefOf = (record) => record.href ?? searchFor(record.generator ? {} : record.to)
const plainClick = (event) => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey

/** People are looked up per query, a moment after typing stops, and a late answer is dropped. */
const usePeople = (query, wanted) => {
  const [state, setState] = useState({ query: '', total: 0, records: [], loading: false })
  useEffect(() => {
    const searchable = wanted && wordsOf(query).some((word) => word.length >= 2)
    if (!searchable) { setState({ query, total: 0, records: [], loading: false }); return undefined }
    let live = true
    setState((previous) => ({ ...previous, loading: true }))
    const timer = setTimeout(() => {
      PEOPLE_SOURCE.search(query, { limit: LIMIT })
        .then((found) => { if (live) setState({ query, ...found, loading: false }) })
        .catch(() => { if (live) setState({ query, total: 0, records: [], loading: false, failed: true }) })
    }, 220)
    return () => { live = false; clearTimeout(timer) }
  }, [query, wanted])
  return state
}

export const CommandPalette = ({ navigate, onOpenInGenerator, onClose }) => {
  const dialog = useRef(null)
  const input = useRef(null)
  const results = useRef(null)
  const id = useId()
  const [query, setQuery] = useState('')
  const [type, setType] = useState(null)
  const [active, setActive] = useState(0)
  const index = useSyncExternalStore(subscribeSearchIndex, searchIndexSnapshot, searchIndexSnapshot)
  const deferredQuery = useDeferredValue(query)
  const people = usePeople(deferredQuery, !type || type === PEOPLE_SOURCE.id)

  useLayoutEffect(() => {
    const node = dialog.current
    node.showModal()
    input.current?.focus()
    // A page that is still opening may show a modal of its own a moment later (a poster's or a
    // card's viewer), which would land above the palette and leave it out of reach. The palette
    // was asked for last, so it goes back on top.
    const observer = new MutationObserver((changes) => {
      if (!changes.some(({ target }) => target !== node && target.nodeName === 'DIALOG' && target.open)) return
      const typing = document.activeElement === input.current
      node.close()
      node.showModal()
      if (typing) input.current?.focus()
    })
    observer.observe(document.body, { attributes: true, attributeFilter: ['open'], subtree: true })
    return () => { observer.disconnect(); node.close() }
  }, [])
  useEffect(() => { loadSearchIndex() }, [])

  const found = useMemo(() => searchRecords(index.records, deferredQuery, { type, perGroup: PER_GROUP, limit: LIMIT, typeOrder: SEARCH_TYPE_ORDER }), [index.records, deferredQuery, type])
  const searching = found.words.length > 0

  // With nothing typed, the palette is a way round the site: every section, or one kind to browse.
  const groups = useMemo(() => {
    if (!searching) {
      const browse = type ?? 'sections'
      const all = index.records.filter((record) => record.type === browse)
      const shown = browse === 'sections' ? all : [...all].sort((a, b) => a.title.localeCompare(b.title, 'en-CA')).slice(0, LIMIT)
      return shown.length ? [{ type: browse, total: all.length, records: shown }] : []
    }
    const peopleGroup = people.query === deferredQuery && people.records.length && (!type || type === PEOPLE_SOURCE.id)
      ? [{ type: PEOPLE_SOURCE.id, total: people.total, records: people.records.slice(0, type ? LIMIT : PER_GROUP) }]
      : []
    return [...found.groups, ...peopleGroup]
  }, [searching, type, index.records, found, people, deferredQuery])

  const counts = useMemo(() => ({ ...found.counts, ...(people.query === deferredQuery && people.total ? { [PEOPLE_SOURCE.id]: people.total } : {}) }), [found, people, deferredQuery])
  const total = Object.values(counts).reduce((sum, value) => sum + value, 0)
  const rows = useMemo(() => groups.flatMap((group) => group.records), [groups])
  const chips = searching ? SEARCH_TYPES.filter(({ id: typeId }) => counts[typeId] || typeId === type) : SEARCH_TYPES

  useEffect(() => { setActive(0) }, [deferredQuery, type])
  const current = Math.min(active, Math.max(0, rows.length - 1))
  useEffect(() => {
    results.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [current, rows])

  const choose = (record) => {
    onClose()
    if (record.href) { globalThis.open(record.href, '_blank', 'noopener,noreferrer'); return }
    if (record.generator) { onOpenInGenerator(record.generator); return }
    const sameView = new URLSearchParams(globalThis.location.search).get('view') === record.to.view
    navigate(record.to)
    // The gallery keeps its state across the site's links and re-reads the address only when the
    // browser's history moves, so a result inside it is announced the way a Back or Forward is.
    if (record.to.view === 'gallery' && sameView) globalThis.dispatchEvent(new PopStateEvent('popstate'))
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (rows.length) setActive((current + (event.key === 'ArrowDown' ? 1 : rows.length - 1)) % rows.length)
    } else if (event.key === 'Home' && rows.length && !event.target.value) { event.preventDefault(); setActive(0) }
    else if (event.key === 'End' && rows.length && !event.target.value) { event.preventDefault(); setActive(rows.length - 1) }
    else if (event.key === 'Enter' && rows[current]) { event.preventDefault(); choose(rows[current]) }
  }

  const optionId = (record) => `${id}-${rows.indexOf(record)}`
  const loaded = index.total - index.pending
  const status = index.pending
    ? `Loading ${index.pending} of ${index.total} catalogues…`
    : searching
      ? `${count(total)} ${total === 1 ? 'result' : 'results'}${people.loading ? ' · looking up names…' : ''}`
      : `${count(index.records.length)} records in ${loaded - index.failed.length} catalogues, and 325,000 names in salary disclosures`

  return (
    <dialog
      ref={dialog}
      className="command-palette"
      aria-label="Search the whole site"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === dialog.current) onClose() }}
      // A key pressed in the palette is the palette's alone: the page beneath may be a poster or a
      // badge viewer that steps on the arrow keys and closes on Escape. The shortcut that opened the
      // palette closes it from here, since it no longer reaches the window.
      onKeyDown={(event) => {
        event.stopPropagation()
        if (isSearchShortcut(event)) { event.preventDefault(); onClose() }
      }}
    >
      <div className="command-palette__box">
        <label className="command-palette__field">
          <SearchIcon />
          <span className="visually-hidden">Search the whole site</span>
          <input
            ref={input}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={`${id}-results`}
            aria-activedescendant={rows[current] ? `${id}-${current}` : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            autoCorrect="off"
            spellCheck="false"
            enterKeyHint="go"
            placeholder="Search logos, public bodies, people, flags, plates…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
          />
          <button type="button" className="command-palette__close" onClick={onClose} aria-label="Close search"><kbd>Esc</kbd></button>
        </label>

        <div className="command-palette__types" role="group" aria-label="Kind of result">
          <button type="button" className="command-palette__type" aria-pressed={!type} onClick={() => { setType(null); input.current?.focus() }}>
            All{searching && <span>{count(total)}</span>}
          </button>
          {chips.map(({ id: typeId, label }) => (
            <button key={typeId} type="button" className="command-palette__type" aria-pressed={type === typeId} data-type={typeId} onClick={() => { setType(type === typeId ? null : typeId); input.current?.focus() }}>
              {label}{searching && <span>{count(counts[typeId] ?? 0)}</span>}
            </button>
          ))}
        </div>

        <div className="command-palette__results" id={`${id}-results`} ref={results} role="listbox" aria-label="Results">
          {groups.map((group) => {
            const kind = searchTypeById(group.type)
            return (
              <div key={group.type} role="group" aria-labelledby={`${id}-group-${group.type}`} data-group={group.type}>
                <div className="command-palette__heading">
                  <span id={`${id}-group-${group.type}`}>{kind.label}</span>
                  {group.total > group.records.length && !type
                    ? <button type="button" onClick={() => { setType(group.type); input.current?.focus() }}>All {count(group.total)}</button>
                    : <span>{count(group.total)}{group.total > group.records.length ? ` · first ${group.records.length}` : ''}</span>}
                </div>
                {group.records.map((record) => {
                  const selected = rows[current] === record
                  return (
                    <a
                      key={record.key}
                      id={optionId(record)}
                      role="option"
                      aria-selected={selected}
                      className="command-palette__option"
                      data-type={record.type}
                      data-record={record.id}
                      href={hrefOf(record)}
                      {...(record.href ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      tabIndex={-1}
                      onMouseMove={() => { if (!selected) setActive(rows.indexOf(record)) }}
                      onClick={(event) => {
                        if (!plainClick(event)) return
                        event.preventDefault()
                        choose(record)
                      }}
                    >
                      <span className="command-palette__title">{record.title}{record.href && <span aria-hidden="true"> ↗</span>}</span>
                      {record.subtitle && <span className="command-palette__subtitle">{record.subtitle}</span>}
                    </a>
                  )
                })}
              </div>
            )
          })}
          {!rows.length && (
            <p className="command-palette__empty">
              {index.pending && !searching ? 'Loading the catalogues…'
                : searching ? (index.pending || people.loading ? 'Still looking…' : `Nothing on the site matches “${query.trim()}”${type ? ` in ${searchTypeById(type).label}` : ''}.`)
                  : 'Nothing to list here yet.'}
            </p>
          )}
        </div>

        <div className="command-palette__foot">
          <span role="status" aria-live="polite">{status}{index.failed.length > 0 && ` · could not load ${index.failed.map((failedId) => searchTypeById(failedId)?.label ?? failedId).join(', ')}`}</span>
          <span className="command-palette__keys" aria-hidden="true"><kbd>↑</kbd><kbd>↓</kbd> move <kbd>↵</kbd> open</span>
        </div>
      </div>
    </dialog>
  )
}
