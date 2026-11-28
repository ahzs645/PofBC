// The gallery's first page, more ways: every logo at once, today's organizations with their newest
// logo and former ones with their last, a timeline to scrub through the years, each change of logo
// with the old beside the new, and every logo by what its artwork and dates rest on. Each honours
// the search's organization type, and each says what its dates rest on (galleryModes.js).

import { memo, useCallback, useDeferredValue, useEffect, useId, useMemo, useRef, useState } from 'react'
import { CollectionCard, Tile } from './GalleryView.jsx'
import { Disclosure } from '../site/Disclosure.jsx'
import { tileArt, onPage } from './tileArt.js'
import {
  GALLERY_MODES, PRESENT_YEAR, SOURCE_GROUPINGS, allLogosOf, documentedCounts, firstMarkYear, currentMarkOf, lastMarkOf,
  logoChanges, logosInYear, organizationStatus
} from './galleryModes.js'

/** The collections a mode shows: the type's sections, each collection once. */
export const modeCollections = (sections) => {
  const seen = new Set()
  return sections.flatMap(({ collections }) => collections).filter(({ id }) => !seen.has(id) && seen.add(id))
}

/** Renders a long list a page at a time, adding the next as its end scrolls into view. */
const useIncremental = (items, step = 96) => {
  const [count, setCount] = useState(step)
  const sentinel = useRef(null)
  useEffect(() => setCount(step), [items, step])
  useEffect(() => {
    const end = sentinel.current
    if (!end || count >= items.length || !globalThis.IntersectionObserver) return undefined
    const watch = new IntersectionObserver(([seen]) => {
      if (seen.isIntersecting) setCount((value) => value + step)
    }, { rootMargin: '800px 0px' })
    watch.observe(end)
    return () => watch.disconnect()
  }, [count, items.length, step])
  const more = count < items.length && (
    <div ref={sentinel} className="gallery__more">
      <button type="button" className="button" onClick={() => setCount((value) => value + step)}>
        Show more <span className="gallery__more-count">({items.length - count} left)</span>
      </button>
    </div>
  )
  return [items.slice(0, count), more]
}

/** Each organization's shelf: its first category, as on the gallery's first page. */
const useShelfIndex = (sections) => useMemo(() => {
  const index = new Map()
  sections.forEach((section, order) => section.collections.forEach(({ id }) => {
    if (!index.has(id)) index.set(id, { value: section.value, label: section.label, order })
  }))
  return index
}, [sections])

const anchorOf = (value) => String(value).replace(/[^a-z0-9]+/gi, '-')

/**
 * Rows under headings, a page at a time. The rows come in shelf order and `shelfOf(row)` gives the
 * {value, label} each stands under. A heading counts its whole shelf, loaded or not.
 */
const Shelves = ({ id, rows, shelfOf, renderRow, step = 60, tiles = 'gallery__tiles gallery__tiles--all' }) => {
  const totals = useMemo(() => {
    const count = new Map()
    rows.forEach((row) => {
      const { value } = shelfOf(row)
      count.set(value, (count.get(value) ?? 0) + 1)
    })
    return count
  }, [rows, shelfOf])
  const [shown, more] = useIncremental(rows, step)
  const shelves = []
  shown.forEach((row) => {
    const shelf = shelfOf(row)
    if (shelves.at(-1)?.value !== shelf.value) shelves.push({ ...shelf, rows: [] })
    shelves.at(-1).rows.push(row)
  })
  return (
    <>
      {shelves.map((shelf) => (
        <section key={shelf.value} className="gallery__category gallery__mode-shelf" aria-labelledby={`${id}-${anchorOf(shelf.value)}`}>
          <div className="gallery__category-head">
            <h3 id={`${id}-${anchorOf(shelf.value)}`} className="gallery__category-title">{shelf.label}</h3>
            <span className="gallery__count">{totals.get(shelf.value)}</span>
          </div>
          <div className={tiles}>{shelf.rows.map(renderRow)}</div>
        </section>
      ))}
      {more}
    </>
  )
}

const decadeOf = (year) => Math.floor(year / 10) * 10
const decadeShelf = (year) => (year === null
  ? { value: 'undated', label: 'No established date' }
  : { value: decadeOf(year), label: `${decadeOf(year)}s` })

/** A mark's dated span, as a card says it. */
const spanOf = (mark) => (mark.from === mark.to ? `${mark.from}` : mark.open ? `${mark.from}–present` : `${mark.from}–${mark.to}`)

/** A mode's options, as a labelled select beside its heading. */
const ModeSelect = ({ label, value, options, onChange }) => (
  <label className="gallery__sort">
    <span>{label}</span>
    <select value={value} onChange={(event) => onChange(event.target.value)}>
      {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
  </label>
)

export const GalleryModeSwitch = ({ value, onChange }) => (
  <div className="gallery__modes" role="group" aria-label="Show">
    {GALLERY_MODES.map((mode) => (
      <button key={mode.value} type="button" className="gallery__mode" aria-pressed={value === mode.value}
        title={mode.title} onClick={() => onChange(mode.value)}>
        {mode.label}
      </button>
    ))}
  </div>
)

// ── All logos ─────────────────────────────────────────────────────────────────────────────────────

const SORTS = [
  { value: 'organization', label: 'By organization' },
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' }
]
const byDate = (direction) => (a, b) => (a.from === null) - (b.from === null) || direction * ((a.from ?? 0) - (b.from ?? 0))

export const AllLogos = ({ sections, theme, onOpenMark }) => {
  const [sort, setSort] = useState('organization')
  const shelfIndex = useShelfIndex(sections)
  const logos = useMemo(() => {
    const all = allLogosOf(modeCollections(sections))
    return sort === 'organization'
      ? all.sort((a, b) => shelfIndex.get(a.collection.id).order - shelfIndex.get(b.collection.id).order)
      : all.sort(byDate(sort === 'newest' ? -1 : 1))
  }, [sections, shelfIndex, sort])
  // By organization, each logo stands under its organization's category; by date, under its decade.
  const shelfOf = useCallback((row) => (sort === 'organization' ? shelfIndex.get(row.collection.id) : decadeShelf(row.from)),
    [shelfIndex, sort])
  const undated = logos.filter(({ from }) => from === null).length
  return (
    <section className="gallery__shelf" aria-labelledby="all-logos-heading">
      <div className="gallery__mode-head">
        <h2 id="all-logos-heading" className="gallery__category-title">{logos.length} logos</h2>
        <ModeSelect label="Order" value={sort} options={SORTS} onChange={setSort} />
      </div>
      {sort !== 'organization' && undated > 0 && (
        <p className="gallery__intro gallery__shelf-intro">{undated} logos have no established date, so they come last.</p>
      )}
      <Shelves key={sort} id="all-logos" rows={logos} shelfOf={shelfOf} step={96} renderRow={({ entry, collection }) => (
        <Tile key={`${collection.id}/${entry.id}`} entry={entry} theme={theme} owner={collection.label}
          onOpen={() => onOpenMark(collection.id, entry)} />
      )} />
    </section>
  )
}

// ── Current organizations ────────────────────────────────────────────────────────────────────────

export const CurrentOrganizations = ({ sections, theme, onChooseCollection }) => {
  const groups = useMemo(() => sections.map((section) => {
    const rows = section.collections.map((collection) => ({ collection, ...organizationStatus(collection) }))
    return {
      ...section,
      current: rows.filter(({ status }) => status === 'current'),
      unconfirmed: rows.filter(({ status }) => status === 'unconfirmed')
    }
  }), [sections])
  const seen = new Set()
  const unique = (rows) => rows.filter(({ collection }) => !seen.has(collection.id) && seen.add(collection.id))
  const shelves = groups.map((group) => ({ ...group, current: unique(group.current) }))
  const unconfirmed = groups.flatMap((group) => group.unconfirmed).filter(({ collection }) => !seen.has(collection.id) && seen.add(collection.id))
  const total = shelves.reduce((sum, { current }) => sum + current.length, 0)
  const card = ({ collection, reason }) => (
    <CollectionCard key={collection.id} collection={collection} theme={theme} coverEntry={currentMarkOf(collection)}
      onOpen={() => onChooseCollection(collection.id)}>
      <span className="gallery__status" title={reason}>{reason}</span>
    </CollectionCard>
  )
  return (
    <>
      <p className="gallery__intro gallery__mode-intro">
        <strong>{total}</strong> organizations stand today, each shown with its logo in use today where one is dated
        to the present, and otherwise with its collection’s cover. An organization
        counts as current only when its dates run to the present, the identity register or the government atlas
        lists it as current, or it is a local government or school district.
      </p>
      {shelves.filter(({ current }) => current.length).map((section) => (
        <section key={section.value} className="gallery__shelf gallery__category" aria-labelledby={`current-${section.value}`}>
          <div className="gallery__category-head">
            <h2 id={`current-${section.value}`} className="gallery__category-title">{section.label}</h2>
            <span className="gallery__count">{section.current.length}</span>
          </div>
          <div className="gallery__collections">{section.current.map(card)}</div>
        </section>
      ))}
      {unconfirmed.length > 0 && (
        <section className="gallery__shelf gallery__category gallery__unconfirmed" aria-labelledby="current-unconfirmed">
          <div className="gallery__category-head">
            <h2 id="current-unconfirmed" className="gallery__category-title">Status not confirmed</h2>
            <span className="gallery__count">{unconfirmed.length}</span>
          </div>
          <Disclosure summary={`Show the ${unconfirmed.length} organizations`} hint="No source here says whether they stand today">
            <div className="gallery__collections">{unconfirmed.map(card)}</div>
          </Disclosure>
        </section>
      )}
    </>
  )
}

// ── Former organizations ─────────────────────────────────────────────────────────────────────────

export const FormerOrganizations = ({ sections, theme, onChooseCollection }) => {
  const shelfIndex = useShelfIndex(sections)
  const rows = useMemo(() => modeCollections(sections)
    .map((collection) => ({ collection, last: lastMarkOf(collection), ...organizationStatus(collection) }))
    .filter(({ status }) => status === 'former')
    .sort((a, b) => (shelfIndex.get(a.collection.id).order - shelfIndex.get(b.collection.id).order)
      || ((b.last?.to ?? 0) - (a.last?.to ?? 0)) || a.collection.label.localeCompare(b.collection.label)),
  [sections, shelfIndex])
  const shelfOf = useCallback(({ collection }) => shelfIndex.get(collection.id), [shelfIndex])
  return (
    <>
      <p className="gallery__intro gallery__mode-intro">
        <strong>{rows.length}</strong> organizations no longer stand, each shown with the last logo dated to it,
        newest first in each category. An organization counts as former only when its dates end before today
        or the identity register records it as a former body; one whose status no source here confirms is on
        neither this page nor the current one’s main list.
      </p>
      <Shelves id="former" rows={rows} shelfOf={shelfOf} tiles="gallery__collections" renderRow={({ collection, last, reason }) => (
        <CollectionCard key={collection.id} collection={collection} theme={theme} coverEntry={last?.entry}
          onOpen={() => onChooseCollection(collection.id)}>
          <span className="gallery__status" title={reason}>
            {last ? `Last dated logo: ${last.entry.label}, ${spanOf(last)}` : reason}
          </span>
        </CollectionCard>
      )} />
    </>
  )
}

// ── Timeline ─────────────────────────────────────────────────────────────────────────────────────

const STRIP_HEIGHT = 36

/** A bar for each year: how many organizations have a logo dated to it. Clicking a bar picks it. */
const YearStrip = ({ counts, first, year, onYear }) => {
  const max = Math.max(1, ...counts)
  const width = counts.length
  return (
    <svg className="gallery__strip" viewBox={`0 0 ${width} ${STRIP_HEIGHT}`} preserveAspectRatio="none" aria-hidden="true"
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        onYear(first + Math.min(width - 1, Math.max(0, Math.floor(((event.clientX - box.left) / box.width) * width))))
      }}>
      {counts.map((count, index) => {
        const height = count ? Math.max(2, (count / max) * STRIP_HEIGHT) : 0
        return <rect key={index} x={index + 0.12} width={0.76} y={STRIP_HEIGHT - height} height={height}
          data-active={first + index === year || undefined} />
      })}
    </svg>
  )
}

export const TimelineScrubber = ({ sections, year, onYear }) => {
  const collections = useMemo(() => modeCollections(sections), [sections])
  const first = useMemo(() => Math.min(firstMarkYear(collections), PRESENT_YEAR - 1), [collections])
  const counts = useMemo(() => documentedCounts(collections, first, PRESENT_YEAR), [collections, first])
  const [playing, setPlaying] = useState(false)
  const sliderId = useId()
  const shown = Math.min(PRESENT_YEAR, Math.max(first, year ?? PRESENT_YEAR))
  useEffect(() => {
    if (!playing) return undefined
    if (shown >= PRESENT_YEAR) { setPlaying(false); return undefined }
    const next = setTimeout(() => onYear(shown + 1), 650)
    return () => clearTimeout(next)
  }, [playing, shown, onYear])
  const step = (by) => { setPlaying(false); onYear(Math.min(PRESENT_YEAR, Math.max(first, shown + by))) }
  return (
    <div className="gallery__scrubber">
      <div className="gallery__scrubber-controls">
        <button type="button" className="gallery__scrub-button" aria-label="Previous year" onClick={() => step(-1)} disabled={shown <= first}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m10 4-4 4 4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" className="gallery__scrub-button gallery__scrub-play" aria-pressed={playing}
          aria-label={playing ? 'Pause' : 'Play through the years'}
          onClick={() => {
            if (!playing && shown >= PRESENT_YEAR) onYear(first)
            setPlaying(!playing)
          }}>
          {playing
            ? <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M5 3.5v9M11 3.5v9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            : <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M5 3.2v9.6L12.6 8Z" fill="currentColor" /></svg>}
        </button>
        <button type="button" className="gallery__scrub-button" aria-label="Next year" onClick={() => step(1)} disabled={shown >= PRESENT_YEAR}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m6 4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <label className="gallery__scrub-year" htmlFor={sliderId}><span className="visually-hidden">Year</span>{shown}</label>
      </div>
      <div className="gallery__scrub-track">
        <YearStrip counts={counts} first={first} year={shown} onYear={(value) => { setPlaying(false); onYear(value) }} />
        <input id={sliderId} type="range" min={first} max={PRESENT_YEAR} step={1} value={shown}
          aria-valuetext={`${shown}: ${counts[shown - first]} organizations with a logo dated to it`}
          onChange={(event) => { setPlaying(false); onYear(Number(event.target.value)) }} />
        <div className="gallery__scrub-ends" aria-hidden="true"><span>{first}</span><span>{PRESENT_YEAR}</span></div>
      </div>
    </div>
  )
}

const TimelineCard = memo(({ row, year, theme, onOpenMark }) => {
  const { collection, marks, documented } = row
  const [mark] = marks
  const span = spanOf(mark)
  return (
    <button type="button" className="gallery__pick gallery__pick--tile gallery__year-card" data-carried={!documented || undefined}
      onClick={() => onOpenMark(collection.id, mark.entry)} aria-label={`Open ${mark.entry.label}, ${collection.label}`}>
      <span className="gallery__art" data-ground={onPage(mark.entry, theme) ? 'page' : 'own'}
        // Built by this project's own renderers; every value is escaped where written.
        dangerouslySetInnerHTML={{ __html: tileArt(mark.entry, theme) }} />
      <span className="gallery__owner">{collection.label}</span>
      <span className="gallery__label">{mark.entry.label}</span>
      <span className="gallery__note">
        {documented ? `Dated ${span}` : `Last dated ${span}; ${collection.label} still stood in ${year}`}
        {marks.length > 1 && ` · +${marks.length - 1} more dated to ${year}`}
      </span>
    </button>
  )
})
TimelineCard.displayName = 'TimelineCard'

export const GalleryTimeline = ({ sections, year, theme, onOpenMark }) => {
  const collections = useMemo(() => modeCollections(sections), [sections])
  const [documentedOnly, setDocumentedOnly] = useState(false)
  // Dragging the slider redraws the cards a beat behind it, so the handle never waits on them.
  const shown = useDeferredValue(year ?? PRESENT_YEAR)
  const shelfIndex = useShelfIndex(sections)
  const rows = useMemo(() => logosInYear(collections, shown, { documentedOnly })
    .sort((a, b) => (shelfIndex.get(a.collection.id).order - shelfIndex.get(b.collection.id).order)
      || (b.documented - a.documented) || (b.marks[0].from - a.marks[0].from) || a.collection.label.localeCompare(b.collection.label)),
  [collections, shelfIndex, shown, documentedOnly])
  const shelfOf = useCallback(({ collection }) => shelfIndex.get(collection.id), [shelfIndex])
  const documented = rows.filter((row) => row.documented).length
  const undated = useMemo(() => allLogosOf(collections).filter(({ from }) => from === null).length, [collections])
  return (
    <section className="gallery__shelf" aria-labelledby="timeline-heading" aria-busy={shown !== (year ?? PRESENT_YEAR) || undefined}>
      <div className="gallery__mode-head">
        <h2 id="timeline-heading" className="gallery__category-title" aria-live="polite">
          {shown}: {rows.length} {rows.length === 1 ? 'organization' : 'organizations'}
        </h2>
        <label className="gallery__check">
          <input type="checkbox" checked={documentedOnly} onChange={(event) => setDocumentedOnly(event.target.checked)} />
          Only logos dated to this year
        </label>
      </div>
      <p className="gallery__intro gallery__shelf-intro">
        {documented} with a logo dated to {shown}
        {!documentedOnly && rows.length > documented && `, ${rows.length - documented} with their last dated logo, carried forward while the organization is known to stand`}.
        {' '}{undated} logos have no established date and are not placed.
      </p>
      {rows.length === 0
        ? <p className="gallery__intro" role="status">No logo in this selection is dated to {shown}.</p>
        : <Shelves id="timeline" rows={rows} shelfOf={shelfOf} renderRow={(row) => (
          <TimelineCard key={row.collection.id} row={row} year={shown} theme={theme} onOpenMark={onOpenMark} />
        )} />}
    </section>
  )
}

// ── Logo changes ─────────────────────────────────────────────────────────────────────────────────

const ChangeArt = ({ entry, theme }) => (
  <span className="gallery__art" data-ground={onPage(entry, theme) ? 'page' : 'own'}
    // Built by this project's own renderers; every value is escaped where written.
    dangerouslySetInnerHTML={{ __html: tileArt(entry, theme) }} />
)

const ChangeCard = memo(({ change, theme, onOpenMark }) => {
  const { collection, year, before, after, adopted, alongside } = change
  const next = after.find(({ entry }) => entry.identity?.applicability?.kind === 'documented_adoption') ?? after[0]
  return (
    <button type="button" className="gallery__pick gallery__pick--tile gallery__change-card" data-alongside={alongside || undefined}
      onClick={() => onOpenMark(collection.id, next.entry)}
      aria-label={`Open ${next.entry.label}, ${collection.label}, ${adopted ? 'adopted' : 'first dated'} ${year}`}>
      <span className="gallery__change-art">
        <ChangeArt entry={before.entry} theme={theme} />
        <span className="gallery__change-arrow" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="16" height="16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <ChangeArt entry={next.entry} theme={theme} />
      </span>
      <span className="gallery__owner">{collection.label} · {year}</span>
      <span className="gallery__label">{next.entry.label}</span>
      <span className="gallery__note">
        {adopted ? 'Adopted' : 'First dated'} {year}, {alongside ? 'beside' : 'after'} {before.entry.label} ({spanOf(before)})
        {after.length > 1 && ` · +${after.length - 1} more first dated ${year}`}
      </span>
    </button>
  )
})
ChangeCard.displayName = 'ChangeCard'

const CHANGE_GROUPS = [
  { value: 'decade', label: 'By decade' },
  { value: 'category', label: 'By category' }
]

export const LogoChanges = ({ sections, theme, onOpenMark }) => {
  const [group, setGroup] = useState('decade')
  const [replacementsOnly, setReplacementsOnly] = useState(false)
  const shelfIndex = useShelfIndex(sections)
  const all = useMemo(() => logoChanges(modeCollections(sections)), [sections])
  const rows = useMemo(() => all
    .filter(({ alongside }) => !replacementsOnly || !alongside)
    .sort((a, b) => (group === 'category' ? shelfIndex.get(a.collection.id).order - shelfIndex.get(b.collection.id).order : 0)
      || (b.year - a.year) || a.collection.label.localeCompare(b.collection.label)),
  [all, group, replacementsOnly, shelfIndex])
  const shelfOf = useCallback((row) => (group === 'category' ? shelfIndex.get(row.collection.id) : decadeShelf(row.year)),
    [group, shelfIndex])
  const organizations = new Set(rows.map(({ collection }) => collection.id)).size
  const adopted = rows.filter((row) => row.adopted).length
  const alongside = all.filter((row) => row.alongside).length
  return (
    <section className="gallery__shelf" aria-labelledby="changes-heading">
      <div className="gallery__mode-head">
        <h2 id="changes-heading" className="gallery__category-title">
          {rows.length} logo {rows.length === 1 ? 'change' : 'changes'} at {organizations} {organizations === 1 ? 'organization' : 'organizations'}
        </h2>
        <div className="gallery__mode-options">
          <label className="gallery__check">
            <input type="checkbox" checked={replacementsOnly} onChange={(event) => setReplacementsOnly(event.target.checked)} />
            Only replacements
          </label>
          <ModeSelect label="Group" value={group} options={CHANGE_GROUPS} onChange={setGroup} />
        </div>
      </div>
      <p className="gallery__intro gallery__shelf-intro">
        Each card shows an organization’s logo before a change and the one that followed, newest first. A change is
        placed in the first year the new logo is dated to; {adopted ? `${adopted} rest on a documented adoption, the rest on` : 'each rests on'} a
        dated specimen or sighting, so the change may have come earlier. {alongside} new logos stand beside an older one
        still dated for more than a year after, and say so. Campaign, commemorative and partner marks, and logos
        with no established date, are left out.
      </p>
      {rows.length === 0
        ? <p className="gallery__intro" role="status">No logo change in this selection is dated.</p>
        : <Shelves key={group} id="changes" rows={rows} shelfOf={shelfOf} step={48} tiles="gallery__tiles gallery__tiles--changes"
            renderRow={(change) => (
              <ChangeCard key={`${change.collection.id}/${change.year}`} change={change} theme={theme} onOpenMark={onOpenMark} />
            )} />}
    </section>
  )
}

// ── Sources ──────────────────────────────────────────────────────────────────────────────────────

export const GallerySources = ({ sections, theme, onOpenMark }) => {
  const [groupValue, setGroupValue] = useState(SOURCE_GROUPINGS[0].value)
  const grouping = SOURCE_GROUPINGS.find(({ value }) => value === groupValue)
  const rows = useMemo(() => {
    const order = Object.keys(grouping.labels)
    const rank = (row) => {
      const at = order.indexOf(grouping.keyOf(row.entry))
      return at < 0 ? order.length : at
    }
    return allLogosOf(modeCollections(sections)).sort((a, b) => rank(a) - rank(b))
  }, [sections, grouping])
  const shelfOf = useCallback(({ entry }) => {
    const key = grouping.keyOf(entry)
    return grouping.labels[key] ? { value: key, label: grouping.labels[key] } : { value: 'unrecorded', label: 'Not recorded' }
  }, [grouping])
  return (
    <section className="gallery__shelf" aria-labelledby="sources-heading">
      <div className="gallery__mode-head">
        <h2 id="sources-heading" className="gallery__category-title">{rows.length} logos</h2>
        <ModeSelect label="Group by" value={groupValue} options={SOURCE_GROUPINGS} onChange={setGroupValue} />
      </div>
      <p className="gallery__intro gallery__shelf-intro">
        Every logo by its identity record: where the artwork drawn here came from, most direct first; what its
        date rests on; or how closely the drawing has been checked against its source. The three vary apart, so a
        well-dated logo can still be a published image waiting for a vector.
      </p>
      <Shelves key={groupValue} id="sources" rows={rows} shelfOf={shelfOf} step={96} renderRow={({ entry, collection }) => (
        <Tile key={`${collection.id}/${entry.id}`} entry={entry} theme={theme} owner={collection.label}
          said={[grouping.labels[grouping.keyOf(entry)]]} onOpen={() => onOpenMark(collection.id, entry)} />
      )} />
    </section>
  )
}
