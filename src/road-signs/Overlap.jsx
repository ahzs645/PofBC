import { useRef, useState } from 'react'

// The source, entire drawing and local windows are measured in the same fixed coordinates.
export const percent = share => share == null ? '—' : share > .9995 && share < 1 ? '>99.9%' : (share * 100).toFixed(1) + '%'

const colours = [
  ['#1d2e41', 'Shared ink'], ['#d83a30', 'Source only'], ['#0083c3', 'Drawing only'], ['#9840be', 'Different colour']
]

// These PNGs have exactly the five RGB values written by scripts/road-signs/measure.mjs.
// Count pixels on the original grid. CSS scaling and the selection outline never enter the score.
function selectedScore(image, [x0, y0, x1, y1]) {
  const w = image.naturalWidth, h = image.naturalHeight
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  ctx.drawImage(image,0,0)
  const x = Math.floor(x0*w), y = Math.floor(y0*h)
  const pixels = ctx.getImageData(x, y, Math.ceil(x1*w)-x, Math.ceil(y1*h)-y).data
  let common = 0, union = 0
  for (let i=0; i<pixels.length; i+=4) {
    if (pixels[i] === 29) common++
    if (pixels[i] !== 255) union++
  }
  return union ? percent(common/union) + ' of the ink matches in the selected area' : 'No ink in this area'
}

function point(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  const limit = value => Math.max(0,Math.min(1,value))
  return [limit((event.clientX-rect.left)/rect.width), limit((event.clientY-rect.top)/rect.height)]
}

export function Difference({ record, active, onSelect }) {
  const { file, marks } = record.match
  const [selection, setSelection] = useState(null)
  const start = useRef(null)
  const box = active === 'custom' ? selection?.box : marks[active]?.slice(4)
  const drag = event => {
    if (start.current?.pointer !== event.pointerId) return
    const [x,y] = start.current.point
    const [a,b] = point(event)
    const rect = [Math.min(x,a),Math.min(y,b),Math.max(x,a),Math.max(y,b)]
    if (event.type === 'pointerup') {
      start.current = null
      if (a === x || b === y) return onSelect(null)
      setSelection({ box: rect, score: selectedScore(event.currentTarget, rect) })
    } else setSelection({ box: rect })
    onSelect('custom')
  }
  return (
    <figure className="sign-difference">
      <div className="sign-difference__map">
        <img alt={`Ink comparison for ${record.number}`} src={`${import.meta.env.BASE_URL}road-signs/overlaps/${file}`}
          draggable={false} onPointerDown={event => {
            if (!event.isPrimary || event.button !== 0 || !event.currentTarget.naturalWidth) return
            event.currentTarget.setPointerCapture(event.pointerId)
            start.current = { pointer: event.pointerId, point: point(event) }
          }} onPointerMove={drag} onPointerUp={drag} onPointerCancel={() => { start.current = null; onSelect(null) }} />
        {box && <span className="sign-difference__box" style={{
          left: box[0]*100+'%', top: box[1]*100+'%', width: (box[2]-box[0])*100+'%', height: (box[3]-box[1])*100+'%'
        }} />}
      </div>
      <figcaption>
        {colours.map(([colour, label]) => <span key={label}><i style={{ background: colour }} />{label}</span>)}
      </figcaption>
      <div className="sign-difference__selection">
        <span role="status">{active === 'custom' && selection?.score || 'Drag across a symbol or lettering to measure it.'}</span>
        {active != null && <button type="button" className="button button--ghost" onClick={() => onSelect(null)}>Clear area</button>}
      </div>
    </figure>
  )
}

export function MarkScores({ match, active, onSelect }) {
  return (
    <section className="sign-marks" aria-label="Overlap by area">
      <h3>Catalogue comparison</h3>
      <p>{match.before != null && <>The earlier drawing matched {percent(match.before)} of the ink. </>}This drawing matches {percent(match.overlap)}.</p>
      {match.marks.length > 0 && <>
        <p>Choose an area to locate it on the map. Nearby ink inside the box also counts.</p>
        <div className="sign-marks__row"><span>Area</span><span>Earlier</span><span>Now</span></div>
        {match.marks.map(([kind, name, before, after], i) => (
          <button key={i} type="button" className="sign-marks__row" aria-pressed={active === i} onClick={() => onSelect(active === i ? null : i)}>
            <span>{kind === 'lettering' ? name.slice(5) : name.replaceAll('-', ' ')}</span>
            <span>{percent(before)}</span><span>{percent(after)}</span>
          </button>
        ))}
      </>}
    </section>
  )
}
