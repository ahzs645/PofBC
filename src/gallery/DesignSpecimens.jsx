import { datesInText } from '../site/dates.js'
import { useEffect, useRef, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import './designHistory.css'

const assetUrl = (file) => (import.meta.env?.BASE_URL ?? '/') + file
const imageUrl = (file) => assetUrl('design-history/' + file)

export const Citation = ({ source, children }) => (
  <a href={source.url} target="_blank" rel="noreferrer">{children ?? source.title}</a>
)

const ObjectControls = ({ mode, onChange }) => (
  <div className="design__modes" role="group" aria-label="Compare the objects">
    {['Recreations', 'Archive photos', 'Compare'].map((label) => (
      <button type="button" key={label} aria-pressed={mode === label} onClick={() => onChange(label)}>{label}</button>
    ))}
  </div>
)

const Artwork = ({ item, mode }) => item.art ? (
  <span className="design__pair" data-mode={mode}>
    <span className="design__piece">
      <img src={assetUrl(item.art)} alt={item.label + ' · Vector reconstruction'} />
      <span>Recreation</span>
    </span>
    <span className="design__piece">
      <img src={imageUrl(item.file)} alt={item.label + ' · Archive photograph'} />
      <span>Archive photo</span>
    </span>
  </span>
) : <img src={imageUrl(item.file)} alt={item.label} loading="lazy" />

const ObjectLinks = ({ item }) => (
  <div className="design__downloads">
    {item.pin && <SiteLink to={{ view: 'pins', pin: item.pin }}>Explore in 3D →</SiteLink>}
    <a href={assetUrl(item.art)} download aria-label={'Download SVG · ' + item.label}>Download SVG</a>
  </div>
)

export const Viewer = ({ items, initial, onClose, mode, onChange }) => {
  const dialog = useRef(null)
  const [index, setIndex] = useState(initial)
  const item = items[index]
  const step = (delta) => setIndex((i) => (i + delta + items.length) % items.length)
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])
  return (
    <dialog className="design__viewer" ref={dialog} aria-labelledby="specimen-label"
      onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') step(-1)
        if (event.key === 'ArrowRight') step(1)
      }}>
      <div>
        <div className="design__toolbar">
          {items.length > 1 && <>
            <button className="button" type="button" onClick={() => step(-1)}>← Previous</button>
            <span>{index + 1} / {items.length}</span>
            <button className="button" type="button" onClick={() => step(1)}>Next →</button>
          </>}
          <button className="button" type="button" onClick={onClose}>Close</button>
        </div>
        {item.art && <ObjectControls mode={mode} onChange={onChange} />}
        <div className="design__plate" data-reverse={item.reverse}>
          <Artwork item={item} mode={mode} />
        </div>
        <div aria-live="polite">
          <h3 id="specimen-label">{item.label}</h3>
          <p>{datesInText(item.note)}</p>
          <Citation source={item.source} />
          {item.art && <ObjectLinks item={item} />}
        </div>
      </div>
    </dialog>
  )
}

export const Specimens = ({ items, kind, onInspect, mode }) => (
  <div className={`design__grid design__${kind}`} data-count={items.length}>
    {items.map((item, i) => (
      <figure key={item.file}>
        <button type="button" className="design__plate" data-reverse={item.reverse}
          aria-label={`Enlarge ${item.label}`} onClick={() => onInspect({ items, initial: i })}>
          <Artwork item={item} mode={mode} />
        </button>
        <figcaption>
          <strong>{item.label}</strong>
          {kind !== 'variants' && <span className="design__text">{datesInText(item.note)}</span>}
          {(kind === 'objects' || kind === 'headers') && <Citation source={item.source} />}
          {item.art && <ObjectLinks item={item} />}
        </figcaption>
      </figure>
    ))}
  </div>
)

export function ObjectComparison({ items }) {
  const [viewer, inspect] = useState(null)
  const [mode, setMode] = useState('Recreations')
  return (
    <div className="design">
      <ObjectControls mode={mode} onChange={setMode} />
      <Specimens items={items} kind="objects" mode={mode} onInspect={inspect} />
      {viewer && <Viewer {...viewer} mode={mode} onChange={setMode} onClose={() => inspect(null)} />}
    </div>
  )
}
