import { getFaceMetrics } from '../logo/fontMetrics.js'

const round = (n) => Number(n.toFixed(4))

// Measure distance along the baseline. Equal angular steps crowd the sides of
// an ellipse. A sampled arc-length table also works for the ribbon Béziers.
function baselineOf({ baseline: b, width }) {
  if (typeof b[0] === 'number') return { width, at: (s) => [b[0] + s, b[1], 0] }
  const point = (t) => {
    if (b.type === 'ellipse') {
      const angle = (t - 0.5) * Math.PI
      return [b.cx + b.rx * Math.sin(angle), b.cy + (b.upper ? -1 : 1) * b.ry * Math.cos(angle)]
    }
    return [0, 1].map((k) => (1 - t) ** 2 * b[0][k] + 2 * t * (1 - t) * b[1][k] + t ** 2 * b[2][k])
  }
  const points = [point(0)]
  const lengths = [0]
  for (let i = 1; i <= 256; i++) {
    const p = point(i / 256)
    const prev = points[i - 1]
    points.push(p)
    lengths.push(lengths[i - 1] + Math.hypot(p[0] - prev[0], p[1] - prev[1]))
  }
  const total = lengths.at(-1)
  return {
    width: Math.min(width, total),
    at: (s) => {
      const target = total / 2 + s
      const i = lengths.findIndex((length, j) => j > 0 && length >= target)
      const [x, y] = points[i - 1]
      const dx = points[i][0] - x
      const dy = points[i][1] - y
      const f = (target - lengths[i - 1]) / (lengths[i] - lengths[i - 1])
      return [x + dx * f, y + dy * f, Math.atan2(dy, dx) * 180 / Math.PI]
    }
  }
}

export function setCaption(group, run, value, face) {
  const ink = group.getElementsByTagName('path')[0]?.getAttribute('fill') ?? group.getAttribute('fill')
  const metrics = getFaceMetrics('bold')
  const line = baselineOf(run)
  const height = run.capHeight / metrics.capHeight
  const advances = [...value].map((letter) => {
    const code = letter.codePointAt(0)
    if (letter !== ' ' && !face.glyphs[code]) throw new Error('No outline for ' + letter)
    return { d: face.glyphs[code], width: metrics.widths.get(code) * height + (run.tracking || 0) }
  })
  const span = advances.reduce((n, a) => n + a.width, 0)
  const fit = Math.min(run.font === 'condensed' ? 0.84 : 1, line.width / (span || 1))
  const scale = 1000 * height / face.unitsPerEm
  let pen = -span * fit / 2
  while (group.firstChild) group.removeChild(group.firstChild)
  group.setAttribute('data-caption', value)
  for (const { d, width } of advances) {
    const advance = width * fit
    if (d) {
      const [x, y, degrees] = line.at(pen + advance / 2).map(round)
      const path = group.ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'path')
      path.setAttribute('d', d)
      path.setAttribute('fill', ink)
      path.setAttribute('transform', `translate(${x} ${y}) rotate(${degrees}) translate(${round(-advance / 2)} 0) scale(${round(scale * fit)} ${round(scale)})`)
      group.appendChild(path)
    }
    pen += advance
  }
}
