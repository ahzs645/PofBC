import { useEffect, useMemo, useState } from 'react'
import { IDENTIFICATION_CARDS, IDENTIFICATION_FONTS } from './catalogue.js'
import { assetUrl, cardPackageBytes, clampNumber, combineArtwork, editCardSvg, outlineCardSvg, readCardPlace, sampleValues } from './artwork.js'
import { IdentificationStage, useSvgUrl } from './IdentificationStage.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { Slider } from '../site/ui/Slider.jsx'
import { writeHistory } from '../site/browserHistory.js'
import { downloadBlob, renderPdf } from '../export/exportLogo.js'
import './identification.css'
import { Disclosure } from '../site/Disclosure.jsx'

const MODES = [
  { value: 'flat', label: 'Flat artwork' }, { value: 'overlay', label: 'Compare' },
  { value: 'assembled', label: 'Laminated 3D' }, { value: 'exploded', label: 'Layers in 3D' },
]
const STORAGE_PREFIX = 'pofbc.identification.v1.'

function defaultDraft(card) {
  return {
    values: sampleValues(card), widthMm: card.widthMm, showPhoto: true, showSignatures: true,
    showSurface: true, placement: 'film',
    ...card.laminateDefaults,
  }
}
function loadDraft(card) {
  const defaults = defaultDraft(card)
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_PREFIX + card.id))
    if (!stored || typeof stored !== 'object') return defaults
    const values = { ...defaults.values }
    for (const key of Object.keys(values)) if (typeof stored.values?.[key] === 'string') values[key] = stored.values[key].slice(0, 120)
    const next = { ...defaults, values }
    for (const [key, low, high] of [
      ['widthMm', 30, 250], ['marginMm', 0, 12], ['insertRadiusMm', 0, 25], ['insertThicknessMm', 0.05, 3],
      ['pouchRadiusMm', 0, 30], ['filmThicknessMm', 0.025, 2], ['opacity', 0, 1], ['gloss', 0, 1],
    ]) next[key] = clampNumber(stored[key], defaults[key], low, high)
    for (const key of ['showPhoto', 'showSignatures', 'showSurface']) if (typeof stored[key] === 'boolean') next[key] = stored[key]
    if (stored.placement === 'paper') next.placement = 'paper'
    if (/^#[a-f\d]{6}$/i.test(stored.tint)) next.tint = stored.tint
    return next
  } catch { return defaults }
}

function Range({ label, value, onChange, min, max, step = 0.1, unit = '' }) {
  return <label className="identification__range"><span>{label}<output>{Number(value).toFixed(step < 0.1 ? 2 : 1)}{unit}</output></span><Slider aria-label={label} min={min} max={max} step={step} value={value} onChange={onChange} /></label>
}

function ReferenceComparison({ card, artUrl }) {
  const [opacity, setOpacity] = useState(0.5)
  const [difference, setDifference] = useState(false)
  const [adjust, setAdjust] = useState({ x: 0, y: 0, scale: 1, rotation: 0 })
  const { insert } = card.reference
  return <div className="identification-compare">
    <div className="identification-compare__paper" style={{ aspectRatio: `${insert.width} / ${insert.height}` }}>
      <svg viewBox={`${insert.x} ${insert.y} ${insert.width} ${insert.height}`} role="img" aria-label={`${card.title}, source scan cropped to the paper insert`}>
        <image href={assetUrl(card.reference.path)} width={card.reference.width} height={card.reference.height} />
      </svg>
      {artUrl && <img className="identification-compare__drawing" src={artUrl} alt="Reconstructed layout over the original" style={{
        opacity: difference ? 1 : opacity, mixBlendMode: difference ? 'difference' : 'normal',
        transform: `translate(${100 * adjust.x / insert.width}%, ${100 * adjust.y / insert.height}%) scale(${adjust.scale}) rotate(${adjust.rotation}deg)`,
      }} />}
    </div>
    <div className="identification-compare__controls">
      <Range label="Reconstruction opacity" value={opacity} onChange={setOpacity} min={0} max={1} step={0.01} />
      <label className="identification__check"><input type="checkbox" checked={difference} onChange={(event) => setDifference(event.target.checked)} /> Difference view</label>
    </div>
    <Disclosure className="identification__details" summary="Adjust comparison registration">
      <p>The source is aligned to its paper insert. These adjustments affect only the comparison.</p>
      <div className="identification-compare__registration">
        {[
          ['x', 'Horizontal offset', -15, 15, 0.25, ' px'], ['y', 'Vertical offset', -15, 15, 0.25, ' px'],
          ['scale', 'Scale', 0.95, 1.05, 0.001, '×'], ['rotation', 'Rotation', -3, 3, 0.05, '°'],
        ].map(([key, label, min, max, step, unit]) => <Range key={key} label={label} value={adjust[key]} min={min} max={max} step={step} unit={unit} onChange={(value) => setAdjust((current) => ({ ...current, [key]: value }))} />)}
      </div>
      <button type="button" onClick={() => setAdjust({ x: 0, y: 0, scale: 1, rotation: 0 })}>Reset registration</button>
    </Disclosure>
    <p className="identification__hint">Compare printed regions individually. Paper wear, photographs and reconstructed handwriting do not establish a typeface match.</p>
  </div>
}

function CardEditor({ card, mode, onModeChange }) {
  const [draft, setDraft] = useState(() => loadDraft(card))
  const [source, setSource] = useState(null)
  const [loadError, setLoadError] = useState('')
  const [busy, setBusy] = useState('')
  const [notice, setNotice] = useState('')
  const heightMm = draft.widthMm * card.heightMm / card.widthMm
  const fonts = card.fonts ?? IDENTIFICATION_FONTS
  const update = (patch) => setDraft((value) => ({ ...value, ...patch }))

  useEffect(() => {
    try { localStorage.setItem(STORAGE_PREFIX + card.id, JSON.stringify(draft)) } catch { /* Private browsing can deny storage; the editor still works. */ }
  }, [draft, card.id])

  useEffect(() => {
    const abort = new AbortController()
    const read = async (path) => {
      if (!path) return ''
      const response = await fetch(assetUrl(path), { signal: abort.signal })
      if (!response.ok) throw new Error(`The card artwork could not be loaded (${response.status}).`)
      return response.text()
    }
    Promise.all([read(card.frontPath), read(card.laminatePath)])
      .then(([front, surface]) => setSource({ front, surface }))
      .catch((error) => { if (error.name !== 'AbortError') setLoadError(error.message) })
    return () => abort.abort()
  }, [card])

  const drawing = useMemo(() => {
    if (!source) return null
    try {
      const surface = draft.showSurface ? source.surface : ''
      const insert = editCardSvg(source.front, card, draft)
      return {
        insert: draft.placement === 'paper' ? combineArtwork(insert, surface) : insert,
        surface: draft.placement === 'film' ? surface : '',
        assembled: combineArtwork(insert, surface),
      }
    } catch (error) { return { error: error.message } }
  }, [source, card, draft])
  const laminate = useMemo(() => ({
    marginMm: draft.marginMm, insertRadiusMm: draft.insertRadiusMm, insertThicknessMm: draft.insertThicknessMm,
    pouchRadiusMm: draft.pouchRadiusMm, filmThicknessMm: draft.filmThicknessMm,
    opacity: draft.opacity, gloss: draft.gloss, tint: draft.tint, frontArtworkSvg: drawing?.surface || undefined,
  }), [draft, drawing?.surface])
  const artUrl = useSvgUrl(drawing?.assembled)
  const is3d = mode === 'assembled' || mode === 'exploded'

  async function exportArtwork(kind) {
    if (!drawing?.insert || busy) return
    setBusy(kind); setNotice('')
    try {
      const name = `bc-conservation-${card.id}`
      if (kind === 'svg') downloadBlob(new Blob([drawing.insert], { type: 'image/svg+xml' }), `${name}-insert-editable.svg`)
      if (kind === 'outlined' || kind === 'pdf') {
        const svg = await outlineCardSvg(drawing.insert, fonts)
        if (kind === 'outlined') downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), `${name}-insert-outlined.svg`)
        else {
          const blob = await renderPdf(svg, { viewBox: { width: draft.widthMm * 72 / 25.4, height: heightMm * 72 / 25.4 } }, { outlined: true })
          downloadBlob(blob, `${name}-insert.pdf`)
        }
      }
      if (kind === 'surface') {
        const { renderLaminateArtworkSvg } = await import('template-printer/laminated')
        const svg = renderLaminateArtworkSvg(draft.widthMm, heightMm, laminate)
        if (!svg) throw new Error('No surface artwork is selected.')
        downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), `${name}-film-artwork.svg`)
      }
      if (kind === 'package') {
        const bytes = await cardPackageBytes({ card, frontSvg: drawing.insert, laminate, values: draft.values, fonts })
        downloadBlob(new Blob([bytes], { type: 'application/zip' }), `${name}.template-printer.zip`)
      }
      setNotice(kind === 'package' ? 'Editable package downloaded. Open it in Template Printer to edit individual layers.' : 'Artwork downloaded.')
    } catch (error) { setNotice(error.message) }
    finally { setBusy('') }
  }

  return <section className="identification-editor" aria-label={card.title}>
    <div className="identification-editor__main">
      <header className="identification-editor__heading">
        <div><span className="identification__eyebrow">Conservation officer identification</span><h2>{card.title}</h2><p>{card.issuer}</p></div>
        <span className="identification__status">Reconstruction study</span>
      </header>
      <Segmented ariaLabel="Card view" options={MODES} value={mode} onChange={onModeChange} />
      <div className={`identification-editor__stage${is3d ? ' identification-editor__stage--3d' : ''}`}>
        {loadError || drawing?.error ? <p role="alert">{loadError || drawing.error}</p> : !drawing ? <p role="status">Loading the card artwork…</p> :
          mode === 'overlay' ? <ReferenceComparison card={card} artUrl={artUrl} /> :
            is3d ? <IdentificationStage frontSvg={drawing.insert} widthMm={draft.widthMm} heightMm={heightMm} laminate={laminate} view={mode} title={card.title} /> :
              <div className="identification-editor__flat"><img src={artUrl || undefined} alt={`${card.title}, reconstructed front`} /><p>Printed insert{drawing.surface ? ' with separately modelled surface mark' : ''}</p></div>}
      </div>
      <div className="identification__downloads" aria-label="Download card artwork">
        <button type="button" className="identification__primary" disabled={!drawing?.insert || !!busy} onClick={() => exportArtwork('outlined')}>{busy === 'outlined' ? 'Preparing…' : 'Download outlined SVG'}</button>
        <button type="button" disabled={!drawing?.insert || !!busy} onClick={() => exportArtwork('svg')}>Editable SVG</button>
        <button type="button" disabled={!drawing?.insert || !!busy} onClick={() => exportArtwork('pdf')}>Vector PDF</button>
        <button type="button" disabled={!drawing?.insert || !!busy} onClick={() => exportArtwork('package')}>Template Printer package</button>
        {drawing?.surface && <button type="button" disabled={!!busy} onClick={() => exportArtwork('surface')}>Film artwork SVG</button>}
      </div>
      <p className="identification__notice" role="status">{busy ? 'Preparing your download…' : notice}</p>
      <p className="identification__hint">SVG and PDF export the insert at the study size. Film artwork is a separate download. {card.id !== 'leighton' && 'Portraits remain raster images inside the vector layout.'}</p>
      <section className="identification-evidence" aria-label="Source and reconstruction notes">
        <div><h3>Source and reconstruction</h3><p>{card.description}</p>
          <a href={assetUrl(card.reference.path)} target="_blank" rel="noreferrer">Open original scan</a>
          <Disclosure className="identification__details" summary="Artwork sources and reconstruction choices">
            <p><a href={`https://github.com/ahzs645/PofBC/blob/main/${card.armsSource.path}`} target="_blank" rel="noreferrer">View the reused provincial arms artwork</a></p>
            <ul>{card.notes.map((note, index) => <li key={index}>{note}</li>)}</ul>
          </Disclosure>
        </div>
        <a className="identification-evidence__scan" href={assetUrl(card.reference.path)} target="_blank" rel="noreferrer"><img src={assetUrl(card.reference.path)} alt={`${card.title}, original scan`} loading="lazy" /></a>
      </section>
    </div>
    <aside className="identification-editor__settings" aria-label="Card settings">
      <section><h3>Card details</h3><p className="identification__hint">Changes are kept in this browser.</p>
        {card.fields.filter((field) => field.kind !== 'image').map((field) => <label className="identification__input" key={field.key}><span>{field.label}</span><input value={draft.values[field.key] ?? ''} maxLength={120} onChange={(event) => update({ values: { ...draft.values, [field.key]: event.target.value } })} /></label>)}
        {card.id !== 'leighton' && <label className="identification__check"><input type="checkbox" checked={draft.showPhoto} onChange={(event) => update({ showPhoto: event.target.checked })} /> Show historical portrait</label>}
        <label className="identification__check"><input type="checkbox" checked={draft.showSignatures} onChange={(event) => update({ showSignatures: event.target.checked })} /> Show reconstructed signatures</label>
        <button type="button" onClick={() => { setDraft(defaultDraft(card)); setNotice('Source values and study settings restored.') }}>Restore source values</button>
      </section>
      <section><h3>Size and laminate</h3>
        <p className="identification__hint">The scans have no ruler. Dimensions and material properties are adjustable study settings.</p>
        <Range label="Insert width" value={draft.widthMm} min={60} max={140} step={0.5} unit=" mm" onChange={(widthMm) => update({ widthMm })} />
        <p className="identification__dimensions">Insert {draft.widthMm.toFixed(1)} × {heightMm.toFixed(1)} mm<br />Pouch {(draft.widthMm + 2 * draft.marginMm).toFixed(1)} × {(heightMm + 2 * draft.marginMm).toFixed(1)} mm</p>
        <Range label="Clear edge" value={draft.marginMm} min={0} max={8} step={0.1} unit=" mm" onChange={(marginMm) => update({ marginMm })} />
        <Range label="Insert corner radius" value={draft.insertRadiusMm} min={0} max={12} step={0.1} unit=" mm" onChange={(insertRadiusMm) => update({ insertRadiusMm })} />
        <Range label="Pouch corner radius" value={draft.pouchRadiusMm} min={0} max={15} step={0.1} unit=" mm" onChange={(pouchRadiusMm) => update({ pouchRadiusMm })} />
        <Range label="Gloss" value={draft.gloss} min={0} max={1} step={0.01} onChange={(gloss) => update({ gloss })} />
        <Disclosure className="identification__details" summary="Film and thickness">
          <Range label="Paper thickness" value={draft.insertThicknessMm} min={0.1} max={1.5} step={0.05} unit=" mm" onChange={(insertThicknessMm) => update({ insertThicknessMm })} />
          <Range label="Each film thickness" value={draft.filmThicknessMm} min={0.05} max={0.5} step={0.025} unit=" mm" onChange={(filmThicknessMm) => update({ filmThicknessMm })} />
          <Range label="Film opacity" value={draft.opacity} min={0} max={0.6} step={0.01} onChange={(opacity) => update({ opacity })} />
          <label className="identification__input"><span>Film tint</span><input type="color" value={draft.tint} onChange={(event) => update({ tint: event.target.value })} /></label>
        </Disclosure>
      </section>
      {source?.surface && <section><h3>Arms across the photograph</h3><p className="identification__hint">Its position is visible. Printing on clear film is one possible construction, so you can compare it with printing on the insert.</p>
        <label className="identification__check"><input type="checkbox" checked={draft.showSurface} onChange={(event) => update({ showSurface: event.target.checked })} /> Show surface emblem</label>
        <Segmented ariaLabel="Emblem layer" options={[{ value: 'film', label: 'On film' }, { value: 'paper', label: 'On insert' }]} value={draft.placement} onChange={(placement) => update({ placement })} />
      </section>}
      <section><h3>Edit the complete template</h3><p className="identification__hint">Open the original in Template Printer to move artwork, change type or add another surface mark. To bring your changes from this page, download the current package above and import it there.</p><a href={`${assetUrl('identification-editor/index.html')}?url=${encodeURIComponent(new URL(assetUrl(`identification/${card.id}/original.template-printer.zip`), globalThis.location.href).href)}`} target="_blank" rel="noreferrer">Open original in Template Printer</a></section>
    </aside>
  </section>
}

export function IdentificationView() {
  const [place, setPlace] = useState(() => readCardPlace(globalThis.location?.search ?? '', IDENTIFICATION_CARDS))
  const card = IDENTIFICATION_CARDS.find((entry) => entry.id === place.id) ?? IDENTIFICATION_CARDS[0]
  function navigate(patch, replace = false) {
    const next = { ...place, ...patch }
    const url = new URL(globalThis.location.href)
    url.searchParams.set('view', 'identification')
    url.searchParams.set('identification', next.id)
    if (next.mode === 'flat') url.searchParams.delete('mode')
    else url.searchParams.set('mode', next.mode)
    writeHistory(url, { replace })
    setPlace(next)
  }
  return <main className="identification">
    <header className="identification__intro"><div><span className="identification__eyebrow">The collection / identification</span><h1>Cards, paper and clear film.</h1></div><p>Four historical Conservation Officer cards, reconstructed from the supplied scans. Explore the artwork, compare the printing and turn the laminated object in three dimensions.</p></header>
    <nav className="identification__catalogue" aria-label="Identification cards">
      {IDENTIFICATION_CARDS.map((entry) => <a key={entry.id} href={`?view=identification&identification=${entry.id}`} aria-current={entry.id === card.id ? 'page' : undefined} onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault(); navigate({ id: entry.id })
      }}><img src={assetUrl(entry.reference.path)} alt="" /><span><strong>{entry.holder}</strong><small>Card {entry.number} · {entry.id === 'leighton' ? 'No portrait' : 'Photographic'}</small></span></a>)}
    </nav>
    <CardEditor key={card.id} card={card} mode={place.mode} onModeChange={(mode) => navigate({ mode }, true)} />
  </main>
}
