import { openSync } from 'fontkit'

const fonts = new Map()
export function typeface(name) {
  if (!fonts.has(name)) fonts.set(name, openSync(new URL('../../pins/archive/fonts/' + name + '.woff2', import.meta.url)))
  return fonts.get(name)
}
const number = v => +v.toFixed(7)

// Fit each printed letter to its measured side bearings. Anchor the Q at
// the same baseline as the other capitals and let its tail descend.
export function capitals(label, y, height, intervals, name = 'tinos-700') {
  const face = typeface(name)
  const chars = [...label.replaceAll(' ', '')]
  const boxes = intervals.split(' ').map(pair => pair.split('-').map(Number))
  if (boxes.length !== chars.length) throw Error('Check positions of ' + label)
  return chars.map((char, i) => {
    const glyph = face.glyphForCodePoint(char.codePointAt(0))
    if (!glyph.id) throw Error('Missing capital ' + char)
    const { minX, maxX, minY, maxY } = glyph.bbox
    const [left, right] = boxes[i]
    const sx = number((right - left) / (maxX - minX))
    const sy = number(height / (maxY - (char === 'Q' ? 0 : minY)))
    return `<path transform="translate(${left} ${y}) scale(${sx} -${sy}) translate(${-minX} ${-maxY})" d="${glyph.path.toSVG()}"/>`
  }).join('\n')
}
