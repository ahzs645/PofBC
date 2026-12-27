import { lawsForPlate, lawLink } from '../laws/links.js'
// One licence plate: drawn large by PlateForge's renderer, with its serial and appearance fields to
// edit. Editing here is for looking; the full editor (lettering, decals, batches) is a link away in
// PlateForge. The plate can also be shown as an object (PlateModel.jsx), built in 3D from the same
// drawing and shown in its place, at its size.
//
// The page is the plate, its fields and its photograph. What most visits never touch (the 3D view's
// angle, material and dies, the drawing's switches, the downloads) is under the ⋯, and what is known
// of the plate (its era, sources, how it was rebuilt) behind the ⓘ by its name.

import { datesInText } from '../site/dates.js'
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  PlateDrawing, SpecimenEvidence, caretIn, createRng, download, exportName, exportPlate, fitField, formatPeriod, makePlate, plateforgeLink,
  researchDiesEnabled, samplePlate, setResearchDiesEnabled, statusBadge, totemPlate, useResearchDiesVersion
} from 'plateforge'
import { FamilyStrip } from './PlatesTimeline.jsx'
import { spanOf, undash } from './timeline.js'
import { markOnPlate } from './plateMarks.js'
import { Checkbox } from '../site/ui/Checkbox.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { OptionsMenu } from '../site/ui/OptionsMenu.jsx'
import { Select } from '../site/ui/Select.jsx'
import { Slider } from '../site/ui/Slider.jsx'
import { PlaceLinks } from '../places/PlaceLinks.jsx'
import { platePlaces } from '../places/platePlaces.js'
import { EventLinks } from '../events/EventLinks.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { Segmented } from '../site/Segmented.jsx'

// three.js comes with it, so it waits until a plate is first shown in 3D.
const PlateModel = lazy(() => import('./PlateModel.jsx'))

const SHOWN_AS = [
  { value: 'drawing', label: 'Drawing' },
  { value: '3d', label: '3D', title: 'The plate as an object: its material, thickness and raised lettering' }
]

const CAMERAS = [
  { value: 'front', label: 'Front' },
  { value: 'oblique', label: 'Oblique' },
  { value: 'side', label: 'Side' },
  { value: 'back', label: 'Back', title: 'The back: generated, not from a photograph' }
]
const MATERIALS = [
  { value: 'made', label: 'As made' },
  { value: 'pressed', label: 'Pressed' },
  { value: 'porcelain', label: 'Porcelain' },
  { value: 'leather', label: 'Leather' }
]
const PLATE = { value: 'plate', label: 'Plate' }
const DIES = { value: 'dies', label: 'Dies', title: 'The dies that would press this plate’s lettering' }
const TOTEM = { value: 'totem', label: 'Totem', title: 'The emblem alone, at its size on the plate; the downloads follow' }
const DRAGS = [
  { value: 'turn', label: 'Turn' },
  { value: 'move', label: 'Move' }
]
const PRESSES = [
  { value: 'steel', label: 'Into steel', title: 'Between raised dies and matching hollow ones: crisp edges' },
  { value: 'rubber', label: 'Into rubber', title: 'Raised dies against a rubber sheet: soft, rounded edges' }
]

/** A fresh serial, keeping the fields a format marks as appearance (finish, decal, palette…). */
const regenerate = (format, parts) => {
  const next = format.generate(createRng())
  for (const field of format.fields) if (field.preserveOnGenerate && parts[field.key] !== undefined) next[field.key] = parts[field.key]
  return next
}

const isText = (field) => !field.options && field.input !== 'color' && field.input !== 'range'

/** `action` sits beside a text field: the serial's “New serial”. `fit` writes what was typed as the design's own numbers are. */
const Field = ({ field, value, onChange, fit, action }) => {
  const id = `plate-field-${field.key}`
  if (field.options) {
    return (
      <div className="plate__field">
        <label htmlFor={id}>{field.label}</label>
        <Select id={id} value={value ?? ''} onChange={(value) => onChange(value)}>
          {field.options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </Select>
      </div>
    )
  }
  if (field.input === 'color') {
    return (
      <div className="plate__field plate__field--inline">
        <label htmlFor={id}>{field.label}</label>
        <input id={id} type="color" value={value || '#000000'} onChange={(event) => onChange(event.target.value)} />
      </div>
    )
  }
  if (field.input === 'range') {
    return (
      <div className="plate__field">
        <label htmlFor={id}>{field.label} <span className="plate__value">{value}</span></label>
        <Slider id={id} min={field.min} max={field.max} step={field.step} value={value ?? ''} onChange={(next) => onChange(String(next))} />
      </div>
    )
  }
  return (
    <div className="plate__field">
      <label htmlFor={id}>{field.label}</label>
      <span className="plate__input">
        <input
          id={id}
          type="text"
          value={value ?? ''}
          maxLength={field.maxLength}
          placeholder={field.placeholder}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize={field.uppercase === false ? undefined : 'characters'}
          onChange={(event) => {
            const box = event.currentTarget, typed = box.value, caret = box.selectionStart ?? typed.length, next = fit(typed)
            onChange(next)
            // A dash put in or taken out leaves the caret after the character just typed.
            if (next !== typed) requestAnimationFrame(() => { if (box.value === next) box.setSelectionRange(caretIn(next, typed, caret), caretIn(next, typed, caret)) })
          }}
        />
        {action}
      </span>
    </div>
  )
}

/** What the 3D model is, and what about it is an estimate. `built` is PlateModel's report. */
const ModelNotes = ({ built: { construction, original, pressing, originalPressing, dies } }) => {
  const setsFor = (use) => dies.sets.filter((set) => set.for === use).map(({ label }) => label).join('; ')
  return (
    <>
      <h3>3D model</h3>
      {dies && (
        <p>
          {pressing.method === 'rubber' ? 'Rubber sheet above, letter dies below.' : 'Hollow dies above, turned over so they read backwards; letter dies below.'}{' '}
          {setsFor('number') && `Number: ${setsFor('number')}. `}{setsFor('wording') && `Wording: ${setsFor('wording')}. `}
          The letters are this plate’s own; block sizes and depths are estimates.
        </p>
      )}
      <p>
        {construction.label}{construction.material !== original.material && `. The original is ${original.label.toLowerCase()}`}.{' '}
        {pressing?.basis === 'chosen' && `${pressing.note} This is for comparison; the plate is otherwise shown pressed ${originalPressing.method === 'steel' ? 'between steel dies' : 'against rubber'}. `}
        {pressing && pressing.basis !== 'chosen' && <>{originalPressing.note}{originalPressing.source && <> <a href={originalPressing.source} target="_blank" rel="noreferrer">BCpl8s</a>.</>}{' '}</>}
        {construction.note}
      </p>
    </>
  )
}

/**
 * @param {object} props
 * @param {object} props.region     The PlateForge region (British Columbia).
 * @param {object} props.format     The design on screen.
 * @param {object} props.family     Its family ({ id, label, summary, formats }).
 * @param {object} [props.section]  Its era, as a gallery section ({ label, period, summary }).
 * @param {{ index: number, count: number }} props.position  Where it sits in its family.
 * @param {object|null} props.previous
 * @param {object|null} props.next
 * @param {(format: object, parts: object) => object} [props.dress]  Changes the sample it opens on: a decal put on it.
 * @param {string|null} props.model  The 3D view's material (platePlace.js), or null for the drawing.
 * @param {string|null} props.press  What the 3D plate was pressed into, when not as made.
 * @param {'plate'|'dies'|'totem'} props.show  The plate, the dies that pressed it (3D only), or its totem alone.
 * @param {(change: { model?: string|null, press?: string|null, show?: string|null }) => void} props.onModel
 * @param {(format: object) => void} props.onOpen
 * @param {() => void} props.onClose
 */
export const PlateViewer = ({ region, format, family, section, position, previous, next, specimenId, onSpecimen, dress, model, press, show, onModel, onOpen, onClose }) => {
  // Opens on the same sample its card shows, so the plate does not change on the way in.
  const [parts, setParts] = useState(() => {
    const sample = { ...samplePlate(region, format).parts, ...format.specimens?.find(specimen => specimen.id === specimenId)?.parts }
    return dress ? dress(format, sample) : sample
  })
  const [status, setStatus] = useState(null)
  // The drawing is lit from the plate's 3D shape; off, it is the flat artwork the shape is made from.
  const [embossed, setEmbossed] = useState(true)
  const stage = useRef(null)
  // The 3D model on the stage, once it is built (PlateModel's `onBuilt`). Until then, or if it cannot
  // be, the drawing stays in view.
  const [built, setBuilt] = useState(null)
  const [drag, setDrag] = useState('turn')
  const [camera, setCamera] = useState({ name: 'oblique' })
  const look = useCallback((name) => setCamera({ name }), [])
  useResearchDiesVersion()

  const plate = useMemo(() => makePlate(region, format, parts), [region, format, parts])
  const totem = useMemo(() => totemPlate(plate), [plate])
  const alone = show === 'totem' ? totem : null
  // What is on the stage and in the downloads.
  const shown = alone?.plate ?? plate
  const invalid = format.validate?.(parts) ?? null
  const badge = statusBadge(format)
  const mark = markOnPlate(format.id)
  const law = lawsForPlate(format.id)
  const fields = format.fields.filter((field) => field.key !== 'finish')
  const serial = fields.find(isText)

  useEffect(() => {
    const onKey = (event) => {
      if (event.defaultPrevented || event.target.closest?.('input, select, textarea, dialog, .ui-options') || event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowLeft' && previous) onOpen(previous)
      else if (event.key === 'ArrowRight' && next) onOpen(next)
    }
    globalThis.addEventListener('keydown', onKey)
    return () => globalThis.removeEventListener('keydown', onKey)
  }, [onClose, onOpen, previous, next])

  const save = async (kind) => {
    const svg = stage.current?.querySelector('svg')
    if (!svg) return
    setStatus({ busy: true, text: `Preparing the ${kind.toUpperCase()}…` })
    try {
      const drawn = kind === 'svg' || !model
      // The totem is a quarter of a plate's width, and its PNG is as large as the plate's.
      download(await (drawn ? exportPlate(svg, shown, kind, alone ? 16 : 4) : built[kind]()), exportName(shown, drawn ? kind : built.dies ? `dies.${kind}` : kind === 'png' ? '3d.png' : kind))
      setStatus(null)
    } catch (error) {
      console.error(error)
      setStatus({ text: error instanceof Error ? error.message : 'The export failed.' })
    }
  }

  return (
    <section className="plate" aria-label={format.label}>
      <div className="plate__bar">
        <Breadcrumbs label="Licence plates"
          steps={[{ label: 'All plates', onClick: onClose }, { label: section?.label ? `${family.label} · ${section.label}` : family.label }, { label: format.label }]}
          after={<span className="patch__position">{position.index + 1} of {position.count}</span>} />
        <span className="plate__steps">
          <button type="button" className="button" disabled={!previous} onClick={() => onOpen(previous)} title={previous?.label} aria-label="Previous">
            <span aria-hidden="true">‹</span><span className="plate__step-label"> Previous</span>
          </button>
          <button type="button" className="button" disabled={!next} onClick={() => onOpen(next)} title={next?.label} aria-label="Next">
            <span className="plate__step-label">Next </span><span aria-hidden="true">›</span>
          </button>
        </span>
      </div>

      <div className="plate__body">
        {/* The stage fills its column, as tall as the panel beside it; the plate sits at the top of
            it and stays in view while the panel's fields and sources are scrolled (plates.css). */}
        <div className="plate__stage">
          <div className="plate__stage-inner">
            <div className="plate__shown">
              <div className="plate__tools">
                <Segmented compact ariaLabel="Show the plate as" options={SHOWN_AS} value={model ? '3d' : 'drawing'} onChange={(value) => onModel(value === '3d' ? { model: 'made' } : { model: null, press: null, show: alone ? 'totem' : null })} />
                <OptionsMenu label="Plate options">
                  {(totem || (model && built?.pressing)) && (
                    <Segmented compact label="Show" options={[PLATE, ...(model && built?.pressing ? [DIES] : []), ...(totem ? [TOTEM] : [])]}
                      value={alone ? 'totem' : model && built?.dies ? 'dies' : 'plate'} onChange={(value) => onModel({ show: value === 'plate' ? null : value })} />
                  )}
                  {model && built && (
                    <>
                      <Segmented compact label="View from" options={CAMERAS} value={camera.name} onChange={look} />
                      <Segmented compact label="Drag to" options={DRAGS} value={drag} onChange={setDrag} hint="Two fingers, or the right mouse button, always move it. “View from” puts it back." />
                      <Segmented compact label="Material" options={MATERIALS.filter(({ value }) => value !== built.original.material)} value={built.chosen} onChange={(value) => onModel({ model: value })} />
                      {built.pressing && (
                        <Segmented compact label="Pressed" options={PRESSES} value={press ?? built.pressing.method} onChange={(value) => onModel({ press: value === built.originalPressing.method ? null : value })} />
                      )}
                    </>
                  )}
                  {!model && (
                    <label className="plate__toggle" title="Light and shadow worked out from the plate’s 3D shape. Off shows the flat artwork; PNG and SVG follow.">
                      <Checkbox checked={embossed} onChange={setEmbossed} />
                      Embossed drawing
                    </label>
                  )}
                  <label className="plate__toggle" title="Letters traced from source photographs where they were seen; the rest use PlateForge’s earlier dies">
                    <Checkbox checked={researchDiesEnabled()} onChange={(checked) => setResearchDiesEnabled(checked)} />
                    Research lettering
                  </label>
                  <div className="field plate__downloads" role="group" aria-label="Download">
                    <span className="field__label">Download</span>
                    <button type="button" className="button" disabled={!!invalid || status?.busy || (model && !built)} onClick={() => save('png')} title={model ? 'This view of the model' : undefined}>PNG</button>
                    <button type="button" className="button" disabled={!!invalid || status?.busy} onClick={() => save('svg')} title={model ? 'The drawing the model is built from' : undefined}>SVG</button>
                    {model && (
                      <>
                        <button type="button" className="button" disabled={!!invalid || status?.busy || !built} onClick={() => save('glb')} title="The model with its colours, for 3D software">GLB</button>
                        <button type="button" className="button" disabled={!!invalid || status?.busy || !built} onClick={() => save('stl')} title={built?.dies ? 'The dies as solids, in millimetres, for 3D printing' : 'One solid with a flat back, in millimetres, for 3D printing'}>STL</button>
                      </>
                    )}
                    {status && <p className="plate__note" role="status">{status.text}</p>}
                  </div>
                  <a className="plate__editor" href={plateforgeLink(region, format)} target="_blank" rel="noreferrer" title="Lettering, decals and batches, in the full editor">Open in PlateForge ↗</a>
                </OptionsMenu>
              </div>
              {/* The totem alone stands on the colour it was painted over, which the downloads leave out. */}
              <div className="plate__art-frame" data-alone={alone ? '' : undefined} style={alone ? { background: alone.ground } : undefined}>
                {/* Under the model the drawing keeps its place, and the SVG download is taken from it. */}
                <div ref={stage} className="plate__drawn" data-under={model && built ? '' : undefined} aria-hidden={model && built ? true : undefined} role="img" aria-label={`${format.label}${alone ? ', the totem' : plate.text ? `, ${plate.text}` : ''}`}>
                  <PlateDrawing plate={shown} embossed={embossed} className="plate__art" />
                </div>
                {model && (
                  <Suspense fallback={<p className="plate__model-wait" role="status">Building…</p>}>
                    <PlateModel plate={shown} invalid={!!invalid} material={model} press={press} show={show} under={stage} camera={camera} drag={drag} onCamera={look} onBuilt={setBuilt} />
                  </Suspense>
                )}
              </div>
            </div>
            {/* The family on its own axis: this plate marked, the others a click away. */}
            <div className="plate__timeline">
              <span className="plate__timeline-label">
                {family.label} · {spanOf(family.formats).join('–')} · {family.formats.length} designs
              </span>
              <FamilyStrip formats={family.formats} current={format} onOpen={onOpen} />
            </div>
          </div>
        </div>

        <aside className="plate__panel">
          <div className="ui-titled">
            <h2>{format.label}</h2>
            <InfoDialog title="About this plate">
              {section?.summary && (
                <>
                  <h3>{section.label}{section.period && ` · ${section.period}`}</h3>
                  <p>{datesInText(section.summary)}</p>
                </>
              )}
              <h3>This reconstruction</h3>
              {format.description && <p>{undash(format.description)}</p>}
              <p>
                Research lettering: letters traced from source photographs where they were seen; the rest use
                PlateForge’s earlier dies. The traced letters are candidates, not yet validated.
              </p>
              {format.pattern?.endsWith('syntax only') && <p>The serial is checked for its form only, not against a verified range.</p>}
              {region.notes && <p>{datesInText(region.notes)}</p>}
              {model && built && <ModelNotes built={built} />}
              {format.references?.length > 0 && (
                <>
                  <h3>Sources</h3>
                  <ul>
                    {format.references.map((reference) => (
                      <li key={reference.url}><a href={reference.url} target="_blank" rel="noreferrer">{reference.title}</a></li>
                    ))}
                  </ul>
                </>
              )}
            </InfoDialog>
          </div>
          <EventLinks kind="plates" id={format.id} />
          <PlaceLinks subjects={platePlaces(format.id, parts)} />
          <p className="plate__meta">
            {format.period && formatPeriod(format.period)}
            {/* "1–4 digits · syntax only": the note on how far the serial is checked is with the
                reconstruction's description, behind the ⓘ. */}
            {format.pattern && <> · <span className="plate__pattern">{format.pattern.replace(/\s*·\s*syntax only$/, '')}</span></>}
            {badge && <span className="plates__status">{badge}</span>}
          </p>
          {law && <p className="plate__mark"><SiteLink to={law.to}>{law.label} →</SiteLink></p>}
          {format.id === 'parks-kermode' && <p className="plate__mark"><SiteLink to={lawLink('96380', 'body:6.1')}>The Spirit Bear in BC law →</SiteLink></p>}
          {mark && <p className="plate__mark"><SiteLink to={mark.to}>{mark.label} →</SiteLink> {mark.note}</p>}

          <div className="plate__fields">
            {/* PlateForge's own "Rendering" field is the Embossed switch under the ⋯. */}
            {fields.map((field) => (
              <Field key={field.key} field={field} value={parts[field.key]} fit={(typed) => fitField(format, parts, field.key, typed)} onChange={(value) => setParts((current) => ({ ...current, [field.key]: value }))}
                action={field === serial && (
                  <button type="button" className="button plate__new" aria-label="New serial" title="New serial" onClick={() => setParts((current) => regenerate(format, current))}>
                    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M16 10a6 6 0 1 1-1.8-4.3M16 3v3.6h-3.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                )} />
            ))}
          </div>
          {invalid && <p className="plate__invalid" role="alert">{invalid}</p>}

          <SpecimenEvidence region={region} format={format} specimenId={specimenId} parts={parts} Info={InfoDialog} onUse={specimen => {
            setParts({...samplePlate(region, format).parts, ...specimen.parts})
            onSpecimen?.(specimen)
          }} />
        </aside>
      </div>
    </section>
  )
}
