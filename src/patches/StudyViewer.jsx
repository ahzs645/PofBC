import { datesInText } from '../site/dates.js'
import { Disclosure } from '../site/Disclosure.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
// One patch: its vector drawing beside the same drawing sewn by Patcher's digitizer, with the size,
// edge and thread finish to sew it at, and the machine files to download.

import { useEffect, useRef, useState } from 'react'
import { createDigitizer, renderTextured, writeDst, writeExp } from 'patcher'
import { LIBRARY, cardLabel, loadPatchSvg, variantsOf } from './studyLibrary.js'
import { ArtworkReview } from '../site/ArtworkReview.jsx'
import { assetUrl } from '../gallery/collectedCollections.js'
import { artworkChecks, patchReference, referenceNote } from './patchReference.js'
import { patchStudies, provincialSymbol, studyDrawing } from './patchStudies.js'
import instituteFan from '../../artwork/patches/justice-institute/S56-O46.svg?raw'
import { BRAND_COLORS } from '../logo/logoColors.js'
import { goldThread, renderStitched } from './renderStitched.js'
import { fineThread } from './patchRendering.js'
import { planPatch } from './patchPlan.js'
import { Segmented } from '../site/Segmented.jsx'
import { PatchHistory, photosOf } from './PatchDetails.jsx'

/** Patcher's own site, which opens a library patch with every digitizing setting exposed. */
const PATCHER_URL = 'https://ahzs645.github.io/patcher/'

const SIZES = [
  { value: '76', label: '3″', title: '76 mm wide' },
  { value: '89', label: '3½″', title: '89 mm wide' },
  { value: '102', label: '4″', title: '102 mm wide' },
  { value: '127', label: '5″', title: '127 mm wide' }
]
const BORDERS = [
  { value: 'merrow', label: 'Merrow', title: 'An overlocked edge, as most cloth patches have' },
  { value: 'satin', label: 'Satin', title: 'A satin-stitch edge' },
  { value: 'none', label: 'None' }
]
const FINISHES = [
  { value: 'matte', label: 'Matte', title: 'Polyester or cotton thread' },
  { value: 'glossy', label: 'Glossy', title: 'Rayon thread with a satin sheen' }
]
const GOLD_FINISHES = [...FINISHES, { value: 'metallic', label: 'Metallic', title: 'Simulate metallic gold and brass threads' }]
const PROFILES = [{ value: 'detail', label: 'Detailed' }, { value: 'classic', label: 'Classic' }]
const STUDY_PROFILES = [...PROFILES, { value: 'study', label: 'Study', title: 'Experimental artwork based on this reference' }]
const TYPE = [{ value: 'auto', label: 'Auto' }, { value: 'flat', label: 'Flat' }, { value: 'raised', label: 'Raised' }]
const COMPARE = [{ value: 'reference', label: 'Reference' }, { value: 'vector', label: 'Vector' }, { value: 'both', label: 'All three' }]
const LIGHT_DEG = 225
const LOGOS = {
  PofBC: {
    key: 'PofBC', label: 'Generator crest', svg: provincialSymbol,
    background: BRAND_COLORS.green, url: 'https://projects.ahmadjalil.com/PofBC/'
  },
  'S56-O46': {
    key: 'S56-O46', label: 'Published fan', svg: instituteFan,
    url: 'https://projects.ahmadjalil.com/PofBC/?view=patches&patch=S56-O46'
  }
}

const mergedLabels = new Map(LIBRARY.merged.map((m) => [m.id, m.label]))
const absorbedLabels = new Map((LIBRARY.absorbed ?? []).map((m) => [m.id, m.label]))

const download = (blob, name) => {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

const textured = (result, finish, scale, canvas) => (result.profile === 'classic' ? renderTextured : renderStitched)(result, {
  scale,
  lightDeg: LIGHT_DEG,
  colors: result.palette,
  borderColor: result.borderColor,
  dropShadow: true,
  finish
}, canvas)

// A shared focal point lets the reviewer compare a corner or a letter across
// all three views. Use unscaled dimensions to avoid drift under the pointer.
function focusDetail(event) {
  if (event.pointerType === 'touch' && event.type === 'pointermove') return
  const stage = event.target.closest('figure')
  const media = stage?.querySelector('img, svg, canvas:not([hidden])')
  if (!media) return
  const rect = stage.getBoundingClientRect()
  const percent = (ratio) => Math.max(0, Math.min(100, 100 * ratio)) + '%'
  const x = event.clientX - rect.left - stage.clientWidth / 2
  const y = event.clientY - rect.top - stage.clientHeight / 2 - 10
  event.currentTarget.style.setProperty('--patch-x', percent(0.5 + x / media.clientWidth))
  event.currentTarget.style.setProperty('--patch-y', percent(0.5 + y / media.clientHeight))
}

function ReferenceStage({ reference, title }) {
  const [failed, setFailed] = useState(false)
  const url = reference.svg ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(reference.svg) :
    assetUrl('patch-references/' + reference.file)
  const [l, t, r, b] = reference.box || []
  const label = (reference.label || (reference.direct ? reference.kind : 'Related example')) + ' · ' + reference.key + (reference.page ? ' · p. ' + reference.page : '')
  return (
    <figure className="review-patch__stage" style={reference.background ? { background: reference.background } : undefined}>
      <figcaption>{label}</figcaption>
      {failed ? <a href={reference.url} target="_blank" rel="noreferrer">Open the source</a>
        : reference.box ? <svg role="img" aria-label={title + ' · ' + label} viewBox={`0 0 ${r - l} ${b - t}`} overflow="hidden">
          <svg width={r - l} height={b - t} overflow="hidden">
            <image href={url} x={-l} y={-t} onError={() => setFailed(true)} />
          </svg>
        </svg>
          : <img src={url} alt={title + ' · ' + label} onError={() => setFailed(true)} />}
    </figure>
  )
}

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
export const StudyViewer = ({ patch, org, position, previous, next, onOpen, onClose, review, queueIds, startInStudy = false, noun = 'patches' }) => {
  const reference = noun === 'patches' ? patchReference(patch) : null
  const [alternateId, setAlternateId] = useState(null)
  const alternate = reference?.comparison
  const [comparison, setComparison] = useState(startInStudy ? 'both' : 'reference')
  const compare = reference?.file ? comparison : 'vector'
  const [zoom, setZoom] = useState(false)
  const [type, setType] = useState('auto')
  const [choice, setProfile] = useState(startInStudy ? 'study' : noun === 'badges' ? 'classic' : 'detail')
  const available = patchStudies[patch.id]
  const profile = choice === 'study' && !available ? 'detail' : choice
  const study = profile === 'study' ? available : null
  const logo = LOGOS[study?.logo]
  const alternatives = [alternate, logo].filter(Boolean)
  const shownReference = (compare !== 'vector' && alternatives.find((item) => patch.id + item.key === alternateId)) || reference
  const fabric = study?.fabric
  const surface = fabric ? { background: fabric } : undefined
  const [widthMm, setWidthMm] = useState('89')
  const [edge, setBorder] = useState('merrow')
  const border = fabric ? 'none' : edge
  const [thread, setFinish] = useState('matte')
  const [result, setResult] = useState(null)
  const hasGold = profile !== 'classic' && result?.palette.some(goldThread)
  const finish = thread === 'metallic' && !hasGold ? 'matte' : thread
  const [status, setStatus] = useState('sewing')
  const [attempt, setAttempt] = useState(0)
  // The whole drawing: library patches are stored with their shared crests and outlines apart, and
  // loadPatchSvg joins them back into the atlas's file (checked against its SHA-256).
  const [drawing, setDrawing] = useState(null)
  const digitizer = useRef(null)
  const canvas = useRef(null)

  useEffect(() => {
    const instance = createDigitizer()
    digitizer.current = instance
    return () => { instance.dispose(); if (digitizer.current === instance) digitizer.current = null }
  }, [patch.id])

  useEffect(() => {
    let gone = false
    let url = null
    setStatus('sewing')
    setDrawing(null)
    setResult(null)
    loadPatchSvg(patch)
      .then(async (original) => {
        const face = study?.lettering
          ? (await import('../fonts/generated/outlines.js')).default.bold : null
        if (gone) return
        const text = study ? studyDrawing(original, patch.id, face, logo?.svg) : original
        url = URL.createObjectURL(new Blob([text], { type: 'image/svg+xml' }))
        setDrawing({ text, url, id: patch.id, study })
      })
      .catch((error) => { if (!gone) { console.error(error); setStatus('failed') } })
    return () => { gone = true; if (url) URL.revokeObjectURL(url) }
  }, [patch, attempt, study, logo])

  useEffect(() => {
    if (drawing?.id !== patch.id || drawing.study !== study) return undefined
    let gone = false
    setStatus('sewing')
    planPatch(digitizer.current, patch, drawing.text, widthMm, border, profile, type)
      .then((sewn) => { if (!gone) { setResult({ ...sewn, fabric }); setStatus('ready') } })
      .catch((error) => { if (!gone) { console.error(error); setStatus('failed') } })
    return () => { gone = true }
  }, [drawing, widthMm, border, profile, type, patch, study, fabric])

  useEffect(() => {
    if (!result || !canvas.current) return
    const ratio = Math.min(2, globalThis.devicePixelRatio || 1)
    const scale = result.profile === 'classic' ? (Math.min(16, 3200 / Math.max(result.widthMm, result.heightMm)) * ratio) / 1.4
      : Math.min(15 * ratio, 2900 / Math.max(result.widthMm, result.heightMm))
    textured(result, finish, scale, canvas.current)
  }, [result, finish])

  useEffect(() => {
    const onKey = (event) => {
      if (event.target.closest?.('input, select, textarea') || event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowLeft' && previous) onOpen(previous)
      else if (event.key === 'ArrowRight' && next) onOpen(next)
    }
    globalThis.addEventListener('keydown', onKey)
    return () => globalThis.removeEventListener('keydown', onKey)
  }, [onClose, onOpen, previous, next])

  const name = `${study ? 'study-' : ''}${patch.id}-${org.id}`
  // A variant is shown under its card's label, and named in full where it stands alone.
  const variants = variantsOf(patch)
  const title = study?.title || (patch.variant ? `${cardLabel(patch)} — ${patch.variant}` : patch.label)
  const current = drawing?.id === patch.id && drawing.study === study ? drawing : null
  const hasLettering = current && /data-(?:caption|live-text)=|<text\b/.test(current.text)
  const ready = status === 'ready' && result?.id === patch.id && result.profile === profile && result.type === type &&
    result.settings.widthMm === Number(widthMm) && result.settings.border === border
  const exportPng = () => {
    const png = textured(result, finish, Math.min(24, 6000 / Math.max(result.widthMm, result.heightMm)))
    png.toBlob((blob) => blob && download(blob, `${name}-embroidered.png`), 'image/png')
  }

  return (
    <section className="review-patch" aria-label={title}>
      <nav className="review-patch__bar" aria-label={noun === 'badges' ? 'Badges' : 'Patches'}>
        <button type="button" className="button button--ghost" onClick={onClose}>← All {noun}</button>
        <span className="review-patch__crumb"><span>{org.name} · </span>{position.index + 1} of {position.count}</span>
        {/* On a phone the steps shrink to arrows, so the bar stays one row. */}
        <span className="review-patch__steps">
          <button type="button" className="button" disabled={!previous} onClick={() => onOpen(previous)} title={previous?.label} aria-label="Previous">
            <span aria-hidden="true">‹</span><span className="review-patch__step-label"> Previous</span>
          </button>
          <button type="button" className="button" disabled={!next} onClick={() => onOpen(next)} title={next?.label} aria-label="Next">
            <span className="review-patch__step-label">Next </span><span aria-hidden="true">›</span>
          </button>
        </span>
      </nav>

      <div className="review-patch__body">
        <div className="patch-proof">
          {reference?.file && <div className="patch-proof__bar">
            <Segmented ariaLabel="Compare embroidery with" options={COMPARE} value={comparison} onChange={setComparison} compact />
            <button type="button" className="button" aria-pressed={zoom} onClick={() => setZoom(!zoom)}
              title="Move the pointer or tap a detail to magnify the same area in each view">2× zoom</button>
            {compare !== 'vector' && alternatives.map((item) => <button key={item.key} type="button" className="button"
              aria-pressed={shownReference === item}
              onClick={() => setAlternateId(shownReference === item ? null : patch.id + item.key)}>
              {shownReference === item ? 'Show original crop' : item.label}
            </button>)}
            <a href={shownReference.url} target="_blank" rel="noreferrer">Open source · {shownReference.key}</a>
          </div>}
          <div className="review-patch__stages" data-compare={compare} data-zoom={zoom}
            onPointerMove={zoom ? focusDetail : undefined} onPointerDown={zoom ? focusDetail : undefined}>
          {compare !== 'vector' && <ReferenceStage key={patch.id + (shownReference.label || '')} reference={shownReference} title={title} />}
          {compare !== 'reference' && <figure className="review-patch__stage" style={surface}>
            <figcaption>{study ? 'Study vector' : 'Vector'}</figcaption>
            {(current || !study) && <img src={current?.url ?? patch.previewUrl} alt={title} />}
          </figure>}
          <figure className="review-patch__stage" style={surface} aria-busy={status === 'sewing'}>
            <figcaption>Embroidered · {study ? 'Study' : profile === 'detail' ? 'Detailed' : 'Classic'}</figcaption>
            <canvas ref={canvas} hidden={!ready} aria-label={`${title}, embroidered`} role="img" />
            {status === 'sewing' && <p className="review-patch__status" role="status">Sewing…</p>}
            {status === 'failed' && (
              <p className="review-patch__status" role="alert">
                This patch couldn’t be sewn. <button type="button" className="button--inline" onClick={() => setAttempt((n) => n + 1)}>Try again</button>
              </p>
            )}
          </figure>
          </div>
          {noun === 'patches' && <div className="patch-proof__foot">
            <div>
              <h3>{patch.id} · {reference?.direct ? reference.kind : 'Related artwork'}
                {artworkChecks[patch.id] && <span className="patch-check">Check artwork</span>}
              </h3>
              <p>{study && <strong>Original artwork. </strong>}{referenceNote(reference)} {reference?.url && !reference.file && <a href={reference.url} target="_blank" rel="noreferrer">Open document</a>}</p>
            </div>
            {review && <Disclosure summary="Review and notes">
              <ArtworkReview review={review} id={patch.id} />
            </Disclosure>}
          </div>}
        </div>

        <aside className="review-patch__panel">
          <div className="ui-titled">
            <h2>{study?.title || (patch.variant ? patch.label : cardLabel(patch))}</h2>
            <InfoDialog title="How this is stitched">
              {fineThread(profile, patch.id) && <p>This study uses fine thread and closer rows. Check the small openings in the logo on a test sew-out.</p>}
              <p>{profile === 'classic' ? 'Original Patcher settings and thread shading.' :
                'Detailed keeps smaller thread regions and samples the edge at regular intervals to preserve corners. Flat keeps lettering level with the fill. Raised stitches marked letters above it.'}</p>
              {ready && profile !== 'classic' && <p>{border !== 'none' && result.settings.borderWidthMm.toFixed(2) + ' mm edge · '}
                {hasLettering ? (result.blocks.some((b) => b.raised) ? 'Raised lettering' : 'Flat lettering') : 'No separate lettering layer'} · {result.settings.pxPerMm} pixels/mm</p>}
              <p>The PNG and machine files use this stitch plan. Test on scrap fabric before production.</p>
              {patch.limitations && <>
                <h3>Limitations</h3>
                <p>{patch.limitations}</p>
              </>}
            </InfoDialog>
          </div>
          {study?.title && <p className="review-patch__meta">Filed as {patch.label}</p>}
          <p className="review-patch__meta">{patch.medium} · {patch.quality}</p>

          {variants && (
            // Above the other controls and wrapping, since a design can have ten variants.
            <div className="review-patch__variants">
              <Segmented
                label="Variant"
                options={variants.members.map((m) => ({ value: m.id, label: m.variant, title: m.label, disabled: queueIds && !queueIds.includes(m.id) }))}
                value={patch.id}
                onChange={(id) => onOpen(variants.members.find((m) => m.id === id))}
              />
            </div>
          )}
          <Segmented label="Profile" options={available ? STUDY_PROFILES : PROFILES} value={profile} onChange={setProfile} compact />
          {study && <p className="review-patch__more"><strong>{study.tentative ? 'Unverified wording.' : 'Experimental study.'}</strong> {datesInText(study.note)} {fabric && 'The background is preview only. Downloads omit the fabric and outer edge.'}</p>}
          {profile !== 'classic' && hasLettering && <Segmented label="Lettering" options={TYPE} value={type} onChange={setType} compact />}
          <Segmented label="Width" options={SIZES} value={widthMm} onChange={setWidthMm} compact />
          {!fabric && <Segmented label="Edge" options={BORDERS} value={border} onChange={setBorder} compact />}
          <Segmented label="Thread" options={hasGold ? GOLD_FINISHES : FINISHES} value={finish} onChange={setFinish} compact />
          {finish === 'metallic' && <p className="review-patch__more">Gold and brass threads catch the light in the preview and PNG only.</p>}

          {ready && (
            <>
              <dl className="review-patch__facts">
                <div><dt>Size</dt><dd>{Math.round(result.widthMm - 2 * result.padMm)} × {Math.round(result.heightMm - 2 * result.padMm)} mm</dd></div>
                <div><dt>Stitches</dt><dd>{result.stitchCount.toLocaleString()}</dd></div>
                <div><dt>Threads</dt><dd>{result.palette.length}</dd></div>
              </dl>
              <ul className="review-patch__threads" aria-label="Thread colours">
                {result.palette.map((colour, index) => (
                  <li key={colour} title={`${colour} · ${Math.round(result.coverage[index] * 100)}%`} style={{ background: colour }} />
                ))}
              </ul>
            </>
          )}

          <div className="review-patch__exports">
            <button type="button" className="button button--primary" disabled={!ready} onClick={exportPng}>PNG</button>
            <button type="button" className="button" disabled={!ready} onClick={() => download(new Blob([writeDst(result, name)]), `${name}.dst`)} title="Tajima machine file">DST</button>
            <button type="button" className="button" disabled={!ready} onClick={() => download(new Blob([writeExp(result)]), `${name}.exp`)} title="Melco machine file">EXP</button>
            {current
              ? <a className="button" href={current.url} download={`${name}.svg`}>SVG</a>
              : <button type="button" className="button" disabled>SVG</button>}
          </div>
          <p className="review-patch__more">
            {study && 'Downloads use the study. The external editor opens the current Patcher edition. '}
            <a href={`${PATCHER_URL}?patch=${encodeURIComponent(patch.id)}`} target="_blank" rel="noreferrer">Open in Patcher</a> for
            stitch density, thread charts and the sew-out.
          </p>

          <PatchHistory patch={patch} />
          <p className="review-patch__source">
            {patch.supplied
              ? <>{patch.id}, a supplied drawing rather than an atlas entry</>
              : <>{patch.id} in the atlas</>}
            {!reference && patch.sourceUrl && <> · <a href={patch.sourceUrl} target="_blank" rel="noreferrer">source reference</a></>}
          </p>
          {photosOf(patch).length > 1 && (
            <p className="review-patch__source">
              Seen {patch.sightings.length} times in {photosOf(patch).length} photographs:{' '}
              {photosOf(patch).map(({ photo, sourceUrl, ids }, index) => (
                <span key={photo}>
                  {index > 0 && ', '}
                  {sourceUrl ? <a href={sourceUrl} target="_blank" rel="noreferrer">{photo}</a> : photo}
                  {ids.length > 1 && ` (×${ids.length})`}
                </span>
              ))}
            </p>
          )}
          {patch.absorbs?.length > 0 && (
            <p className="review-patch__source">
              It takes the place of the atlas’s {patch.absorbs.map((id) => `${id} “${absorbedLabels.get(id) ?? id}”`).join(', ')}.
            </p>
          )}
          {patch.merged.length > 0 && (
            <p className="review-patch__source">
              The atlas also lists it as {patch.merged.map((id) => `${id} “${mergedLabels.get(id) ?? id}”`).join(', ')}: the same
              drawing fitted to another photograph.
            </p>
          )}
        </aside>
      </div>
    </section>
  )
}
