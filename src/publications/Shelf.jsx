// Each shelf keeps its own scroll position. When its books turn, keep the same book in view.
import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { datesInText } from '../site/dates.js'
import { SiteLink } from '../site/navigation.jsx'
import { surfacesOf } from './catalogue.js'
import { CssBook } from './CssBook.jsx'
import { FullBook } from './FullBook.jsx'
import { Lectern } from './Lectern.jsx'

const TITLES = {
  'bc-provincial-museum-handbooks': 'Provincial Museum Handbooks',
  'recreation-conservation-annual-report': 'Recreation & Conservation Reports'
}

// Display sizes keep narrow titles legible. The record holds the binding estimates.
const displayProps = (record) => {
  const n = Number(record.series?.number) || 0
  const tone = [5, 15, 17, 22, 29, 1971, 1972].includes(n) && !record.year ? 'ink'
    : [8, 12, 20, 23, 32].includes(n) && !record.year ? 'cream' : [35, 39, 40].includes(n) ? 'red' : undefined
  const seed = n * 13 + (record.year ?? 0)
  return {
    'data-tone': tone,
    style: { '--rise': `${7 - seed % 33}px`, '--extra': `${5 - seed % 12}px` }
  }
}

// Mix colour and monochrome printings without disturbing series order. Leave
// photographed spine lettering visible when a nearby illustration can face out.
const coversToShow = (records) => {
  const exposed = new Set()
  let start = 0
  while (start < records.length) {
    let best = start
    let score = -Infinity
    for (let i = start; i < Math.min(start + 5, records.length); i++) {
      const { stock, surfaces } = records[i]
      if (!surfaces.front?.file) continue
      const channels = stock?.match(/[a-f\d]{2}/gi)?.map(value => parseInt(value, 16)) ?? [0]
      const colour = Math.max(...channels) - Math.min(...channels)
      // For similar colour ranges, favour a cool paper against the warm shelf.
      const contrast = channels[1] > channels[0] || channels[2] > channels[0] ? 12 : 0
      const rank = colour + contrast + (surfaces.spine?.evidence === 'inferred' ? 0 : surfaces.spine?.plain ? 20 : surfaces.spine?.file ? -160 : 0)
      if (rank > score) { best = i; score = rank }
    }
    if (score > -Infinity) exposed.add(records[best])
    start = best + 4
  }
  return exposed
}

const ICONS = {
  shelf: 'M3 3h3v14H3z M9 3v14 M12 4l3-1 3 13-3 1z',
  covers: 'M5 2.5h11v15H5a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z M6.5 2.5v15 M9.5 6H13',
  grid: 'M3 3h5.5v5.5H3z M11.5 3H17v5.5h-5.5z M3 11.5h5.5V17H3z M11.5 11.5H17V17h-5.5z'
}
export const LayoutIcon = ({ layout }) => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
    <path d={ICONS[layout]} />
  </svg>
)

const Arrow = ({ back }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d={back ? 'm10 3-5 5 5 5' : 'm6 3 5 5-5 5'} />
  </svg>
)

// Scroll only this row. scrollIntoView would also scroll the page when several rows turn at once.
const centre = (row, book) => {
  row.scrollLeft = book.offsetLeft + (book.offsetWidth - row.clientWidth) / 2
}

/** `printingsOf` gives every printing of a book on the shelf; the one taken down shows in its place. */
export const Shelf = ({ group, covers, openId, onOpen, face, onFace, kindLine, printingsOf }) => {
  const { records } = group
  const [full, setFull] = useState(false)
  const title = TITLES[group.id] ?? group.title
  const at = records.findIndex((record) => printingsOf(record).some(({ id }) => id === openId))
  const down = at < 0 ? undefined : printingsOf(records[at]).find(({ id }) => id === openId)
  const short = records.length <= 4
  const faceOut = face ?? (covers || short)
  // Give the long run some face-out illustrations at first. A deliberate turn of the
  // row always wins, including an explicit “Show spines”.
  const mixed = face == null && !faceOut && group.id === 'bc-provincial-museum-handbooks'
  const samples = useMemo(() => mixed ? coversToShow(records) : null, [mixed, records])
  const row = useRef(null)
  const drag = useRef(null)
  const anchor = useRef(null)
  const [edges, setEdges] = useState({ left: false, right: false })

  // CSS animates the slot widths. Observe the strip through that transition and on resize.
  useLayoutEffect(() => {
    const strip = row.current
    const measure = () => {
      const left = strip.scrollLeft > 1
      const right = strip.scrollWidth - strip.clientWidth - strip.scrollLeft > 1
      setEdges(old => old.left === left && old.right === right ? old : { left, right })
    }
    const watch = new ResizeObserver(() => {
      if (anchor.current?.isConnected) centre(strip, anchor.current)
      measure()
    })
    watch.observe(strip)
    watch.observe(strip.firstElementChild)
    strip.addEventListener('scroll', measure)
    return () => {
      strip.removeEventListener('scroll', measure)
      watch.disconnect()
    }
  }, [])

  const firstId = records[0].id
  useLayoutEffect(() => {
    const strip = row.current
    if (down) {
      anchor.current = strip.querySelector('[data-out]')
      centre(strip, anchor.current)
    } else if (anchor.current && !anchor.current.isConnected) {
      anchor.current = null
      strip.scrollLeft = 0
    }
    // Keep the central visible volume during a layout change, except at the start of the row.
    return () => {
      if (strip.scrollLeft < 2) { anchor.current = null; return }
      const mid = strip.scrollLeft + strip.clientWidth / 2
      anchor.current = strip.querySelector('[data-out]') ?? [...strip.firstElementChild.children]
        .find(book => book.offsetLeft + book.offsetWidth >= mid)
    }
  }, [down, faceOut, firstId, mixed])

  const page = (direction) => {
    const strip = row.current
    anchor.current = null
    strip.scrollBy({ left: direction * strip.clientWidth * 0.85, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  // Touch and trackpads use native momentum. Capture a mouse only once it actually drags,
  // so clicking a book, including opening a new tab, remains an ordinary link interaction.
  const start = (event) => {
    anchor.current = null
    drag.current = null
    if (event.pointerType === 'mouse' && event.button === 0) {
      drag.current = { x: event.clientX, left: row.current.scrollLeft, moved: false }
    }
  }
  const move = (event) => {
    if (!drag.current || event.buttons !== 1) return
    const dx = event.clientX - drag.current.x
    if (!drag.current.moved && Math.abs(dx) < 5) return
    if (!drag.current.moved) row.current.setPointerCapture(event.pointerId)
    drag.current.moved = true
    row.current.scrollLeft = drag.current.left - dx
  }
  const handleKeys = (event) => {
    if (event.key === 'Escape' && down) { onOpen(null); return }
    const book = event.target.closest('[data-book]')
    if (!book) return
    const next = {
      ArrowRight: book.nextElementSibling,
      ArrowLeft: book.previousElementSibling,
      Home: book.parentNode.firstElementChild,
      End: book.parentNode.lastElementChild
    }[event.key]
    if (next) {
      event.preventDefault()
      anchor.current = null
      next.focus({ preventScroll: true })
      next.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
  }

  return (
    <section className="pubs__shelf" data-short={short || undefined} aria-label={group.title}>
      <header className="pubs__shelf-head">
        <h3>{title}<sup>{records.length}</sup></h3>
        <div className="pubs__shelf-actions">
          {(edges.left || edges.right) && <>
            <button type="button" disabled={!edges.left} aria-label={`Scroll ${title} left`} onClick={() => page(-1)}><Arrow back /></button>
            <button type="button" disabled={!edges.right} aria-label={`Scroll ${title} right`} onClick={() => page(1)}><Arrow /></button>
          </>}
          <button type="button" title={faceOut ? 'Show spines' : 'Show covers'} aria-label={`Show ${faceOut ? 'spines' : 'covers'} for ${title}`} onClick={() => onFace(group.id, !faceOut)}>
            <LayoutIcon layout={faceOut ? 'shelf' : 'covers'} />
          </button>
        </div>
      </header>
      <div className="pubs__row" ref={row} onPointerDown={start} onPointerMove={move} onKeyDown={handleKeys}
        onWheel={() => { anchor.current = null }} onDragStart={(event) => event.preventDefault()}>
        <div className="pubs__strip">
          {records.map((lead, i) => {
            const isDown = i === at
            const record = isDown ? down : lead
            const count = printingsOf(lead).length
            const copy = isDown || count === 1 ? datesInText(record.edition) : `${count} printings`
            return <SiteLink
              key={lead.id}
              to={{ view: 'publications', publication: record.id }}
              className="pubs__book"
              {...displayProps(record)}
              data-book={lead.id}
              data-out={isDown || undefined}
              data-face={faceOut || isDown || samples?.has(lead) || undefined}
              title={[record.title, copy, isDown && 'Open full screen'].filter(Boolean).join(' · ')}
              aria-label={[record.title, copy, kindLine(record), isDown && 'open full screen'].filter(Boolean).join(', ')}
              aria-expanded={isDown}
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                event.preventDefault()
                if (event.detail && drag.current?.moved) return
                // The first selection takes the book down; selecting it again fills the screen.
                if (isDown) setFull(true)
                else onOpen(record.id)
              }}
            >
              <CssBook record={record} surfaces={surfacesOf(record)} size="shelf" />
            </SiteLink>
          })}
        </div>
      </div>
      {down && <Lectern record={down} surfaces={surfacesOf(down)} previous={records[at - 1]} next={records[at + 1]} kindLine={kindLine(down)} onOpen={onOpen}
        printings={printingsOf(records[at])} bookId={records[at].id} onFull={() => setFull(true)} />}
      {down && full && <FullBook record={down} printings={printingsOf(records[at])} onClose={(id) => { setFull(false); if (id !== down.id) onOpen(id) }} />}
    </section>
  )
}
