// A book taken off the shelf: it comes forward and turns to its cover, and its cover opens and
// closes, all on the shelf page without leaving it. On a wide screen it stands on a lectern under
// its shelf; on a phone the same lectern rises as a sheet from the bottom of the screen, and a swipe
// down on its handle puts the book back. A sideways swipe on the book (or the arrow keys) steps to
// its neighbours on the shelf; a tap on the cover opens or closes it. Escape puts it back.
//
// Drawn in CSS 3D, like the shelf, so it needs no WebGL and opens at once; the publication's own
// page keeps the WebGL turntable. Sizes come from the record's proportions through CSS variables,
// so one book is drawn the same at any screen size.
//
// The inside is not scanned for any book yet, so the opened cover shows the inside board in the
// paper colour and a title page lettered from the record, and says so.

import { datesInText } from '../site/dates.js'
import { useEffect, useRef, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { BINDINGS, EVIDENCE, proportionsOf, wrapRegions } from './catalogue.js'
import { assetUrl, previewOf } from './assets.js'

const SWIPE = 50
const TAP = 8
const DISMISS = 90

/**
 * A surface's picture sized by the book's CSS variables: the full file where it is uncut (sharper
 * at this size than the small copy), otherwise the small copy, or its slice of a flattened wrap.
 */
const Art = ({ record, name, surface }) => {
  const preview = previewOf(record, name, surface)
  if (!preview) return null
  if (!preview.cropped && surface.from === 'wrap') {
    const part = wrapRegions(record)[name]
    return <span className="ob__art" style={{ backgroundImage: `url("${preview.url}")`, backgroundSize: `${100 / part.w}% 100%`, backgroundPosition: `${(part.x / (1 - part.w)) * 100}% 0` }} />
  }
  if (!preview.cropped && name === 'spine' && surface.orientation === 'horizontal') {
    return <img className="ob__art ob__art--quarter" src={preview.url} alt="" draggable="false" decoding="async" />
  }
  const full = !surface.crop && surface.from === 'file' ? assetUrl(record, surface.file) : null
  return <img className="ob__art" src={full ?? preview.url} alt="" draggable="false" decoding="async" />
}

/** The book itself: covers, spine, page edges and a first page, the front cover hinged at the spine. */
export const OpenableBook = ({ record, surfaces, open, side }) => {
  const p = proportionsOf(record)
  const issuer = record.issuers[0]?.name
  return (
    <div className="ob" data-open={open || undefined} data-side={side} style={{ '--rw': p.width, '--rt': p.thickness, '--stock': record.stock ?? '#e9e4d8', '--pages': record.pages ?? '#f1ece0' }}>
      <div className="ob__lift">
        <div className="ob__body">
          <div className="ob__face ob__back">{surfaces.back.file ? <Art record={record} name="back" surface={surfaces.back} /> : null}</div>
          <div className="ob__face ob__spine">
            {surfaces.spine.file
              ? <Art record={record} name="spine" surface={surfaces.spine} />
              : <span className="ob__lettered">{record.title}</span>}
          </div>
          <div className="ob__face ob__edge ob__edge--fore" />
          <div className="ob__face ob__edge ob__edge--head" />
          <div className="ob__face ob__edge ob__edge--foot" />
          <div className="ob__face ob__page" aria-hidden={!open}>
            <span className="ob__page-title">{record.title}</span>
            {record.subtitle && <span className="ob__page-sub">{record.subtitle}</span>}
            {issuer && <span className="ob__page-issuer">{issuer}</span>}
            {record.when && <span className="ob__page-when">{datesInText(record.when)}</span>}
            <span className="ob__page-note">Title page lettered from the record; the inside has not been scanned.</span>
          </div>
          <div className="ob__cover">
            <div className="ob__face ob__cover-out">
              {surfaces.front.file
                ? <Art record={record} name="front" surface={surfaces.front} />
                : <span className="ob__placeholder">{record.title}</span>}
            </div>
            <div className="ob__face ob__cover-in" />
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * @param {object} props
 * @param {object} props.record
 * @param {object} props.surfaces   From surfacesOf(record).
 * @param {object|null} props.previous  The book to its left on the shelf.
 * @param {object|null} props.next      The book to its right.
 * @param {(id: string|null) => void} props.onOpen  Take another book down, or (null) put this one back.
 * @param {string} props.kindLine
 */
export const Lectern = ({ record, surfaces, previous, next, onOpen, kindLine }) => {
  const [open, setOpen] = useState(false)
  const [side, setSide] = useState('front')
  const [drag, setDrag] = useState(0)
  const heading = useRef(null)
  const panel = useRef(null)
  const close = () => onOpen(null)

  // A new book comes down closed and front out, and the reader's attention goes to it.
  useEffect(() => {
    setOpen(false)
    setSide('front')
    heading.current?.focus({ preventScroll: true })
    panel.current?.scrollIntoView?.({ block: 'nearest', behavior: globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [record.id])

  // On a phone the lectern is a sheet over the page, so the page under it stays still.
  useEffect(() => {
    const root = globalThis.document?.documentElement
    root?.classList.add('pubs-sheet-open')
    return () => root?.classList.remove('pubs-sheet-open')
  }, [])

  const onKeyDown = (event) => {
    if (event.key === 'Escape') { event.preventDefault(); close() }
    else if (event.key === 'ArrowLeft' && previous && !event.target.closest('input, select')) { event.preventDefault(); onOpen(previous.id) }
    else if (event.key === 'ArrowRight' && next && !event.target.closest('input, select')) { event.preventDefault(); onOpen(next.id) }
  }

  // On the book: a tap opens or closes the cover; a sideways swipe steps along the shelf.
  const press = useRef(null)
  const bookDown = (event) => { press.current = { x: event.clientX, y: event.clientY } }
  const bookUp = (event) => {
    const start = press.current
    press.current = null
    if (!start) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy) * 1.4) {
      const to = dx < 0 ? next : previous
      if (to) onOpen(to.id)
    } else if (Math.abs(dx) < TAP && Math.abs(dy) < TAP) {
      if (side === 'back') setSide('front')
      else setOpen((value) => !value)
    }
  }

  // On the sheet's handle: a swipe down puts the book back.
  const grab = useRef(null)
  const grabDown = (event) => {
    grab.current = event.clientY
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }
  const grabMove = (event) => { if (grab.current !== null) setDrag(Math.max(0, event.clientY - grab.current)) }
  const grabUp = () => {
    if (grab.current === null) return
    grab.current = null
    if (drag > DISMISS) close()
    else setDrag(0)
  }

  const binding = BINDINGS[record.binding]
  const inside = open && side === 'front'
  return (
    <div className="lectern" onKeyDown={onKeyDown}>
      <div className="lectern__backdrop" onClick={close} aria-hidden="true" />
      <section
        className="lectern__panel"
        ref={panel}
        aria-labelledby={`lectern-${record.id}`}
        style={drag ? { transform: `translateY(${drag}px)`, transition: 'none' } : undefined}
      >
        <div className="lectern__grab" onPointerDown={grabDown} onPointerMove={grabMove} onPointerUp={grabUp} onPointerCancel={grabUp} aria-hidden="true"><span /></div>
        <div className="lectern__stage" onPointerDown={bookDown} onPointerUp={bookUp} onPointerCancel={() => { press.current = null }}>
          <OpenableBook key={record.id} record={record} surfaces={surfaces} open={inside} side={side} />
        </div>
        <div className="lectern__info">
          <p className="lectern__kind">{kindLine}</p>
          <h3 id={`lectern-${record.id}`} ref={heading} tabIndex={-1}>
            {record.title}{record.edition ? <span className="lectern__edition"> · {record.edition}</span> : null}
          </h3>
          {record.issuers[0] && <p className="lectern__issuer">{record.issuers[0].name}</p>}
          {record.blurb && <p className="lectern__blurb">{datesInText(record.blurb)}</p>}
          <div className="lectern__actions" role="group" aria-label="Handle the book">
            <button type="button" aria-pressed={inside} onClick={() => { setSide('front'); setOpen((value) => side === 'back' ? true : !value) }}>
              {inside ? 'Close the cover' : 'Open the cover'}
            </button>
            <button type="button" aria-pressed={side === 'back'} onClick={() => { setOpen(false); setSide((value) => (value === 'back' ? 'front' : 'back')) }}>
              {side === 'back' ? 'Show the front' : 'Turn it over'}
            </button>
          </div>
          <p className="lectern__evidence">
            {side === 'back' ? 'Back' : 'Front'}: {EVIDENCE[(side === 'back' ? surfaces.back : surfaces.front).evidence]}
            {inside ? ' · inside: generated' : ''}
            {binding && !binding.built ? ` · ${binding.label}, drawn as a plain block` : ''}
          </p>
          <div className="lectern__nav">
            <button type="button" className="lectern__step" disabled={!previous} onClick={() => previous && onOpen(previous.id)} aria-label={previous ? `Previous on the shelf: ${previous.title}` : 'No previous book on this shelf'} title={previous?.title}>‹</button>
            <button type="button" className="lectern__step" disabled={!next} onClick={() => next && onOpen(next.id)} aria-label={next ? `Next on the shelf: ${next.title}` : 'No next book on this shelf'} title={next?.title}>›</button>
            <SiteLink className="lectern__more" to={{ view: 'publications', publication: record.id }}>Record and 3D view</SiteLink>
            <button type="button" className="lectern__close" onClick={close}>Put it back</button>
          </div>
        </div>
      </section>
    </div>
  )
}
