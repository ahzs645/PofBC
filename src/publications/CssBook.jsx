// A book drawn in CSS 3D: its spine facing out, the front cover running back from the spine's
// right edge. It is how the shelf shows each publication (light enough for a whole shelf, with no
// WebGL), and how the 3D view falls back where WebGL is off. After elishacoad/3d-bookshelf's CSS
// renderer, written afresh.
//
// The large view uses the recorded proportions. The shelf widens thin spines for legibility and
// touch, and keeps browsing labels on plain and inferred spines.
// Pictures are the small copies where there are any (assets.js previewOf), and load lazily.

import { heightInMm, proportionsOf, wrapRegions } from './catalogue.js'
import { SpineLabel } from './SpineLabel.jsx'
import { previewOf } from './assets.js'

const HEIGHTS = { shelf: 240, large: 360 }
// On the shelf, 1.15 px a millimetre: a 210 mm book stands about as tall as one of unknown size.
const SHELF_SCALE = 1.15
const SHELF_RANGE = [110, 400]
const MIN_SPINE = 12

/** The book's height on screen, in pixels. */
export const shelfHeightOf = (record, size = 'shelf') => {
  const mm = size === 'shelf' ? heightInMm(record) : null
  if (!mm) return HEIGHTS[size]
  return Math.round(Math.min(SHELF_RANGE[1], Math.max(SHELF_RANGE[0], mm * SHELF_SCALE)))
}

/** A face's picture: a ready-cut small copy, its own file, or its slice of a flattened wrap. */
const Face = ({ record, name, surface }) => {
  const preview = previewOf(record, name, surface)
  if (!preview) return null
  if (!preview.cropped && surface.from === 'wrap') {
    const part = wrapRegions(record)[name]
    return <span className="css-book__art" style={{ backgroundImage: `url("${preview.url}")`, backgroundSize: `${100 / part.w}% 100%`, backgroundPosition: `${part.w < 1 ? part.x / (1 - part.w) * 100 : 0}% 0` }} />
  }
  // A small copy is already upright; a vector spine drawn lying down is turned here.
  if (!preview.cropped && name === 'spine' && surface.orientation === 'horizontal') {
    return <img className="css-book__art css-book__art--quarter" src={preview.url} alt="" draggable="false" loading="lazy" decoding="async" style={{ width: 'var(--h)', height: 'var(--t)', left: 'var(--t)' }} />
  }
  return <img className="css-book__art" src={preview.url} alt="" draggable="false" loading="lazy" decoding="async" />
}

/**
 * @param {object} props
 * @param {object} props.record
 * @param {object} props.surfaces   From surfacesOf(record).
 * @param {'shelf'|'large'} [props.size]
 * @param {boolean} [props.turned]   Turned to show the front cover as well as the spine.
 */
export const CssBook = ({ record, surfaces, size = 'shelf', turned = false }) => {
  const p = proportionsOf(record)
  const height = shelfHeightOf(record, size)
  const width = Math.round(p.width * height)
  const spine = Math.max(MIN_SPINE, Math.round(p.thickness * height))
  const generated = !surfaces.spine.file || (size === 'shelf' && (surfaces.spine.plain || surfaces.spine.evidence === 'inferred'))
  const dimensions = size === 'shelf'
    ? { '--ratio': p.width, ...(heightInMm(record) ? { '--h': `${height}px` } : {}) }
    : { '--w': `${width}px`, '--h': `${height}px`, '--t': `${spine}px` }
  return (
    <span
      className={`css-book css-book--${size}`}
      data-turned={turned || undefined}
      style={{ ...dimensions, '--stock': record.stock ?? '#e9e4d8', '--pages': record.pages ?? '#f1ece0' }}
    >
      <span className="css-book__body">
        <span className="css-book__spine" style={{ backgroundColor: surfaces.spine.stock }} title={generated && size !== 'shelf' ? 'Spine label generated from the title' : undefined}>
          {generated
            ? size === 'shelf' ? <SpineLabel record={record} /> : <span className="css-book__lettered">{record.title}</span>
            : <Face record={record} name="spine" surface={surfaces.spine} />}
        </span>
        <span className="css-book__front">
          {surfaces.front.file
            ? <Face record={record} name="front" surface={surfaces.front} />
            : <span className="css-book__placeholder">{record.title}<small>Cover missing</small></span>}
        </span>
      </span>
    </span>
  )
}

/**
 * The front cover alone, flat, filling its box at the record's proportions: for a card. Its own
 * picture, its slice of a flattened wrap, or the title on the paper colour where there is no
 * artwork yet.
 */
export const FlatCover = ({ record, surfaces }) => {
  const surface = surfaces.front
  const preview = previewOf(record, 'front', surface)
  const style = { aspectRatio: `${record.size.width} / ${record.size.height}`, '--stock': record.stock ?? '#e9e4d8' }
  // A card's well is about four wide to five high: a wider cover is held by its width, not its height.
  const shape = record.size.width / record.size.height > 0.8 ? ' flat-cover--wide' : ''
  if (preview?.cropped) return <img className={`flat-cover${shape}`} src={preview.url} alt="" loading="lazy" decoding="async" style={style} />
  if (preview && surface.from === 'wrap') {
    // The wrap drawn at the width that makes the front its slice, set to its right-hand end.
    const part = wrapRegions(record).front
    return <span className={`flat-cover${shape}`} style={{ ...style, backgroundImage: `url("${preview.url}")`, backgroundSize: `${100 / part.w}% 100%`, backgroundPosition: `${(part.x / (1 - part.w)) * 100}% 0` }} />
  }
  return <span className={`flat-cover flat-cover--lettered${shape}`} style={style}><span>{record.title}<small>Cover missing</small></span></span>
}
