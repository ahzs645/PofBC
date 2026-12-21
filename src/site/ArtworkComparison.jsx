import { useEffect, useRef, useState } from 'react'
import { Segmented } from './Segmented.jsx'
import { Select } from './ui/Select.jsx'
import './artworkComparison.css'

const modes = [
  { value: 'drawing', label: 'Vector' },
  { value: 'reference', label: 'Original' },
  { value: 'overlay', label: 'Overlay' }
]

// Theme copies can be cropped and recoloured. Overlays need the two original
// files on the specimen canvas and are disabled for independently framed drawings.
export function ArtworkComparison({ drawing, reference, title, reverse, preview, source = false, aligned = true }) {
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
      <div ref={viewport} className="art-comparison__viewport" data-ground={mode === 'drawing' && !source ? undefined : reverse ? 'dark' : 'light'}
        role="img" aria-label={`${title} · ${modes.find((item) => item.value === mode).label}`}
        tabIndex={zoom > 1 ? 0 : undefined}>
        <div className="art-comparison__canvas" style={{ '--magnification': zoom }}>
          {mode !== 'drawing' && <img src={reference} alt="" />}
          {mode !== 'reference' && <img src={mode === 'drawing' && preview ? preview : drawing} alt="" style={{ opacity: mode === 'overlay' ? opacity / 100 : 1 }} />}
        </div>
      </div>
      <div className="art-comparison__controls">
        <Segmented ariaLabel="Compare artwork" compact options={aligned ? modes : modes.slice(0, 2)} value={mode} onChange={setMode} />
        <label>Zoom
          <Select value={zoom} onChange={(value) => setZoom(Number(value))}>
            {[1, 2, 4].map((n) => <option key={n} value={n}>{n}×</option>)}
          </Select>
        </label>
      </div>
      {mode === 'overlay' && <label className="art-comparison__blend">Vector opacity
        <input type="range" min="0" max="100" value={opacity} onChange={(event) => setOpacity(Number(event.target.value))} />
        <output>{opacity}%</output>
      </label>}
    </div>
  )
}
