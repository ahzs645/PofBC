// Use the original frame 43 enlargement or the other brooch on a grid.
// Both keep their catalogue registrations throughout the comparison.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import jpeg from 'jpeg-js'
import { registration, render } from './check.mjs'
import listings from './listings.json' with { type: 'json' }
const reference = readFileSync(process.argv[2])
const hash = createHash('sha256').update(reference).digest('hex')
const second = hash === listings['quesnel-grid'].sha256
if (!second && hash !== listings.quesnel.sha256)
  throw Error('Use the quesnel or quesnel-grid photograph specified in listings.json')
const { width, height, data } = jpeg.decode(reference)
const { listing, otherCopy, w } = JSON.parse(readFileSync('public/pins/catalogue.json')).items.find(
  (d) => d.id === 'quesnel'
)

// Express a photo point in the basis of the top and left edges. The
// opposite corner measures how far the printed plane departs from affine.
function unproject([[x, y], [a, b], [s, t], [c, d]]) {
  const det = (a - x) * (d - y) - (b - y) * (c - x)
  const basis = (i, j) => [((d - y) * (i - x) - (c - x) * (j - y)) / det, ((a - x) * (j - y) - (b - y) * (i - x)) / det]
  const [p, q] = basis(s, t)
  const horizontal = (p + q - 1) / p
  const vertical = (p + q - 1) / q
  return (i, j) => {
    const [u, v] = basis(i, j)
    const z = 1 + (horizontal - 1) * u + (vertical - 1) * v
    return [(u * horizontal) / z, (v * vertical) / z]
  }
}
const pts = second ? otherCopy.pts : listing.pts
const toArt = unproject(pts)
const toReference = unproject(listing.pts)
const toPhoto = registration(pts)
for (const u of [0, 0.5, 1])
  for (const v of [0, 0.5, 1]) {
    const [i, j] = toArt(...toPhoto(u, v))
    if (!(Math.hypot(i - u, j - v) < 1e-8)) throw Error('Invalid Quesnel registration')
  }
const areas = {
  'GOLDPAN CITY': [
    [414, 585],
    [413, 522],
    [428, 440],
    [459, 367],
    [511, 300],
    [573, 257],
    [621, 246],
    [626, 302],
    [554, 351],
    [500, 412],
    [475, 482],
    [468, 581]
  ],
  QUESNEL: [
    [460, 638],
    [480, 594],
    [515, 581],
    [790, 580],
    [1003, 588],
    [1003, 683],
    [845, 678],
    [711, 661],
    [585, 652]
  ],
  'BRITISH COLUMBIA • CANADA': [
    [377, 669],
    [407, 636],
    [512, 639],
    [592, 652],
    [715, 662],
    [846, 679],
    [958, 684],
    [960, 730],
    [782, 718],
    [588, 694],
    [519, 681]
  ]
}
function inside(x, y, polygon) {
  let on = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [x0, y0] = polygon[j],
      [x1, y1] = polygon[i]
    if (y0 > y != y1 > y && x < ((x1 - x0) * (y - y0)) / (y1 - y0) + x0) on = !on
  }
  return on
}
// The two prints sit slightly differently inside their cuts. Use the rim
// and nugget to register this detail. Windows are in the large photograph.
// Exclude the entire lettering region, also from the initial search.
const windows = [
  [395, 543, 34, 94],
  [401, 476, 42, 80],
  [419, 412, 46, 38],
  [445, 360, 46, 42],
  [477, 312, 42, 46],
  [533, 260, 40, 45],
  [590, 223, 80, 34],
  [671, 291, 65, 92],
  [595, 363, 68, 64],
  [546, 414, 64, 54],
  [499, 478, 48, 82],
  [493, 555, 44, 65],
  [544, 538, 80, 85]
]
function light(photo, x, y) {
  const i = (y * photo.width + x) * 4
  return (photo.data[i] + photo.data[i + 1] + photo.data[i + 2]) / 3
}
function panAlignment(primary, copy) {
  const points = []
  for (const [cx, cy, w, h] of windows) {
    for (let y = cy - Math.floor(h / 2); y < cy + h / 2; y += 2) {
      for (let x = cx - Math.floor(w / 2); x < cx + w / 2; x += 2) {
        if ([-12, 0, 12].some((i) => [-12, 0, 12].some((j) => inside(x + i, y + j, areas['GOLDPAN CITY'])))) continue
        const [u, v] = toPhoto(...toReference(x + 0.5, y + 0.5))
        points.push([u - 680, v - 580, light(primary, x, y)])
      }
    }
  }
  const mean = points.reduce((n, p) => n + p[2], 0) / points.length
  for (const p of points) p[2] -= mean
  const norm = points.reduce((n, p) => n + p[2] ** 2, 0)
  function correlation(x, y, angle) {
    const c = Math.cos(angle)
    const s = Math.sin(angle)
    let sum = 0,
      squares = 0,
      both = 0
    for (const [u, v, z] of points) {
      const col = 679.5 + x + u * c - v * s
      const row = 579.5 + y + u * s + v * c
      const i = Math.floor(col)
      const j = Math.floor(row)
      const f = col - i
      const g = row - j
      const upper = light(copy, i, j) * (1 - f) + light(copy, i + 1, j) * f
      const lower = light(copy, i, j + 1) * (1 - f) + light(copy, i + 1, j + 1) * f
      const value = upper * (1 - g) + lower * g
      sum += value
      squares += value * value
      both += value * z
    }
    return both / Math.sqrt(norm * (squares - (sum * sum) / points.length))
  }
  let best = [0, 0, 0]
  let peak = correlation(...best)
  for (const step of [1, 0.2, 0.05]) {
    const [x, y, angle] = best
    for (let i = -3; i <= 3; i++)
      for (let j = -3; j <= 3; j++)
        for (let k = -3; k <= 3; k++) {
          const candidate = [x + i * step, y + j * step, angle + (k * step) / 120]
          const score = correlation(...candidate)
          if (score > peak) {
            best = candidate
            peak = score
          }
        }
  }
  const [x, y, angle] = best
  console.log(
    'Rim and nugget fit about (680,580), dx px, dy px, turn degrees',
    x.toFixed(2),
    y.toFixed(2),
    ((angle * 180) / Math.PI).toFixed(3)
  )
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return pts.map(([u, v]) => [680 + x + (u - 680) * c - (v - 580) * s, 580 + y + (u - 680) * s + (v - 580) * c])
}

const detail = process.argv[3] === '--pan'
const start = detail ? 5 : 3
const files = process.argv.length > start ? process.argv.slice(start) : ['public/pins/svg/quesnel.svg']
const samples = files.map((f) => {
  const image = render(readFileSync(f, 'utf8'), w * 6)
  return { pixels: image.pixels, width: image.width, height: image.height }
})
if (detail) {
  const large = readFileSync(process.argv[4])
  if (!second || createHash('sha256').update(large).digest('hex') !== listings.quesnel.sha256)
    throw Error('Use quesnel-grid.jpg --pan quesnel.jpg for the pan detail')
  const registered = panAlignment(jpeg.decode(large), { width, height, data })
  report('GOLDPAN CITY', areas['GOLDPAN CITY'], registration(registered), unproject(registered))
} else {
  for (const [inscription, region] of Object.entries(areas)) report(inscription, region, toPhoto, toArt)
}

function report(inscription, region, project, unmap) {
  const poly = second ? region.map((pt) => project(...toReference(...pt))) : region
  const xs = poly.map(([x]) => x)
  const ys = poly.map(([, y]) => y)
  const right = Math.min(width, Math.ceil(Math.max(...xs)))
  const bottom = Math.min(height, Math.ceil(Math.max(...ys)))
  const left = Math.max(0, Math.floor(Math.min(...xs)))
  const top = Math.max(0, Math.floor(Math.min(...ys)))
  const expected = []
  const actual = samples.map(() => [])
  for (let row = top; row < bottom; row++)
    for (let col = left; col < right; col++) {
      if (!inside(col + 0.5, row + 0.5, poly)) continue
      const [u, v] = unmap(col + 0.5, row + 0.5)
      const p = (row * width + col) * 4
      expected.push((data[p] + data[p + 1] + data[p + 2]) / 3)
      samples.forEach(({ pixels, width, height }, i) => {
        const k = (Math.floor(v * height) * width + Math.floor(u * width)) * 4
        actual[i].push(pixels[k] < 135)
      })
    }
  const overlap = actual.map((strokes) =>
    [90, 110, 130].map((cut) => {
      let union = 0,
        same = 0
      strokes.forEach((drawn, k) => {
        const printed = expected[k] < cut
        if (drawn || printed) union++
        if (drawn && printed) same++
      })
      return +((same * 100) / union).toFixed(1)
    })
  )
  console.log(inscription, JSON.stringify(overlap))
}
