import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'
import { DOMParser } from '@xmldom/xmldom'
import { svg, p, disc } from './drawing.mjs'
globalThis.DOMParser ??= DOMParser
const contours = new Map()

// One closed, editable perimeter per die. Use arc length along the actual curve,
// so a long straight side receives the same attention per mm as a tight bend.
export function contour(d) {
  if (contours.has(d.edge)) return contours.get(d.edge)
  const [path] = new SVGLoader().parse(svg(d.w, d.h, 'Cut', p(d.edge, '#111'))).paths
  if (path.subPaths.length !== 1 || !/z$/i.test(d.edge.trim())) throw Error(d.id + ' needs a closed boundary')
  const curve = path.subPaths[0]
  const verts = curve.getPoints(48)
  const first = verts[0],
    last = verts.at(-1)
  if (first.distanceTo(last) > 1e-5) verts.push(first)
  const x = verts.map((v) => v.x),
    y = verts.map((v) => v.y)
  const left = Math.min(...x),
    top = Math.min(...y)
  const width = Math.max(...x) - left,
    height = Math.max(...y) - top
  const lengths = [0]
  for (let i = 1; i < verts.length; i++) lengths.push(lengths.at(-1) + verts[i].distanceTo(verts[i - 1]))
  const length = lengths.at(-1)
  const spaced = (n) => {
    let j = 1
    return Array.from({ length: n }, (_, i) => {
      const dist = (length * i) / n
      while (lengths[j] < dist) j++
      return verts[j - 1].clone().lerp(verts[j], (dist - lengths[j - 1]) / (lengths[j] - lengths[j - 1] || 1))
    })
  }
  const shape = { verts, spaced, left, top, width, height, length, circular: d.edge === disc }
  contours.set(d.edge, shape)
  return shape
}
export function dimensions(d) {
  const c = contour(d)
  return {
    box: [c.left, c.top, c.width, c.height].map((v) => +v.toFixed(5)),
    height: +((d.size * c.height) / c.width).toFixed(3),
    perimeter: +((d.size * c.length) / c.width).toFixed(2),
    circular: c.circular
  }
}
