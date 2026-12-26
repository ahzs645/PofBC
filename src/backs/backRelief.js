// The struck surface of a pin's back: its pattern, the boxes that clear it and the lettering, worked
// out as heights in millimetres and turned into a normal map and a tone map. Pure pixels, with no
// DOM and no three.js, so the viewer and the scripts that write GLBs make the same back.
//
// The maps cover the back's own box and are laid out as the front is seen (x to the front's right,
// first row at the top), which is how the builders' texture coordinates run. Lettering is laid out
// as it is read from behind, so here it is written mirrored.

import { distanceTo, random, rasterize } from '../badges/stipple.js'
import { backingOf } from './backOptions.js'
import { strokeText } from './strokeLetters.js'

export const BACK_SIZE = 1024
const LETTER_DEPTH = 0.09
const BOX_DEPTH = 0.1
/** Half a stroke's thickness, as a share of the capitals' height. */
const STROKE = 0.075
const LINE_PITCH = 1.55

const smooth = (from, to, v) => { const t = Math.max(0, Math.min(1, (v - from) / (to - from))); return t * t * (3 - 2 * t) }

/** Scattered points on a jittered grid, to measure the nearest and second-nearest of. */
function cells (width, height, size, seed) {
  const next = random(seed)
  const columns = Math.ceil(width / size) + 3
  const rows = Math.ceil(height / size) + 3
  const at = Float32Array.from({ length: columns * rows * 2 }, () => 0.12 + 0.76 * next())
  return (x, y) => {
    const cx = Math.floor(x / size) + 1
    const cy = Math.floor(y / size) + 1
    let first = Infinity
    let second = Infinity
    for (let j = Math.max(0, cy - 1); j <= Math.min(rows - 1, cy + 1); j++) {
      for (let i = Math.max(0, cx - 1); i <= Math.min(columns - 1, cx + 1); i++) {
        const k = 2 * (j * columns + i)
        const d = Math.hypot((i - 1 + at[k]) * size - x, (j - 1 + at[k + 1]) * size - y)
        if (d < first) { second = first; first = d } else if (d < second) second = d
      }
    }
    return [first, second]
  }
}

/** Heights in mm, 0 at the top of the pattern and below it in the hollows. */
const GRAINS = {
  brushed (width, height, seed) {
    const next = random(seed)
    const rows = Float32Array.from({ length: Math.ceil(height * 22) + 2 }, () => next())
    return (x, y) => -0.004 * rows[Math.floor(y * 22 + 0.15 * Math.sin(x * 0.7))] || 0
  },
  stippled (width, height, seed) {
    const near = cells(width, height, 0.27, seed)
    return (x, y) => { const [a, b] = near(x, y); return -0.045 * (1 - smooth(0, 0.16, b - a)) }
  },
  pebbled (width, height, seed) {
    const coarse = cells(width, height, 0.72, seed)
    const fine = cells(width, height, 0.4, seed + 1)
    return (x, y) => {
      const [a, b] = coarse(x, y)
      const [c, d] = fine(x, y)
      return -0.08 * (1 - smooth(0, 0.26, b - a)) - 0.02 * (1 - smooth(0, 0.16, d - c))
    }
  },
  hammered (width, height, seed) {
    const near = cells(width, height, 1.5, seed)
    return (x, y) => { const [a] = near(x, y); return -0.16 * Math.max(0, 1 - (a / 0.95) ** 2) }
  },
  waffle () {
    const pitch = 0.62
    const ridge = (v) => smooth(0.04, 0.34, Math.abs((((v / pitch) % 1) + 1) % 1 - 0.5) * -1 + 0.5)
    return (x, y) => -0.075 * (1 - Math.min(ridge(x), ridge(y)))
  },
  dotted () {
    const pitch = 0.95
    const row = pitch * Math.sqrt(3) / 2
    return (x, y) => {
      let near = Infinity
      const j = Math.floor(y / row)
      for (const k of [j, j + 1]) {
        const shift = (k & 1) * pitch / 2
        near = Math.min(near, Math.hypot(x - shift - Math.round((x - shift) / pitch) * pitch, y - k * row))
      }
      return -0.08 * smooth(0.16, 0.36, near)
    }
  },
  ribbed () {
    return (x) => -0.035 * (1 + Math.cos(x * 2 * Math.PI / 0.55))
  },
  woven () {
    const size = 2.1
    return (x, y) => {
      const across = (Math.floor(x / size) + Math.floor(y / size)) % 2 === 0
      const along = across ? x : y
      const over = across ? y : x
      const t = (((over / size) % 1) + 1) % 1
      const end = (((along / size) % 1) + 1) % 1
      return -0.14 * (1 - Math.min(smooth(0, 0.12, Math.min(t * 3 % 1, 1 - t * 3 % 1)), smooth(0, 0.07, Math.min(end, 1 - end))))
    }
  }
}

/** How far each pixel is from a set of strokes, up to `reach`: strokes are [x, y] in mm. */
function strokeDistance (lines, { width: w, height: h, px }, reach) {
  const out = new Float32Array(w * h).fill(reach)
  for (const line of lines) {
    for (let i = 1; i < line.length; i++) {
      const [ax, ay] = line[i - 1]
      const [bx, by] = line[i]
      const dx = bx - ax
      const dy = by - ay
      const length = dx * dx + dy * dy || 1e-9
      const from = Math.max(0, Math.floor((Math.min(ax, bx) - reach) * px))
      const to = Math.min(w - 1, Math.ceil((Math.max(ax, bx) + reach) * px))
      const last = Math.min(h - 1, Math.ceil((Math.max(ay, by) + reach) * px))
      for (let r = Math.max(0, Math.floor((Math.min(ay, by) - reach) * px)); r <= last; r++) {
        const y = (r + 0.5) / px
        for (let c = from; c <= to; c++) {
          const x = (c + 0.5) / px
          const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / length))
          const d = Math.hypot(ax + t * dx - x, ay + t * dy - y)
          if (d < out[r * w + c]) out[r * w + c] = d
        }
      }
    }
  }
  return out
}

/** A block of lines about its own centre as it is read, y up: its strokes, unread rows and size. */
function textLayout (lines, cap) {
  const set = lines.map((line) => (line === null ? null : strokeText(line, cap)))
  const width = Math.max(...set.map((line) => line?.width ?? 0), set.includes(null) ? cap * 5 : 0)
  const height = cap + (lines.length - 1) * cap * LINE_PITCH
  const strokes = []
  const unread = []
  set.forEach((line, i) => {
    const base = height / 2 - cap - i * cap * LINE_PITCH
    if (!line) unread.push([[-width * 0.44, base + cap / 2], [width * 0.44, base + cap / 2]])
    else for (const stroke of line.lines) strokes.push(stroke.map(([x, y]) => [x - line.width / 2, y + base]))
  })
  return { strokes, unread, width, height }
}

/** The capitals' height that fits lines into a box, both in mm, no larger than makers stamp them. */
export function fitCap (lines, width, height) {
  const block = textLayout(lines, 1)
  return Math.min(2.2, 0.84 * width / block.width, 0.7 * height / block.height)
}

/** A box's edge as a closed ring about its centre, in mm. */
function boxRing (shape, width, height) {
  const [a, b] = [width / 2, height / 2]
  if (shape === 'oval') return Array.from({ length: 72 }, (_, i) => [a * Math.cos(i * Math.PI / 36), b * Math.sin(i * Math.PI / 36)])
  const r = shape === 'rounded' ? Math.min(a, b) * 0.55 : 0
  if (!r) return [[-a, -b], [a, -b], [a, b], [-a, b]]
  return [[a - r, b - r, 0], [r - a, b - r, 1], [r - a, r - b, 2], [a - r, r - b, 3]].flatMap(([x, y, quarter]) =>
    Array.from({ length: 9 }, (_, i) => [x + r * Math.cos((quarter + i / 8) * Math.PI / 2), y + r * Math.sin((quarter + i / 8) * Math.PI / 2)]))
}

/**
 * The back's surface, made as the die makes it, one layer over the last: the pattern, then the boxes
 * that clear it, then the text.
 * @param {object} recipe  With `backing` (backOptions.js).
 * @param {{ width: number, height: number, rings: [number, number][][] }} piece  The back's box in mm,
 *   and the rings that fill its outline as the front is seen, from the box's lower left corner, y up.
 * @returns {{ width: number, height: number, normal: Uint8Array, tone: Uint8Array }} RGBA maps, first
 *   row at the top: the normal map, and a grey to multiply the metal's colour by.
 */
export function backRelief (recipe, piece, { size = BACK_SIZE } = {}) {
  const { pattern, turn, rim, repeat, patina, boxes, text } = backingOf(recipe)
  const px = size / Math.max(piece.width, piece.height)
  const w = Math.max(1, Math.round(piece.width * px))
  const h = Math.max(1, Math.round(piece.height * px))
  const frame = { width: w, height: h, px }
  // Everything is worked out with rows running up, as the outline does, and written out flipped.
  const level = new Float32Array(w * h)
  const ink = new Float32Array(w * h)
  const hollow = new Float32Array(w * h)
  const cut = (lines, half, depth, dark = 0) => {
    const edge = Math.max(1.2 / px, half * 0.5)
    const d = strokeDistance(lines, frame, half + edge)
    for (let k = 0; k < d.length; k++) {
      const up = 1 - smooth(half - edge * 0.6, half + edge * 0.6, d[k])
      if (!(up > 0)) continue
      level[k] = level[k] * (1 - up) + depth * up
      hollow[k] = hollow[k] * (1 - up) + dark * up
    }
  }
  // From a place on the reverse as it is read, about a centre, to the front's millimetres.
  const placer = ({ x, y, angle = 0 }) => {
    const turn = angle * Math.PI / 180
    const [cos, sin] = [Math.cos(turn), Math.sin(turn)]
    return ([u, v]) => [piece.width / 2 - (x * piece.width + u * cos - v * sin), piece.height / 2 + y * piece.height + u * sin + v * cos]
  }

  // 1. The pattern, stopping short of a smooth rim.
  const grain = GRAINS[pattern]?.(piece.width, piece.height, 20251225)
  const lean = turn * Math.PI / 180
  const [across, up] = [Math.cos(lean), Math.sin(lean)]
  if (grain) {
    for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
      const [x, y] = [(c + 0.5) / px, (r + 0.5) / px]
      level[r * w + c] = turn ? grain(x * across - y * up, x * up + y * across) : grain(x, y)
    }
  }
  if (pattern === 'lettered') {
    const cap = 1.15
    const word = strokeText(repeat, cap)
    const lines = []
    const step = word.width + cap * 0.9
    // Rows out from the centre as far as the corners, so they cover the back whichever way they lean.
    const reach = Math.hypot(piece.width, piece.height) / 2
    const rows = Math.ceil(reach / (cap * 1.7))
    const place = placer({ x: 0, y: 0, angle: turn })
    for (let row = -rows; row <= rows; row++) {
      for (let x = -reach - (((row * 0.37) % 1) + 1) % 1 * step; x < reach; x += step) {
        for (const line of word.lines) lines.push(line.map(([lx, ly]) => place([x + lx, row * cap * 1.7 + ly])))
      }
    }
    cut(lines, cap * STROKE, 0.07)
  }
  if (rim > 0 && pattern !== 'smooth') {
    const inside = distanceTo(rasterize(piece.rings, w, h, px), w, h, 0, px)
    for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
      // The box's own sides are the outline too, where it runs along them.
      const side = Math.min(c + 0.5, w - c - 0.5, r + 0.5, h - r - 0.5) / px
      level[r * w + c] *= smooth(rim * 0.8, rim, Math.min(side, inside[r * w + c]))
    }
  }

  // The hollows hold the dirt and the dark, and a cleared box only a little of it.
  let low = -0.02
  for (const v of level) if (v < low) low = v
  for (let k = 0; k < level.length; k++) hollow[k] = Math.max(0, level[k] / low)

  // 2. The boxes, which take the pattern away.
  const floors = boxes.map((box) => {
    const ring = boxRing(box.shape, box.w * piece.width, box.h * piece.height).map(placer(box))
    const floor = box.edge === 'sunk' ? -BOX_DEPTH : 0
    const inside = rasterize([ring], w, h, px)
    for (let k = 0; k < level.length; k++) if (inside[k]) { level[k] = floor; hollow[k] = floor ? 0.25 : 0 }
    if (box.edge === 'line') cut([[...ring, ring[0]]], 0.09, 0.06)
    return floor
  })

  // 3. The text, in its box or standing on its own.
  for (const { lines, box, x, y, cap: asked, style, angle } of text) {
    const holder = boxes[box]
    const cap = asked ?? (holder ? fitCap(lines, holder.w * piece.width, holder.h * piece.height) : 1.3)
    const floor = floors[box] ?? 0
    const place = placer({ x: x ?? holder.x, y: y ?? holder.y, angle })
    const block = textLayout(lines, cap)
    const strokes = block.strokes.map((line) => line.map(place))
    if (block.unread.length) cut(block.unread.map((line) => line.map(place)), cap * 0.32, floor + (style === 'sunk' ? -0.02 : 0.02))
    if (style === 'printed') {
      const thick = cap * STROKE * 1.2
      const d = strokeDistance(strokes, frame, thick + 2 / px)
      for (let k = 0; k < d.length; k++) ink[k] = Math.max(ink[k], 1 - smooth(thick - 0.7 / px, thick + 0.7 / px, d[k]))
    } else cut(strokes, cap * STROKE, floor + (style === 'sunk' ? -LETTER_DEPTH : LETTER_DEPTH), style === 'sunk' ? 0.8 : 0)
  }

  const normal = new Uint8Array(w * h * 4)
  const tone = new Uint8Array(w * h * 4)
  for (let r = 0; r < h; r++) {
    for (let c = 0; c < w; c++) {
      const k = r * w + c
      const dx = (level[c < w - 1 ? k + 1 : k] - level[c ? k - 1 : k]) * px / 2
      const dy = (level[r < h - 1 ? k + w : k] - level[r ? k - w : k]) * px / 2
      const n = 127 / Math.hypot(dx, dy, 1)
      const to = 4 * ((h - 1 - r) * w + c)
      normal.set([128 - dx * n, 128 - dy * n, 128 + n, 255], to)
      const shade = Math.round(255 * (1 - patina * hollow[k]) * (1 - 0.88 * ink[k]))
      tone.set([shade, shade, shade, 255], to)
    }
  }
  return { width: w, height: h, normal, tone }
}
