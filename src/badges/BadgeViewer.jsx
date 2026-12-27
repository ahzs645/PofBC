// One badge: its drawing built as a solid metal (or leather) badge you can turn, bend across its
// width or into a shallow dome, and export as a PNG or a GLB model, with the vector a tab away.
//
// One 3D view: the full model, and where that cannot be built (a drawing Medal Forge cannot read, a
// browser whose WebGL gives out under it), the lighter front relief in its place, so 3D still shows
// something better than a flat drawing. A badge is struck or tooled, not sewn, so it has no
// embroidery view; the Patches view sews the cloth ones.
//
// Preliminary. It follows the curved badge trial of 14 November 2026 (research/badges/), which
// compared Medal Forge and Luster on S51-O01 and preferred Medal Forge for metal badges with raised
// lettering. Size, relief, finish and curvature are illustrative choices, not measurements.

import { datesInText } from '../site/dates.js'
import { PlaceLinks } from '../places/PlaceLinks.jsx'
import { placesForPin } from '../places/municipalities.js'
import { useEffect, useRef, useState } from 'react'
import { cardLabel, loadPatchSvg, variantsOf } from '../patches/library.js'
import { Segmented } from '../site/Segmented.jsx'
import { Disclosure } from '../site/Disclosure.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { holdScroll } from '../site/holdScroll.js'
import { SourceOverlay } from '../patches/SourceOverlay.jsx'
import { BadgeRelief } from '../patches/BadgeRelief.jsx'
import sourceCrops from '../patches/sourceCrops.json'
import { PatchStage } from '../patches/PatchStage.jsx'
import { PatchHistory, photosOf } from '../patches/PatchDetails.jsx'
import { plainLabel, splitLabel } from '../patches/patchCatalogue.js'
import { METALS, NOMINAL_SIZE_MM } from './badgeParts.js'
import { MEDAL_FORGE, buildBadge } from './medalBadge.js'
import { BackOptions } from '../backs/BackOptions.jsx'
import { dressBack, usualBacking } from './badgeBack.js'
import { BadgeStage, CAMERAS } from './BadgeStage.jsx'
import { BADGE_VIEW_DEFAULTS, badgeModeFor, badgeShapeFor, badgeShapeStatus, applyBadgeShape, loadBadgeView, saveBadgeView } from './badgeView.js'
import { badgeReviewAssetUrl, badgeReviewSources } from './badgeReview.js'
import './badges.css'
import { Select } from '../site/ui/Select.jsx'
import { Slider } from '../site/ui/Slider.jsx'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'

const REVIEW_URL = `${import.meta.env.BASE_URL}badge-review/index.json`
const REVIEW_LABELS = { refine: 'Needs refinement', reconstruct: 'Needs reconstruction', reviewed: 'Reviewed', unreviewed: 'Not yet reviewed' }
const MODES = [
  { value: 'metal', label: '3D', title: 'The drawing built as a solid badge' },
  { value: 'vector', label: 'Vector' }
]
const REVIEW_MODES = [
  { value: 'source', label: 'Source', title: 'The original photograph crop' },
  { value: 'compare', label: 'Compare', title: 'The source photograph beside the vector' }
]
const MODELS = [
  { value: 'original', label: 'Current' },
  { value: 'study', label: 'Photo study' }
]
const CURVES = [
  { value: 'flat', label: 'Flat' },
  { value: 'cylinder', label: 'Curve', title: 'Bent across its width, as a badge curves to a chest or a cap' },
  { value: 'dome', label: 'Dome', title: 'A shallow dome' }
]

// A badge known from the pin photographs is a small enamelled one: a flat blank with a post behind.
const FLAT_SHAPE = Object.freeze({ mode: 'flat', rise: 0 })
const PIN_CAMERAS = CAMERAS.filter(({ value }) => value !== 'top').map((one) => (one.value === 'back' ? { ...one, title: 'The reverse: a usual post and clutch, not photographed' } : one))

/** That badge, built as the enamel pins are (src/pins) instead of from bevelled pieces on a curved body. */
async function buildEnamelled (item, svg, backing) {
  const [{ buildPin }, { photoConstruction }] = await Promise.all([import('../pins/buildPin.js'), import('../pins/photoPin.js')])
  const recipe = photoConstruction(item, svg)
  const { group, map, textures, lighting, sizeMm } = await buildPin(backing ? { ...recipe, backing } : recipe, svg)
  let triangles = 0
  group.traverse(({ geometry }) => { if (geometry) triangles += (geometry.index ?? geometry.attributes.position).count / 3 })
  return { group, textures: [map, ...textures], lighting, sizeMm, metal: 'gold', stats: { triangles } }
}

/** A struck badge with its back finished: the reader's own back, or the usual one. */
function buildStruck (svg, options, backing) {
  const badge = buildBadge(svg, options)
  return { ...badge, textures: dressBack(badge, backing ?? usualBacking(badge.metal)) }
}

function Specimen ({ sources, title }) {
  const [id, select] = useState(sources[0].id)
  const [failed, setFailed] = useState(false)
  const source = sources.find((entry) => entry.id === id)
  return (
    <figure className="badge-specimen">
      {failed
        ? <p className="patch__status" role="alert">The reference could not be loaded.</p>
        : <img src={import.meta.env.BASE_URL + source.crop} alt={title + ', reference ' + id} onError={() => setFailed(true)} />}
      <figcaption>
        {sources.length > 1
          ? <select aria-label="Reference image" value={id} onChange={(event) => { select(event.target.value); setFailed(false) }}>
              {sources.map((entry) => <option key={entry.id} value={entry.id}>{entry.id} · {entry.kind}</option>)}
            </select>
          : <span>{id} · {source.kind}</span>}
        <a target="_blank" rel="noreferrer" href={source.url}>Full source</a>
      </figcaption>
    </figure>
  )
}

const storage = () => { try { return globalThis.localStorage } catch { return null } }

const download = (blob, name) => {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

/**
 * @param {object} props  As PatchViewer's: a library badge, its organization, where it sits among
 *   its organization's badges, its neighbours, and how to open another or close.
 */
export const BadgeViewer = ({ patch, org, position, previous, next, onOpen, onClose, noun = 'badges' }) => {
  const [view, setView] = useState(() => loadBadgeView(storage()))
  const set = (change) => setView((current) => { const next = { ...current, ...change }; saveBadgeView(storage(), next); return next })
  const [drawing, setDrawing] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const [study, setStudy] = useState(false)
  const [paired, setPaired] = useState(false)
  // A back the reader is trying on this badge, until they open another.
  const [tried, setTried] = useState(null)
  const ownBack = tried?.patchId === patch.id ? tried.backing : null
  const [built, setBuilt] = useState(null)
  const [phase, setPhase] = useState('loading')
  const [scene, setScene] = useState(null)
  const [bend, setBend] = useState(null)
  const [bendAttempt, setBendAttempt] = useState(0)
  const [exporting, setExporting] = useState(null)
  const [exportError, setExportError] = useState(null)
  const [reviewIndex, setReviewIndex] = useState({ status: 'loading', data: null })
  const [reviewAttempt, setReviewAttempt] = useState(0)
  const [sourceSelection, setSourceSelection] = useState(null)
  const [failedSource, setFailedSource] = useState(null)
  const [sourceAttempt, setSourceAttempt] = useState(0)
  const sceneRef = useRef(null)
  const visuals = useRef(null)
  const exportRequest = useRef(null)
  const exportCurrent = useRef(null)
  // A rebuilt scene (a new badge, or back from the Vector tab) opens at the chosen camera.
  const cameraRef = useRef(view.camera)
  cameraRef.current = view.camera
  const current = drawing?.patchId === patch.id ? drawing : null
  const review = reviewIndex.data?.patches.find((entry) => entry?.id === patch.id) ?? null
  const sources = badgeReviewSources(patch, review)
  const source = sources.find((entry) => sourceSelection?.patchId === patch.id && entry.occurrenceId === sourceSelection.occurrenceId) ?? sources[0] ?? null
  const sourceCropUrl = badgeReviewAssetUrl(source?.cropUrl, import.meta.env.BASE_URL)
  const sourceKey = `${patch.id}:${source?.occurrenceId ?? ''}:${sourceCropUrl ?? ''}`
  const sourceAvailable = Boolean(sourceCropUrl) && failedSource !== sourceKey
  const reference = sourceCrops[patch.id]
  const mode = badgeModeFor(view.mode, sources.length > 0, Boolean(reference))
  const reviewIsCurrent = !review?.svgSha256 || review.svgSha256 === patch.sha256
  const candidateChanges = Array.isArray(review?.candidateChanges) ? review.candidateChanges.filter((change) => typeof change === 'string' && change.trim()) : []

  useEffect(() => {
    let gone = false
    const controller = new AbortController()
    setReviewIndex({ status: 'loading', data: null })
    fetch(REVIEW_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Badge review: HTTP ${response.status}`)
        return response.json()
      })
      .then((data) => {
        if (data?.version !== 1 || !Array.isArray(data.patches)) throw new Error('Badge review index is invalid')
        if (!gone) setReviewIndex({ status: 'ready', data })
      })
      .catch((error) => { if (!gone) { console.error(error); setReviewIndex({ status: 'failed', data: null }) } })
    return () => { gone = true; controller.abort() }
  }, [reviewAttempt])

  // The whole drawing, joined from the library's shared parts.
  useEffect(() => {
    let gone = false
    let url = null
    setDrawing(null)
    setBuilt(null)
    setBend(null)
    setPhase('loading')
    loadPatchSvg(patch)
      .then((text) => {
        if (gone) return
        url = URL.createObjectURL(new Blob([text], { type: 'image/svg+xml' }))
        setDrawing({ patchId: patch.id, text, url })
      })
      .catch((error) => { if (!gone) { console.error(error); setPhase('failed-source') } })
    return () => { gone = true; if (url) URL.revokeObjectURL(url) }
  }, [patch, attempt])

  // Build the badge once its drawing and the stage are both there. Building takes a moment on a
  // detailed badge, so let "Building…" paint first.
  useEffect(() => {
    if (!current || !scene || mode !== 'metal') return undefined
    // A stage that remounted (back from the Vector tab) is a new, empty scene.
    if (built?.patchId === patch.id && built.drawing === current && built.scene === scene && built.study === study && built.ownBack === ownBack) {
      setPhase('ready')
      return undefined
    }
    setBend(null)
    setPhase('building')
    let gone = false
    const timer = setTimeout(async () => {
      try {
        const badge = patch.photo
          ? await buildEnamelled(patch.photo, current.text, ownBack)
          : buildStruck(current.text, { medium: patch.medium, finish: patch.finish, sizeMm: NOMINAL_SIZE_MM, family: patch.family, study }, ownBack)
        if (gone) { badge.textures?.forEach((texture) => texture.dispose()); return }
        scene.fitWidth = Boolean(patch.photo)
        scene.setModel(badge.group, { metal: badge.lighting ?? badge.metal, study, surfaces: badge.surfaces, view: cameraRef.current, bendable: !patch.photo })
        if (badge.textures) scene.modelTextures.push(...badge.textures)
        setBuilt({ study, ownBack, patchId: patch.id, drawing: current, scene, metal: badge.metal, sizeMm: badge.sizeMm, stats: badge.stats })
        setPhase('ready')
      } catch (error) {
        if (gone) return
        console.error(error)
        scene.clearModel()
        setBuilt(null)
        setPhase('failed-build')
      }
    }, 30)
    return () => { gone = true; clearTimeout(timer) }
  }, [current, scene, mode, patch.id, patch.photo, patch.medium, patch.finish, patch.family, study, ownBack, built?.study, built?.ownBack, built?.patchId, built?.drawing, built?.scene])

  // A built model is not exportable until its current requested curve has actually been applied.
  const modelReady = mode === 'metal' && phase === 'ready' && built?.patchId === patch.id && built.drawing === current && built.scene === scene && built.study === study && built.ownBack === ownBack && Boolean(scene)
  const maxRise = modelReady ? scene.maxRise(view.curvature) : 8
  const shape = patch.photo ? FLAT_SHAPE : badgeShapeFor(view, maxRise)
  const shapeStatus = modelReady ? badgeShapeStatus(bend, built, shape) : 'pending'
  const ready = modelReady && shapeStatus === 'ready'
  const applied = ready ? bend.result : null
  const rise = shape.rise
  exportCurrent.current = ready ? bend : null
  useEffect(() => {
    if (!modelReady) return
    const next = applyBadgeShape(built, { mode: shape.mode, rise: shape.rise })
    if (next.error) console.error(next.error)
    setBend(next)
  }, [modelReady, built, shape.mode, shape.rise, bendAttempt])
  useEffect(() => { setBend(null) }, [scene])

  // A pending export belongs to one badge and shape. Navigating or changing either cancels its download.
  useEffect(() => {
    exportRequest.current = null
    setExporting(null)
    setExportError(null)
  }, [patch.id, scene, mode, study, built, shape.mode, shape.rise])
  useEffect(() => () => { exportRequest.current = null; exportCurrent.current = null }, [])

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

  const name = `${patch.id}-${org.id}`
  const variants = variantsOf(patch)
  const title = plainLabel(patch.variant ? `${cardLabel(patch)} · ${patch.variant}` : patch.label)
  const heading = splitLabel(cardLabel(patch))
  const metal = modelReady ? METALS[built.metal] : null
  const leather = modelReady ? built.metal === 'leather' : /leather/i.test(patch.medium ?? '')
  const curveLabel = CURVES.find((c) => c.value === applied?.mode)?.label ?? 'Flat'

  const exportBadge = async (format) => {
    if (!ready || exportRequest.current) return
    const snapshot = bend
    const request = {}
    exportRequest.current = request
    setExporting(format)
    setExportError(null)
    try {
      const blob = format === 'png' ? await scene.png() : await scene.glb({
        badge: patch.id,
        ...(study ? { profile: 'photo-study' } : {}),
        label: patch.label,
        organization: org.name,
        material: metal.name,
        catalogueMedium: patch.medium,
        nominalLongerSideMm: patch.photo ? Math.max(built.sizeMm.width, built.sizeMm.height) : NOMINAL_SIZE_MM,
        physicalMeasurements: false,
        curvature: snapshot.result,
        ...(!patch.photo && { engine: MEDAL_FORGE }),
        drawingSha256: patch.sha256,
        limitations: patch.photo
          ? 'Interpreted relief, size and finish; the back is a usual one, not photographed.'
          : 'Interpreted relief, size, finish and curvature; the back is a usual one, not photographed.',
        ...(ownBack && { backChosenByReader: true })
      })
      if (exportRequest.current !== request || exportCurrent.current !== snapshot) return
      download(blob, `${name}-${built.metal}-${snapshot.result.mode}-${snapshot.result.rise.toFixed(1)}mm${study ? '-study' : ''}.${format}`)
    } catch (error) {
      if (exportRequest.current === request && exportCurrent.current === snapshot) {
        console.error(error)
        setExportError(`The ${format.toUpperCase()} export could not be created. Try again or download the SVG.`)
      }
    } finally {
      if (exportRequest.current === request) { exportRequest.current = null; setExporting(null) }
    }
  }

  const status = phase === 'loading' ? 'Loading drawing…'
    : phase === 'building' ? 'Building the badge…'
      : phase === 'failed-build' ? 'The full model couldn’t be built; this is the front in relief.'
        : phase === 'failed-source' ? 'The drawing could not be loaded.'
          : modelReady && shapeStatus === 'pending' ? 'Applying the shape…' : null
  // The 3D stage and the flat one each draw this switch in their own toolbar, so the one pressed is
  // replaced rather than moved. Their toolbars both head the visuals, which stay where they are on
  // screen instead (holdScroll.js).
  const options = [...MODES]
  if (sources.length) options.push(...REVIEW_MODES)
  // Short labels, so the tabs stay one row the height of the camera switch beside them.
  if (reference) options.push({ value: 'overlay', label: 'Overlay', title: 'The drawing laid over its source' })
  const modeSwitch = <Segmented ariaLabel="View" options={options} value={mode} onChange={(value) => { holdScroll(visuals.current); set({ mode: value }) }} compact />
  const sourcePane = {
    key: 'source',
    label: 'Source photograph',
    node: sourceAvailable
      ? <img key={`${sourceKey}:${sourceAttempt}`} src={sourceCropUrl} width={source.width} height={source.height} alt={`${title}, source occurrence ${source.occurrenceId}`} draggable={false} onError={() => setFailedSource(sourceKey)} />
      : <p className="patch__status" role="status">This source image could not be loaded. <button type="button" className="button--inline" onClick={() => { setFailedSource(null); setSourceAttempt((n) => n + 1) }}>Retry source</button></p>
  }
  const vectorPane = {
    key: 'vector',
    label: sources.length ? 'Vector reconstruction' : 'Vector',
    node: <img className="patch__vector" src={current?.url ?? patch.previewUrl} alt={title} draggable={false} />
  }

  return (
    <section className="patch badge" aria-label={title}>
      <div className="patch__bar">
        <Breadcrumbs label="Badges" backRef={back}
          steps={[{ label: `All ${noun}`, onClick: onClose }, { label: org.name }, { label: title }]}
          after={<span className="patch__position">{position.index + 1} of {position.count}</span>} />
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
        <div className="patch__visuals" ref={visuals}>
          {mode === 'metal' && phase === 'failed-build'
            ? <div className="patch-stage">
                <div className="patch-stage__bar"><div className="patch-stage__tools">{modeSwitch}</div></div>
                <BadgeRelief key={patch.id} drawing={current} patch={patch} title={title} failed={false} />
                <p className="patch__status badge__fallback" role="status">The full model couldn’t be built, so this is the front in relief: it turns, but has no back, curve or exports. <button type="button" className="button--inline" onClick={() => setAttempt((n) => n + 1)}>Try the model again</button></p>
              </div>
            : mode === 'metal'
            ? <BadgeStage
                sceneRef={sceneRef}
                toolbar={<div className="badge-comparison-tools">
                  {modeSwitch}
                  {reference?.sources.length > 0 && <button type="button" className="button" aria-pressed={paired}
                    onClick={() => {
                      if (!paired) { sceneRef.current?.setView('front'); set({ camera: 'front' }) }
                      setPaired(!paired)
                    }}>Compare photo</button>}
                </div>}
                companion={paired && reference?.sources.length > 0 && <Specimen key={patch.id} title={title} sources={reference.sources} />}
                status={status}
                onReady={setScene}
                label={`${title}, 3D model`}
                cameras={patch.photo ? PIN_CAMERAS : CAMERAS}
                camera={view.camera}
                onCamera={(camera) => set({ camera })}
              />
            : mode === 'overlay'
            ? <div className="patch-stage">
                <div className="patch-stage__bar"><div className="patch-stage__tools">{modeSwitch}</div></div>
                <SourceOverlay key={patch.id} record={reference} drawing={current} title={title} />
              </div>
            : <PatchStage
                resetKey={`${patch.id}:${mode}:${sourceKey}`}
                toolbar={modeSwitch}
                panes={mode === 'compare' ? [sourcePane, vectorPane] : mode === 'source' ? [sourcePane] : [vectorPane]}
              />}
        </div>

        <aside className="patch__panel">
          <div className="ui-titled">
            <h2>{heading.title}{heading.detail && <span className="patch__subtitle">{datesInText(heading.detail)}</span>}</h2>
            <InfoDialog title="How the badge is built">
              {patch.photo ? <>
                <p>
                  One flat metal blank, cut to the drawing’s outline. The gold in the drawing stands up from it and the
                  colours lie between as enamel.
                </p>
                <p>The back is the usual one for a badge of this kind, with a post and a butterfly clutch.</p>
              </> : <>
                <p>{leather
                  ? 'Shown as tooled leather from the catalogue attribution. Material, size, relief and curvature have not been measured from the specimen.'
                  : 'An illustrative 3D view: size, relief, finish and curvature are modelling choices, not measurements.'}</p>
                <p>
                  The drawing goes through the <a href={`${MEDAL_FORGE.repository}/tree/${MEDAL_FORGE.commit}`} target="_blank" rel="noreferrer">Medal Forge</a> geometry
                  core: the silhouette, rim, lettering and emblems form layers of bevelled relief.
                  {leather ? ' Leather uses a matte finish and shallower tooling, following the catalogue attribution rather than a verified material measurement.' : ' Metal surfaces use raised lettering and emblems above a lower field, with enamel where the drawing records it.'}
                  {' '}The lighting makes its own shadows. The curve bends the whole object,
                  front, back and sides, so it stays in the GLB.
                </p>
                {modelReady && <p>{built.stats.pieces} modelled regions · {Math.round(applied?.triangles ?? built.stats.triangles).toLocaleString()} triangles.</p>}
                <p>
                  The size, depths, finish and curvature are not measured from a specimen, and nobody has photographed the reverse: {leather ? 'it is left plain' : 'the bar pin on it is a usual one'}. Fine detail in the drawing (letter shapes, the arms) is its reconstruction, not the die’s.
                </p>
              </>}
              {patch.limitations && <>
                <h3>Limitations of the drawing</h3>
                <p>{patch.limitations}</p>
              </>}
            </InfoDialog>
          </div>
          <p className="patch__meta">{[patch.medium, patch.finish, patch.quality].filter(Boolean).join(' · ')}</p>

          <PlaceLinks view="badges" field="patch" id={patch.id} subjects={patch.photo ? placesForPin.photo(patch.id) : undefined} />

          {variants && (
            <div className="patch__variants">
              <Segmented
                label="Variant"
                options={variants.members.map((m) => ({ value: m.id, label: m.variant, title: m.label }))}
                value={patch.id}
                onChange={(id) => onOpen(variants.members.find((m) => m.id === id))}
              />
            </div>
          )}
          {mode === 'metal' && reference?.sources.length > 0 && <>
            <Segmented label="Model" options={MODELS} value={study ? 'study' : 'original'}
              onChange={(value) => { setStudy(value === 'study'); if (phase === 'failed-build') setPhase('loading') }} compact />
            {study && <p className="patch__source">An interpretation of the reference. PNG and GLB use this study. SVG keeps the catalogue drawing.</p>}
          </>}
          {/* The relief that stands in for a model that couldn't be built has no shape to set or export. */}
          {mode === 'metal' && phase !== 'failed-build' && <>
            {!patch.photo && <>
              <Segmented label="Shape" options={CURVES} value={view.curvature} onChange={(value) => set({ curvature: value })} compact />
              <label className="patch__light">
                <span>Rise</span>
                <Slider min="0" max="8" step="0.5"
                  value={view.rise}
                  disabled={view.curvature === 'flat'}
                  onChange={(value) => set({ rise: value })}
                  aria-valuetext={`${rise.toFixed(1)} millimetres`}
                />
                <output>{view.curvature === 'flat' ? '—' : `${rise.toFixed(1)} mm`}</output>
              </label>
              {modelReady && view.rise > maxRise && view.curvature !== 'flat' && <p className="patch__source">Held at {maxRise.toFixed(1)} mm to keep the whole badge within the selected curve.</p>}
              {(view.curvature !== BADGE_VIEW_DEFAULTS.curvature || view.rise !== BADGE_VIEW_DEFAULTS.rise) && (
                <button type="button" className="button--inline patch__reset" onClick={() => set({ curvature: BADGE_VIEW_DEFAULTS.curvature, rise: BADGE_VIEW_DEFAULTS.rise })}>Reset the shape</button>
              )}
            </>}

            {ready && (
              <dl className="patch__facts" data-profile={study ? 'study' : 'original'}>
                <div><dt>Nominal size</dt><dd>{Math.round(built.sizeMm.width)} × {Math.round(built.sizeMm.height)} mm</dd></div>
                <div><dt>Finish</dt><dd>{patch.photo ? 'Gold-coloured metal and enamel' : metal.name}</dd></div>
              </dl>
            )}
            <BackOptions key={patch.id} value={ownBack}
              recorded={patch.photo ? undefined : usualBacking(leather ? 'leather' : 'metal')}
              onChange={(backing) => { setTried(backing && { patchId: patch.id, backing }); sceneRef.current?.setView('back'); set({ camera: 'back' }) }} />
            {ready && patch.photo && <p className="patch__source">A flat badge, about the width shown.</p>}
            {ready && !patch.photo && (
              <p className="patch__source">
                {curveLabel === 'Flat' ? 'Flat' : `${curveLabel}, ${applied.rise.toFixed(1)} mm rise${applied.radius ? ` (radius ${Math.round(applied.radius)} mm)` : ''}`}.
                The longer side is set to a nominal {NOMINAL_SIZE_MM} mm.
              </p>
            )}
            {modelReady && shapeStatus === 'failed' && <p className="patch__status" role="alert">The selected curve could not be applied. Choose Flat or <button type="button" className="button--inline" onClick={() => setBendAttempt((n) => n + 1)}>retry the curve</button>. 3D exports are unavailable until the shape is applied.</p>}
          </>}

          <div className="patch__exports">
            {mode === 'metal' && phase !== 'failed-build' && <>
              <button type="button" className="button button--primary" disabled={!ready || Boolean(exporting)} onClick={() => exportBadge('png')} title="The view as it is now">{exporting === 'png' ? 'PNG…' : 'PNG'}</button>
              <button type="button" className="button" disabled={!ready || Boolean(exporting)} onClick={() => exportBadge('glb')} title="The model as it is bent now, in metres">{exporting === 'glb' ? 'GLB…' : 'GLB'}</button>
            </>}
            {current
              ? <a className="button" href={current.url} download={`${name}.svg`}>SVG</a>
              : <button type="button" className="button" disabled>SVG</button>}
          </div>
          {exportError && <p className="patch__status" role="alert">{exportError}</p>}
          {phase === 'failed-source' && (
            <p className="patch__status" role="alert">
              The drawing could not be loaded. <button type="button" className="button--inline" onClick={() => setAttempt((n) => n + 1)}>Try again</button>
            </p>
          )}

          <PatchHistory patch={patch} />
          {photosOf(patch).length <= 1 && patch.sourceUrl && <p className="patch__source"><a href={patch.sourceUrl} target="_blank" rel="noreferrer">Source image</a></p>}
        </aside>

        {/* The evidence behind the drawing, closed until asked for. */}
        {(review || reviewIndex.status === 'failed') && <Disclosure className="patch__review" summary="Source comparison">
          {review && <p className="patch__review-heading"><span className={`patch__review-status patch__review-status--${reviewIsCurrent ? review.status : 'unreviewed'}`}>{reviewIsCurrent ? REVIEW_LABELS[review.status] ?? 'Not yet reviewed' : 'Drawing changed since review'}</span></p>}
          {reviewIndex.status === 'failed' && <p role="status">The source comparison could not be loaded. <button type="button" className="button--inline" onClick={() => setReviewAttempt((n) => n + 1)}>Retry comparison</button></p>}
          {!reviewIsCurrent && <p>The findings below describe an earlier drawing. The current reconstruction needs another comparison.</p>}
          {review?.findings?.length > 0 && <ul>{review.findings.map((finding, index) => <li key={index}>{finding}</li>)}</ul>}
          {candidateChanges.length > 0 && <div className="patch__candidate"><h4>Correction prepared</h4><ul>{candidateChanges.map((change, index) => <li key={index}>{change}</li>)}</ul></div>}
          {review?.evidenceLimitations && <p className="patch__review-limits">{review.evidenceLimitations}</p>}
          {sources.length > 1 && <label className="patch__source-select"><span>Source occurrence</span><Select keepPlace value={source?.occurrenceId ?? ''} onChange={(value) => setSourceSelection({ patchId: patch.id, occurrenceId: value })}>{sources.map((entry) => <option key={entry.occurrenceId} value={entry.occurrenceId}>{entry.occurrenceId}</option>)}</Select></label>}
          {source && <div className="patch__source-caption">
            <p><strong>{source.occurrenceId}</strong> · {source.width} × {source.height} source pixels</p>
            {source.medium && <p>{source.medium}</p>}
            {source.note && <p>{datesInText(source.note)}</p>}
            <a href={source.url} target="_blank" rel="noreferrer">Open full source</a>
          </div>}
          {review && <p className="patch__review-date">Evidence record: {review.reviewedAt ?? reviewIndex.data.reviewedAt}. Source images keep their original proportions.</p>}
        </Disclosure>}
      </div>
    </section>
  )
}
