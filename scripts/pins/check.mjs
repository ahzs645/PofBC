import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
import jpeg from 'jpeg-js'
import { encode, decode } from 'fast-png'
export const root = 'public/pins/'
import frames from './frames.json' with { type: 'json' }
export const inputFile = (n) =>
  process.env.PIN_INPUT
    ? process.env.PIN_INPUT + '/' + String(n).padStart(2, '0') + '.' + frames[n].file.split('.').pop()
    : ''
const limit = (i, h) => Math.min(h - 1, Math.max(0, i))
const store = new Map()
export function getImage(n) {
  if (!store.has(n)) {
    const buf = readFileSync(inputFile(n))
    const img = buf[0] === 137 ? decode(buf) : jpeg.decode(buf)
    if (img.depth === 16) img.data = Uint8Array.from(img.data, (x) => Math.round(x / 257))
    store.set(n, img)
  }
  return store.get(n)
}
// Map the four observed corners to the artwork plane. Photo coordinates only
// determine registration. None of these samples are used to draw an SVG.
export function corners([i, x, y, w, h, a = 0, ...tail]) {
  if (tail.length)
    return [
      [x, y],
      [w, h],
      [a, tail[0]],
      [tail[1], tail[2]]
    ]
  const angle = (a * Math.PI) / 180,
    co = Math.cos(angle),
    si = Math.sin(angle)
  return [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1]
  ].map(([u, v]) => [x + w / 2 + (co * w * u - si * h * v) / 2, y + h / 2 + (si * w * u + co * h * v) / 2])
}
export function registration(pts) {
  const [[x, y], [b, c], [d, e], [f, h]] = pts
  const mx = x - b + d - f,
    my = y - c + e - h,
    det = (b - d) * (h - e) - (f - d) * (c - e)
  const g = (mx * (h - e) - (f - d) * my) / det,
    k = ((b - d) * my - mx * (c - e)) / det
  return (u, v) => [
    (x + (b - x + g * b) * u + (f - x + k * f) * v) / (1 + g * u + k * v),
    (y + (c - y + g * c) * u + (h - y + k * h) * v) / (1 + g * u + k * v)
  ]
}
export function sample(ref, w, h, outsideAlpha = 255) {
  const pts = corners(ref),
    point = registration(pts),
    { width: W, height: H, data } = getImage(ref[0])
  const channels = data.length / (W * H)
  const out = Buffer.alloc(w * h * 4)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const [a, b] = point((x + 0.5) / w, (y + 0.5) / h)
      let i = 4 * (y * w + x)
      if (a < 0 || b < 0 || a >= W || b >= H) {
        out.fill(230, i, i + 3)
        out[i + 3] = outsideAlpha
        continue
      }
      let m = Math.floor(a),
        n = Math.floor(b),
        s = a - m,
        t = b - n
      for (let k = 0; k < 3; k++) {
        const px = (X, Y) => data[(limit(Y, H) * W + limit(X, W)) * channels + k]
        out[i + k] = Math.round(
          (1 - t) * ((1 - s) * px(m, n) + s * px(m + 1, n)) + t * ((1 - s) * px(m, n + 1) + s * px(m + 1, n + 1))
        )
      }
      out[i + 3] = 255
    }
  return out
}
export const render = (svg, w) =>
  new Resvg(svg, { font: { loadSystemFonts: false }, fitTo: { mode: 'width', value: w } }).render()
function gradients(data, w, h) {
  const out = new Float32Array(w * h)
  for (let i = w + 1; i < w * (h - 1) - 1; i++) {
    let sum = 0
    for (let k = 0; k < 3; k++) {
      const at = (n) => data[4 * n + k]
      const gx = 2 * (at(i + 1) - at(i - 1)) + at(i + 1 - w) - at(i - 1 - w) + at(i + 1 + w) - at(i - 1 + w)
      const gy = 2 * (at(i + w) - at(i - w)) + at(i + w - 1) - at(i - w - 1) + at(i + w + 1) - at(i - w + 1)
      sum += gx * gx + gy * gy
    }
    out[i] = Math.sqrt(sum / 3) / 4
  }
  return out
}
// Distance in pixels to the nearest thresholded gradient, using a chamfer pass.
function distances(edges, w, h, cut) {
  const d = edges.map((v) => (v >= cut ? 0 : 1e4))
  for (const sign of [1, -1])
    for (let j = 0; j < w * h; j++) {
      const i = sign === 1 ? j : w * h - 1 - j,
        x = i % w
      if (!x || x === w - 1 || i < w || i >= w * (h - 1)) continue
      d[i] = Math.min(
        d[i],
        d[i - sign] + 1,
        d[i - w * sign] + 1,
        d[i - w * sign - 1] + Math.SQRT2,
        d[i - w * sign + 1] + Math.SQRT2
      )
    }
  return d
}
export function check(a, b, w, h) {
  const va = gradients(a, w, h),
    vb = gradients(b, w, h)
  const inside = (i) =>
    i % w > w * 0.035 && i % w < w * 0.965 && i > w * h * 0.035 && i < w * h * 0.965 && a[4 * i + 3] > 220
  const sorted = vb.filter((v, i) => inside(i)).sort()
  const cut = Math.max(18, sorted[Math.floor(sorted.length * 0.8)] || 0)
  const da = distances(va, w, h, 45),
    db = distances(vb, w, h, cut)
  let na = 0,
    nb = 0,
    ma = 0,
    mb = 0
  const tol = Math.max(1.5, Math.min(w, h) * 0.015)
  const map = Buffer.alloc(w * h * 4)
  for (let i = 0; i < w * h; i++) {
    const v = inside(i) && va[i] >= 45,
      b = inside(i) && vb[i] >= cut
    if (v) {
      na++
      if (db[i] <= tol) ma++
    }
    if (b) {
      nb++
      if (da[i] <= tol) mb++
    }
    const match = (v && db[i] <= tol) || (b && da[i] <= tol)
    map.set(
      match ? [242, 238, 216, 255] : v ? [59, 207, 221, 255] : b ? [250, 112, 86, 255] : [26, 38, 48, 255],
      i * 4
    )
  }
  return {
    supported: na ? Math.round((100 * ma) / na) : null,
    covered: nb ? Math.round((100 * mb) / nb) : null,
    tolerance: +tol.toFixed(2),
    cutoff: +cut.toFixed(1),
    map
  }
}
export function evidence(item, svg, ref, index) {
  const name = item.id + (index ? '-' + index : '')
  const file = root + 'photos/' + name + '.jpg'
  const [[x, y], [r, s]] = corners(ref)
  const width = Math.max(14, Math.min(750, Math.round(Math.hypot(x - r, y - s))))
  const { height, pixels } = render(svg, width)
  if (existsSync(inputFile(ref[0]))) {
    writeFileSync(file, jpeg.encode({ width, height, data: sample(ref, width, height) }, 97).data)
  }
  const photo = jpeg.decode(readFileSync(file))
  if (photo.width !== width || photo.height !== height) throw Error('Re-register ' + name)
  const { map, ...stats } = check(pixels, photo.data, width, height)
  writeFileSync(root + 'checks/' + name + '.png', encode({ width, height, data: map }))
  return { name, ref, width, height, ...stats }
}
