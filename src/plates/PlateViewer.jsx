// One licence plate: drawn large by PlateForge's renderer, with its serial and appearance fields to
// edit, its era and sources, and SVG and PNG downloads. Editing here is for looking; the full editor
// (lettering, decals, batches) is a link away in PlateForge. The plate can also be shown as an object
// (PlateModel.jsx), built in 3D from the same drawing.

import { datesInText } from '../site/dates.js'
import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import {
  PlateDrawing, SpecimenEvidence, createRng, download, exportName, exportPlate, formatPeriod, makePlate, plateforgeLink,
  researchDiesEnabled, samplePlate, setResearchDiesEnabled, statusBadge, useResearchDiesVersion
} from 'plateforge'
import { FamilyStrip } from './PlatesTimeline.jsx'
import { spanOf, undash } from './timeline.js'
import { markOnPlate } from './plateMarks.js'
import { Checkbox } from '../site/ui/Checkbox.jsx'
import { Select } from '../site/ui/Select.jsx'
import { Slider } from '../site/ui/Slider.jsx'
import { EXPO_86_PLACE } from '../events/eventPlaces.js'
import { SiteLink } from '../site/navigation.jsx'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { Segmented } from '../site/Segmented.jsx'

// three.js comes with it, so it waits until a plate is first shown in 3D.
const PlateModel = lazy(() => import('./PlateModel.jsx'))

const SHOWN_AS = [
  { value: 'drawing', label: 'Drawing' },
  { value: '3d', label: '3D', title: 'The plate as an object: its material, thickness and raised lettering' }
]

/** A fresh serial, keeping the fields a format marks as appearance (finish, decal, palette…). */
const regenerate = (format, parts) => {
  const next = format.generate(createRng())
  for (const field of format.fields) if (field.preserveOnGenerate && parts[field.key] !== undefined) next[field.key] = parts[field.key]
  return next
}

const Field = ({ field, value, onChange }) => {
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
      <input
        id={id}
        type="text"
        value={value ?? ''}
        maxLength={field.maxLength}
        placeholder={field.placeholder}
        spellCheck={false}
        autoComplete="off"
        onChange={(event) => onChange(field.uppercase === false ? event.target.value : event.target.value.toUpperCase())}
      />
    </div>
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
 * @param {string|null} props.model  The 3D view's material (platePlace.js), or null for the drawing.
 * @param {string|null} props.press  What the 3D plate was pressed into, when not as made.
 * @param {'plate'|'dies'} props.show  The 3D plate, or the dies that pressed it.
 * @param {(change: { model?: string|null, press?: string|null, show?: string|null }) => void} props.onModel
 * @param {(format: object) => void} props.onOpen
 * @param {() => void} props.onClose
 */
export const PlateViewer = ({ region, format, family, section, position, previous, next, specimenId, onSpecimen, model, press, show, onModel, onOpen, onClose }) => {
  // Opens on the same sample its card shows, so the plate does not change on the way in.
  const [parts, setParts] = useState(() => ({ ...samplePlate(region, format).parts, ...format.specimens?.find(specimen => specimen.id === specimenId)?.parts }))
  const [status, setStatus] = useState(null)
  // The drawing is lit from the plate's 3D shape; off, it is the flat artwork the shape is made from.
  const [embossed, setEmbossed] = useState(true)
  const stage = useRef(null)
  // The 3D view's downloads, while it is open and built: { png, glb, stl }, each a promise of
  // a file, and `dies` when they are of the dies.
  const [solid, setSolid] = useState(null)
  useResearchDiesVersion()

  const plate = useMemo(() => makePlate(region, format, parts), [region, format, parts])
  const invalid = format.validate?.(parts) ?? null
  const badge = statusBadge(format)
  const mark = markOnPlate(format.id)

  useEffect(() => {
    const onKey = (event) => {
      if (event.defaultPrevented || event.target.closest?.('input, select, textarea') || event.metaKey || event.ctrlKey || event.altKey) return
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
      download(await (drawn ? exportPlate(svg, plate, kind) : solid[kind]()), exportName(plate, drawn ? kind : solid.dies ? `dies.${kind}` : kind === 'png' ? '3d.png' : kind))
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
            <div className="plate__shown-as">
              <Segmented compact ariaLabel="Show the plate as" options={SHOWN_AS} value={model ? '3d' : 'drawing'} onChange={(value) => onModel(value === '3d' ? { model: 'made' } : { model: null, press: null, show: null })} />
            </div>
            {model && (
              <Suspense fallback={<p className="plate__model plate__model-wait" role="status">Loading 3D…</p>}>
                <PlateModel plate={plate} invalid={!!invalid} material={model} press={press} show={show} onChange={onModel} onExports={setSolid} />
              </Suspense>
            )}
            {/* In 3D the drawing stays, out of sight: the SVG download is taken from it. */}
            <div ref={stage} className={model ? 'plate__art-frame plate__art-frame--away' : 'plate__art-frame'} aria-hidden={model ? true : undefined} role="img" aria-label={`${format.label}${plate.text ? `, ${plate.text}` : ''}`}>
              <PlateDrawing plate={plate} embossed={embossed} className="plate__art" />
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
          <h2>{format.label}</h2>
          {format.id.startsWith('events-expo86-') && <SiteLink to={{ ...EXPO_86_PLACE, section: 'plates' }}>Expo 86 collection →</SiteLink>}
          <p className="plate__meta">
            {format.period && formatPeriod(format.period)}
            {/* "1–4 digits · syntax only": the note on how far the serial is checked is with the
                reconstruction's description, under About. */}
            {format.pattern && <> · <span className="plate__pattern">{format.pattern.replace(/\s*·\s*syntax only$/, '')}</span></>}
            {badge && <span className="plates__status">{badge}</span>}
          </p>
          {mark && <p className="plate__mark"><SiteLink to={mark.to}>{mark.label} →</SiteLink> {mark.note}</p>}

          <div className="plate__fields">
            {/* PlateForge's own "Rendering" field is the Embossed switch below. */}
            {format.fields.filter((field) => field.key !== 'finish').map((field) => (
              <Field key={field.key} field={field} value={parts[field.key]} onChange={(value) => setParts((current) => ({ ...current, [field.key]: value }))} />
            ))}
          </div>
          {invalid && <p className="plate__invalid" role="alert">{invalid}</p>}
          <button type="button" className="button" onClick={() => setParts((current) => regenerate(format, current))}>New serial</button>

          <div className="plate__exports">
            <button type="button" className="button button--primary" disabled={!!invalid || status?.busy || (model && !solid)} onClick={() => save('png')} title={model ? 'This view of the model' : undefined}>PNG</button>
            <button type="button" className="button" disabled={!!invalid || status?.busy} onClick={() => save('svg')} title={model ? 'The drawing the model is built from' : undefined}>SVG</button>
            {model && (
              <>
                <button type="button" className="button" disabled={!!invalid || status?.busy || !solid} onClick={() => save('glb')} title="The model with its colours, for 3D software">GLB</button>
                <button type="button" className="button" disabled={!!invalid || status?.busy || !solid} onClick={() => save('stl')} title={solid?.dies ? 'The dies as solids, in millimetres, for 3D printing' : 'One solid with a flat back, in millimetres, for 3D printing'}>STL</button>
              </>
            )}
          </div>
          {status && <p className="plate__note" role="status">{status.text}</p>}

          <label className="plate__toggle" title="Light and shadow worked out from the plate’s 3D shape. Off shows the flat artwork; PNG and SVG follow.">
            <Checkbox checked={embossed} onChange={setEmbossed} />
            Embossed drawing
          </label>

          <label className="plate__toggle" title="Letters traced from source photographs where they were seen; the rest use PlateForge’s earlier dies">
            <Checkbox checked={researchDiesEnabled()} onChange={(checked) => setResearchDiesEnabled(checked)} />
            Research lettering
          </label>

          <p className="plate__more">
            <a href={plateforgeLink(region, format)} target="_blank" rel="noreferrer">Open in PlateForge</a> for lettering,
            decals, batches and the rest of its timeline.
          </p>

          <SpecimenEvidence region={region} format={format} specimenId={specimenId} onUse={specimen => {
            setParts({...samplePlate(region, format).parts, ...specimen.parts})
            onSpecimen?.(specimen)
          }} />

          {section?.summary && (
            <div className="plate__era">
              <h3>{section.label}{section.period && <span className="plate__era-period">{section.period}</span>}</h3>
              <p>{datesInText(section.summary)}</p>
            </div>
          )}
          {format.references?.length > 0 && (
            <div className="plate__sources">
              <h3>Sources</h3>
              <ul>
                {format.references.map((reference) => (
                  <li key={reference.url}><a href={reference.url} target="_blank" rel="noreferrer">{reference.title}</a></li>
                ))}
              </ul>
            </div>
          )}
          {/* How this plate was rebuilt and what is not known: short, and part of reading the plate. */}
          <section className="plate__limits" aria-labelledby="plate-limits-title">
            <h3 id="plate-limits-title">About these reconstructions</h3>
            {format.description && <p>{undash(format.description)}</p>}
            <p>
              Research lettering: letters traced from source photographs where they were seen; the rest use
              PlateForge’s earlier dies. The traced letters are candidates, not yet validated.
            </p>
            {format.pattern?.endsWith('syntax only') && <p>The serial is checked for its form only, not against a verified range.</p>}
            {region.notes && <p>{datesInText(region.notes)}</p>}
          </section>
        </aside>
      </div>
    </section>
  )
}
