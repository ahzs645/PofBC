// A shelf of printed pieces, by series: an index of cards, and the interactive viewer over it when
// one is open. Posters and signs are both shelves; each passes its own catalogue.
//
// The place is kept in the address bar (`?view=posters&poster=dont-drop-it&part=credit`, or
// `?view=signs&sign=lookout`), so a link to a part of a piece opens it there, from anywhere on the
// site.

import { datesInText } from '../site/dates.js'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { writeHistory } from '../site/browserHistory.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { usePageTitle } from '../site/pageTitle.js'
import { readAddressText, SEARCH_KEY, writeAddressText } from '../site/useAddressText.js'
import { useCatalogueIndex } from '../site/useCatalogueIndex.js'
import { Modal } from './ui/Modal.jsx'
import { NavigationContext, SiteLink, useNavigate } from '../site/navigation.jsx'
import { PosterViewer } from './PosterViewer.jsx'
import './posters.css'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools } from '../site/ui/Directory.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { holdScroll } from '../site/holdScroll.js'
import { matchesText, shelfText } from './shelfSearch.js'

/**
 * @param {object} props
 * @param {string} props.view        The site view this shelf is (`posters`, `signs`).
 * @param {string} props.param       The address parameter naming the open piece (`poster`, `sign`).
 * @param {string} props.title       The shelf's heading, and the viewer's way back to it.
 * @param {string} [props.intro]     A heading and one line over the shelf; left out, the shelf starts with its series.
 * @param {string} props.noun        What one piece is called (`poster`, `sign`).
 * @param {string} [props.record]    What a missing address is said to name, where it is not the noun.
 * @param {Array}  props.series      [{ id, title, kind, unlisted? }], in the order shown. An unlisted
 *                                   series is left off the shelf, out of the shelf's stepping order and
 *                                   the filters, but its pieces still open from their address and step
 *                                   among themselves. A piece whose card says `unlisted` is left off
 *                                   the same way, alone.
 * @param {Function} props.itemsOf   A series' piece ids, in order.
 * @param {object} props.items       Each piece's catalogue card, by id. `variantOf` points to a card in the same series.
 *                                   Members of that group have a `variantLabel` for the viewer's picker.
 * @param {object} props.loaders     Each piece's loader: resolves to its drawing and parts or a DetailView component.
 * @param {object} props.thumbnails  Each piece's card image URL.
 * @param {boolean} [props.storyLinks] Offer direct story links on a shelf where every piece has chapters.
 * @param {Array}  [props.facets]    [{ key, label }]: card fields the shelf can be filtered by.
 * @param {string} [props.search]    Gives the shelf a search box; what it says it looks in ("Title, issuer or year").
 * @param {Function} [props.FilterTools] Shelf-specific filters with the same history as the standard facets.
 * @param {Function} [props.matchesItem] Match a card against the active filters, including the standard facets; with `FilterTools`.
 * @param {Function} [props.afterShelf] Additional results or references below the shelf.
 * @param {Array}  [props.detailParams] URL keys to clear when changing pieces.
 * @param {object} [props.aliases]   Old ids of pieces that were merged into another, by the id they
 *                                   now open: an address with an old id opens the piece it became.
 */
export const ShelfView = ({ view, param, title, intro, noun, series, itemsOf, items, loaders, thumbnails, storyLinks = false, facets, search, FilterTools, matchesItem, afterShelf, detailParams, aliases = {}, record = `${noun[0].toUpperCase()}${noun.slice(1)}` }) => {
  const known = (id) => (items[id] ? id : items[aliases[id]] ? aliases[id] : null)
  const read = () => {
    const params = new URLSearchParams(globalThis.location?.search ?? '')
    const id = known(params.get(param))
    return { id, part: id ? params.get('part') || 'overview' : 'overview', missing: Boolean(params.get(param)) && !id }
  }
  const [place, setPlace] = useState(read)
  const [module, setModule] = useState(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const { cards, openCard, closeCard } = useCatalogueIndex(view)
  const shelfRef = useRef(null)
  // How the shelf is laid out, and what it is narrowed to: by series, or every piece in one grid.
  const savedShelf = globalThis.history?.state?.catalogueIndex
  const [layout, setLayout] = useState(() => savedShelf?.view === view ? savedShelf.layout ?? 'series' : 'series')
  // A shelf with a search keeps it in the address, as every other view does.
  const searchable = Boolean(search || FilterTools)
  const [filters, setFilters] = useState(() => ({ ...(savedShelf?.view === view ? savedShelf.filters : {}), search: searchable ? readAddressText() : '' }))
  useEffect(() => { if (searchable && !place.id) writeAddressText(filters.search ?? '') }, [searchable, filters.search, place.id])
  const parentNavigate = useNavigate()
  // The shelf's own series and pieces; an unlisted one is reached only by its address.
  const shelved = (entry) => itemsOf(entry).filter((id) => !items[id].unlisted && !items[id].variantOf)
  const listed = series.filter((entry) => !entry.unlisted && shelved(entry).length)
  const order = listed.flatMap(shelved)
  const texts = useMemo(() => new Map(!search ? [] : series.flatMap((entry) => itemsOf(entry).map((id) => [id, shelfText(id, items, entry)]))), [search, series, itemsOf, items])
  const matches = (id) => matchesItem ? matchesItem(items[id], filters) : Object.entries(filters).every(([key, value]) =>
    !value || (key === 'search' ? matchesText(texts.get(id), value) : items[id][key] === value))
  const found = order.filter(matches)
  const seriesOf = (id) => series.find((entry) => itemsOf(entry).includes(id)) ?? null
  const cardIdOf = useCallback((id) => items[id]?.variantOf ?? id, [items])
  // The pieces stepped through from one: the shelf's, or an unlisted series' own, among themselves.
  const runOf = (id) => {
    const own = seriesOf(id)
    if (own?.unlisted && !items[id]?.unlisted) return shelved(own)
    return found.includes(cardIdOf(id)) ? found : order
  }

  const go = useCallback(({ id, part, story, model }, entering = false) => {
    setPlace({ id, part })
    const url = new URL(globalThis.location.href)
    url.searchParams.set('view', view)
    if (detailParams && url.searchParams.get(param) !== id) {
      for (const key of detailParams) url.searchParams.delete(key)
    }
    if (id) url.searchParams.set(param, id)
    else url.searchParams.delete(param)
    if (id) url.searchParams.delete(SEARCH_KEY)
    if (id && part && part !== 'overview') url.searchParams.set('part', part)
    else url.searchParams.delete('part')
    if (story) url.searchParams.set('story', '1')
    else if (items[id]?.alternate) url.searchParams.delete('story')
    if (model === '0' || model === '1') url.searchParams.set('3d', model)
    if (!id) { url.searchParams.delete('story'); url.searchParams.delete('3d') }
    if (entering) openCard(url, cardIdOf(id), { layout, filters })
    else writeHistory(url, { replace: true })
  }, [openCard, cardIdOf, view, param, layout, filters, detailParams])

  // Load the open piece's drawing; keep it while only the part changes. Moving from one piece to
  // another keeps the last one on screen until the next is ready, so the switch doesn't flash a
  // loading screen; its neighbours are then fetched ahead, so stepping on is quick.
  useEffect(() => {
    if (!place.id) { setModule(null); return undefined }
    let gone = false
    setFailed(false)
    loaders[place.id]()
      .then((loaded) => {
        if (gone) return
        setModule({ id: place.id, ...loaded })
        const run = runOf(place.id)
        const at = run.indexOf(cardIdOf(place.id))
        // A heavy drawing (`prefetch: false` in its card) is left until it is asked for.
        for (const id of at < 0 ? [] : [run[at - 1], run[at + 1]]) if (id && items[id].prefetch !== false) loaders[id]().catch(() => {})
      })
      .catch((error) => { console.error(error); if (!gone) setFailed(true) })
    return () => { gone = true }
  }, [place.id, attempt, loaders]) // eslint-disable-line react-hooks/exhaustive-deps

  // Links to this shelf land here without leaving it; links elsewhere go to the App.
  const navigate = useCallback((params) => {
    if (params.view === view) {
      const id = known(params[param])
      go({ id, part: params.part || 'overview', story: params.story === '1', model: params['3d'] }, Boolean(id && !place.id))
      if (!params[param]) globalThis.scrollTo?.({ top: 0 })
    } else parentNavigate?.(params)
  }, [go, parentNavigate, view, param, items, aliases, place.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const exit = useCallback(() => {
    closeCard(cardIdOf(place.id), () => go({ id: null, part: 'overview' }))
  }, [closeCard, go, cardIdOf, place.id])

  const meta = place.id ? items[place.id] : null
  usePageTitle(meta?.title ?? (place.missing && `${record} not found`), meta?.blurb)
  // What's on screen: the piece asked for once it has loaded, until then the one before it.
  const shown = meta && module ? items[module.id] : null
  const switching = Boolean(shown && shown.id !== meta.id)
  const DetailView = module?.DetailView
  const run = shown ? runOf(shown.id) : order
  const shownSeries = shown ? seriesOf(shown.id) : null
  const cardId = shown ? cardIdOf(shown.id) : null
  const index = run.indexOf(cardId)
  const step = (id) => id && { title: items[id].title, open: () => go({ id, part: 'overview' }) }
  // A piece unlisted alone stands alone: no stepping to the shelf's pieces either side of it.
  const shelf = index < 0 ? null : { list: run.map((id) => ({ id, title: items[id].title })), index, value: cardId, open: (id, part = 'overview') => go({ id, part }) }
  const variants = shown?.variantLabel ? itemsOf(shownSeries)
    .filter((id) => cardIdOf(id) === cardId)
    .map((id) => ({ value: id, label: items[id].variantLabel })) : []

  // While a piece is open over the shelf, the shelf cannot be tabbed into or read from behind it.
  useEffect(() => {
    const shelfEl = shelfRef.current
    if (!shelfEl) return
    if (place.id) shelfEl.setAttribute('inert', '')
    else shelfEl.removeAttribute('inert')
  }, [place.id])

  // The layout and the filters redraw the shelf below them, often much shorter; the toolbar stays
  // where it is on screen. Anchor the whole toolbar, since a longer selection may
  // wrap the filter onto a new row and move the next touch target during a tap.
  const tools = useRef(null)
  const arrange = (next) => {
    if (next !== layout) holdScroll(tools.current)
    setLayout(next)
  }
  const clear = () => {
    holdScroll(tools.current)
    setFilters({})
  }
  const narrowed = Object.values(filters).some((value) => String(value ?? '').trim())
  const valuesOf = (key) => [...new Set(order.map((id) => items[id][key]).filter(Boolean))]
  const card = (id) => {
    const item = items[id]
    const to = { view, [param]: id }
    const link = (
      <SiteLink key={id} to={to} className="posters__card" aria-description={item.blurb} ref={(element) => { cards.current[id] = element }}>
        <span className="posters__thumb">
          <img src={thumbnails[id]} alt="" loading="lazy" />
        </span>
        <span className="posters__card-text">
          <span className="posters__title">{item.title}</span>
          <span className="posters__dated">{datesInText([item.format, item.when].filter(Boolean).join(' · '))}</span>
        </span>
      </SiteLink>
    )
    if (!storyLinks) return link
    return (
      <div key={id} className="posters__story-card">
        {link}
        {item.alternate ? (
          <SiteLink className="posters__story-link" to={{ ...to, ...item.alternate.params }} aria-label={item.alternate.label}>
            {datesInText(item.alternate.text)}
          </SiteLink>
        ) : <SiteLink className="posters__story-link" to={{ ...to, story: '1' }} aria-label={`Read the story of ${item.title}`}>
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
            <path d="M10 5Q6 2 1.5 4v12Q6 14 10 17q4-3 8.5-1V4Q14 2 10 5v12" />
          </svg>Story
        </SiteLink>}
      </div>
    )
  }

  const facetFilters = (facets ?? []).map(({ key, label }) => (
    <DirectoryFilter key={key} label={label} value={filters[key] ?? ''} onChange={(value) => {
      holdScroll(tools.current)
      setFilters((before) => ({ ...before, [key]: value || null }))
    }}>
      <option value="">All</option>
      {valuesOf(key).map((value) => <option key={value} value={value}>{value}</option>)}
    </DirectoryFilter>
  ))

  return (
    <NavigationContext.Provider value={navigate}>
      <section className="posters" aria-label={title} ref={shelfRef}>
        {intro && (
          <div className="posters__intro">
            <h2>{title}</h2>
            <p>{intro}</p>
          </div>
        )}
        {place.missing && <RecordNotFound noun={record} />}
        <DirectoryTools label={`Find ${noun}s`} ref={tools}>
          <Segmented compact ariaLabel="Layout" value={layout} onChange={arrange}
            options={[{ value: 'series', label: 'By series' }, { value: 'all', label: 'All pieces' }]} />
          {search && <DirectorySearch label={`Search the ${noun}s`} value={filters.search ?? ''} placeholder={search}
            onChange={(value) => setFilters((before) => ({ ...before, search: value }))} />}
          {FilterTools ? <FilterTools filters={filters} setFilters={setFilters} items={items}>{facetFilters}</FilterTools> : facetFilters}
        </DirectoryTools>
        <DirectoryStatus count={`${narrowed ? `${found.length} of ${order.length}` : order.length} ${found.length === 1 ? noun : `${noun}s`}`} onClear={narrowed && clear} />
        <h2 className="visually-hidden">{narrowed ? `Matching ${noun}s` : `All ${noun}s`}</h2>
        {layout === 'all' || narrowed
          ? (
            <section className="posters__series" aria-label={narrowed ? `Matching ${noun}s` : `All ${noun}s`}>
              {found.length
                ? <div className="posters__grid posters__grid--all">{found.map(card)}</div>
                : <p className="posters__none">No matching {noun}s.</p>}
            </section>
          )
          : (
            // Each series is as wide as its pieces need (--n of them), so short series share a row
            // and a shelf of one-piece series is not a column of mostly empty panels.
            <div className="posters__shelf">
              {listed.map((entry) => (
                <section key={entry.id} className="posters__series" style={{ '--n': shelved(entry).length }} aria-labelledby={`series-${entry.id}`}>
                  <header className="posters__series-head">
                    <h3 id={`series-${entry.id}`}>{entry.title}</h3>
                    <p className="posters__kind">{entry.kind}</p>
                  </header>
                  <div className="posters__grid">{shelved(entry).map(card)}</div>
                </section>
              ))}
            </div>
          )}
        {afterShelf?.(filters)}
      </section>

      {shown && (
        <div className={switching ? 'pv-switching' : undefined} aria-busy={switching}>
          {DetailView ? <DetailView key={shown.id} meta={shown} onExit={exit} shelf={shelf} part={place.part} filters={filters} /> : (
            <PosterViewer
              key={shown.id}
              meta={shown}
              series={shownSeries}
              module={module}
              part={switching ? 'overview' : place.part}
              onPart={(part) => go({ id: shown.id, part })}
              onExit={exit}
              backLabel={title}
              noun={noun}
              previous={index < 0 ? null : step(run[index - 1])}
              next={index < 0 ? null : step(run[index + 1])}
              shelf={shelf}
              variants={variants.length > 1 ? variants : undefined}
              onVariant={(id) => go({ id, part: 'overview' })}
            />
          )}
        </div>
      )}
      {meta && (!module || (failed && switching)) && (
        <Modal className="pv pv-loading" aria-label={meta.title} onDismiss={exit}>
          {failed
            ? <p>Could not load {meta.title}. <button type="button" className="pv-ghost" onClick={() => setAttempt((n) => n + 1)}>Retry</button> <button type="button" className="pv-ghost" onClick={exit}>Back to the {title.toLowerCase()}</button></p>
            : <p role="status">Loading {meta.title}…</p>}
        </Modal>
      )}
    </NavigationContext.Provider>
  )
}
