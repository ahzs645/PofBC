import { typeface } from '../gallery/lettering.mjs'
import positions from './print-mottos.json' with { type: 'json' }

export function inscription(n, ink, width = 0) {
  const layout = positions[n]
  const label = 'SPLENDOR SINE OCCASU'
  if (layout.map(([letter]) => letter).join('') !== label.replaceAll(' ', '')) throw Error(label)
  const paths = layout.map(([letter, x, y, angle, w, h], i) => {
    const serif = n === 18 && i === 9
    const face = typeface(serif ? 'tinos-700' : 'arimo-700')
    const glyph = face.glyphForCodePoint(letter.codePointAt(0))
    const { minX, maxX, minY, maxY } = glyph.bbox
    const d = glyph.path.mapPoints((a, b) => [
      (serif ? 8 : w) * ((a - minX) / (maxX - minX) - .5),
      h * (.5 - (b - minY) / (maxY - minY))
    ]).toSVG()
    return `    <path id="motto-${i + 1}-${letter}" transform="translate(${x} ${y}) rotate(${angle})" d="${d}"/>`
  })
  return `<g id="motto" aria-label="${label}" fill="${ink}" stroke="${ink}" stroke-width="${width}">
${paths.join('\n')}
  </g>`
}
