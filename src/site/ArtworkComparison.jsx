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
export function ArtworkComparison({ drawing, reference, title, reverse, preview, source = false, aligned = true, crop, frame, paper, initialMode = 'drawing' }) {
  const [mode, setMode] = useState(initialMode)
  const [opacity, setOpacity] = useState(50)
  const [zoom, setZoom] = useState(1)
  const viewport = useRef(null)
  const overlay = mode === 'overlay'
  const style = { opacity: overlay ? opacity / 100 : 1 }
  const [w, h, left, top, width, height, shearX = 0, shearY = 0] = frame ?? []
  useEffect(() => {
    const el = viewport.current
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2
  }, [zoom])
  return (
    <div className="art-comparison">
      <div ref={viewport} className="art-comparison__viewport" data-ground={mode === 'drawing' && !source ? undefined : reverse ? 'dark' : 'light'}
        style={paper && (source || mode !== 'drawing') ? { backgroundColor: paper } : undefined}
        role="img" aria-label={`${title} · ${modes.find((item) => item.value === mode).label}`}
        tabIndex={zoom > 1 ? 0 : undefined}>
        <div className="art-comparison__canvas" style={{ '--magnification': zoom }}>
          {mode !== 'drawing' && (crop
            ? <svg className="art-comparison__crop" viewBox={`0 0 ${crop.rect[2]} ${crop.rect[3]}`} aria-hidden="true">
              <svg viewBox={crop.rect.join(' ')} width={crop.rect[2]} height={crop.rect[3]} overflow="hidden">
                <image href={reference} width={crop.width} height={crop.height} />
              </svg>
            </svg>
            : <img src={reference} alt="" />)}
          {mode !== 'reference' && (frame && overlay
            ? <svg className={`art-comparison__crop${overlay ? ' art-comparison__painting' : ''}`}
              style={style} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
              <image href={drawing} transform={`matrix(1 ${shearY} ${shearX} 1 ${left} ${top})`}
                width={width} height={height} preserveAspectRatio="none" />
            </svg>
            : <img src={mode === 'drawing' && preview && zoom === 1 ? preview : drawing}
              alt="" className={overlay ? 'art-comparison__painting' : undefined} style={style} />)}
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
