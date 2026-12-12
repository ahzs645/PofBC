import { Disclosure } from '../site/Disclosure.jsx'
import { useEffect, useMemo, useRef, useState } from 'react'
import { loadPatchSvg } from './studyLibrary.js'
import { downloadBlob } from '../export/exportLogo.js'
import { assetUrl } from '../gallery/collectedCollections.js'
import { ArtworkReview } from '../site/ArtworkReview.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { StudyViewer } from './StudyViewer.jsx'
import { badgeRecipe, buildBadge, emptyDesign, layerControls, layerDefaults, readBadge, restoreDesign } from './badgeDesign.js'
import './badgeStudio.css'

const views = [{ value: 'pair', label: 'Side by side' }, { value: 'overlay', label: 'Overlay' }, { value: 'drawing', label: 'Vector' }]
const panels = [{ value: 'method', label: 'Method' }, { value: 'edit', label: 'Build' }, { value: 'review', label: 'Review' }]
const blobFor = (svg) => new Blob([svg], { type: 'image/svg+xml' })

function Method({ model }) {
  const { meta, patch, family, check } = model
  const historical = meta.masterMetadata?.find((part) => part.id === 'plateforge-bc-arms-1917-type3')
  const modern = meta.componentMasterIds.includes('uploaded-bc-modern-arms')
  return (
    <div className="badge-method">
      <h3>{family}</h3>
      <p>{check}</p>
      <h4>Check this specimen</h4>
      <p>{model.observation}</p>
      <h4>Construction</h4>
      <p>The atlas fits the outline to the photographed badge, positions each letter on its baseline and builds the details from vector shapes. Shadows and metal or leather colours are estimates.</p>
      {historical && <p>The arms use <a href={historical.sourceUrl} target="_blank" rel="noreferrer">PlateForge’s 1917 Type 3</a> drawing. The underlying generated artwork leaves the original engraving uncertain.</p>}
      {modern && <p>The centre uses the supplied modern BC arms, scaled uniformly and recoloured to suggest engraving.</p>}
      <Disclosure summary="Parts and limits">
        <p>Template · {meta.templateId}<br />Drawing · {meta.masterId}</p>
        <ul>{meta.sharedComponents.map((part) => <li key={part}>{part.replaceAll('-', ' ')}</li>)}</ul>
        <p>{patch.limitations}</p>
      </Disclosure>
    </div>
  )
}

function EditBadge({ model, edits, faces, onEdit }) {
  const [layer, setLayer] = useState('motif')
  const position = edits.layout?.[layer] || layerDefaults
  const move = (settings) => onEdit({ ...edits, layout: { ...edits.layout, [layer]: settings } })
  const picker = useRef(null)
  const [error, setError] = useState('')
  const loadRecipe = async (file) => {
    if (!file) return
    try {
      if (file.size > 250000) throw new Error('Choose a badge recipe JSON file.')
      const settings = restoreDesign(model, JSON.parse(await file.text()), faces)
      onEdit(settings)
      setError('')
    } catch (e) {
      setError(e instanceof SyntaxError ? 'Choose a badge recipe JSON file.' : e.message)
    }
  }
  return (
    <div className="badge-editor">
      <h3>Layers</h3>
      <div className="badge-editor__layers">
        {model.layers.map(([key, label]) => (
          <label key={key}>
            <input type="checkbox" checked={!edits.hidden.includes(key)}
              disabled={!edits.hidden.includes(key) && edits.hidden.length === model.layers.length - 1}
              onChange={(e) => onEdit({ ...edits, hidden: e.target.checked ? edits.hidden.filter((v) => v !== key) : [...edits.hidden, key] })} />
            {label}
          </label>
        ))}
      </div>
      <Disclosure summary="Position and size">
        <select aria-label="Adjust layer" value={layer} onChange={(e) => setLayer(e.target.value)}>
          {model.layers.map(([key, label]) => <option value={key} key={key}>{label}</option>)}
        </select>
        {Object.entries(layerControls).map(([key, [label, min, max]]) => (
          <label className="badge-range" key={key}>{label}
            <input type="range" min={min} max={max} value={position[key]} disabled={edits.hidden.includes(layer)}
              onChange={(e) => move({ ...position, [key]: +e.target.value })} />
            <output>{position[key]}%</output>
          </label>
        ))}
        <button type="button" className="button" onClick={() => move(layerDefaults)}>Reset placement</button>
        <p>Size is measured from the badge centre. Check the edges in Overlay.</p>
      </Disclosure>
      <h3>Lettering</h3>
      {model.runs.map((run, index) => (
        <label className="badge-editor__line" key={index}>
          {run.serial ? 'Number' : 'Line ' + (index + 1)}
          <input value={edits.captions[index] ?? run.text} maxLength={run.serial ? 4 : 32}
            disabled={edits.hidden.includes(run.serial ? 'number' : 'lettering')}
            inputMode={run.serial ? 'numeric' : 'text'}
            onChange={(e) => {
              const value = run.serial ? e.target.value.replace(/\D/g, '') : e.target.value.toUpperCase().replace(/[^A-Z0-9 .'&()/,-]/g, '').slice(0, 32)
              onEdit({ ...edits, captions: { ...edits.captions, [index]: value } })
            }} />
        </label>
      ))}
      <small>Changed lines use substitute bold outlines fitted to the original curve.</small>
      <h3>Colours</h3>
      <div className="badge-editor__inks">
        {model.inks.map((ink) => (
          <input aria-label={'Replace ' + ink} key={ink} type="color" title={ink}
            value={edits.colours[ink] || ink} onChange={(e) => onEdit({ ...edits, colours: { ...edits.colours, [ink]: e.target.value } })} />
        ))}
      </div>
      <Disclosure defaultOpen={Boolean(edits.evidence)} summary="Study source and notes">
        <label className="badge-editor__notes">Included in the recipe and study SVG
          <textarea rows={3} maxLength={600} value={edits.evidence || ''} placeholder="Photo credit or link, observations and estimates"
            onChange={(e) => onEdit({ ...edits, evidence: e.target.value })} />
        </label>
      </Disclosure>
      <div className="badge-actions">
        <button type="button" className="button" onClick={() => picker.current.click()}>Load recipe</button>
        <input ref={picker} type="file" accept=".json" hidden onChange={(e) => { loadRecipe(e.target.files[0]); e.target.value = '' }} />
        <button type="button" className="button button--ghost" onClick={() => { onEdit(emptyDesign()); setError('') }}>Reset design</button>
      </div>
      {error && <p role="alert">{error}</p>}
    </div>
  )
}

const initialFit = { scale: 100, x: 0, y: 0, angle: 0 }
function Comparison({ model, drawing, edited }) {
  const [view, setView] = useState('pair')
  const [opacity, setOpacity] = useState(50)
  const [fit, setFit] = useState(initialFit)
  const [photo, setPhoto] = useState(null)
  const [error, setError] = useState('')
  const picker = useRef(null)
  const { meta, patch } = model
  const [left, top, right, bottom] = meta.bbox
  const w = right - left
  const h = bottom - top
  const [sighting, setSighting] = useState(patch.id)
  const local = model.references.filter((r) => r.file)
  const current = local.find((r) => r.id === sighting)
  const [x0, y0, x1, y1] = current.crop
  const reference = assetUrl('badge-references/' + current.file)
  const [src, setSrc] = useState(null)
  const [originalFor, setOriginalFor] = useState(null)
  const original = edited && originalFor === drawing
  const shown = original ? model.svg : drawing
  useEffect(() => {
    const url = URL.createObjectURL(blobFor(shown))
    setSrc(url)
    return () => URL.revokeObjectURL(url)
  }, [shown])
  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo.url) }, [photo])
  const choosePhoto = (file) => {
    if (!file) return
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) { setError('Choose a PNG, JPEG or WebP photo.'); return }
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      setPhoto({ url, width: img.naturalWidth, height: img.naturalHeight })
      setFit(initialFit)
      setError('')
      setView('overlay')
    }
    img.onerror = () => { URL.revokeObjectURL(url); setError('Could not open that file.') }
    img.src = url
  }
  const art = <image href={src} width={w} height={h} opacity={view === 'overlay' ? opacity / 100 : 1} />
  return (
    <div className="badge-compare">
      <div className="badge-actions">
        <Segmented ariaLabel="Comparison view" options={views} value={view} onChange={setView} />
        {edited && <button type="button" className="button" onClick={() => setOriginalFor(original ? null : drawing)}>
          {original ? 'Show study' : 'Show original vector'}
        </button>}
      </div>
      <div className="badge-compare__frames" data-view={view}>
        {view !== 'drawing' && (
          <figure>
            <figcaption>{photo ? 'Local photo' : 'Reference · ' + current.id.split('-')[0]}{view === 'overlay' && ' + vector'}</figcaption>
            <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={patch.label + ' reference'} overflow="hidden">
              <g transform={`translate(${w * (.5 + fit.x / 100)} ${h * (.5 + fit.y / 100)}) rotate(${fit.angle}) scale(${fit.scale / 100}) translate(${-w / 2} ${-h / 2})`}>
                {photo ? <image href={photo.url} width={w} height={h} /> : (
                  <svg width={w} height={h} viewBox={`${x0} ${y0} ${x1 - x0} ${y1 - y0}`} overflow="hidden">
                    <image href={reference} />
                  </svg>
                )}
              </g>
              {view === 'overlay' && art}
            </svg>
          </figure>
        )}
        {view !== 'overlay' && (
          <figure>
            <figcaption>{edited && !original ? 'Design study' : 'Vector reconstruction'}</figcaption>
            <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={patch.label + ' vector'}>{art}</svg>
          </figure>
        )}
      </div>
      {view === 'overlay' && (
        <label className="badge-range">Vector opacity
          <input type="range" min="0" max="100" value={opacity} onChange={(e) => setOpacity(+e.target.value)} />
          <output>{opacity}%</output>
        </label>
      )}
      <div className="badge-actions">
        {local.length > 1 && <select aria-label="Reference photo" value={sighting} disabled={Boolean(photo)}
          onChange={(e) => { setSighting(e.target.value); setFit(initialFit); setView(view === 'drawing' ? 'pair' : view) }}>
          {local.map((r, i) => <option key={r.id} value={r.id}>{r.id.split('-')[0]} · {i ? 'Other view' : 'Primary'}</option>)}
        </select>}
        <a href={reference} target="_blank" rel="noreferrer">Full photograph</a>
        <a href={current.sourceUrl} target="_blank" rel="noreferrer">Source on Drive</a>
        {model.references.filter((r) => !r.file).map((r) => <a key={r.id} href={r.sourceUrl} target="_blank" rel="noreferrer">{r.id.split('-')[0]} on Drive</a>)}
        <button type="button" className="button" onClick={() => photo ? (setPhoto(null), setFit(initialFit)) : picker.current.click()}>
          {photo ? 'Restore reference' : 'Try another photo'}
        </button>
        <input type="file" hidden accept="image/png,image/jpeg,image/webp" ref={picker} onChange={(e) => { choosePhoto(e.target.files[0]); e.target.value = '' }} />
      </div>
      {current.note && !photo && <small>{current.note}</small>}
      {error && <p role="alert">{error}</p>}
      {view !== 'drawing' && (
        <Disclosure defaultOpen={Boolean(photo)} summary="Align the photo">
          {Object.entries({ scale: ['Zoom', 30, 400], x: ['Across', -150, 150], y: ['Vertical', -150, 150], angle: ['Angle', -180, 180] }).map(([key, [label, min, max]]) => (
            <label className="badge-range" key={key}>{label}
              <input type="range" min={min} max={max} value={fit[key]} onChange={(e) => setFit({ ...fit, [key]: +e.target.value })} />
              <output>{fit[key]}{key === 'angle' ? '°' : '%'}</output>
            </label>
          ))}
          <button className="button" type="button" onClick={() => setFit(initialFit)}>Reset alignment</button>
          <p>Local photos and alignment are for comparison only. They stay out of the SVG and recipe.</p>
        </Disclosure>
      )}
    </div>
  )
}

export function BadgeStudio(props) {
  const { patch, org, position, previous, next, onOpen, onClose, review } = props
  const [model, setModel] = useState(null)
  const [faces, setFaces] = useState(null)
  const [failed, setFailed] = useState(false)
  const [panel, setPanel] = useState('method')
  const [sew, setSew] = useState(false)
  const stored = review.records[patch.id]
  const edits = useMemo(() => stored?.basis === patch.sha256 ? stored.edits : emptyDesign(), [stored?.basis, stored?.edits, patch])
  useEffect(() => {
    let active = true
    Promise.all([loadPatchSvg(patch), import('../fonts/generated/outlines.js')])
      .then(([svg, font]) => {
        if (!active) return
        setFaces({ ...font.default, standIn: font.standIn })
        setModel(readBadge(svg, patch))
      }).catch(() => { if (active) setFailed(true) })
    return () => { active = false }
  }, [patch])
  useEffect(() => {
    if (sew) return
    const handle = (e) => {
      if (e.target.closest?.('input, select, textarea') || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'ArrowLeft' && previous) onOpen(previous)
      if (e.key === 'ArrowRight' && next) onOpen(next)
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [sew, previous, next, onOpen, onClose])
  const drawing = useMemo(() => model && buildBadge(model, edits, faces), [model, edits, faces])
  const edited = model && drawing !== model.svg
  if (sew) return (
    <div className="gallery">
      <button type="button" className="button" onClick={() => setSew(false)}>← Return to badge comparison</button>
      <StudyViewer {...props} />
    </div>
  )
  return (
    <section className="review-patch badge-studio" aria-label="Badge studio">
      <nav className="review-patch__bar" aria-label="Badges">
        <button type="button" className="button button--ghost" onClick={onClose}>← All badges</button>
        <span className="badge-position" aria-live="polite">{position.index + 1} of {position.count}</span>
        <span className="review-patch__steps">
          <button type="button" className="button" disabled={!previous} onClick={() => onOpen(previous)} aria-label="Previous">‹<span className="review-patch__step-label"> Previous</span></button>
          <button type="button" className="button" disabled={!next} onClick={() => onOpen(next)} aria-label="Next"><span className="review-patch__step-label">Next </span>›</button>
        </span>
      </nav>
      <header className="badge-studio__head">
        <div>
          <p>{org.name} · {patch.medium} · {patch.id}</p>
          <h2>{patch.label}</h2>
        </div>
        {model && <div className="badge-actions">
          <button type="button" className="button" onClick={() => downloadBlob(new Blob([JSON.stringify(badgeRecipe(model, edits, faces), null, 2)], { type: 'application/json' }), patch.id + '-recipe.json')}>Save recipe</button>
          <button type="button" className="button button--primary" onClick={() => downloadBlob(blobFor(drawing), patch.id + (edited ? '-study.svg' : '.svg'))}>{edited ? 'Download study SVG' : 'Download SVG'}</button>
        </div>}
      </header>
      {failed ? <p role="alert">The badge drawing could not be loaded. <a href={patch.sourceUrl}>Open the reference photograph</a></p>
        : !model ? <p role="status">Loading drawing…</p>
          : <div className="badge-studio__body">
            <Comparison model={model} drawing={drawing} edited={edited} />
            <aside className="badge-studio__aside">
              <Segmented ariaLabel="Badge tools" options={panels} value={panel} onChange={setPanel} />
              {panel === 'method' && <Method model={model} />}
              {panel === 'edit' && <EditBadge model={model} edits={edits} faces={faces} onEdit={(nextEdits) => review.update(patch.id, { basis: patch.sha256, edits: nextEdits })} />}
              {panel === 'review' && <ArtworkReview review={review} id={patch.id} />}
              {edited && <small>{review.saved ? 'Study saved in this browser. The atlas drawing is unchanged.' : 'Storage unavailable. Save a recipe to keep your work.'}</small>}
              <button className="button" type="button" onClick={() => setSew(true)}>Embroider the atlas drawing →</button>
            </aside>
          </div>}
    </section>
  )
}
