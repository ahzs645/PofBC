import { iconGroup } from './marks.js'

// In the two published specimens each arrow is a closed contour inside the
// same compound path as the text. Locate it by its starting point and set the
// shared guide symbol on the measured centre, in the SVG's viewBox units.
const specimens = {
  'bc-ministry-directions': [
    [/M2049 2953C[^M]+?Z/, 123, 136.4, 130.8],
    [/M11732 5994C[^M]+?Z/, 772, 331, 130.8]
  ],
  'bc-ministry-ahead-directions': [
    [/M1960 2959C[^M]+?Z/, 120.4, 141.7, 130.7],
    [/M11415 5985C[^M]+?Z/, 764.6, 337.2, 130.7]
  ]
}

export function guideSpecimen(id, svg) {
  const arrows = specimens[id]
  if (!arrows) return svg
  return arrows.reduce((out, [contour, x, y, width], i) => {
    if (!contour.test(out)) throw new Error('Check guide specimen for ' + id)
    const key = i ? 'arrow-bc-right' : 'arrow-bc-left'
    const symbol = iconGroup({ key, x, y, width, height: width })
    return out.replace(contour, '').replace('</svg>', symbol + '</svg>')
  }, svg)
}

// The upstream kit reserves arrow space as it measures each row. Preserve that
// calculation. Its arrow is the only 16-point polygon in these four recipes.
export function guideArrows(d, keys) {
  const arrows = d.items.filter((item) => item.kind === 'path' && /^M[-.\d]+,[-.\d]+( [-.\d]+,[-.\d]+){15}Z$/.test(item.d))
  if (arrows.length !== keys.length) throw new Error('Check street guide arrow positions')
  arrows.forEach((item, i) => {
    const key = keys[i]
    if (key !== 'arrow-kelowna-large') {
      item.guideIcon = key
      return
    }
    const points = item.d.slice(1, -1).split(' ').map((pair) => pair.split(',').map(Number))
    const [xs, ys] = [0, 1].map((axis) => points.map((p) => p[axis]))
    const mid = (values) => (Math.min(...values) + Math.max(...values)) / 2
    const width = (Math.max(...xs) - Math.min(...xs)) * 1.046
    Object.assign(item, { kind: 'icon', key, x: mid(xs), y: mid(ys), width, height: width })
  })
  return d
}
