// Native PDF paths are in tenths of a pixel of the registered crop. Keep
// their original curves and put edits in the drawing coordinate system.
export function faceSVG(sign, face, fields = []) {
  const { width, height } = sign
  let svg
  if (typeof face === 'function') {
    svg = face(sign,fields)
  } else {
    const [w, h, kind, paths] = face
    if (kind !== 'vector' && kind !== 'trace') throw new Error('Expected PDF paths for ' + sign.id)
    const printed = `<g data-part="${kind === 'trace' ? 'legacy-trace' : 'catalogue'}" transform="scale(${width/(w*10)} ${height/(h*10)})">${paths}</g>`
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${printed}</svg>`
  }
  if (!fields.length) return svg
  const changed = fields.map(({ x, y, width, height, fill, svg }) => {
    const cover = typeof face === 'function' ? '' : `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"/>`
    return cover + svg
  }).join('')
  return svg.replace('</svg>', () => changed + '</svg>')
}
