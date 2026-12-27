// The cards the plates and their decals are listed on (PlatesView.jsx, DecalsView.jsx).

import { useEffect, useRef, useState } from 'react'
import { BRITISH_COLUMBIA } from 'plateforge/bc'
import { PlateDrawing, samplePlate, statusBadge } from 'plateforge'
import './plates.css'

const isPlainClick = (event) => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey

/** Hands a plain click to the page; any other (a new tab, a download) is the link's own. */
export const onPlainClick = (run) => (event) => { if (isPlainClick(event)) { event.preventDefault(); run(event) } }

/**
 * A thumbnail drawn once it nears the screen: a family can hold eighty plates, each a full SVG
 * scene, and most of the page is below the fold. `plate` is one to draw instead of the design's sample.
 */
export const LazyPlate = ({ format, plate, detail = 600 }) => {
  const box = useRef(null)
  const [shown, setShown] = useState(() => typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    if (shown || !box.current) return undefined
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) { setShown(true); observer.disconnect() }
    }, { rootMargin: '600px 0px' })
    observer.observe(box.current)
    return () => observer.disconnect()
  }, [shown])
  return (
    <span ref={box} className="plates__thumb">
      {shown && <PlateDrawing plate={plate?.() ?? samplePlate(BRITISH_COLUMBIA, format)} detail={detail} className="plates__art" />}
    </span>
  )
}

/**
 * Whether a card's second line only says again what its name opens with: "1913 · porcelain" over
 * "1913", or "1904–12 · leather" over "1904–1912". Most designs are named by their years.
 */
export const repeatsLabel = (meta, label) => {
  if (!meta || meta === label || label.startsWith(meta)) return true
  const range = /^(\d{4})–(\d{4})$/.exec(meta)
  return Boolean(range && label.startsWith(`${range[1]}–${range[2].slice(2)}`))
}

/** A design's card: its drawn sample, name, period or era, and any status PlateForge gives it. */
export const PlateCard = ({ format, plate, meta, href, onOpen, cardRef }) => (
  <a ref={cardRef} className="plates__card" href={href} onClick={onPlainClick(onOpen)}>
    <LazyPlate format={format} plate={plate} />
    <span className="plates__card-text">
      <span className="plates__title">{format.label}</span>
      <span className="plates__meta">
        {!repeatsLabel(meta, format.label) && meta}
        {statusBadge(format) && <span className="plates__status">{statusBadge(format)}</span>}
      </span>
    </span>
  </a>
)
