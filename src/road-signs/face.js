// Paths use tenths of a pixel on the same fixed page crop as the comparison. The outer SVG
// stays in millimetres so the standard blanks and the editable legends keep their coordinates.
import { roadColors, roadSignSVG } from 'sheetmetalsigns/roads'

const blank = (sign) => {
  // Separate plates have white paper underneath their inks, with clear space between plates.
  if (sign.blank === 'set') return sign.items.filter(i => i.sign || i.blank).map(item => {
    const plate = roadSignSVG({ ...sign, items: [item] }).match(/<g [^>]+><path [^>]+\/><\/g>/)[0]
    return plate.replace(/fill="[^"]+"/, 'fill="#fff"')
  }).join('')
  const path = roadSignSVG({ ...sign, items: [] }).match(/<path d="([^"]+)"/)[1]
  return `<path fill="${roadColors[sign.colors[0]]}" d="${path}"/>`
}

export function faceSVG(sign, [w, h, kind, paths], fields = []) {
  const { width, height } = sign
  const printed = `<g transform="scale(${width / (w * 10)} ${height / (h * 10)})">${paths}</g>`
  const changed = fields.map(({ x, y, width, height, fill, svg }) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"/>${svg}`).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${kind === 'trace' && sign.blank ? blank(sign) : ''}${printed}${changed}</svg>`
}
