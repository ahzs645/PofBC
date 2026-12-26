// The drawing kit for the pins redrawn from archived photographs (artwork/pins/archive/README.md).
// A pin's module draws with these and nothing else, so every one comes out as the same kind of
// file: outlined lettering, flat colour, one named layer for each thing on the pin. Units are the
// drawing's own, origin at the top left. The shapes come from the older kit (../drawing.mjs).

import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { openSync } from 'fontkit'
import { Resvg } from '@resvg/resvg-js'
import svgpath from 'svgpath'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import { xml } from '../drawing.mjs'
import { outlinePoints } from '../../../src/pins/enamelPin.js'

export { c, disc, e, flag, g, l, leaf, move, p, rect, repeat, rot, tree } from '../drawing.mjs'

export const REPO = fileURLToPath(new URL('../../../', import.meta.url))
export const ARCHIVE = REPO + 'artwork/pins/archive/'
const FONTS = ARCHIVE + 'fonts/'

/** Plating as the drawings paint it. `line` is the raised metal and `struck` what is cut into it. */
export const METALS = {
  gold: { line: '#d6aa51', struck: '#7d5721' },
  brass: { line: '#b39459', struck: '#62442c' },
  silver: { line: '#c3c8cc', struck: '#5b6167' },
  copper: { line: '#c07f55', struck: '#63361f' },
  black: { line: '#34353a', struck: '#17181b' }
}

const round = (n) => +n.toFixed(2)
const tidy = (d) => svgpath(d).round(2).toString()
const slug = (name) => name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const partId = (name) => 'pa-' + slug(name)

/** One named thing on the pin. A pin's `draw` returns a list of these, back to front. */
export const layer = (name, ...content) =>
  `<g id="${partId(name)}" data-part="${xml(name)}">${content.flat(Infinity).join('')}</g>`

const fonts = {}
function font(name) {
  const file = FONTS + name + '.woff2'
  if (!existsSync(file)) throw Error(`No font "${name}". See artwork/pins/archive/fonts.`)
  return (fonts[name] ??= openSync(file))
}

/** The glyphs of a line, in units of the capital height, baseline at y = 0, y down. */
function setLine(words, name, track) {
  const face = font(name)
  const cap = face.capHeight || face.layout('H').bbox.maxY
  const run = face.layout(words)
  const missing = run.glyphs.findIndex((glyph) => glyph.id === 0)
  if (missing >= 0) throw Error(`${name} has no letter for part of "${words}"`)
  let at = 0
  const letters = run.glyphs.map((glyph, i) => {
    const { xAdvance, xOffset, yOffset } = run.positions[i]
    const letter = { d: glyph.path.toSVG(), x: (at + xOffset) / cap, y: -yOffset / cap, advance: xAdvance / cap, scale: 1 / cap }
    at += xAdvance + track * cap
    return letter
  })
  const box = run.bbox
  return { letters, left: box.minX / cap, right: (at - track * cap - (run.advanceWidth - box.maxX)) / cap }
}
const inkOf = ({ fill = '#161925', stroke, strokeWidth = 1, opacity }) =>
  `fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${strokeWidth}" paint-order="stroke"` : ''}${opacity ? ` opacity="${opacity}"` : ''}`

/**
 * One line of outlined lettering. `y` is the baseline and `h` the height of its capitals. `x` is the
 * middle unless `align` is 'left' or 'right'. `w` squeezes or stretches the line to that width.
 */
export function text(words, { x, y, h, w, font: name = 'arimo-700', align = 'middle', track = 0, slant = 0, turn = 0, ...ink }) {
  const { letters, left, right } = setLine(words, name, track)
  const wide = w ? w / (right - left) : h
  const start = x - { left: left, middle: (left + right) / 2, right: right }[align] * wide
  const d = letters.filter((a) => a.d).map((a) =>
    svgpath(a.d).scale(a.scale, -a.scale).translate(a.x, a.y).skewX(-slant).scale(wide, h).translate(start, y).rotate(turn, x, y).round(2).toString())
  return `<path d="${d.join('')}" ${inkOf(ink)}/>`
}

const alongPath = (points) => {
  const at = [0]
  for (let i = 1; i < points.length; i++) at.push(at[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y))
  return { length: at.at(-1), point(s) {
    const i = Math.min(points.length - 2, Math.max(0, at.findIndex((v) => v >= s) - 1))
    const [a, b] = [points[i], points[i + 1]]
    const u = (s - at[i]) / (at[i + 1] - at[i] || 1)
    return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, turn: Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI }
  } }
}

/**
 * Lettering whose baseline follows an open path (`along`, an SVG path drawn from the first letter to
 * the last), centred on it, or spread to its whole length with `fit`.
 */
export function pathText(words, { along, h, font: name = 'arimo-700', track = 0, fit = false, w, ...ink }) {
  const line = alongPath(outlinePoints(along, { steps: 60 }))
  return lay(words, { h, name, track, w: fit ? line.length : w, ink, place: (s, width) => line.point(line.length / 2 - width / 2 + s) })
}

/**
 * Lettering round a circle or an ellipse. `r` is the baseline's radius (`ry` for an ellipse), `at` the
 * middle of the line in degrees clockwise from the top. `span` stretches the line to that many
 * degrees. `inside` reads left to right along the bottom.
 */
export function arcText(words, { cx, cy, r, ry = r, h, font: name = 'arimo-700', at, inside = false, span, track = 0.04, ...ink }) {
  const sign = inside ? -1 : 1
  const middle = at ?? (inside ? 180 : 0)
  const reach = span ?? 358
  const points = Array.from({ length: 721 }, (_, i) => {
    const a = (middle + sign * reach * (i / 720 - 0.5)) * Math.PI / 180
    return { x: cx + r * Math.sin(a), y: cy - ry * Math.cos(a) }
  })
  const line = alongPath(points)
  return lay(words, { h, name, track, w: span && line.length, ink, place: (s, width) => line.point(line.length / 2 - width / 2 + s) })
}

function lay(words, { h, name, track, w, ink, place }) {
  let set = setLine(words, name, track)
  let wide = h
  if (w) {
    // Open the spaces between letters first, up to a tenth of a capital, and then widen them.
    const gaps = Math.max(1, set.letters.length - 1)
    const spare = (w / h - (set.right - set.left)) / gaps
    set = setLine(words, name, track + Math.max(-0.05, Math.min(0.25, spare)))
    wide = w / (set.right - set.left)
  }
  const width = (set.right - set.left) * wide
  const d = set.letters.filter((a) => a.d).map((a) => {
    const half = a.advance / 2
    const spot = place((a.x - set.left + half) * wide, width)
    return svgpath(a.d).scale(a.scale, -a.scale).translate(-half, a.y).scale(wide, h).rotate(spot.turn).translate(spot.x, spot.y).round(2).toString()
  })
  return `<path d="${d.join('')}" ${inkOf(ink)}/>`
}

const HEX = /#[0-9a-f]{3,8}\b/gi
const drawings = new Map()
const childrenOf = (node) => Array.from(node.childNodes ?? []).filter((child) => child.nodeType === 1)
/** A path's box, control points and all, after the transforms round it, innermost first. */
function boxOf(d, moves) {
  let path = svgpath(d)
  for (const move of moves) path = path.transform(move)
  let [left, top, right, bottom] = [Infinity, Infinity, -Infinity, -Infinity]
  path.abs().unarc().unshort().iterate((seg, i, px, py) => {
    const points = seg[0] === 'H' ? [[seg[1], py]] : seg[0] === 'V' ? [[px, seg[1]]] : Array.from({ length: (seg.length - 1) / 2 }, (_, k) => [seg[2 * k + 1], seg[2 * k + 2]])
    for (const [a, b] of points) { left = Math.min(left, a); right = Math.max(right, a); top = Math.min(top, b); bottom = Math.max(bottom, b) }
  })
  return [left, top, right, bottom]
}
/**
 * Drawings lifted from PDF pages carry the page's clips, and shapes wholly off its edge, which can
 * stop the renderer. Take out what never shows: those shapes, clips that hide nothing, the page's own
 * blended backgrounds, and whatever is left empty or unused.
 */
function onPage(markup, [x, y, w, h], byMiddle = false) {
  const doc = new DOMParser().parseFromString(markup, 'image/svg+xml')
  const root = doc.documentElement
  const movesOf = (node, moves) => node.getAttribute('transform') ? [node.getAttribute('transform'), ...moves] : moves
  const clips = new Map(Array.from(root.getElementsByTagName('clipPath')).map((clip) => [clip.getAttribute('id'), clip]))
  const hides = (id, moves) => {
    const paths = clips.has(id) ? Array.from(clips.get(id).getElementsByTagName('path')) : []
    if (paths.length !== 1 || clips.get(id).getAttribute('clip-path')) return true
    // Only a plain rectangle round the whole page is sure to hide nothing on it.
    const d = paths[0].getAttribute('d')
    const [left, top, right, bottom] = boxOf(d, movesOf(paths[0], moves))
    return /[CQSTA]/i.test(d) || (d.match(/[MLHV]/gi) ?? []).length > 5 || left > x + 1 || top > y + 1 || right < x + w - 1 || bottom < y + h - 1
  }
  const walk = (node, moves) => {
    for (const child of childrenOf(node)) {
      if (child.tagName === 'defs') continue
      const all = movesOf(child, moves)
      if (child.tagName === 'path') {
        const [left, top, right, bottom] = boxOf(child.getAttribute('d'), all)
        const [a, b] = byMiddle ? [(left + right) / 2, (top + bottom) / 2] : []
        if (byMiddle ? a < x || a > x + w || b < y || b > y + h : right < x || left > x + w || bottom < y || top > y + h) node.removeChild(child)
        continue
      }
      const clip = /url\(#([^)]+)\)/.exec(child.getAttribute('clip-path') ?? '')?.[1]
      if (clip && !hides(clip, all)) child.removeAttribute('clip-path')
      const blended = /mix-blend-mode:\s*(?!normal)/.test(child.getAttribute('style') ?? '')
      if (!blended) walk(child, all)
      if (blended || !childrenOf(child).length) node.removeChild(child)
    }
  }
  walk(root, [])
  for (let gone = true; gone;) {
    gone = false
    const text = new XMLSerializer().serializeToString(root)
    for (const defs of Array.from(root.getElementsByTagName('defs'))) for (const def of childrenOf(defs)) {
      const id = def.getAttribute('id')
      if (!text.includes(`#${id}"`) && !text.includes(`#${id})`)) { defs.removeChild(def); gone = true }
    }
  }
  return new XMLSerializer().serializeToString(doc)
}
/** The bounds of what shows on a drawing's page, in its own units, from its pixels. */
function inkOnPage(markup, [x, y, w, h]) {
  const scale = 1200 / Math.max(w, h)
  const png = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${w * scale}" height="${h * scale}" viewBox="${x} ${y} ${w} ${h}">${markup.replace(/^<svg[^>]*>/, '')}`).render()
  // Reading `pixels` copies the picture each time.
  const { pixels, width } = png
  let [left, top, right, bottom] = [Infinity, Infinity, -1, -1]
  for (let i = 3; i < pixels.length; i += 4) {
    if (pixels[i] < 40) continue
    const n = (i - 3) / 4
    const px = n % width
    const py = Math.floor(n / width)
    left = Math.min(left, px); right = Math.max(right, px + 1); top = Math.min(top, py); bottom = Math.max(bottom, py + 1)
  }
  if (right < 0) throw Error('The drawing is blank.')
  return [x + left / scale, y + top / scale, (right - left) / scale, (bottom - top) / scale].map((v) => +v.toFixed(3))
}
/** A site drawing with its styles, uses and transforms worked out, by its path in the repository. */
function siteDrawing(file) {
  if (!drawings.has(file)) {
    const flat = new Resvg(readFileSync(REPO + file, 'utf8'), { font: { loadSystemFonts: false } })
    const whole = flat.toString()
    const view = /viewBox="([^"]+)"/.exec(whole)?.[1].split(/[\s,]+/).map(Number) ?? [0, 0, flat.width, flat.height]
    const markup = onPage(whole, view)
    const [box, all] = [inkOnPage(markup, view), new Resvg(markup).getBBox()]
    let body = markup.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/>\s+</g, '><').trim()
    // Some files carry artwork off the edge of their page.
    const [x, y, w, h] = view
    if (all && (all.x < x - 1 || all.y < y - 1 || all.x + all.width > x + w + 1 || all.y + all.height > y + h + 1)) {
      body = `<clipPath id="page"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#page)">${body}</g>`
    }
    drawings.set(file, {
      box, body,
      colours: [...new Set([...markup.matchAll(/(?:fill|stroke)="(#[0-9a-f]{6})"/gi)].map(([, hex]) => hex.toLowerCase()))]
    })
  }
  return drawings.get(file)
}
/** What `reuse` can recolour, and the bounds of a site drawing's ink in its own units. */
export const lookAt = (file) => { const { box, colours } = siteDrawing(file); return { box, colours } }
/** A picture of a site drawing's ink on grey, to see what a reuse would bring. */
export function picture(file, out) {
  const { box, body } = siteDrawing(file)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(' ')}" width="${box[2]}" height="${box[3]}">${body}</svg>`
  writeFileSync(out, new Resvg(svg, { background: '#9a9a9a', fitTo: { mode: 'width', value: 700 } }).render().asPng())
}

let uses = 0
/** Each drawing numbers its reused parts from one, so a pin comes out the same built alone or with the rest. */
export const startDrawing = () => { uses = 0 }

/**
 * A drawing the site already has, placed in a box by its ink. Give `x`, `y` and `w` or `h`; with both
 * it is stretched. `crop`, [x, y, w, h] in the source's units, takes only the shapes whose middles lie
 * in that box, and places that box; make it fit the ink you want closely. `colours` maps its fills to
 * the pin's ({ '#003366': navy }), `all` paints everything one colour, and `drop` leaves out shapes
 * filled with the listed colours. `outline`, [colour, width in the pin's units], draws a line round
 * every shape and behind it, as the metal round enamel: half the width shows.
 */
export function reuse(file, { x, y, w, h, crop, colours = {}, all, drop = [], outline }) {
  const { box, body: whole } = siteDrawing(file)
  const body = crop ? onPage(`<svg xmlns="http://www.w3.org/2000/svg">${whole}</svg>`, crop, true).replace(/^<svg[^>]*>|<\/svg>$/g, '') : whole
  if (crop && !/<path/.test(body)) throw Error(`Nothing in ${file} lies in ${crop}`)
  const [bx, by, bw, bh] = crop ?? box
  const sx = w ? w / bw : h / bh
  const sy = h ? h / bh : w / bw
  const map = Object.fromEntries(Object.entries(colours).map(([from, to]) => [from.toLowerCase(), to]))
  const n = ++uses
  let made = body.replace(/\sid="([^"]+)"/g, ` id="u${n}-$1"`).replace(/url\(#([^)]+)\)/g, `url(#u${n}-$1)`).replace(/href="#([^"]+)"/g, `href="#u${n}-$1"`)
  if (drop.length) made = made.replace(/<path\b[^>]*\/>/g, (path) => drop.some((hex) => path.toLowerCase().includes(`fill="${hex.toLowerCase()}"`)) ? '' : path)
  made = made.replace(HEX, (hex) => all ?? map[hex.toLowerCase()] ?? hex)
  if (outline) made = made.replace(/<path\b[^>]*\/>/g, (path) => /fill="none"/.test(path) ? path : path.replace(/\sstroke(-[a-z]+)?="[^"]*"/g, '').replace('<path', `<path stroke="${outline[0]}" stroke-width="${(outline[1] / Math.sqrt(sx * sy)).toFixed(3)}" stroke-linejoin="round" paint-order="stroke"`))
  return `<g transform="matrix(${[sx, 0, 0, sy, x - bx * sx, y - by * sy].map((v) => +v.toFixed(6)).join(' ')})">${made}</g>`
}

const traces = new Map()
/** Shapes traced from the squared photograph (trace.py), as paths in the drawing's units, by name. */
export function traced(pin, name) {
  if (!traces.has(pin)) traces.set(pin, JSON.parse(readFileSync(`${ARCHIVE}traces/${pin}.json`, 'utf8')))
  const d = traces.get(pin)[name]
  if (!d) throw Error(`${pin} has no trace called ${name}`)
  return d
}

/** A path moved, scaled, turned or mirrored, for shapes used more than once. */
export const shift = (d, { x = 0, y = 0, scale = 1, sx = scale, sy = scale, turn = 0, about = [0, 0] }) =>
  tidy(svgpath(d).translate(-about[0], -about[1]).scale(sx, sy).rotate(turn).translate(about[0] + x, about[1] + y).toString())

export const ellipse = (cx, cy, rx, ry = rx) => `M${round(cx - rx)} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`
export const polygon = (...points) => `M${points.map(([x, y]) => `${round(x)} ${round(y)}`).join('L')}Z`
export const star = (cx, cy, outer, inner = outer * 0.4, n = 5, turn = 0) => polygon(...Array.from({ length: 2 * n }, (_, i) => {
  const a = (turn + 180 * i / n) * Math.PI / 180
  const r = i % 2 ? inner : outer
  return [cx + r * Math.sin(a), cy - r * Math.cos(a)]
}))
