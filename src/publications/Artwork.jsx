// A direct look at a book's recorded artwork. SVGs remain vectors while zooming.
// Only the optional PNG download is rasterised. Neither download uses the 3D texture.
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { datesInText } from '../site/dates.js'
import { assetUrl, readHandbook } from './assets.js'
import { BINDING_ORDER, canUnfold, handbookFile, inferredParts, unfoldHandbook } from './handbook.js'
import { MarginGuides, MarginTable, measurementFor } from './CoverMargins.jsx'
import { EVIDENCE, SURFACE_LABELS } from './catalogue.js'

// The download must be the complete displayed surface. A cropped file or a wrap
// contains other artwork, so the record offers the original file separately.
export const inspectable = (record, surface) => surface.from === 'file' && !surface.crop && Boolean(assetUrl(record, surface.file))

export const fileName = (record, name, surface) => {
  if (!surface?.variantId && canUnfold(record)) return handbookFile(record, name)
  return [record.id, name, surface.variantId].filter(Boolean).join('-') + '.' + surface.file.split('.').at(-1)
}

const savePng = async (url, filename) => {
  const image = new Image()
  image.src = url
  await image.decode()
  const ratio = 2400 / Math.max(image.naturalWidth, image.naturalHeight)
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio))
  canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio))
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw Error('No image')
  const anchor = document.createElement('a')
  anchor.download = filename.replace(/\.svg$/i, '.png')
  anchor.href = URL.createObjectURL(blob)
  anchor.click()
  setTimeout(() => URL.revokeObjectURL(anchor.href), 10000)
}

// In the viewer, every spine reads left to right. The stored orientation stays intact.
export const artworkShape = (record, name, rotate) => {
  const { width, height, thickness } = record.size
  const ratio = name === 'spine' ? height / thickness : name === 'binding' ? 2000 / 1400 + thickness / height : width / height
  return { aspectRatio: String(ratio), '--art-ratio': ratio, '--rotated-width': rotate ? (100 / ratio) + '%' : undefined }
}

const labels = { ...SURFACE_LABELS, binding: 'Full cover' }

// Compose only when requested. Keep the result while switching views, then release
// the URL on close. The image, SVG link and generated PNG use exactly the same file.
const useBinding = (record, enabled) => {
  const [result, setResult] = useState(null)
  useEffect(() => {
    if (!enabled || result) return
    const controller = new AbortController()
    readHandbook(record, controller.signal).then(artwork => {
      if (controller.signal.aborted) return
      const full = unfoldHandbook(record, artwork)
      setResult({ url: URL.createObjectURL(new Blob([full], { type: 'image/svg+xml' })) })
    }).catch(() => { if (!controller.signal.aborted) setResult({ failed: true }) })
    return () => controller.abort()
  }, [record, enabled, result])
  useEffect(() => () => { if (result?.url) URL.revokeObjectURL(result.url) }, [result])
  return result
}

export const ArtworkDialog = ({ record, initial, surfaces, onClose, showGuides = false }) => {
  const [name, setName] = useState(initial)
  const [guides, setGuides] = useState(showGuides)
  const surface = surfaces[name]
  const unfolded = name === 'binding'
  const binding = useBinding(record, unfolded)
  const canSwitch = canUnfold(record, surfaces)
  const measurements = canSwitch && name === 'front' && measurementFor(record.artworkCode)
  const inferred = inferredParts(surfaces)
  const note = unfolded
    ? 'Back, spine and front. ' + (inferred.length ? 'Inferred ' + inferred.join(' and ') + '. Select a side to see the assumptions.' : 'All three sides have source images.')
    : surface.note
  const dialog = useRef(null)
  const well = useRef(null)
  const focus = useRef(null)
  const [zoom, setZoom] = useState(1)
  const [exportStatus, setExportStatus] = useState('')
  const heading = useId()
  const rotate = name === 'spine' && surface.orientation !== 'horizontal'
  const url = unfolded ? binding?.url : assetUrl(record, surface.file)
  const filename = fileName(record, name, surface)
  const type = filename.split('.').at(-1).toUpperCase()
  const switchTo = (next) => {
    if (next === name) return
    focus.current = null
    setZoom(1)
    setExportStatus('')
    setName(next)
  }

  useLayoutEffect(() => {
    dialog.current.showModal()
  }, [])

  // Keep the point in the centre in view. Touch and trackpad scrolling work at all zooms.
  const change = (value) => {
    const el = well.current
    focus.current = [(el.scrollLeft + el.clientWidth / 2) / el.scrollWidth, (el.scrollTop + el.clientHeight / 2) / el.scrollHeight]
    setZoom(Math.min(8, Math.max(1, value)))
  }
  useLayoutEffect(() => {
    const el = well.current
    if (!focus.current) return
    el.scrollLeft = el.scrollWidth * focus.current[0] - el.clientWidth / 2
    el.scrollTop = el.scrollHeight * focus.current[1] - el.clientHeight / 2
  }, [zoom])
  const keyDown = (event) => {
    event.stopPropagation()
    if (event.ctrlKey || event.metaKey || !url) return
    if (event.key === '+' || event.key === '=') change(zoom * 2)
    if (event.key === '-') change(zoom / 2)
    if (event.key === '0') change(1)
  }
  const exportPng = async () => {
    setExportStatus('saving')
    try {
      await savePng(url, filename)
      setExportStatus('')
    } catch {
      setExportStatus('failed')
    }
  }
  return (
    <dialog ref={dialog} className="pub-art" aria-labelledby={heading} onClose={onClose} data-spine={name === 'spine' || undefined} data-full={unfolded || undefined}
      onKeyDown={keyDown} onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
      <div className="pub-art__panel">
        <header className="pub-art__bar">
          <h3 id={heading}>
            {canSwitch ? record.artworkCode : surface.label ?? EVIDENCE[surface.evidence]} · {labels[name]}
            <span className="pub__small">{record.title}</span>
          </h3>
          <button type="button" aria-label="Close artwork" onClick={() => dialog.current.close()}>×</button>
        </header>
        {canSwitch && (
          <div className="pub-art__sides" role="group" aria-label="Cover views">
            {[...BINDING_ORDER, 'binding'].map(side => (
              <button key={side} type="button" aria-pressed={name === side} onClick={() => switchTo(side)}>
                {side === 'binding' ? 'Full cover' : labels[side].split(' ')[0]}
                <small>{side === 'binding' ? 'Unfolded' : surfaces[side].evidence === 'inferred' ? 'Inferred' : 'Documented'}</small>
              </button>
            ))}
          </div>
        )}
        <div key={name} className="pub-art__well" ref={well} role="region" aria-label="Artwork" tabIndex={0}>
          {url ? (
            <div className="pub-art__print" style={{ ...artworkShape(record, name, rotate), '--art-zoom': zoom }}>
              <img src={url} alt={record.title + ' · ' + labels[name]} draggable="false" data-rotate={rotate || undefined} />
              {measurements && guides && <MarginGuides data={measurements} />}
            </div>
          ) : <p role="status">{binding?.failed ? 'Could not load all three drawings. The individual sides are still available.' : 'Assembling cover…'}</p>}
        </div>
        <div className="pub-art__details">
          {measurements && <button type="button" className="pub-art__toggle" aria-pressed={guides} onClick={() => setGuides(!guides)}>{guides ? 'Hide margins' : 'Show margins'}</button>}
          {measurements && guides ? <MarginTable data={measurements} /> : note && <p className="pub-art__note">{datesInText(note)}</p>}
        </div>
        <footer className="pub-art__bar">
          <div className="pub-art__tools" role="group" aria-label="Artwork zoom">
            <button type="button" aria-label="Zoom out" disabled={!url || zoom === 1} onClick={() => change(zoom / 2)}>−</button>
            <button type="button" aria-label="Fit artwork" disabled={!url} onClick={() => change(1)}>{zoom === 1 ? 'Fit' : zoom + '×'}</button>
            <button type="button" aria-label="Zoom in" disabled={!url || zoom === 8} onClick={() => change(zoom * 2)}>+</button>
          </div>
          {url && <div className="pub-art__tools" role="group" aria-label="Downloads">
            <a href={url} download={filename} aria-label={'Download ' + type}>{type} ↓</a>
            {type === 'SVG' && <button type="button" disabled={exportStatus === 'saving'} onClick={exportPng} aria-label="Download PNG">{exportStatus === 'saving' ? '…' : 'PNG ↓'}</button>}
          </div>}
        </footer>
        {exportStatus === 'failed' && <p role="alert">The PNG export failed. The original SVG is available above.</p>}
      </div>
    </dialog>
  )
}
