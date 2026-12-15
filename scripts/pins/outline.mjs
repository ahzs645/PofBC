import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { encode, decode } from 'fast-png'
import { contour } from './geometry.mjs'
import { corners, inputFile, registration, root, sample } from './check.mjs'
import { svg } from './drawing.mjs'

function crop(reg, pad, file) {
  const { width: w, height: h, ref } = reg,
    width = w + 2 * pad,
    height = h + 2 * pad
  if (existsSync(inputFile(ref[0]))) {
    const map = registration(corners(ref))
    const u = pad / w,
      v = pad / h
    const pts = [ref[0], ...map(-u, -v), ...map(1 + u, -v), ...map(1 + u, 1 + v), ...map(-u, 1 + v)]
    writeFileSync(file, encode({ width, height, data: sample(pts, width, height, 0) }))
  }
  const img = decode(readFileSync(file))
  if (img.width !== width || img.height !== height) throw Error('Re-register ' + reg.name)
  return img
}

// Sample the photograph only. No artwork, lettering, texture or fitted
// photo edge is used to move the contour. Missing source pixels stay missing.
export function measure(image, points, shortSide, visualOnly = false) {
  const { width, height, data } = image
  const tolerance = Math.max(1.5, shortSide * 0.015)
  const range = Math.ceil(Math.max(4, shortSide * 0.05))
  const gap = Math.max(1, Math.min(2, shortSide * 0.006))
  const count = points.length
  function read(x, y) {
    const a = Math.floor(x - 0.5),
      b = Math.floor(y - 0.5),
      u = x - a - 0.5,
      v = y - b - 0.5
    if (a < 0 || b < 0 || a >= width - 1 || b >= height - 1) return null
    const i = (a + b * width) * 4,
      j = i + width * 4
    if ([i, i + 4, j, j + 4].some((k) => !data[k + 3])) return null
    return [0, 1, 2].map(
      (k) =>
        (1 - v) * ((1 - u) * data[i + k] + u * data[i + k + 4]) + v * ((1 - u) * data[j + k] + u * data[j + k + 4])
    )
  }
  const offsets = points.map(([x, y], i) => {
    if (visualOnly) return null
    const prev = points[(i + count - 1) % count],
      next = points[(i + 1) % count]
    const a = prev[1] - next[1],
      b = next[0] - prev[0],
      len = Math.hypot(a, b)
    if (!len) return null
    const at = (t) => read(x + (a * t) / len, y + (b * t) / len)
    const scores = []
    for (let k = -range; k <= range; k += 0.5) {
      const lo = at(k - gap),
        hi = at(k + gap)
      if (!lo || !hi) return null
      const score = Math.hypot(...lo.map((v, c) => v - hi[c])) / Math.sqrt(3)
      scores.push(score)
    }
    // Very weak gradients and peaks at the search boundary are inconclusive.
    const cut = Math.max(20, Math.max(...scores) * 0.18)
    const peaks = scores.map((s, i) =>
      s >= cut && s >= scores[i - 1] && s >= scores[i + 1] ? Math.abs(i * 0.5 - range) : Infinity
    )
    const nearest = Math.min(...peaks)
    return Number.isFinite(nearest) ? nearest : null
  })
  const valid = offsets.filter((k) => k != null).sort((a, b) => a - b)
  const near = valid.filter((x) => x <= tolerance).length
  const show = valid.length >= count * 0.4 && !visualOnly
  return {
    tolerance: +tolerance.toFixed(2),
    range,
    offsets,
    status: visualOnly
      ? 'Visual only'
      : !show
        ? 'Low contrast'
        : near / count >= 0.75
          ? 'Strong support'
          : near / count >= 0.5
            ? 'Mixed support'
            : 'Review outline',
    support: show ? Math.round((100 * near) / count) : null,
    detected: visualOnly ? null : Math.round((100 * valid.length) / count),
    median: show ? valid[Math.floor((valid.length - 1) * 0.5)] : null,
    p90: show ? valid[Math.floor((valid.length - 1) * 0.9)] : null
  }
}

export function inspectOutline(d, reg) {
  const { width: w, height: h, name } = reg,
    small = Math.min(w, h),
    pad = Math.ceil(small * 0.1) + 3
  const base = 'outlines/' + name
  const img = crop(reg, pad, root + base + '.png')
  const points = contour(d)
    .spaced(256)
    .map((v) => [pad + (v.x * w) / d.w, pad + (v.y * h) / d.h])
  const { offsets, ...result } = measure(img, points, small, small < 40)
  const lines = ['', '', '']
  const xy = ([x, y]) => x.toFixed(2) + ' ' + y.toFixed(2)
  for (let i = 0; i < points.length; i++) {
    const n = offsets[i] == null ? 0 : offsets[i] <= result.tolerance ? 1 : 2
    lines[n] += 'M' + xy(points[i]) + 'L' + xy(points[(i + 1) % points.length])
  }
  const line = (path, color, thickness) =>
    '<path fill="none" d="' +
    path +
    '" stroke="' +
    color +
    '" stroke-width="' +
    (Math.max(w, h) * thickness).toFixed(3) +
    '"/>'
  const outline =
    line('M' + points.map(xy).join('L') + 'Z', '#152f37', 0.009) +
    lines.map((path, i) => (path ? line(path, ['#fff2d7', '#40f3d6', '#ff785c'][i], 0.005) : '')).join('')
  writeFileSync(root + base + '.svg', svg(img.width, img.height, 'Perimeter evidence', outline))
  return { ...result, photo: base + '.png', overlay: base + '.svg', pad }
}
