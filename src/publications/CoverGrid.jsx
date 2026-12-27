// Compare printings in the grid without loading the 3D viewer or fetching combined SVGs.
import { useEffect, useRef, useState } from 'react'
import { datesInText, formatDate } from '../site/dates.js'
import { SiteLink } from '../site/navigation.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { assetUrl, previewOf, readHandbook } from './assets.js'
import { surfacesOf, wrapRegions } from './catalogue.js'
import { ArtworkDialog, artworkShape, inspectable } from './Artwork.jsx'
import { MarginGuides, measurementFor } from './CoverMargins.jsx'
import { FlatCover } from './CssBook.jsx'
import { BINDING_ORDER, canUnfold, inferredParts } from './handbook.js'

export const PARTS = [
  { value: 'front', label: 'Fronts' },
  { value: 'spine', label: 'Spines' },
  { value: 'back', label: 'Backs' },
  { value: 'binding', label: 'Full covers' },
  { value: 'margins', label: 'Margins' }
]

const COPIES = [
  { value: 'one', label: 'One per book' },
  { value: 'all', label: 'Every printing' }
]

const Download = ({ books }) => {
  const [count, setCount] = useState(null)
  const [failed, setFailed] = useState(false)
  const controller = useRef(null)
  useEffect(() => () => controller.current?.abort(), [])
  const download = async () => {
    const abort = new AbortController()
    controller.current = abort
    setFailed(false)
    setCount(0)
    try {
      const { handbookArchive } = await import('./handbookArchive.js')
      const file = await handbookArchive(books, readHandbook, setCount, abort.signal)
      if (abort.signal.aborted) return
      const link = document.createElement('a')
      link.href = URL.createObjectURL(file)
      link.download = 'BC-Museum-' + (books.length === 1 ? books[0].artworkCode : books.length + '-handbooks') + '.zip'
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 30000)
    } catch {
      if (!abort.signal.aborted) setFailed(true)
    } finally {
      if (!abort.signal.aborted) setCount(null)
    }
  }
  return (
    <div className="pubs__archive">
      <button type="button" onClick={download} disabled={count != null} title="Separate sides, unfolded covers and the source catalogue for every printing of the handbooks shown">
        {count == null ? 'Download ' + books.length + (books.length === 1 ? ' printing' : ' printings') + ' · SVG ZIP ↓' : 'Preparing ' + count + ' / ' + books.length}
      </button>
      {failed && <span role="alert">Download failed. Try again or open one cover.</span>}
    </div>
  )
}

/** `records` is every matching printing: the ZIP holds them all, however many cards are shown. */
export const CoverGridTools = ({ records, part, printings, onChange }) => {
  const books = records.filter(record => canUnfold(record))
  return (
    <div className="pubs__compare">
      <Segmented compact ariaLabel="Compare artwork" options={PARTS} value={part} onChange={part => onChange({ part })} />
      <Segmented compact ariaLabel="Printings" options={COPIES} value={printings} onChange={printings => onChange({ printings })} />
      {books.length > 0 && <Download key={books.map(b => b.artworkCode).join('-')} books={books} />}
    </div>
  )
}

const Preview = ({ record, surfaces, part }) => {
  if (part === 'margins') {
    const data = measurementFor(record.artworkCode)
    if (!data) return <FlatCover record={record} surfaces={surfaces} />
    return (
      <span className="pubs__proof">
        <img loading="lazy" decoding="async" alt="" src={assetUrl(record, surfaces.front.file)} />
        <MarginGuides data={data} />
      </span>
    )
  }
  if (part === 'binding') {
    if (!canUnfold(record, surfaces)) {
      const wrap = assetUrl(record, record.wrap?.file)
      return wrap && !record.wrap.crop ? <img loading="lazy" decoding="async" alt="" src={wrap} /> : <span>Full cover unavailable</span>
    }
    const thickness = record.size.thickness / record.size.height
    const whole = 2000 / 1400 + thickness
    return (
      <span className="pubs__proof" style={{ aspectRatio: String(whole), backgroundColor: record.stock }}>
        {BINDING_ORDER.map(side => (
          <img key={side} loading="lazy" decoding="async" alt="" src={assetUrl(record, surfaces[side].file)}
            style={{ width: 100 * (side === 'spine' ? thickness : 1000 / 1400) / whole + '%' }} />
        ))}
      </span>
    )
  }
  const surface = surfaces[part]
  const preview = previewOf(record, part, surface)
  if (!preview) return <span>{part === 'spine' ? 'Spine' : 'Back'} unrecorded</span>
  const rotate = part === 'spine' && (surface.orientation !== 'horizontal' || (surface.crop && preview.cropped))
  const region = surface.from === 'wrap' && !preview.cropped ? wrapRegions(record)[part] : null
  const picture = region ? {
    backgroundImage: 'url("' + preview.url + '")', backgroundSize: (100 / region.w) + '% 100%',
    backgroundPosition: (100 * region.x / (1 - region.w)) + '% 0'
  } : {}
  if (part === 'back' && !region) return <img loading="lazy" decoding="async" alt="" src={preview.url} />
  return (
    <span className="pubs__proof" style={artworkShape(record, part, rotate)}>
      {region ? <span style={picture} data-rotate={rotate || undefined} /> :
        <img loading="lazy" decoding="async" alt="" src={preview.url} data-rotate={rotate || undefined} />}
    </span>
  )
}

export const CoverGrid = ({ works, part, linkTo }) => {
  const [inspect, setInspect] = useState(null)
  const margins = part === 'margins'
  const name = margins ? 'front' : part
  return (
    <div className="pubs__panel">
      {margins && (
        <p className="pubs__guide-note">
          The dashed guides follow each design’s printed frame or rules. The solid line marks the first text.
          The numbers below each handbook use the source image on a 1,000 × 1,400 frame. Select a cover to compare it with the SVG.
        </p>
      )}
      <div className="pubs__grid" data-part={part}>
        {works.map(({ lead: record, printings }) => {
          const surfaces = surfacesOf(record)
          const full = part === 'binding'
          const data = margins && measurementFor(record.artworkCode)
          const enlarge = full ? canUnfold(record, surfaces) : inspectable(record, surfaces[name])
          const inferred = inferredParts(surfaces).filter(side => full || side === part)
          const label = full ? 'full cover' : part
          const identity = record.artworkCode ?? record.title
          const documented = full ? enlarge || (record.wrap?.file && !record.wrap.crop) : surfaces[name].file
          const evidence = margins ? (data ? 'First text ' + data.first[0] + ' from top' : 'Margins unavailable') :
            inferred.length ? 'Inferred ' + inferred.join(' and ') : documented ? 'Documented' : ''
          const image = <Preview record={record} surfaces={surfaces} part={part} />
          return (
            <article key={record.id} className="pubs__card">
              {enlarge ? (
                <button type="button" className="pubs__thumb" aria-label={'Enlarge ' + identity + ' ' + label} aria-haspopup="dialog" onClick={() => setInspect(record)}>{image}</button>
              ) : <span className="pubs__thumb">{image}</span>}
              <SiteLink to={linkTo(record.id)} className="pubs__card-text">
                <span className="pubs__dated" data-inferred={inferred.length > 0 || undefined}>{[record.artworkCode, evidence].filter(Boolean).join(' · ')}</span>
                {data && data.guide !== 'top trim' && <span className="pubs__dated">Gap from {data.guide} · {data.gap[0]}</span>}
                <span className="pubs__title">{record.title}</span>
                <span className="pubs__issuer">{(printings.length > 1 ? [printings.length + ' printings'] : [record.edition && datesInText(record.edition), formatDate(record.when)]).filter(Boolean).join(' · ')}</span>
              </SiteLink>
            </article>
          )
        })}
      </div>
      {inspect && <ArtworkDialog record={inspect} initial={name} showGuides={margins} surfaces={surfacesOf(inspect)} onClose={() => setInspect(null)} />}
    </div>
  )
}
