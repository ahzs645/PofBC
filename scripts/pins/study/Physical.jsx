import { useState } from 'react'
import { Disclosure } from '../../../src/site/Disclosure.jsx'
import { heightAt, scaleModel, sizedSvg, sizeOptions } from './size.js'

export const mm = (value) => +value.toFixed(2)
export function dimensions(item, width = item.size) {
  return item.profile.circular ? 'Ø ' + mm(width) + ' mm' : mm(width) + ' × ' + mm(heightAt(item, width)) + ' mm'
}
export function OutlineStats({ item, url, view, opacity, onOpacity }) {
  const o = view.outline
  return (
    <>
      <div className="pin-legend pin-rim">
        <span>Near line</span>
        <span>Offset</span>
        <span>Unclear</span>
      </div>
      <input
        type="range"
        aria-label="Outline opacity"
        value={opacity}
        onChange={(e) => onOpacity(+e.target.value)}
      />
      <div className="pin-split">
        <span>Photo</span>
        <b>{opacity}% outline</b>
      </div>
      <div className="pin-summary">
        {o.support == null ? (
          o.status === 'Visual only' ? (
            'Frame 13 is too small to score. See the larger display photograph check below.'
          ) : (
            'Contrast is too weak around much of this rim for a reliable summary.'
          )
        ) : (
          <>
            <b>{o.support}%</b> of the perimeter has a photo edge within {o.tolerance} px. A contrast peak was
            detectable along {o.detected}%. Median distance where detected is {o.median} px.
          </>
        )}
      </div>
      {[item.listing, item.otherCopy].filter(Boolean).map((ref, i) => (
        <div className="pin-summary pin-extra-rim" key={ref.diagram}>
          <img src={url(ref.diagram)} alt="Perimeter map from the listing" />
          <div>
            <b>{i ? 'Another copy on a grid' : item.board ? 'Larger display photo' : 'Larger listing photo'}</b>
            <p>
              {ref.support == null ? (
                'Too little contrast for a score.'
              ) : (
                <>
                  <b>{ref.support}%</b> of the perimeter has an edge within {ref.tolerance} px in the{' '}
                  {Math.round(ref.shortSide)} px short dimension. {ref.detected}% has detectable contrast.
                </>
              )}
            </p>
            <a href={ref.url} target="_blank" rel="noreferrer">
              View listing ↗
            </a>
          </div>
        </div>
      ))}
      <Disclosure summary="How the rim is checked">
        <p>
          At 256 evenly spaced positions, the check looks across the outline for the nearest distinct change of
          colour within {o.range} px. Coral marks a change beyond the tolerance. Cream means the edge is faint,
          cropped or unscored.
        </p>
        <p>
          The photo is aligned by its bounds or corners. Shadows, printed rings and embroidery can also produce
          edges. This check cannot verify physical size or the identity of a die.
        </p>
      </Disclosure>
    </>
  )
}

// Keep an entire 10 mm square measurable in the design coordinate system.
// The grid and reference outline respond to the chosen physical size.
export function SizeDrawing({ item, width, art }) {
  const [left, top, w, h] = item.profile.box
  const step = width < 32 ? 5 : 10
  const scale = width / w,
    high = heightAt(item, width)
  const dim = Math.max(width, high),
    pad = dim * 0.19,
    font = dim * 0.043
  const line = dim * 0.0038
  const ref = item.size / width
  return (
    <svg
      className="pin-blueprint"
      role="img"
      aria-label={item.title + ' at ' + dimensions(item, width)}
      viewBox={[-pad, -pad, width + 2 * pad, high + 2 * pad].join(' ')}
    >
      <defs>
        <pattern id="pin-grid" patternUnits="userSpaceOnUse" width={step} height={step}>
          <path d={'M0 ' + step + 'V0H' + step} stroke="#9bb7ae" strokeWidth={line * 0.75} fill="none" />
        </pattern>
      </defs>
      <rect x={-pad} y={-pad} width={width + pad * 2} height={high + pad * 2} fill="#f5f8f5" />
      <rect x={-pad} y={-pad} width={width + pad * 2} height={high + pad * 2} fill="url(#pin-grid)" />
      <g transform={'scale(' + scale + ') translate(' + -left + ' ' + -top + ')'}>
        <image width={item.w} height={item.h} href={art} opacity=".88" />
        <path d={item.profile.cut} stroke="#163d36" fill="none" strokeWidth={line / scale} />
      </g>
      {ref < 1 && (
        <g
          transform={
            'translate(' +
            (width - item.size) / 2 +
            ' ' +
            (high - item.profile.height) / 2 +
            ') scale(' +
            scale * ref +
            ') translate(' +
            -left +
            ' ' +
            -top +
            ')'
          }
        >
          <path d={item.profile.cut} stroke="#fff" strokeWidth={(line * 2) / scale / ref} fill="none" />
          <path
            d={item.profile.cut}
            stroke="#a2411c"
            strokeDasharray={(4 * line) / scale / ref}
            fill="none"
            strokeWidth={line / scale / ref}
          />
        </g>
      )}
      <g stroke="#153d35" strokeWidth={line * 0.76}>
        <path d={'M0 0v' + -pad * 0.55 + 'M' + width + ' 0v' + -pad * 0.55 + 'M0 ' + -pad * 0.44 + 'H' + width} />
        <path d={'M0 0h' + -pad * 0.55 + 'M0 ' + high + 'h' + -pad * 0.55 + 'M' + -pad * 0.44 + ' 0V' + high} />
      </g>
      <g fontFamily="system-ui" fontSize={font} textAnchor="middle" fill="#153d35" fontWeight="600">
        <text x={width / 2} y={-pad * 0.63}>
          {mm(width)} mm
        </text>
        <text transform="rotate(-90)" x={-high / 2} y={-pad * 0.63}>
          {mm(high)} mm
        </text>
        <text x={width / 2} y={high + pad * 0.67} fontSize={font * 0.79}>
          {step} mm grid
        </text>
      </g>
    </svg>
  )
}

export function SizePanel({ item, width, setWidth, vector, model, on3D }) {
  const [error, fail] = useState(false)
  const [draft, edit] = useState(String(width))
  const valid = +draft >= 10 && +draft <= 300
  const change = (n) => {
    edit(String(n))
    if (+n >= 10 && +n <= 300) setWidth(+n)
  }
  const save = async (type) => {
    fail(false)
    try {
      let bytes
      if (type === 'outline') bytes = sizedSvg(item, width)
      else {
        const response = await fetch(type === 'glb' ? model : vector)
        if (!response.ok) throw Error()
        bytes =
          type === 'glb'
            ? scaleModel(await response.arrayBuffer(), width / item.size)
            : sizedSvg(item, width, await response.text())
      }
      const href = URL.createObjectURL(
        new Blob([bytes], { type: type === 'glb' ? 'model/gltf-binary' : 'image/svg+xml' })
      )
      const a = document.createElement('a')
      a.href = href
      a.download = item.id + '-' + width + 'mm' + (type === 'outline' ? '-outline.svg' : '.' + type)
      a.click()
      setTimeout(() => URL.revokeObjectURL(href), 30000)
    } catch {
      fail(true)
    }
  }
  return (
    <div className="pin-size">
      <div className="pin-tools">
        <label>
          {item.profile.circular ? 'Diameter' : 'Width'}{' '}
          <input
            type="number"
            value={draft}
            aria-invalid={!valid}
            min={10}
            max={300}
            step="any"
            onChange={(e) => change(e.target.value)}
          />{' '}
          mm
        </label>
        <button onClick={() => change(item.size)}>Reset to {item.size} mm</button>
        <span>{+(width / 25.4).toFixed(3)}″</span>
      </div>
      <div className="pin-tools">
        {sizeOptions(item).map((o) => (
          <button key={o.mm} aria-pressed={width === o.mm} onClick={() => change(o.mm)}>
            {o.label}
          </button>
        ))}
      </div>
      {!valid && <p role="alert">Enter a size between 10 and 300 mm.</p>}
      <div className="pin-summary">
        <b>{dimensions(item, width)}</b> · {width === item.size ? item.scale : 'Size study'}
        {width > item.size ? ' · Dashes show catalogue size.' : ''}
        <p>
          The grid shows proportions. Screen size varies. Presets are for comparison and do not establish
          historical editions.
        </p>
      </div>
      <div className="pin-tools">
        {['outline', 'svg', 'glb'].map((type, i) => (
          <button disabled={!valid} key={type} onClick={() => save(type)}>
            {['Outline SVG', 'Sized SVG', 'Sized GLB'][i]} ↓
          </button>
        ))}
        {on3D && <button disabled={!valid} onClick={on3D}>
          View 3D →
        </button>}
      </div>
      {error && <p role="alert">Could not prepare this download. Try the original in the object record.</p>}
      <Disclosure summary="Scale and construction">
        <p>{item.review.dimension}</p>
        <p>
          The outline has a 0.5 mm margin. Its centreline follows the cut. Scaling preserves the aspect ratio. The
          GLB changes face and fittings together in the face plane while keeping depth fixed. All fittings are
          illustrative.
        </p>
        {item.kind === 'Button' && (
          <p>
            Modern comparisons include{' '}
            <a
              href="https://www.purebuttons.com/order-promotional-products/custom-buttons"
              target="_blank"
              rel="noreferrer"
            >
              round and square sizes
            </a>{' '}
            and{' '}
            <a
              href="https://peoplepowerpress.org/products/everything-for-your-6-button-maker"
              target="_blank"
              rel="noreferrer"
            >
              six-inch pinbacks and easel backs
            </a>
            . The larger previews retain this piece’s mounting.
          </p>
        )}
      </Disclosure>
    </div>
  )
}
