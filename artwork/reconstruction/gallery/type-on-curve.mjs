import { typeface } from './lettering.mjs'

// Letter placements are in source pixels, before the crop is translated.
// Each row gives the centre of the ink, tangent, width and cap height.
export function inscribe(label, positions, { type = 'tinos-700', fill = '#111111', id } = {}) {
  const letters = [...label.replaceAll(' ', '')]
  if (letters.length !== positions.length) throw Error('Missing positions on ' + label)
  const face = typeface(type)
  const shapes = letters.map((letter, i) => {
    const glyph = face.glyphForCodePoint(letter.codePointAt(0))
    if (!glyph.id) throw Error('No letter ' + letter)
    const { minX, minY, maxX, maxY } = glyph.bbox
    const [x, y, angle, w, h] = positions[i]
    const sx = +(w / (maxX - minX)).toFixed(7)
    const sy = +(h / (maxY - minY)).toFixed(7)
    return `<path transform="translate(${x} ${y}) rotate(${angle}) scale(${sx} -${sy}) translate(${-(maxX + minX) / 2} ${-(maxY + minY) / 2})" d="${glyph.path.toSVG()}"/>`
  })
  return `<g id="${id}" aria-label="${label}" fill="${fill}">\n${shapes.join('\n')}\n</g>`
}
