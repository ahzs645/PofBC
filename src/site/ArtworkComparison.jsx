import { useEffect, useRef, useState } from 'react'
import { Segmented } from './Segmented.jsx'
import './artworkComparison.css'

const modes = [
  { value: 'drawing', label: 'Vector' },
  { value: 'reference', label: 'Original' },
  { value: 'overlay', label: 'Overlay' }
]

// Both files share their specimen's canvas, including any transparent margins.
// Use the original file here, since the catalogue thumbnails crop and pad it.
export function ArtworkComparison({ drawing, reference, title, reverse }) {
  const [mode, setMode] = useState('drawing')
  const [opacity, setOpacity] = useState(50)
  const [zoom, setZoom] = useState(1)
  const viewport = useRef(null)
  useEffect(() => {
    const el = viewport.current
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2
  }, [zoom])
  return (
    <div className="art-comparison">
      <div ref={viewport} className="art-comparison__viewport" data-reverse={reverse || undefined}
        role="img" aria-label={`${title} · ${modes.find((item) => item.value === mode).label}`}
        tabIndex={zoom > 1 ? 0 : undefined}>
        <div className="art-comparison__canvas" style={{ '--magnification': zoom }}>
          {mode !== 'drawing' && <img src={reference} alt="" />}
          {mode !== 'reference' && <img src={drawing} alt="" style={{ opacity: mode === 'overlay' ? opacity / 100 : 1 }} />}
        </div>
      </div>
      <div className="art-comparison__controls">
        <Segmented ariaLabel="Compare artwork" compact options={modes} value={mode} onChange={setMode} />
        <label>Zoom
          <select value={zoom} onChange={(event) => setZoom(Number(event.target.value))}>
            {[1, 2, 4].map((n) => <option key={n} value={n}>{n}×</option>)}
          </select>
        </label>
      </div>
      {mode === 'overlay' && <label className="art-comparison__blend">Vector opacity
        <input type="range" min="0" max="100" value={opacity} onChange={(event) => setOpacity(Number(event.target.value))} />
        <output>{opacity}%</output>
      </label>}
    </div>
  )
}
