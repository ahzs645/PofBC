// A changed field covers just its sample line on the traced face. Everything else, including the
// outlines of fields left alone, stays as printed. Coordinates are millimetres at the drawing size.
import { findRoadSign, roadColors, roadSignSVG } from 'sheetmetalsigns/roads'
import { FIELD_BOUNDS } from './fieldBounds.js'

// Extra stroke as a fraction of the capital height. We compared 12 weights on 2,015 fixed lines
// in their original positions, excluding the editable examples that often use hollow letters.
// For each editable face we use the lightest weight within .001 of the best mean ink overlap.
const STROKE = {
  'guide-narrow': .025, 'guide-middle': .015, 'guide-wide': .01, 'guide-extra': .015,
  'gothic-b': .005, 'gothic-c': .01, 'gothic-e': .015, 'sans': .01
}

// An editable tab in an assembly gets the lettering of its own drawing, at the assembly scale.
function fieldLine(item) {
  if (!item.sign) return item
  const tab = findRoadSign(item.sign)
  const line = tab.items.find((part) => part.f)
  const [, y, width] = item.at
  const scale = width / tab.width
  return { ...line, cap: line.cap * scale, y: y + (line.y - tab.height / 2) * scale }
}

const clamp = (n, low, high) => Math.max(low, Math.min(n, high))

// The road library outputs a translated and uniformly scaled path for each letter. Its outlines
// use absolute M/L/Q/C commands. Include the control points to get conservative ink bounds without
// depending on a mounted SVG, font loading or the browser's text measurement.
function fit(sign, line, text, { x, y, width, height }, ink) {
  const { cap, f } = line
  // Some one-digit samples spread their units by nearly half a cap. Keep a normal word gap
  // once a whole name or a longer distance is set there.
  const label = { ...line, t: text, x: 0, y: cap, tr: Math.min(.15, line.tr ?? 0) }
  const raw = roadSignSVG({ ...sign, blank: 'set', items: [label] })
  const weight = (STROKE[f] ?? 0) * cap
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity
  let shift = 0, count = 0, svg = ''
  const glyphs = /<g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([\d.e+-]+)\)"><path d="([^"]+)"[^>]*\/><\/g>/g
  for (const [, tx, ty, scale, d] of raw.matchAll(glyphs)) {
    count++
    let start = Infinity, end = -Infinity
    for (const [, a, b] of d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)) {
      const gx = +tx + a * scale, gy = +ty + b * scale
      start = Math.min(start, gx)
      end = Math.max(end, gx)
      top = Math.min(top, gy - weight / 2)
      bottom = Math.max(bottom, gy + weight / 2)
    }
    // Keep a gap even when the original's tight tracking meets a wider pair in the new wording.
    shift = Math.max(shift, right + .025 * cap + weight / 2 - start)
    left = Math.min(left, start + shift - weight / 2)
    right = end + shift + weight / 2
    const stroke = weight ? ` stroke="${ink}" stroke-width="${weight / scale}" stroke-linejoin="round"` : ''
    svg += `<path transform="translate(${+tx + shift} ${ty}) scale(${scale})" d="${d}" fill="${ink}"${stroke}/>`
  }
  if (count !== Array.from(text.replaceAll(' ', '')).length || !Number.isFinite(left + top + right + bottom)) {
    throw new RangeError(`Cannot measure lettering for ${sign.id}`)
  }
  // Keep the measured cap height and baseline whenever they fit. Long names shrink uniformly
  // about the centre of the original capitals. Lowercase descenders must clear the next row.
  const pad = Math.min(.025 * cap, width / 10, height / 10)
  const zoom = Math.min(1, (width - 2 * pad) / (right - left), (height - 2 * pad) / (bottom - top))
  const dx = x + (width - zoom * (left + right)) / 2
  const dy = clamp(line.y - cap * (1 + zoom) / 2, y + pad - top * zoom, y + height - pad - bottom * zoom)
  return `<g transform="translate(${dx} ${dy}) scale(${zoom})">${svg}</g>`
}

export function customFields(sign, values = {}) {
  const changed = []
  for (const item of sign.items) {
    const key = item.v
    if (!key) continue
    const text = String(values[key] ?? '').trim()
    if (!text) continue
    const line = fieldLine(item)
    if (text === line.t) continue
    const [x, y, width, height, fill = roadColors[sign.colors[0]], ink = roadColors[line.k]] = FIELD_BOUNDS[sign.id][key]
    const box = { key, x, y, width, height, fill }
    changed.push({ ...box, svg: fit(sign, line, text, box, ink) })
  }
  return changed
}
