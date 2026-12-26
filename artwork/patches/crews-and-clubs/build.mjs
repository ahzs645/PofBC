#!/usr/bin/env node
// Nine cloth patches of forest crews, a railway police force and a wildlife club, drawn in PofBC:
//
//   node artwork/patches/crews-and-clubs/build.mjs
//
// Each drawing is made in the same order: the cut shape, its border, the field inside it, the emblem,
// then the lettering. Whatever the site already holds is used again rather than redrawn:
//
// - The Compliance & Enforcement oval is the Forest Oval package's frame, scene, lettering and
//   ribbon size, as the Fire Control and Wildfire Management patches use them.
// - The Ministry of Forests and Lands shield is Patcher's ministry shield with its crest, and its
//   letters are taken from the other ministry shields. The Forest Service rocker is the Fire Control
//   rocker's shape and curve.
// - The BC Wildfire Service patch is the service's own signature (src/assets/oneOffMarks.js), its
//   parts stacked down the middle.
// - The BC Rail Police patch carries the railway's name as the archive pins draw it, on Patcher's
//   standard semicircle.
//
// The Omineca Wildlife Patrol, Spruce City Wildlife Association, Forests and Lands and Prince George
// Fire Center patches had nothing to start from and are drawn here.

import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import svgpath from 'svgpath'
import { Resvg } from '@resvg/resvg-js'
import { joinSvg, unwrapBlock } from '../../../vendor/patcher/src/library-join.js'
import { outlinePath } from '../../../vendor/patcher/src/shapes.js'
import { ONE_OFF_MARKS } from '../../../src/assets/oneOffMarks.js'
import { railName } from '../../pins/archive/pins/bc-rail-wordmark.mjs'
import { ADDITIONS, ROOT, saveAdditions } from '../additions.mjs'
import { along, arc, face, fontFace, line, width } from '../lettering.mjs'
import { ram } from './ram.mjs'

const LIBRARY = join(ROOT, 'vendor/patcher/library')
const n = (v) => +v.toFixed(3)
const p = (d, fill, more = '') => `<path d="${d}" fill="${fill}"${more}/>`
const part = (name, ...body) => `<g data-component="${name}">${body.flat(9).join('')}</g>`
const ellipse = (cx, cy, rx, ry = rx) => `M${n(cx - rx)} ${n(cy)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0Z`
const polygon = (points) => `M${points.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`
const svg = ({ box: [x, y, w, h], title, desc }, ...body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${[x, y, w, h].map(n).join(' ')}" role="img"><title>${title.replaceAll('&', '&amp;')}</title><desc>${desc.replaceAll('&', '&amp;')}</desc>${body.flat(9).join('').replaceAll(' & ', ' &amp; ')}</svg>`
/** A shape with its border: the cut in the border's colour, and the field on top, `border` in from it. */
const bordered = (d, { border, edge, field }) => [
  part('edge', p(d, edge)), part('field', p(d, field, ` stroke="${edge}" stroke-width="${n(2 * border)}" stroke-linejoin="round"`))
]
/** Tracking that makes a line `length` long. */
const spaced = (f, text, cap, length, opts = {}) => (length - width(f, text, cap, opts)) / (text.replaceAll(' ', '').length - 1)

const manifest = JSON.parse(readFileSync(join(LIBRARY, 'manifest.json'), 'utf8'))
const read = (file) => readFileSync(join(LIBRARY, file), 'utf8')
/** A library patch's whole drawing. */
function libraryDrawing (id) {
  const patch = manifest.orgs.flatMap((org) => org.patches).find((entry) => entry.id === id)
  const block = new Map(patch.blocks.map((name) => [name, unwrapBlock(name, read(manifest.shared.blocks.find((b) => b.id === name).file))]))
  const paths = Object.assign({}, ...patch.bundles.map((name) => JSON.parse(read(manifest.shared.bundles.find((b) => b.name === name).file))))
  return joinSvg(read(patch.svg), { block: (name) => block.get(name), path: (name) => paths[name] })
}

// ------------------------------------------------------------------ the Forest Service oval

function complianceAndEnforcement () {
  const BLACK = '#17171c'
  const WHITE = '#f6f6f3'
  const thread = { sky: '#8dbbe0', trees: '#7cb554', trunk: '#592c2d', mountains: '#5b9bd0', hills: '#cda95f' }
  const oval = readFileSync(join(LIBRARY, 'supplied/pofbc-forest-ovals/forest-service/colour.svg'), 'utf8')
  // The package's frame and scene, in its own units; both sit under this one transform.
  const at = 'translate(-353.61901156 -234.70751182) scale(11.61682669)'
  const own = (v, axis) => (v + [353.61901156, 234.70751182][axis]) / 11.61682669
  const ds = (id) => [...oval.match(new RegExp(`<g id="bc7-${id}"[^>]*><g [^>]*>(.*?)</g></g>`, 's'))[1].matchAll(/<path[^>]* d="([^"]*)"/g)].map((m) => m[1])
  const [frame] = ds('frame-tree')
  // sky, its outline, small trees left, mountains, trunk and ground, tree with small trees right
  const [sky, , shrubs, mountains, trunk, tree, ...gaps] = ds('scene-tree')
  const lettering = oval.match(/<g data-layer="live-lettering">.*?<\/g><\/g>/s)[0].replaceAll(/#[0-9a-f]{6}/g, BLACK)
  const separators = oval.match(/<g data-layer="separators".*?<\/g>/s)[0].replaceAll(/#[0-9a-f]{6}/g, BLACK)

  // The ribbon stands on the frame's own ellipse, `depth` deep and 59° to each side.
  const [cx, cy, rx, ry] = [338.37, 419.4, 318.9, 407.5]
  const depth = 84
  const round = (out, deg) => { const t = deg * Math.PI / 180; return [cx + (rx + out) * Math.sin(t), cy - (ry + out) * Math.cos(t)] }
  const arcOf = (out, half) => Array.from({ length: 81 }, (_, i) => round(out, -half + i * half / 40))
  const ribbon = polygon([...arcOf(depth, 59), ...arcOf(-30, 59).reverse()])
  const words = 'COMPLIANCE & ENFORCEMENT'
  const f = fontFace('oswald-600', words)
  const border = 30
  const outlined = ` stroke="${BLACK}" stroke-width="${2 * border}" stroke-linejoin="round"`
  const framed = (more) => `<g transform="${at}">${p(frame, more ? BLACK : WHITE, more ? ` stroke="${BLACK}" stroke-width="${n(2 * border / 11.61682669)}"` : '')}</g>`
  // Tan foothills between the mountains and the small trees, inside the sky's ellipse.
  const foothills = 'M30 69.6C36 68.4 41 67.9 46 68.4C51 68.9 55 70 59 69.6C64 69.1 67 67.4 71 67.7C76 68 80 69 88 69.8V74.1H30Z'
  const box = [cx - rx - border - 40, cy - ry - depth - border - 4, 2 * (rx + border + 40), 2 * ry + depth + 2 * border + 8]
  return svg({ box, title: 'Forest Service / British Columbia — tree oval · Compliance & Enforcement', desc: 'The Forest Service tree oval under a ribbon reading Compliance & Enforcement, in the threads of the sewn patch. A reconstruction on the Forest Oval drawing.' },
    `<defs><clipPath id="ce-sky"><path d="${sky}"/></clipPath><clipPath id="ce-trees"><rect x="0" y="0" width="120" height="${n(own(540, 1))}"/></clipPath><clipPath id="ce-shrubs"><rect x="0" y="${n(own(540, 1))}" width="120" height="60"/></clipPath></defs>`,
    part('edge', p(ribbon, BLACK, outlined), framed(true)),
    part('field', p(ribbon, WHITE), framed(false)),
    `<g data-component="scene" transform="${at}">`,
    p(sky, BLACK, ` stroke="${BLACK}" stroke-width="3.4"`), p(sky, WHITE, ` stroke="${WHITE}" stroke-width="1.5"`), p(sky, thread.sky),
    p(mountains, thread.mountains), `<g clip-path="url(#ce-sky)">${p(foothills, thread.hills)}</g>`,
    p(shrubs, thread.trees), `<g clip-path="url(#ce-shrubs)">${p(tree, thread.trees)}</g>`, p(trunk, thread.trunk),
    `<g clip-path="url(#ce-trees)">${p(tree, thread.trees)}</g>`, gaps.map((d) => p(d, thread.sky)), '</g>',
    separators, lettering,
    along(f, words, { points: arcOf(25, 57), capHeight: 45, fill: BLACK, tracking: spaced(f, words, 45, 700) }))
}

// ------------------------------------------------------------------ the brown ministry set

const BROWN = '#40312e'
const CREAM = '#ead9ae'
const recolour = (text, from, to) => from.reduce((out, colour, i) => out.replaceAll(colour, to[i]), text)

/** The letters of the ministry shields' own footer face, read back from the shields that spell them. */
function shieldFace () {
  const glyphs = {}
  for (const id of ['S49-O02', 'S30-O03', 'S25-O05']) {
    for (const [, words, body] of libraryDrawing(id).matchAll(/<g data-caption="([^"]*)">(.*?)<\/g>/gs)) {
      const letters = [...words.replaceAll(' ', '')]
      const drawn = [...body.matchAll(/<path d="([^"]*)"[^>]*scale\((\S+) \S+\) translate\((-[\d.]+)/g)]
      if (words !== 'BRITISH COLUMBIA') drawn.forEach(([, d, , half], i) => { glyphs[letters[i]] ??= { d, adv: -2 * half } })
    }
  }
  return { font: 'the ministry shields’ footer face', capHeight: 718, space: 228, glyphs }
}

function forestsAndLandsShield () {
  const base = recolour(libraryDrawing('S25-O05'), ['#242130', '#f1eef0'], [BROWN, CREAM])
  const f = shieldFace()
  const start = base.indexOf('<g data-caption="MINISTRY OF">')
  const cap = 0.00724234 * 718
  const lines = [...base.matchAll(/<g data-caption="(MINISTRY OF|ENVIRONMENT|AND PARKS)"><path[^>]*?translate\((\S+) (\S+?)\)/g)].map((m) => +m[3])
  if (lines.length !== 3) throw new Error('the shield’s footer has moved')
  const body = base.slice(base.indexOf('</desc>') + 7, start)
  const [, w, h] = base.match(/viewBox="0 0 (\S+) (\S+)"/)
  return svg({ box: [0, 0, +w, +h], title: 'British Columbia / Ministry of Forests and Lands — brown crest shield', desc: 'The provincial ministry shield in cream on brown, with the crest over three lines of lettering. A reconstruction on the shared ministry shield.' },
    body, ['MINISTRY OF', 'FORESTS', 'AND LANDS'].map((words, i) => line(f, words, { x: 50, y: lines[i], capHeight: cap, fill: CREAM, tracking: 0.45, wordSpace: 1.9 })), '</g></g>')
}

function forestServiceRocker () {
  const base = recolour(libraryDrawing('S49-O01'), ['#171719', '#e7e0c7'], [BROWN, CREAM])
  const body = base.slice(base.indexOf('<g data-component="canonical-source-instance"'), base.indexOf('<g data-caption='))
  const f = face('roboto-condensed-bold')
  // The Fire Control lettering's circle: its baseline runs from (17.7, 15.4) through (50, 10.9).
  return svg({ box: [0, 0, 384, 139], title: 'Forest Service — detached rocker', desc: 'A brown rocker with a cream edge, worn above the ministry shield. A reconstruction on the shared rocker.' },
    body, arc(f, 'FOREST SERVICE', { cx: 50, cy: 131, radius: 120.1, capHeight: 7.2, fill: CREAM, tracking: spaced(f, 'FOREST SERVICE', 7.2, 71, { wordSpace: 2.4 }), wordSpace: 2.4 }), '</g></g>')
}

function forestsAndLandsTab () {
  const f = face('heros-bold')
  const cut = 'M8 0H92Q100 0 100 8V16Q100 24 92 24H8Q0 24 0 16V8Q0 0 8 0Z'
  return svg({ box: [-1, -1, 102, 26], title: 'Forests and Lands — chest tab', desc: 'A narrow brown tab with a cream edge, worn on the chest with the ministry shield.' },
    bordered('M8 1.4H92Q98.600 1.400 98.600 8V16Q98.600 22.600 92 22.600H8Q1.400 22.600 1.400 16V8Q1.400 1.400 8 1.400Z', { border: 1.4, edge: CREAM, field: BROWN }).slice(1),
    line(f, 'FORESTS AND LANDS', { x: 50, y: 14.6, capHeight: 5.6, fill: CREAM, tracking: spaced(f, 'FORESTS AND LANDS', 5.6, 74) })).replace('<g data-component="field">', `<g data-component="edge">${p(cut, CREAM)}</g><g data-component="field">`)
}

// ------------------------------------------------------------------ BC Wildfire Service

function wildfireService () {
  const { shapes, sun } = ONE_OFF_MARKS['bc-wildfire-service']
  const d = Object.fromEntries(shapes.map((shape) => [shape.role, shape.d]))
  const scale = 1.46
  const place = (path, x, y, k = scale) => svgpath(path).scale(k).translate(x, y).round(2).toString()
  const boxOf = (path) => { let b = [1e9, 1e9, -1e9, -1e9]; svgpath(path).abs().unarc().unshort().iterate((s, i, x, y) => { for (const [px, py] of s[0] === 'V' ? [[x, s[1]]] : s[0] === 'H' ? [[s[1], y]] : Array.from({ length: (s.length - 1) / 2 }, (_, k) => [s[2 * k + 1], s[2 * k + 2]])) { b = [Math.min(b[0], px), Math.min(b[1], py), Math.max(b[2], px), Math.max(b[3], py)] } }); return b }
  // The name is two ranged lines beside the sun on the signature; here each is centred.
  const letters = svgpath(d.accent + d.name).abs().toString().split(/(?=M)/).map((letter) => ({ letter, box: boxOf(letter) }))
  const [top, bottom] = [Math.min(...letters.map(({ box }) => box[1])), Math.max(...letters.map(({ box }) => box[3]))]
  const row = (lower) => letters.filter(({ box }) => ((box[1] + box[3]) / 2 > (top + bottom) / 2) === lower).map(({ letter }) => letter).join('')
  const centred = (path, y, k) => { const b = boxOf(path); return place(path, 43 - k * (b[0] + b[2]) / 2, y - k * b[3], k) }
  const size = 64 / (([x0, , x1]) => x1 - x0)(boxOf(row(false)))
  const WHITE = '#e9e9ec'
  const GOLD = '#efab2c'
  const left = 43 - scale * sun.cx
  const cut = 'M0 106V30C0 22 4 15 11 10C20 3.500 31 0 43 0C55 0 66 3.500 75 10C82 15 86 22 86 30V106Z'
  return svg({ box: [-1, -1, 88, 108], title: 'British Columbia / BC Wildfire Service — black shoulder patch', desc: 'The province’s sun and mountains over British Columbia, a gold rule and BC Wildfire Service, on a black patch with an arched top. The marks are the service’s own signature.' },
    part('edge', p(cut, '#0d0d12')), part('field', p('M3 103V30.500C3 23.500 6.500 17 13 12.300C21.500 6.200 32 3 43 3C54 3 64.500 6.200 73 12.300C79.500 17 83 23.500 83 30.500V103Z', '#1d1c25')),
    part('sun', p(place(d.core, left, 9), WHITE), p(place(d.sun, left, 9), GOLD), p(place(d.mountains, left, 9), '#2c66b8')),
    part('wordmark', p(centred(d.wordmark, 70, 1.5), WHITE)),
    part('rule', p('M11 72.600H75V74.100H11Z', GOLD)),
    `<g data-caption="BC WILDFIRE SERVICE">${p(centred(row(false), 86, size), WHITE)}${p(centred(row(true), 98.5, size), WHITE)}</g>`)
}

/** A conifer standing on y, `h` tall and `w` wide, its boughs in steps. */
function conifer (x, y, w, h, steps = 6) {
  const side = Array.from({ length: steps }, (_, i) => {
    const t = (i + 1) / steps
    return [[w / 2 * t ** 0.85, h * (1 - t * 0.98)], [w / 2 * t ** 0.85 * 0.62, h * (1 - t * 0.98) + h * 0.018]]
  }).flat()
  return polygon([[x, y - h], ...side.map(([dx, up]) => [x + dx, y - up]), ...side.reverse().map(([dx, up]) => [x - dx, y - up])])
}

function princeGeorgeFireCentre () {
  const EDGE = '#1e4a42'
  const TEAL = '#0f8272'
  const TREES = '#122521'
  const SAND = '#dcc8a0'
  const dome = 'M8 49V40C8 18 24 3 46 3C68 3 84 18 84 40V49Z'
  const base = 'M11 71H81V84Q81 85.500 79.500 86.400L48.500 102.600Q46 103.900 43.500 102.600L12.500 86.400Q11 85.500 11 84Z'
  const banner = 'M4.500 47H87.500Q91 47 91 50.500V69.500Q91 73 87.500 73H4.500Q1 73 1 69.500V50.500Q1 47 4.500 47Z'
  const upper = fontFace('poppins-700', 'PRINCE GEORGE FIRE CENTER')
  const script = fontFace('damion-400', 'BCWildfre')
  const cloud = (x, y, k) => p(svgpath('M0 0C1 -2 3 -2.500 4 -2C4.500 -4.500 8 -5 9 -2.500C10.500 -2.800 11.500 -1.500 11.500 0Z').scale(k).translate(x, y).round(2).toString(), '#dfe3e2')
  return svg({ box: [0, 2, 92, 102.5], title: 'Prince George Fire Center / BC Wildfire — campfire badge', desc: 'A campfire in front of black spruce under a green sky, with a sand banner across the middle.' },
    part('edge', p(dome, EDGE), p(base, EDGE)),
    part('field', p('M11.500 50V40C11.500 20 26 6.500 46 6.500C66 6.500 80.500 20 80.500 40V50Z', TEAL), p('M14.500 70H77.500V83.200L46 99.800L14.500 83.200Z', TEAL), p('M19 70H73V80.500L46 94.700L19 80.500Z', EDGE)),
    part('clouds', cloud(16, 27, 0.95), cloud(60, 18, 0.8), cloud(65.5, 34, 1)),
    part('trees', p(['M11.500 48V41C18 36 26 34 32 34H60C66 34 74 36 80.500 41V48Z', conifer(46, 48, 27, 35.500, 9), conifer(31.500, 48, 18, 24, 7), conifer(60.500, 48, 18, 24, 7), conifer(20, 48, 13, 17, 5), conifer(72.500, 48, 13, 15, 5)].join(''), TREES)),
    part('fires', p('M13.500 47C12 43 14 40 17 38C16.500 41 19 43 18 47ZM76 47C75.500 44.500 76.500 42.500 78 41.500C78 43.500 79.500 44.500 79 47Z', '#eeb021')),
    part('campfire', p('M44.500 47.500C38 47.500 37.500 41.500 41 38.800C43.500 37 44.500 35.500 45 33.500C47.500 36 47.300 38 48.600 40C51.500 43.500 50 47.500 44.500 47.500Z', '#f0b020'), p('M44.600 47.500C41.800 47.300 41.800 44.800 44.200 43.300C46.500 43.900 47.400 46.500 44.600 47.500Z', '#fbf3d6')),
    part('banner', p(banner, EDGE), p('M4.800 50H87.200Q88 50 88 50.800V69.200Q88 70 87.200 70H4.800Q4 70 4 69.200V50.800Q4 50 4.800 50Z', SAND)),
    line(upper, 'PRINCE GEORGE', { x: 46, y: 59.2, capHeight: 7.4, fill: EDGE, tracking: spaced(upper, 'PRINCE GEORGE', 7.4, 78) }),
    line(upper, 'FIRE CENTER', { x: 46, y: 68.3, capHeight: 6.6, fill: EDGE, tracking: spaced(upper, 'FIRE CENTER', 6.6, 56) }),
    line(script, 'BC Wildfire', { x: 46, y: 82.5, capHeight: 7.4, fill: SAND, tracking: spaced(script, 'BC Wildfire', 7.4, 50) }),
    part('rule', p('M27 85.200H66V86.200H27Z', SAND)))
}

// ------------------------------------------------------------------ BC Rail Police

function railPolice () {
  const NAVY = '#1b2a66'
  const shape = { shape: 'semicircle', cx: 0, cy: -2.5, r: 45.5 }
  const kit = { p: (d, fill) => p(d, fill), metal: 'none' }
  const f = fontFace('jost-700', 'POLICE')
  const cap = 17
  const stretch = 0.86
  return svg({ box: [-49, -51.5, 98, 52.5], title: 'BC Rail / Police — white arch', desc: 'The railway’s red and blue name over POLICE on a white half-round with a navy edge. The name is the one drawn for the railway’s pins.' },
    part('edge', p(outlinePath(shape), '#141c33', ' stroke="#141c33" stroke-width="5" stroke-linejoin="round"')), part('field', p(outlinePath(shape), '#f4f1ea')),
    part('railway', railName(kit, { x: -25.8, y: -37.2, sx: 0.2085, sy: 0.196, lean: 9, red: '#c22a2c', blue: NAVY })),
    line(f, 'POLICE', { x: 0, y: -7, capHeight: cap, fill: NAVY, stretch, tracking: spaced(f, 'POLICE', cap, 72 / stretch) }))
}

// ------------------------------------------------------------------ the wildlife clubs

function omineca () {
  const RED = '#e2231a'
  const YELLOW = '#f4c21d'
  const WHITE = '#f3efe2'
  const f = face('heros-bold')
  const span = (words, cap, radius, half) => {
    const ends = (f.glyphs[words[0]].adv + f.glyphs[words.at(-1)].adv) / 2 * cap / f.capHeight
    return spaced(f, words, cap, 2 * half * Math.PI / 180 * radius + ends)
  }
  return svg({ box: [-51, -51, 102, 102], title: 'Omineca Wildlife Patrol — red roundel', desc: 'OMINECA over the top, WILDLIFE underneath and PATROL in yellow across the middle of a red roundel with a yellow edge.' },
    part('edge', p(ellipse(0, 0, 50), YELLOW)), part('field', p(ellipse(0, 0, 45.6), RED)),
    arc(f, 'OMINECA', { cx: 0, cy: 0, radius: 28.5, capHeight: 10.8, fill: WHITE, tracking: span('OMINECA', 10.8, 28.5, 60) }),
    line(f, 'PATROL', { x: 0, y: 7.6, capHeight: 15.6, fill: YELLOW, stretch: 0.86, tracking: spaced(f, 'PATROL', 15.6, 77 / 0.86) }),
    arc(f, 'WILDLIFE', { cx: 0, cy: 0, radius: 39.8, capHeight: 10.8, fill: WHITE, side: 'bottom', tracking: span('WILDLIFE', 10.8, 39.8, 52) }))
}

function spruceCity () {
  const BLACK = '#17171d'
  const GREEN = '#35a94a'
  const CREAM_WHITE = '#f3ead0'
  const half = 'C7 -52 14 -49 21 -49C30 -49 36 -54 41 -59L50 -49C46 -40 44.500 -32 45 -22C46 -10 51 2 51 16C51 32 42 43 29 45.500C25 46.200 21 46.500 18.500 49C12 48 5 51 0 57'
  const back = svgpath(`M0 -56${half}`).abs().toString()
  // The left side is the right one mirrored and read back up.
  const mirror = 'C-5 51 -12 48 -18.500 49C-21 46.500 -25 46.200 -29 45.500C-42 43 -51 32 -51 16C-51 2 -46 -10 -45 -22C-44.500 -32 -46 -40 -50 -49L-41 -59C-36 -54 -30 -49 -21 -49C-14 -49 -7 -52 0 -56Z'
  const shield = back + mirror
  const f = face('roboto-condensed-bold')
  const stroke = (colour, w) => ` stroke="${colour}" stroke-width="${w}" stroke-linejoin="round"`
  const span = (words, cap, radius, deg) => spaced(f, words, cap, 2 * deg * Math.PI / 180 * radius, { wordSpace: 1.3 })
  return svg({ box: [-58, -67, 116, 132], title: 'Spruce City Wildlife Association — ram shield', desc: 'A bighorn ram’s head inside a cream ring reading Spruce City Wildlife Association, on a green shield edged in cream and black.' },
    part('edge', p(shield, BLACK, stroke(BLACK, 12))), part('line', p(shield, CREAM_WHITE, stroke(CREAM_WHITE, 4))), part('field', p(shield, GREEN)),
    part('ring', p(ellipse(0, 0, 42), CREAM_WHITE), p(ellipse(0, 0, 29.6), GREEN)),
    part('ram', ram({ black: BLACK, light: CREAM_WHITE })),
    arc(f, 'SPRUCE CITY WILDLIFE', { cx: 0, cy: 0, radius: 32.1, capHeight: 7.4, fill: BLACK, wordSpace: 1.3, tracking: span('SPRUCE CITY WILDLIFE', 7.4, 32.1, 96) }),
    arc(f, 'ASSOCIATION', { cx: 0, cy: 0, radius: 39.5, capHeight: 7.4, fill: BLACK, side: 'bottom', tracking: span('ASSOCIATION', 7.4, 39.5, 51) }))
}

// ------------------------------------------------------------------ records

const RECONSTRUCTION = 'A reconstruction, not the maker’s artwork.'
const LETTERS = 'The lettering is a close match and not the embroiderer’s own alphabet, and the colours are approximate.'
const cloth = { quality: 'Vector reconstruction', collection: 'patches', medium: 'Cloth patch' }

const to = {
  forestService: { label: 'BC Forest Service identity', to: { view: 'gallery', logos: 'collected-sub-bc-forest-service' } },
  shield: { label: 'Ministry of Forests and Lands shield', to: { view: 'patches', patch: 'FS-forests-lands-shield' } },
  rocker: { label: 'Forest Service rocker', to: { view: 'patches', patch: 'FS-forest-service-rocker' } },
  tab: { label: 'Forests and Lands chest tab', to: { view: 'patches', patch: 'FS-forests-lands-tab' } },
  ministry: { label: 'The ministry in 1987', to: { view: 'government', year: 1987, node: 'ministry-of-forests-and-lands-1986' } },
  wildfire: { label: 'BC Wildfire Service identity', to: { view: 'gallery', logos: 'bc-mark', mark: 'bc-wildfire-service' } },
  princeGeorge: { label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } },
  pin: (label, pin) => ({ label, to: { view: 'pins', pin } }),
  patch: (label, patch) => ({ label, to: { view: 'patches', patch } })
}

/** `about` and `links` are what the patch's page says and leads to. */
const PATCHES = [
  {
    org: 'bc-forest-service', id: 'FO-compliance-enforcement', draw: complianceAndEnforcement,
    label: 'Forest Service / British Columbia — tree oval · Compliance & Enforcement',
    group: 'forest-service-oval', variant: 'Compliance & Enforcement', family: 'forest-tree-compliance-enforcement', affiliation: 'Forestry',
    about: 'Compliance and Enforcement officers checked that logging, road building and camping followed the province’s forest laws. Their ribbon sits on the Forest Service oval, and the tan hills above the lake belong to this patch alone.',
    links: [to.forestService, to.pin('Fire Warden pin', 'bc-forest-service-fire-warden')],
    limitations: `${RECONSTRUCTION} The frame, tree, mountains and oval lettering are the Forest Oval drawing’s, in this patch’s threads; the tan foothills are drawn for it. ${LETTERS}`
  },
  {
    org: 'bc-forest-service', id: 'FS-forests-lands-shield', draw: forestsAndLandsShield,
    label: 'British Columbia / Ministry of Forests and Lands — brown crest shield',
    family: 'forest-service-shield', template: 'provincial-ministry-shield', affiliation: 'Forestry',
    about: 'The ministry was called Forests and Lands for less than two years, from August 1986 to July 1988. Its shield follows the pattern every ministry shared, in the Forest Service’s brown and cream.',
    links: [to.rocker, to.tab, to.ministry, to.forestService],
    limitations: `${RECONSTRUCTION} The shield, crest and letters are the ones shared by the ministry shields; the sewn patch’s lettering is lighter and its crest is worked in outline. The colours are approximate.`
  },
  {
    org: 'bc-forest-service', id: 'FS-forest-service-rocker', draw: forestServiceRocker, medium: 'Cloth rocker',
    label: 'Forest Service — detached rocker', family: 'forest-service-rocker', affiliation: 'Forestry',
    about: 'A rocker is the curved strip that sits above a shoulder patch. This one kept the Forest Service’s name on the sleeve, over the Ministry of Forests and Lands shield.',
    links: [to.shield, to.tab, to.patch('Fire Control rocker', 'S49-O01'), to.forestService],
    limitations: `${RECONSTRUCTION} The rocker’s shape is the Fire Control rocker’s. ${LETTERS}`
  },
  {
    org: 'bc-forest-service', id: 'FS-forests-lands-tab', draw: forestsAndLandsTab, medium: 'Cloth rocker',
    label: 'Forests and Lands — chest tab', family: 'forests-lands-tab', affiliation: 'Forestry',
    about: 'The short form of the ministry’s name, made for the chest of a field jacket to go with the shield and rocker on its sleeves.',
    links: [to.shield, to.rocker, to.ministry],
    limitations: `${RECONSTRUCTION} ${LETTERS}`
  },
  {
    org: 'bc-wildfire-service', id: 'BCWS-shoulder', draw: wildfireService,
    label: 'British Columbia / BC Wildfire Service — black shoulder patch', family: 'bc-wildfire-shoulder', affiliation: 'Forestry',
    about: 'The province’s sun and mountains stand over the service’s name, with a gold rule between the government and its wildfire crews. Black cloth lets the sun do the work.',
    links: [to.wildfire, to.patch('Wildfire Management oval', 'FO-wildfire-management'), to.pin('Kamloops Fire Centre pin', 'kamloops-fire-centre')],
    limitations: `${RECONSTRUCTION} The sun, mountains and lettering are the service’s own signature, stacked as the patch has them. The colours are approximate.`
  },
  {
    org: 'bc-wildfire-service', id: 'BCWS-prince-george-campfire', draw: princeGeorgeFireCentre,
    label: 'Prince George Fire Center / BC Wildfire — campfire badge', family: 'bc-wildfire-campfire', affiliation: 'Forestry',
    about: 'Black spruce, a green sky and one bright campfire, with two more glowing at the edge of the trees. Prince George is home to one of the province’s fire centres.',
    links: [to.wildfire, to.princeGeorge, to.pin('Kamloops Fire Centre pin', 'kamloops-fire-centre')],
    limitations: `${RECONSTRUCTION} It carries none of the service’s official marks and spells the centre’s name “Center”, so it may not have been issued by the service. ${LETTERS}`
  },
  {
    org: 'bc-rail', id: 'BCR-police-arch', draw: railPolice,
    label: 'BC Rail / Police — white arch', family: 'bc-rail-police-arch', affiliation: 'Other',
    about: 'BC Rail had police of its own. Their shoulder patch puts the railway’s red and blue name on its line of track, with POLICE in capitals that fill the rest of the arch.',
    links: [{ label: 'BC Rail identity', to: { view: 'gallery', logos: 'collected-bc-railway-company' } }, to.pin('BC Rail Police pin', 'bc-rail-police-arch'), to.pin('BC Rail Police shield pin', 'bc-rail-police-shield')],
    limitations: `${RECONSTRUCTION} The shape is the standard semicircle, a little plainer at the corners than the sewn patch. ${LETTERS}`
  },
  {
    org: 'spruce-city-wildlife', id: 'SCWA-ram-shield', draw: spruceCity,
    label: 'Spruce City Wildlife Association — ram shield', family: 'spruce-city-wildlife-shield', affiliation: 'Other',
    about: 'Spruce City is Prince George, and this is its wildlife club, founded in 1970. A bighorn ram looks out from the middle of the shield. The club also runs a salmon hatchery on the Nechako River.',
    links: [to.patch('Omineca Wildlife Patrol patch', 'SCWA-omineca-patrol'), to.princeGeorge],
    limitations: `${RECONSTRUCTION} The ram’s head is simplified. ${LETTERS}`
  },
  {
    org: 'spruce-city-wildlife', id: 'SCWA-omineca-patrol', draw: omineca,
    label: 'Omineca Wildlife Patrol — red roundel', family: 'omineca-wildlife-patrol', affiliation: 'Other',
    about: 'The Omineca is the country north and west of Prince George. The Spruce City Wildlife Association held auctions in 1997 to support this patrol.',
    links: [to.patch('Spruce City Wildlife Association patch', 'SCWA-ram-shield'), to.princeGeorge],
    limitations: `${RECONSTRUCTION} ${LETTERS}`
  }
]

const NEW_ORGS = [
  { id: 'bc-wildfire-service', name: 'BC Wildfire Service', sector: 'forests', description: 'The province’s wildfire crews under their own name, once the fire-control side of the Forest Service.' },
  { id: 'bc-rail', name: 'BC Rail', sector: 'crown', description: 'The provincial railway’s own police, who looked after its trains, yards and line.' },
  { id: 'spruce-city-wildlife', name: 'Spruce City Wildlife Association', sector: 'community', description: 'A Prince George conservation club founded in 1970, and the Omineca Wildlife Patrol it raised money for.' }
]

export const drawings = () => Object.fromEntries(PATCHES.map(({ id, draw }) => [id, draw()]))

const made = drawings()
const orgs = {}
for (const { org, draw, template, ...record } of PATCHES) (orgs[org] ??= []).push({ ...cloth, ...record, sourceUrl: null, sightings: [], merged: [] })
saveAdditions(made, {
  orgs,
  newOrgs: NEW_ORGS,
  joins: { 'forest-service-oval': PATCHES.filter((patch) => patch.group === 'forest-service-oval').map(({ id, variant }) => ({ id, name: variant })) },
  families: { 'provincial-ministry-shield': ['FS-forests-lands-shield'] }
})
for (const [id, drawing] of Object.entries(made)) {
  const png = new Resvg(drawing, { fitTo: { mode: 'width', value: 440 } }).render().asPng()
  execFileSync('python3', ['-c', 'import sys,io;from PIL import Image;Image.open(io.BytesIO(sys.stdin.buffer.read())).save(sys.argv[1],quality=90,method=6)', join(ADDITIONS, `${id}.webp`)], { input: png })
  console.log(`${id}: ${Buffer.byteLength(drawing)} bytes`)
}
