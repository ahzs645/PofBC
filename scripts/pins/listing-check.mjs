// Supplemental perimeter checks use original pixels from public listing photos.
// The project stores the registrations, file fingerprints and results. No
// listing pixels are embedded in the catalogue, the diagnostic or the models.
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createHash } from 'node:crypto'
import jpeg from 'jpeg-js'
import { measure } from './outline.mjs'
import { corners, registration } from './check.mjs'
import { contour } from './geometry.mjs'
import { designs, svg } from './drawing.mjs'
import './sheet.mjs'
import records from './listings.json' with { type: 'json' }
const hash = (b) => createHash('sha256').update(b).digest('hex')
const key = (d) => (d.board ? 'board' : d.id)
export function listingReference(d, name = key(d)) {
  const source = records[name]
  if (!source) return null
  let pts
  if (source.box) pts = source.box
  else if (d.board) pts = corners([13, ...source.boxes[d.id]])
  else {
    if (source.frame !== d.front[0]) throw Error('Check frame for ' + d.id)
    const [s, dx, dy] = source.transform
    pts = corners(d.front).map(([x, y]) => [s * x + dx, s * y + dy])
  }
  const lengths = pts.map(([x, y], i) => Math.hypot(x - pts[(i + 1) % 4][0], y - pts[(i + 1) % 4][1]))
  const shortSide = Math.min((lengths[0] + lengths[2]) / 2, (lengths[1] + lengths[3]) / 2)
  return {
    url: 'https://www.ebay.ca/itm/' + source.listing,
    image: source.image,
    shortSide: +shortSide.toFixed(2),
    pts,
    signature: hash(JSON.stringify([source.sha256, d.w, d.h, d.edge, pts]))
  }
}
export function diagnostic(d, result, name = key(d)) {
  const ref = listingReference(d, name)
  if (!ref) return
  if (ref.signature !== result?.signature || result.marks.length !== 256)
    throw Error('Review source registration for ' + d.id + ' with listing-check.mjs')
  const { marks, ...stats } = result
  const points = contour(d)
    .spaced(256)
    .map((v) => v.x.toFixed(2) + ' ' + v.y.toFixed(2))
  const lines = ['', '', '']
  points.forEach((pt, i) => {
    lines[+marks[i]] += 'M' + pt + 'L' + points[(i + 1) % points.length]
  })
  const pad = Math.max(d.w, d.h) * 0.06
  const width = d.w + 2 * pad,
    height = d.h + 2 * pad
  const diagram = svg(
    width,
    height,
    'Listing perimeter • ' + d.title,
    '<rect fill="#16342e" width="100%" height="100%"/><g transform="translate(' +
      pad +
      ' ' +
      pad +
      ')" fill="none" stroke-width="' +
      pad * 0.38 +
      '">' +
      lines
        .map((path, i) =>
          path ? '<path d="' + path + '" stroke="' + ['#fff2d7', '#40f3d6', '#ff785c'][i] + '"/>' : ''
        )
        .join('') +
      '</g>'
  )
  return {
    stats: { ...stats, ...ref, diagram: 'outlines/' + (records[name].item ? name : d.id) + '-listing.svg' },
    diagram
  }
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const output = {}
  const folder = process.argv[2]
  if (!folder) throw Error('Pass a folder containing the original JPEGs named by the keys in listings.json')
  for (const [name, source] of Object.entries(records)) {
    const bytes = readFileSync(join(folder, name + '.jpg'))
    if (hash(bytes) !== source.sha256) throw Error('Different listing file ' + name)
    const img = jpeg.decode(bytes)
    for (const d of designs.filter((d) => (source.item ? d.id === source.item : key(d) === name))) {
      const { signature, pts, shortSide } = listingReference(d, name)
      const map = registration(pts)
      const points = contour(d)
        .spaced(256)
        .map((v) => map(v.x / d.w, v.y / d.h))
      const { offsets, ...stats } = measure(img, points, shortSide)
      output[source.item ? name : d.id] = {
        signature,
        ...stats,
        marks: offsets.map((x) => (x == null ? '0' : x <= stats.tolerance ? '1' : '2')).join('')
      }
      console.log(d.id, stats.support, stats.detected, stats.status)
    }
  }
  writeFileSync(new URL('./listing-results.json', import.meta.url), JSON.stringify(output, null, 2) + '\n')
}
