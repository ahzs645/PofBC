import { decode, hash } from '../contours.mjs'
import { existsSync, readFileSync } from 'node:fs'

// The additional impressions are available in the research workspace.
// A checkout containing just the catalogue can still use its original scan.
const inventory = new URL('../../../research/identity/arms-review-2026-12-27/museum.json', import.meta.url)
const reports = existsSync(inventory) ? JSON.parse(readFileSync(inventory)) : []


// Affine registrations from the museum 1935 catalogue crop to independent
// impressions of the low-crown engraving. Last two numbers are paper and ink.
const positions = [
  [1935, 14.108619, 16.942983, .833225, .833103, -.000057, .000108, 209, 39],
  [1939, 28.402371, 7.417731, .832448, .833266, -.001079, .002106, 223, 44],
  [1940, 23.691222, 7.406652, .828851, .829132, .007603, -.007461, 225, 52],
  [1941, 23.228949, 5.457724, .832552, .832988, .005925, -.004099, 226, 36]
]
export async function lowCrownInk() {
  if (!positions.every(([year]) => reports.some(row => row.reportYear === year))) {
    const main = new URL('../../../research/identity/arms-variants-2026-11-14/reference/museum-report-1935.png', import.meta.url)
    const { native: { data }, width, height } = await decode(main, {})
    return (x, y) => {
      const i = Math.floor(x), j = Math.floor(y)
      if (i < 0 || j < 0 || i >= width || j >= height) return 0
      return Math.max(0, Math.min(1, (209 - data[(j * width + i) * 4 + 1]) / 170))
    }
  }
  const scans = await Promise.all(positions.map(async ([year, left, top, sx, sy, u, v, paper, ink]) => {
    const item = reports.find(row => row.reportYear === year)
    const image = await decode(new URL('../../../research/identity/arms-review-2026-12-27/' + item.file, import.meta.url), {})
    if (hash(image.bytes) !== item.sha256) throw Error('Check museum impression ' + year)
    const { width, height, native: { data } } = image
    const sample = (x, y) => data[(y * width + x) * 4 + 1]
    return (x, y) => {
      const a = left + x * sx + y * u - .5, b = top + y * sy + x * v - .5
      const i = Math.floor(a), j = Math.floor(b), p = a - i, q = b - j
      if (i < 0 || j < 0 || i + 1 >= width || j + 1 >= height) return 0
      const shade = (sample(i, j) * (1 - p) + sample(i + 1, j) * p) * (1 - q) +
        (sample(i, j + 1) * (1 - p) + sample(i + 1, j + 1) * p) * q
      return (paper - shade) / (paper - ink)
    }
  }))
  return (x, y) => {
    const [a, b, c, d] = scans.map(sample => sample(x, y)).sort((a, b) => a - b)
    return Math.max(0, Math.min(1, (a + 3 * b + 3 * c + d) / 8))
  }
}
