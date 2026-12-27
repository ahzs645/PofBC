// One patch: the drawing sewn by Patcher's digitizer on a stage that zooms, with the reconstruction
// and its source evidence a tab away or side by side. Source images retain their proportions; no
// unregistered overlay is implied.

import { datesInText } from '../site/dates.js'
import { useDeferredValue, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createDigitizer, profileOf, renderTextured, threadColor, threadColors, writeDst, writeExp } from 'patcher'
import { LIBRARY, cardLabel, loadPatchSvg, variantsOf } from './library.js'
import { Segmented } from '../site/Segmented.jsx'
import { Disclosure } from '../site/Disclosure.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { PatchHistory } from './PatchDetails.jsx'
import { photosOf, primaryLink, selectedLink } from './patchPhotos.js'
import sourceCrops from './sourceCrops.json'
import { SourceOverlay } from './SourceOverlay.jsx'
import { PatchStage } from './PatchStage.jsx'
import { plainLabel, splitLabel } from './patchCatalogue.js'
import { VIEW_DEFAULTS, asMade, exportScale, exportSize, loadView, modeFor, saveView } from './patchView.js'
import { Select } from '../site/ui/Select.jsx'
import { Slider } from '../site/ui/Slider.jsx'
import { PHOTO_PIN_COPY } from '../pins/photoPinCopy.js'
import { placesForPin, withPlaceLinks } from '../places/municipalities.js'
import { placesForRecord } from '../places/localObjects.js'
import { linksFor } from '../pins/objectLinks.js'
import { SiteLink } from '../site/navigation.jsx'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'

/** Patcher's own site, which opens a library patch with every digitizing setting exposed. */
const PATCHER_URL = 'https://ahzs645.github.io/patcher/'
const REVIEW_URL = `${import.meta.env.BASE_URL}patch-review/index.json`
const REVIEW_LABELS = {
  refine: 'Needs refinement',
  reconstruct: 'Needs reconstruction',
  retain: 'Reviewed · retain',
  'source-limited': 'Limited source',
  interpretation: 'Interpretation'
}

const reviewAssetUrl = (path) => {
  if (!path) return null
  if (/^https?:\/\//i.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}

const SIZES = [
  { value: '76', label: '3″', title: '76 mm wide' },
  { value: '89', label: '3½″', title: '89 mm wide' },
  { value: '102', label: '4″', title: '102 mm wide' },
  { value: '127', label: '5″', title: '127 mm wide' }
]
const BORDERS = [
  { value: 'merrow', label: 'Merrow', title: 'An overlocked edge, as most cloth patches have' },
  { value: 'satin', label: 'Satin', title: 'A satin-stitch edge' },
  { value: 'none', label: 'Cut', title: 'Cut to shape, with no sewn edge' }
]
const FINISHES = [
  { value: 'matte', label: 'Matte', title: 'Polyester or cotton thread' },
  { value: 'glossy', label: 'Glossy', title: 'Rayon thread with a satin sheen' }
]
const GROUNDS = [
  { value: 'cloth', label: 'Twill', title: 'Sewn on a cloth ground: the largest colour is bare twill, as on most cloth patches' },
  { value: 'stitched', label: 'Stitched', title: 'Every colour is covered with thread' }
]
const FELT_GROUNDS = [{ value: 'cloth', label: 'Felt', title: 'Sewn on felt, as this one was' }, GROUNDS[1]]
// Short, so the row stays one line (it scrolls sideways on a phone).
const MODE_LABELS = { embroidery: 'Embroidery', vector: 'Vector', source: 'Source', compare: 'Compare', overlay: 'Overlay' }
const MODE_TITLES = { overlay: 'The drawing laid over its source', compare: 'The source beside the reconstruction' }
/** Sewn results kept so that going back to a setting does not sew it again. */
const SEWN_LIMIT = 8

const storage = () => { try { return globalThis.localStorage } catch { return null } }

const mergedLabels = new Map(LIBRARY.merged.map((m) => [m.id, m.label]))

const download = (blob, name) => {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

// A profile is what the patch's source photograph shows about how it was made (vendor/patcher
// library/profiles.json): the thread a drawn colour really is, the cloth, the edge.
const textured = (result, profile, finish, lightDeg, scale, canvas) => renderTextured(result, {
  scale,
  lightDeg,
  colors: threadColors(profile, result.palette),
  borderColor: threadColor(profile, result.borderColor),
  dropShadow: true,
  finish,
  cloth: profile?.cloth
}, canvas)

/**
 * @param {object} props
 * @param {object} props.patch      A resolved library patch (patcher/library).
 * @param {object} props.org        Its organization.
 * @param {{index: number, count: number}} props.position  Where it sits among the organization's patches.
 * @param {object|null} props.previous
 * @param {object|null} props.next
 * @param {(patch: object) => void} props.onOpen
 * @param {() => void} props.onClose
 */
export const PatchViewer = ({ patch, org, position, previous, next, onOpen, onClose, noun = 'patches' }) => {
  const photos = photosOf(patch)
  const primaryUrl = primaryLink(patch, photos)
  // How the patch is looked at is kept from one patch to the next, and for the next visit.
  const [view, setView] = useState(() => loadView(storage()))
  const set = (change) => setView((current) => { const next = { ...current, ...change }; saveView(storage(), next); return next })
  const { widthMm, finish } = view
  // Dragging the light re-renders the canvas; let the slider stay ahead of it.
  const lightDeg = useDeferredValue(view.lightDeg)
  const sewn = useRef(new Map())
  const profile = profileOf(patch.id)
  const made = asMade(VIEW_DEFAULTS, profile?.params)
  const { border, ground } = asMade(view, profile?.params)
  // Picking what the patch was made with goes back to following each patch.
  const pick = (key, value) => set({ [key]: value === made[key] ? null : value })
  const [sewOut, setSewOut] = useState(null)
  const [status, setStatus] = useState({ patchId: patch.id, phase: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const [reviewIndex, setReviewIndex] = useState({ status: 'loading', data: null })
  const [reviewAttempt, setReviewAttempt] = useState(0)
  const [sourceSelection, setSourceSelection] = useState(null)
  const [failedSource, setFailedSource] = useState(null)
  // The whole drawing: library patches are stored with their shared crests and outlines apart, and
  // loadPatchSvg joins them back into the atlas's file (checked against its SHA-256).
  const [loadedDrawing, setLoadedDrawing] = useState(null)
  const canvas = useRef(null)

  // Variants share this viewer so width and finish survive a switch. Match every asynchronous
  // result to its input before rendering: effects alone run too late to prevent one stale frame.
  const drawing = loadedDrawing?.patchId === patch.id ? loadedDrawing : null
  const result = sewOut?.patchId === patch.id && sewOut?.drawingUrl === drawing?.url &&
    sewOut?.widthMm === widthMm && sewOut?.border === border && sewOut?.ground === ground ? sewOut.result : null
  const phase = status.patchId === patch.id ? status.phase : 'loading'
  const ready = phase === 'ready' && Boolean(result)
  const busy = !ready && phase !== 'failed-source' && phase !== 'failed-sewing'

  // A design PofBC added without a source image has nothing to compare: it shows its own story instead.
  const showSourceReview = patch.collection === 'patches' && !patch.photo && !(patch.added && !patch.sightings.length)
  const hasSources = showSourceReview || Boolean(patch.photo && patch.sources?.length)
  const connections = patch.photo
    ? withPlaceLinks(linksFor(patch.id), placesForPin.photo(patch.id))
    : withPlaceLinks(patch.links, placesForRecord(patch.collection, 'patch', patch.id))
  const review = showSourceReview ? reviewIndex.data?.patches.find((entry) => entry.id === patch.id) ?? null : null
  const reviewIsCurrent = !review?.svgSha256 || review.svgSha256 === patch.sha256
  const candidateChanges = Array.isArray(review?.candidateChanges)
    ? review.candidateChanges.filter((change) => typeof change === 'string' && change.trim())
    : []
  const sources = patch.photo ? patch.sources.map(({ id, crop, size, medium }) => ({
    occurrenceId: id, cropUrl: crop, width: size[0], height: size[1], medium
  })) : Array.isArray(review?.sources) ? review.sources : []
  const source = sources.find((entry) => sourceSelection?.patchId === patch.id && entry.occurrenceId === sourceSelection.occurrenceId) ?? sources[0] ?? null
  const sourceCropUrl = reviewAssetUrl(source?.cropUrl)
  const sourceKey = `${patch.id}:${source?.occurrenceId ?? ''}:${sourceCropUrl ?? ''}`
  const sourceAvailable = Boolean(sourceCropUrl) && failedSource !== sourceKey
  // A selected occurrence must link to its own full source, never another specimen's image.
  const sourceUrl = source ? selectedLink(patch, source) : patch.sourceUrl || photos.find((photo) => photo.sourceUrl)?.sourceUrl
  const sourceTitle = source?.sourceKind === 'vector' ? 'Vector reference' : 'Source reference'
  const reference = patch.photo && source
    ? { sources: patch.sources.filter(entry => entry.id === source.occurrenceId) }
    : sourceCrops[patch.id]
  const textile = ['Cloth patch', 'Cloth rocker', 'Cloth embroidery'].includes(patch.medium)
  const [adaptation, setAdaptation] = useState(null)
  const preferredMode = !textile && view.mode === 'embroidery' && adaptation !== patch.id ? 'vector' : view.mode
  const mode = modeFor(preferredMode, hasSources, Boolean(reference))
  const sew = mode === 'embroidery' || mode === 'compare'
  const options = Object.entries(MODE_LABELS)
    .filter(([id]) => id === 'overlay' ? Boolean(reference) : hasSources || (id !== 'source' && id !== 'compare'))
    .map(([value, label]) => ({ value, label, title: value === 'embroidery' && !textile ? 'An embroidery adaptation of a design that was not sewn' : MODE_TITLES[value] }))
  const modeSwitch = <Segmented ariaLabel="View" options={options} value={mode} onChange={(value) => {
    if (!textile && value === 'embroidery') setAdaptation(patch.id)
    set({ mode: value })
  }} compact />

  useEffect(() => {
    if (!showSourceReview) return undefined
    let gone = false
    const controller = new AbortController()
    setReviewIndex({ status: 'loading', data: null })
    fetch(REVIEW_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Patch review: HTTP ${response.status}`)
        return response.json()
      })
      .then((data) => {
        if (data?.version !== 1 || !Array.isArray(data.patches)) throw new Error('Patch review index is invalid')
        if (!gone) setReviewIndex({ status: 'ready', data })
      })
      .catch((error) => {
        if (!gone) { console.error(error); setReviewIndex({ status: 'failed', data: null }) }
      })
    return () => { gone = true; controller.abort() }
  }, [reviewAttempt, showSourceReview])

  useEffect(() => {
    let gone = false
    let url = null
    setLoadedDrawing(null)
    setSewOut(null)
    sewn.current.clear()
    setStatus({ patchId: patch.id, phase: 'loading' })
    loadPatchSvg(patch)
      .then((text) => {
        if (gone) return
        url = URL.createObjectURL(new Blob([text], { type: 'image/svg+xml' }))
        setLoadedDrawing({ patchId: patch.id, text, url })
      })
      .catch((error) => { if (!gone) { console.error(error); setStatus({ patchId: patch.id, phase: 'failed-source' }) } })
    return () => { gone = true; if (url) URL.revokeObjectURL(url) }
  }, [patch, attempt])

  useEffect(() => {
    if (!drawing || !sew) return undefined
    let gone = false
    const key = `${drawing.url}|${widthMm}|${border}|${ground}`
    const show = (result) => {
      setSewOut({ patchId: patch.id, drawingUrl: drawing.url, widthMm, border, ground, result })
      setStatus({ patchId: patch.id, phase: 'ready' })
    }
    const kept = sewn.current.get(key)
    if (kept) { show(kept); return undefined }
    setStatus({ patchId: patch.id, phase: 'sewing' })
    // A short wait, so stepping through several settings sews only the one that is settled on.
    let digitizer
    const timer = setTimeout(() => {
      digitizer = createDigitizer()
      digitizer.digitize(drawing.text, { ...profileOf(patch.id)?.params, widthMm: Number(widthMm), border, ground })
        .then((result) => {
          if (gone) return
          if (sewn.current.size >= SEWN_LIMIT) sewn.current.delete(sewn.current.keys().next().value)
          sewn.current.set(key, result)
          show(result)
        })
        .catch((error) => { if (!gone) { console.error(error); setStatus({ patchId: patch.id, phase: 'failed-sewing' }) } })
    }, 120)
    return () => { gone = true; clearTimeout(timer); digitizer?.dispose() }
  }, [drawing, widthMm, border, ground, patch.id, sew])

  // The canvas is only mounted in the modes that show it, so drawing follows the mode too.
  useLayoutEffect(() => {
    if (!result || !canvas.current) return
    const ratio = Math.min(2, globalThis.devicePixelRatio || 1)
    textured(result, profile, finish, lightDeg, (Math.min(16, 3200 / Math.max(result.widthMm, result.heightMm)) * ratio) / 1.4, canvas.current)
  }, [result, profile, finish, lightDeg, mode])

  const back = useRef(null)
  // Focus starts on the way back, without a ring until the reader moves by keyboard.
  useEffect(() => { back.current?.focus({ preventScroll: true, focusVisible: false }) }, [])
  useEffect(() => {
    const onKey = (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return
      if (event.target.closest?.('input, select, textarea, canvas, [contenteditable="true"], [role="menu"], [role="listbox"]')) return
      if (event.target !== document.body && !event.target.closest?.('.patch')) return
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowLeft' && previous) onOpen(previous)
      else if (event.key === 'ArrowRight' && next) onOpen(next)
    }
    globalThis.addEventListener('keydown', onKey)
    return () => globalThis.removeEventListener('keydown', onKey)
  }, [onClose, onOpen, previous, next])

  const name = patch.photo ? patch.id : `${patch.id}-${org.id}`
  // A variant is shown under its card's label, and named in full where it stands alone.
  const variants = variantsOf(patch)
  const title = plainLabel(patch.variant ? `${cardLabel(patch)} · ${patch.variant}` : patch.label)
  const heading = splitLabel(cardLabel(patch))
  const exportPng = () => {
    if (!ready) return
    const png = textured(result, profile, finish, view.lightDeg, exportScale(result))
    png.toBlob((blob) => blob && download(blob, `${name}-embroidered.png`), 'image/png')
  }

  const sourcePane = {
    key: 'source',
    label: sourceTitle,
    node: sourceAvailable
      ? <img key={sourceKey} src={sourceCropUrl} width={source.width || undefined} height={source.height || undefined} alt={`${title}, source occurrence ${source.occurrenceId}`} draggable={false} onError={() => setFailedSource(sourceKey)} />
      : <p className="patch__status" role="status">{showSourceReview && reviewIndex.status === 'loading' ? 'Loading source…' : sourceCropUrl ? 'This source image could not be loaded.' : 'No source crop is available for this design.'}</p>
  }
  const vectorPane = {
    key: 'vector',
    label: showSourceReview ? 'Vector reconstruction' : 'Vector',
    node: (
      <>
        <img key={patch.id} className="patch__vector" src={drawing?.url ?? patch.previewUrl} alt={title} draggable={false} />
        {phase === 'failed-source' && <p className="patch__status" role="alert">The complete vector could not be loaded; the preview is shown. <button type="button" className="button--inline" onClick={() => setAttempt((n) => n + 1)}>Try again</button></p>}
      </>
    )
  }
  const simulationPane = {
    key: 'embroidery',
    label: 'Embroidery simulation',
    node: (
      <>
        <canvas ref={canvas} hidden={!ready} aria-label={`${title}, embroidery simulation`} role="img" />
        {busy && <p className="patch__status" role="status">{drawing ? 'Sewing…' : 'Loading drawing…'}</p>}
        {(phase === 'failed-source' || phase === 'failed-sewing') && (
          <p className="patch__status" role="alert">
            {phase === 'failed-source' ? 'Load the vector to preview embroidery.' : 'This patch couldn’t be sewn.'} <button type="button" className="button--inline" onClick={() => setAttempt((n) => n + 1)}>Try again</button>
          </p>
        )}
      </>
    )
  }
  const size = ready ? exportSize(result) : null
  const changed = Object.keys(VIEW_DEFAULTS).some((key) => key !== 'mode' && view[key] !== VIEW_DEFAULTS[key])

  return (
    <section className="patch" aria-label={title}>
      <div className="patch__bar">
        <Breadcrumbs label={noun === 'badges' ? 'Badges' : 'Patches'} backRef={back}
          steps={[{ label: `All ${noun}`, onClick: onClose }, { label: org.name }, { label: title }]}
          after={<span className="patch__position">{position.index + 1} of {position.count}</span>} />
        {/* On a phone the steps shrink to arrows, so the bar stays one row. */}
        <span className="patch__steps">
          <button type="button" className="button" disabled={!previous} onClick={() => onOpen(previous)} title={previous?.label} aria-label="Previous">
            <span aria-hidden="true">‹</span><span className="patch__step-label"> Previous</span>
          </button>
          <button type="button" className="button" disabled={!next} onClick={() => onOpen(next)} title={next?.label} aria-label="Next">
            <span className="patch__step-label">Next </span><span aria-hidden="true">›</span>
          </button>
        </span>
      </div>

      <div className="patch__body">
        <div className="patch__visuals">
          {mode === 'overlay' ? <div className="patch-stage">
            <div className="patch-stage__bar"><div className="patch-stage__tools">{modeSwitch}</div></div>
            <SourceOverlay key={patch.id} record={reference} drawing={drawing} title={title} />
          </div> : <PatchStage
            resetKey={`${patch.id}:${mode}`}
            panes={[sourcePane, vectorPane, simulationPane].filter((pane) => (mode === 'compare' ? pane.key !== 'source' || hasSources : pane.key === mode))}
            toolbar={modeSwitch}
          />}
        </div>

        <aside className="patch__panel">
          <div className="ui-titled">
            <h2>{heading.title}{heading.detail && <span className="patch__subtitle">{datesInText(heading.detail)}</span>}</h2>
            {!showSourceReview && patch.limitations && <InfoDialog title="Limitations of the drawing"><p>{patch.limitations}</p></InfoDialog>}
          </div>
          <p className="patch__meta">{[patch.medium, patch.finish, patch.quality].filter(Boolean).join(' · ')}</p>

          {variants && (
            // Above the other controls and wrapping, since a design can have ten variants.
            <div className="patch__variants">
              <Segmented
                label="Variant"
                options={variants.members.map((m) => ({ value: m.id, label: m.variant, title: m.label }))}
                value={patch.id}
                onChange={(id) => onOpen(variants.members.find((m) => m.id === id))}
              />
            </div>
          )}
          {sew && <>
            <Segmented label="Width" options={SIZES} value={widthMm} onChange={(value) => set({ widthMm: value })} compact />
            <Segmented label="Edge" options={BORDERS} value={border} onChange={(value) => pick('border', value)} compact />
            <Segmented label="Ground" options={profile?.cloth === 'felt' ? FELT_GROUNDS : GROUNDS} value={ground} onChange={(value) => pick('ground', value)} compact />
            <Segmented label="Thread" options={FINISHES} value={finish} onChange={(value) => set({ finish: value })} compact />
            <label className="patch__light">
              <span>Light</span>
              <Slider min="0" max="345" step="15" value={view.lightDeg} onChange={(value) => set({ lightDeg: value })} aria-valuetext={`${view.lightDeg} degrees`} />
              <output>{view.lightDeg}°</output>
            </label>
            {changed && <button type="button" className="button--inline patch__reset" onClick={() => set({ ...VIEW_DEFAULTS, mode: view.mode })}>Reset to the default view</button>}

            {ready && (
              <>
                <dl className="patch__facts">
                  <div><dt>Size</dt><dd>{Math.round(result.widthMm - 2 * result.padMm)} × {Math.round(result.heightMm - 2 * result.padMm)} mm</dd></div>
                  <div><dt>Stitches</dt><dd>{result.stitchCount.toLocaleString()}</dd></div>
                  <div><dt>Threads</dt><dd>{result.palette.length}</dd></div>
                </dl>
                <ul className="patch__threads" aria-label="Thread colours">
                  {threadColors(profile, result.palette).map((colour, index) => (
                    <li key={result.palette[index]} title={`${colour} · ${Math.round(result.coverage[index] * 100)}%${index === result.clothIndex ? ' · cloth' : ''}`} style={{ background: colour }} />
                  ))}
                </ul>
                {profile && <p className="patch__source">Cloth, edge and thread colours follow the original patch.</p>}
              </>
            )}

          </>}
          <div className="patch__exports">
            {sew && <>
              <button type="button" className="button button--primary" disabled={!ready} onClick={exportPng} title={size ? `Rendered afresh at ${size.width} × ${size.height} px` : undefined}>PNG</button>
              <button type="button" className="button" disabled={!ready} onClick={() => download(new Blob([writeDst(result, name)]), `${name}.dst`)} title="Tajima machine file">DST</button>
              <button type="button" className="button" disabled={!ready} onClick={() => download(new Blob([writeExp(result)]), `${name}.exp`)} title="Melco machine file">EXP</button>
            </>}
            {drawing
              ? <a className="button" href={drawing.url} download={`${name}.svg`}>SVG</a>
              : <button type="button" className="button" disabled>SVG</button>}
          </div>
          {patch.photo ? <>
            {sources.length > 1 && (mode === 'source' || mode === 'overlay' || mode === 'compare') && <label className="patch__source-select">
              <span>Photograph</span>
              <Select keepPlace value={source.occurrenceId} onChange={value => setSourceSelection({ patchId: patch.id, occurrenceId: value })}>
                {sources.map(entry => <option key={entry.occurrenceId} value={entry.occurrenceId}>{entry.medium}</option>)}
              </Select>
            </label>}
            <p className="patch__source">{datesInText(PHOTO_PIN_COPY[patch.id].about)} {datesInText(PHOTO_PIN_COPY[patch.id].front)}</p>
          </> : patch.about ? <p className="patch__source">{datesInText(patch.about)}</p> : !patch.added && <p className="patch__more">
            <a href={`${PATCHER_URL}?patch=${encodeURIComponent(patch.id)}`} target="_blank" rel="noreferrer">Open in Patcher</a> for
            stitch density, thread charts and the sew-out.
          </p>}
          {connections.length > 0 && <nav className="patch__connections" aria-label="Related artwork">
            {connections.map(({ label, to }) => <SiteLink key={label} to={to}>{label} →</SiteLink>)}
          </nav>}

          <PatchHistory patch={patch} />
          {primaryUrl && <p className="patch__source"><a href={primaryUrl} target="_blank" rel="noreferrer">Source image</a></p>}
          {photos.length > 1 && (
            <p className="patch__source">
              Seen {patch.sightings.length} times in {photos.length} source images:{' '}
              {photos.map(({ photo, sourceUrl, ids }, index) => (
                <span key={photo}>
                  {index > 0 && ', '}
                  {sourceUrl ? <a href={sourceUrl} target="_blank" rel="noreferrer">{photo}</a> : photo}
                  {ids.length > 1 && ` (×${ids.length})`}
                </span>
              ))}
            </p>
          )}
        </aside>

        {/* The evidence behind the drawing, closed until asked for: findings, limitations, the
            source occurrence and the record's date. */}
        {showSourceReview && <Disclosure className="patch__review" summary="Source comparison">
          {review && (
            <p className="patch__review-heading">
              <span className={`patch__review-status patch__review-status--${reviewIsCurrent ? review.status : 'unreviewed'}`}>{reviewIsCurrent ? REVIEW_LABELS[review.status] ?? 'Not yet reviewed' : 'Drawing changed since review'}</span>
              {review.priority === 'high' && <span className="patch__review-priority">High priority</span>}
            </p>
          )}
          {reviewIndex.status === 'loading' && <p role="status">Loading source review…</p>}
          {reviewIndex.status === 'failed' && (
            <p role="status">The source comparison could not be loaded. <button type="button" className="button--inline" onClick={() => setReviewAttempt((n) => n + 1)}>Try again</button></p>
          )}
          {reviewIndex.status === 'ready' && !review && <p>This design has not yet been reviewed against a source image.</p>}
          {!reviewIsCurrent && <p>The findings below describe an earlier drawing. The current reconstruction needs another comparison.</p>}
          {review?.findings?.length > 0 && <ul>{review.findings.map((finding, index) => <li key={index}>{finding}</li>)}</ul>}
          {candidateChanges.length > 0 && (
            <div className="patch__candidate">
              <h4>Partial correction prepared</h4>
              <ul>{candidateChanges.map((change, index) => <li key={index}>{change}</li>)}</ul>
            </div>
          )}
          {patch.limitations && <p className="patch__review-limits"><strong>Artwork limitations:</strong> {patch.limitations}</p>}
          {sources.length > 1 && (
            <label className="patch__source-select">
              <span>Source occurrence</span>
              <Select keepPlace value={source?.occurrenceId ?? ''} onChange={(value) => setSourceSelection({ patchId: patch.id, occurrenceId: value })}>
                {sources.map((entry) => <option key={entry.occurrenceId} value={entry.occurrenceId}>{entry.occurrenceId}{entry.sourceId && entry.sourceId !== entry.occurrenceId ? ` · ${entry.sourceId}` : ''}</option>)}
              </Select>
            </label>
          )}
          <div className="patch__source-caption">
            {source && <p><strong>{source.occurrenceId}</strong>{Number.isFinite(source.width) && Number.isFinite(source.height) && <> · {source.width} × {source.height} {source.sourceKind === 'vector' ? 'reference units' : 'source pixels'}</>}</p>}
            {source?.medium && <p>{source.medium}</p>}
            {source?.note && <p>{datesInText(source.note)}</p>}
            {sourceUrl && <a href={sourceUrl} target="_blank" rel="noreferrer">Open full source</a>}
          </div>
          {patch.merged.length > 0 && (
            <p>
              The atlas also lists it as {patch.merged.map((id) => `${id} “${plainLabel(mergedLabels.get(id) ?? id)}”`).join(', ')}: the same
              drawing fitted to another source image.
            </p>
          )}
          {review && <p className="patch__review-date">Evidence record: {review.reviewedAt ?? reviewIndex.data.reviewedAt}. Source images keep their original proportions.</p>}
        </Disclosure>}
      </div>
    </section>
  )
}
