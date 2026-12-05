#!/usr/bin/env node
// BC Ferries cloth patches, drawn in PofBC:
//
//   node artwork/patches/bc-ferries/build.mjs   (then python3 artwork/patches/bc-ferries/measure.py)
//
// - S56-O37, British Columbia / Ferries: redrawn over the library's drawing (an override,
//   src/patches/overrides). Its collector-board crop is 72 × 33 pixels and shows a low arch (about
//   2.4 : 1), black-edged with a gold keyline; BRITISH COLUMBIA runs over about ±72° on a circle and
//   FERRIES is one line raised well above the base, as the 2026-11-08 review asked.
// - BCF-corporation-arch, British Columbia / Ferry / Corporation, gold arch: the same construction,
//   from a supplied photograph of the patch (source/patch-pile.jpg).
// - BCF-dogwood-roundel and BCF-dogwood-roundel-dark: the green roundel, BRITISH COLUMBIA ·
//   FERRY CORPORATION · around a white dogwood, from supplied photographs (source/dogwood-round-
//   jacket.jpg, source/dogwood-round-dark.png). The flower is the corporation's own geometric dogwood,
//   the outline cut out of the flag in its 2000/01 annual report (public/identity-archival-reports/
//   bcf-2001-dogwood-lockup-white.svg, gallery mark bcf-2001-dogwood-lockup-white).
//
// Construction follows Patcher's composed semicircles (vendor/patcher/library/supplied/
// bc-parks-semicircles/compose.mjs): the field the edge inset by the border width, the lettering on
// curves concentric with the edge and on straight baselines. The roundels are circles; the arches are
// fuller in the shoulders than a semicircle, as the photographed patches are (a superellipse).
// Letters are Patcher's outlined Poppins SemiBold (vendor/patcher/library/supplied/lettering), a
// geometric stand-in: the embroidered alphabet is not identified. Every measurement below is in
// the drawing's units: R = 48 (the arches' half-width), 50 for the roundel.

import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { along, arc, face, line, width } from '../../../vendor/patcher/library/supplied/lettering/lettering.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '../../..')
const OVERRIDES = join(ROOT, 'src/patches/overrides')
const ADDITIONS = join(ROOT, 'src/patches/additions')
const POPPINS = face('poppins-semibold')
const n = (v) => (Math.abs(v) < 5e-6 ? '0' : Number(v.toFixed(4)).toString())
/** How much heavier than the font the embroidered letters are, in drawing units. */
const HEAVY = 0.45

/** Tracking that puts the first and last letters' centres `half` degrees either side of the middle. */
function arcTracking (text, capHeight, radius, half) {
  const letters = text.replace(/ /g, '')
  const s = capHeight / POPPINS.capHeight
  const ends = (POPPINS.glyphs[letters[0]].adv + POPPINS.glyphs[letters.at(-1)].adv) * s / 2
  const want = (2 * half * Math.PI / 180) * radius + ends
  const natural = width(POPPINS, text, capHeight)
  return (want - natural) / (letters.length - 1)
}

/** Tracking that makes a straight line `length` wide. */
const lineTracking = (text, capHeight, length) =>
  (length - width(POPPINS, text, capHeight)) / (text.replace(/ /g, '').length - 1)

/**
 * Embroidered letters come out heavier than the font: each letter gets an outline of its own colour,
 * `extra` drawing units wide (half of it outside the letter), in its own font units.
 */
const heavy = (markup, extra) => markup.replace(/<path d="([^"]*)" fill="([^"]*)" transform="([^"]*scale\(([-\d.]+) ([-\d.]+)\)[^"]*)"\/>/g,
  (_, d, fill, transform, sx, sy) => `<path d="${d}" fill="${fill}" stroke="${fill}" stroke-width="${n(extra / Math.abs(Number(sy)))}" stroke-linejoin="round" transform="${transform}"/>`)

// ------------------------------------------------------------------ the gold arches

const ARCH_R = 48
const ARCH_SCALE = 5

/**
 * The arch's outline: not a semicircle but a superellipse, |x/a|^P + |y/b|^P = 1 over the base, its
 * shoulders fuller than a circle's (measured on the registered Ferry Corporation photograph: 47.5 at
 * the top, 48 at the sides, 51.7 at 45°, so P = 2.55). Half-width a, height b. Points from the left
 * end of the base, over the top, to the right; `from` leaves that much off each end of the base.
 */
const P = 2.55
function superArch (a, b, from = 0, p = P) {
  // Parameter t from π (left) to 0 (right); y = −b·sin(t)^(2/P), x = a·sgn(cos t)·|cos t|^(2/P).
  const pts = []
  const t0 = from > 0 ? Math.asin(Math.min(1, (from / b) ** (p / 2))) : 0
  for (let i = 0; i <= 240; i++) {
    const t = Math.PI - t0 - (i / 240) * (Math.PI - 2 * t0)
    const c = Math.cos(t)
    pts.push([a * Math.sign(c) * Math.abs(c) ** (2 / p), -b * Math.sin(t) ** (2 / p)])
  }
  return pts
}

/** The outline of an arch `height` tall inset by `inset`, its base corners rounded by `round`. */
function archPath (height, inset, round) {
  const base = -inset
  const pts = superArch(ARCH_R - inset, height - 2 * inset, round).map(([x, y]) => [x, y + base])
  const [lx] = pts[0]
  const [rx] = pts.at(-1)
  return `M${n(lx + round)} ${n(base)} Q${n(lx)} ${n(base)} ${n(lx)} ${n(base - round)} ` +
    pts.map(([x, y]) => `L${n(x)} ${n(y)}`).join(' ') +
    ` Q${n(rx)} ${n(base)} ${n(rx - round)} ${n(base)} Z`
}

/** Distance along a polyline to each point. */
const runLengths = (pts) => pts.reduce((acc, p, i) => [...acc, i ? acc[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0], [])

/**
 * An arch patch. `height` is the arch's height (its half-width is R = 48 throughout). The upper
 * wording follows a curve through its letters' baseline: the outline's own shape (`upper.curve`
 * 'outline', its baseline `middle − cap/2` out at the top and as far in from the outline at the sides)
 * or an ellipse about the base's middle ('ellipse', its letters' middles `middle` out at the top and
 * `side` out along the base); its end letters' centres ±`half` degrees from the top.
 * A `keyline` is a thin line of thread just inside the border.
 */
function arch ({ id, title, desc, colours, border, corner, height = ARCH_R, keyline, upper, lines }) {
  const baseR = upper.middle - upper.cap / 2
  const inset = height - baseR
  const path = upper.curve === 'ellipse' ? superArch(upper.side - upper.cap / 2, baseR, 0, 2) : superArch(ARCH_R - inset, height - inset)
  const lengths = runLengths(path)
  const at = (deg) => {
    const want = (deg * Math.PI) / 180
    let best = 0
    path.forEach(([x, y], i) => { if (Math.abs(Math.atan2(x, -y) - want) < Math.abs(Math.atan2(path[best][0], -path[best][1]) - want)) best = i })
    return lengths[best]
  }
  const span = at(upper.half) - at(-upper.half)
  const letters = upper.text.replace(/ /g, '')
  const s = upper.cap / POPPINS.capHeight
  const ends = (POPPINS.glyphs[letters[0]].adv + POPPINS.glyphs[letters.at(-1)].adv) * s / 2
  const tracking = (span + ends - width(POPPINS, upper.text, upper.cap)) / (letters.length - 1)
  const H = Math.ceil(height)
  const body =
    `<path data-component="edge" d="${archPath(height, 0, corner)}" fill="${colours.border}"/>` +
    (keyline ? `<path data-component="keyline" d="${archPath(height, border, Math.max(corner - border, 0.5))}" fill="${colours.thread}"/>` : '') +
    `<path data-component="field" d="${archPath(height, border + (keyline ?? 0), Math.max(corner - border - (keyline ?? 0), 0.5))}" fill="${colours.field}"/>` +
    heavy(along(POPPINS, upper.text, { points: path, capHeight: upper.cap, fill: colours.thread, tracking, centre: (at(upper.half) + at(-upper.half)) / 2 }), HEAVY) +
    lines.map(({ text, cap, width: w, baseline }) =>
      heavy(line(POPPINS, text, { x: 0, y: -baseline, capHeight: cap, fill: colours.thread, tracking: lineTracking(text, cap, w) }), HEAVY)).join('')
  return {
    id,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${2 * ARCH_R * ARCH_SCALE} ${H * ARCH_SCALE}" role="img">` +
      `<title>${title}</title><desc>${desc}</desc>` +
      `<g transform="translate(${ARCH_R * ARCH_SCALE} ${H * ARCH_SCALE}) scale(${ARCH_SCALE})" data-construction="superellipse arch ${2 * ARCH_R}×${height} P=${P}">${body}</g></svg>`
  }
}

const ARCH_DESC = 'Constructed geometry: an arch fuller in the shoulders than a semicircle (a superellipse, as the photographed patch is) with rounded base corners, its field the edge inset by the border width, the upper wording following the outline and the lower on straight baselines. Lettering is outlined Poppins SemiBold, a geometric stand-in for the embroidered alphabet, sized and spaced to the photograph.'

const ferries = arch({
  id: 'S56-O37',
  title: 'British Columbia / Ferries — black arch',
  desc: ARCH_DESC.replace('Constructed geometry: an arch', 'Constructed geometry: a low arch').replace('the upper wording following the outline', 'a gold keyline inside the black edge, the upper wording on an ellipse') + ' The collector-board photograph is 72 × 33 pixels: the shape, the keyline and the places of the words are read from it; the letterforms are not.',
  // The crop (registered in measure.py, 0.68 px to the unit) shows a low arch, about 96 wide and 40
  // tall (round patches on the same board come out round, so the board photograph is not squashed),
  // a black merrowed edge with a thin gold keyline inside it, and gold lettering on black twill.
  // BRITISH COLUMBIA runs round an ellipse about the base's middle, its letters' middles 33 out at
  // the top and 38 along the base, the end letters' centres ±72° from the top, caps about 5.5; FERRIES is about 45 wide, caps
  // 6.8, its baseline 10.5 above the base. The gold is the library's: the crop is too small to sample.
  colours: { border: '#161415', field: '#282325', thread: '#c19a4f' },
  height: 40,
  border: 4.2,
  keyline: 0.8,
  corner: 4,
  upper: { text: 'BRITISH COLUMBIA', cap: 5.5, middle: 33, side: 38, half: 72, curve: 'ellipse' },
  lines: [{ text: 'FERRIES', cap: 6.8, width: 45, baseline: 10.5 }]
})

const corporation = arch({
  id: 'BCF-corporation-arch',
  title: 'British Columbia / Ferry / Corporation — gold arch',
  desc: ARCH_DESC,
  // Sampled from the photograph: gold thread and the navy twill.
  colours: { border: '#b4a023', field: '#0f1330', thread: '#b4a023' },
  border: 3,
  corner: 4,
  // Measured on the registered photograph (measure.py): letter centres at about ±58°, their
  // middles 41 out at the top, caps 6.5; FERRY 25 wide on a baseline 17.5 above the base,
  // CORPORATION 63 wide on one 7.0 above it, both with caps 6.2.
  upper: { text: 'BRITISH COLUMBIA', cap: 6.2, middle: 41, half: 58 },
  lines: [
    { text: 'FERRY', cap: 6.2, width: 25, baseline: 17.5 },
    { text: 'CORPORATION', cap: 6.2, width: 63, baseline: 7.0 }
  ]
})

// ------------------------------------------------------------------ the dogwood roundel

const ROUND_R = 50
const ROUND_SCALE = 5

/** The corporation's dogwood: the flower outline and its centre, from the 2000/01 report's flag. */
function dogwood () {
  const svg = readFileSync(join(ROOT, 'public/identity-archival-reports/bcf-2001-dogwood-lockup-white.svg'), 'utf8')
  const flag = [...svg.matchAll(/<path[^>]*d="([^"]*)"/g)].map((m) => m[1]).at(-1)
  const [, flower, dot] = flag.trim().split(/(?=M)/)
  if (!flower || !dot) throw new Error('the dogwood flag has no flower cut out of it')
  // The centre dot's middle is the flower's; the outline reaches 6.757 from it (PDF points, y up).
  const [cx, cy] = [199.827, 40.654]
  return { flower, dot, cx, cy, reach: 6.757 }
}

/** A circle about the origin as a path. */
const circlePath = (r) => `M${n(r)} 0A${n(r)} ${n(r)} 0 1 0 ${n(-r)} 0A${n(r)} ${n(r)} 0 1 0 ${n(r)} 0Z`

function roundel ({ id, title, desc, colours, ring }) {
  const D = dogwood()
  // Measured on the registered jacket photograph (measure.py), in drawing units (R = 50): merrowed
  // edge 3.5; caps 6.5; BRITISH COLUMBIA on a baseline 30.5 out, its end letters' centres ±70.5°
  // from the top; FERRY CORPORATION with its baseline 35.5 out, ±75° from the bottom; the dots
  // ±84.5° from the top, 33 out; the flower reaching 19.5.
  const border = 3.5
  const cap = 6.5
  const top = 30.5
  const bottom = 35.5
  const dotR = 33
  const k = (0.39 * ROUND_R) / D.reach
  const flowerAt = `matrix(${n(k)} 0 0 ${n(-k)} ${n(-D.cx * k)} ${n(D.cy * k)})`
  const dots = [-84.5, 84.5].map((deg) => {
    const t = (deg * Math.PI) / 180
    return `<circle cx="${n(dotR * Math.sin(t))}" cy="${n(-dotR * Math.cos(t))}" r="1.2" fill="${colours.thread}"/>`
  }).join('')
  const body =
    `<circle data-component="edge" r="${ROUND_R}" fill="${colours.border}"/>` +
    `<circle data-component="field" r="${ROUND_R - border}" fill="${colours.field}"/>` +
    // The ring is a filled band, not a stroke: the embroidery view sews fills.
    (ring ? `<path data-component="ring" fill-rule="evenodd" d="${circlePath(ring.radius + ring.width / 2)} ${circlePath(ring.radius - ring.width / 2)}" fill="${colours.ring}"/>` : '') +
    heavy(arc(POPPINS, 'BRITISH COLUMBIA', { cx: 0, cy: 0, radius: top, capHeight: cap, fill: colours.thread, tracking: arcTracking('BRITISH COLUMBIA', cap, top, 70.5) }), HEAVY) +
    heavy(arc(POPPINS, 'FERRY CORPORATION', { cx: 0, cy: 0, radius: bottom, capHeight: cap, fill: colours.thread, side: 'bottom', tracking: arcTracking('FERRY CORPORATION', cap, bottom, 75) }), HEAVY) +
    dots +
    `<g data-component="dogwood" transform="${flowerAt}">` +
    `<path d="${D.flower}" fill="${colours.petals}" stroke="${colours.outline}" stroke-width="${n(0.9 / k)}" stroke-linejoin="round"/>` +
    `<path d="${D.dot}" fill="${colours.outline}"/></g>`
  return {
    id,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${2 * ROUND_R * ROUND_SCALE} ${2 * ROUND_R * ROUND_SCALE}" role="img">` +
      `<title>${title}</title><desc>${desc}</desc>` +
      `<g transform="translate(${ROUND_R * ROUND_SCALE} ${ROUND_R * ROUND_SCALE}) scale(${ROUND_SCALE})" data-construction="circle R=${ROUND_R}">${body}</g></svg>`
  }
}

const ROUND_DESC = 'A round cloth patch: BRITISH COLUMBIA over the top and FERRY CORPORATION under the bottom, a dot between them on each side, around a white dogwood. The flower is the corporation’s own geometric dogwood, the outline cut out of the flag in its 2000/01 annual report, outlined in dark thread. Lettering is outlined Poppins SemiBold, a geometric stand-in for the embroidered alphabet.'

const green = roundel({
  id: 'BCF-dogwood-roundel',
  title: 'British Columbia · Ferry Corporation — dogwood roundel',
  desc: ROUND_DESC,
  // Sampled from the jacket photograph: green twill, darker green merrowed edge, white thread, dark
  // grey outline.
  colours: { border: '#127a50', field: '#3fae84', thread: '#f2f5f0', petals: '#f2f5f0', outline: '#313233' }
})

const dark = roundel({
  id: 'BCF-dogwood-roundel-dark',
  title: 'British Columbia · Ferry Corporation — dark green dogwood roundel',
  desc: ROUND_DESC + ' This edition is dark green with a ring around the flower, from a small screenshot.',
  // Sampled from the screenshot, lifted a little: it is small and dim.
  colours: { border: '#456a5c', field: '#24473f', thread: '#e6ebe8', petals: '#e6ebe8', outline: '#1d2322', ring: '#1b3731' },
  ring: { radius: 26, width: 1.6 }
})

// ------------------------------------------------------------------ write

const sha = (text) => createHash('sha256').update(text).digest('hex')
const hashOf = (p) => ({ sha256: sha(p.svg), bytes: Buffer.byteLength(p.svg) })
const SUPPLIED = 'The photograph was supplied to PofBC in December 2026 and is kept with the drawing’s build.'
const SOURCE = 'https://github.com/ahzs645/PofBC/blob/main/artwork/patches/bc-ferries/source/'

// S56-O37 is the library's design redrawn: its record in overrides.json carries the new drawing's
// hash and what it can and cannot show.
const overridesFile = join(OVERRIDES, 'overrides.json')
const overrides = JSON.parse(readFileSync(overridesFile, 'utf8'))
overrides[ferries.id] = {
  label: 'British Columbia / Ferries — black arch',
  quality: 'Constructed low arch, measured from the collector-board crop',
  ...hashOf(ferries),
  limitations: 'Redrawn in PofBC over the library’s semicircle, after registering the drawing to the collector-board crop (artwork/patches/bc-ferries/measure.py). The crop, 72 × 33 pixels, shows a low arch about 2.4 times as wide as it is tall (round patches on the same board come out round, so the photograph is not squashed), a black merrowed edge with a thin gold keyline inside it, BRITISH COLUMBIA round an ellipse over about ±72° and FERRIES raised well above the base. The shape, keyline and places and sizes of the words are measured from it; the letterforms are not: the lettering is outlined Poppins SemiBold, a geometric stand-in for the embroidered alphabet, and the gold is the library’s, the crop being too small to sample. Built by artwork/patches/bc-ferries/build.mjs.'
}
writeFileSync(overridesFile, JSON.stringify(overrides, null, 2) + '\n')

// The new designs, filed under BC Ferries: additions.json is what src/patches/library.js adds to the
// library. Each sighting is the supplied photograph, its registered crop in sourceCrops.json.
const ADDED = [
  {
    patch: corporation,
    label: 'British Columbia / Ferry / Corporation — gold arch',
    quality: 'Constructed arch, measured from a photograph',
    family: 'bc-ferries-gold-arch',
    sighting: 'PofBC-bcf-corporation-arch',
    photo: 'patch-pile.jpg',
    limitations: 'Drawn in PofBC from a supplied photograph of a pile of BC Ferry Corporation patches, after registering the drawing to it (artwork/patches/bc-ferries/measure.py). The arch is fuller in the shoulders than a semicircle, as the patch is; its outline, the places and sizes of the three lines and the gold-on-navy colours are measured from the photograph. The lettering is outlined Poppins SemiBold, a geometric stand-in for the embroidered alphabet, which is narrower. The merrowed edge’s stitches are not drawn. ' + SUPPLIED + ' Built by artwork/patches/bc-ferries/build.mjs.'
  },
  {
    patch: green,
    label: 'British Columbia · Ferry Corporation — dogwood roundel',
    variant: 'Green',
    quality: 'Constructed roundel, measured from a photograph; flower from the corporation’s own artwork',
    family: 'bc-ferries-dogwood-roundel',
    sighting: 'PofBC-bcf-dogwood-roundel',
    photo: 'dogwood-round-jacket.jpg',
    limitations: 'Drawn in PofBC from a supplied photograph of the patch sewn on a jacket, after registering the drawing to it (artwork/patches/bc-ferries/measure.py). The flower is the British Columbia Ferry Corporation’s own geometric dogwood, the outline cut out of the flag in its 2000/01 annual report (gallery mark bcf-2001-dogwood-lockup-white), placed and sized to the embroidered one; the embroidered flower also has dark veins on its petals and a dark centre disc, which are not drawn. The lettering is outlined Poppins SemiBold, a geometric stand-in for the embroidered alphabet. Colours are sampled from the photograph. ' + SUPPLIED + ' Built by artwork/patches/bc-ferries/build.mjs.'
  },
  {
    patch: dark,
    label: 'British Columbia · Ferry Corporation — dark green dogwood roundel',
    variant: 'Dark green',
    quality: 'Constructed roundel from a small screenshot; flower from the corporation’s own artwork',
    family: 'bc-ferries-dogwood-roundel',
    sighting: 'PofBC-bcf-dogwood-roundel-dark',
    photo: 'dogwood-round-dark.png',
    limitations: 'Drawn in PofBC on the green roundel’s construction from a supplied screenshot 230 × 209 pixels, after registering the drawing to it (artwork/patches/bc-ferries/measure.py): dark green twill, a lighter edge and a dark ring around the flower. The screenshot is too small and blurred to confirm the lettering’s exact size or spacing, or the ring’s width; they follow the green roundel. The flower is the corporation’s own geometric dogwood (gallery mark bcf-2001-dogwood-lockup-white). The lettering is outlined Poppins SemiBold, a stand-in. Colours are sampled from the screenshot and lifted. ' + SUPPLIED + ' Built by artwork/patches/bc-ferries/build.mjs.'
  }
]
const additions = {
  note: 'BC Ferries designs drawn in PofBC that are not in the Patcher library: built by artwork/patches/bc-ferries/build.mjs.',
  orgs: {
    'bc-ferries': ADDED.map(({ patch, sighting, photo, ...record }) => ({
      id: patch.id,
      ...record,
      collection: 'patches',
      medium: 'Cloth patch',
      affiliation: 'Other',
      ...hashOf(patch),
      sourceUrl: SOURCE + photo,
      sightings: [{ id: sighting, sourceUrl: SOURCE + photo }],
      merged: [],
      ...(record.variant ? { group: 'bcf-dogwood-roundel' } : {})
    }))
  },
  // The Ferry Corporation arch joins the library's family of gold-edged arches, beside S56-O37.
  families: { 'gold-arch-semicircle': [corporation.id] },
  variants: [{
    id: 'bcf-dogwood-roundel',
    label: 'British Columbia · Ferry Corporation — dogwood roundel',
    members: [{ id: green.id, name: 'Green' }, { id: dark.id, name: 'Dark green' }]
  }]
}

mkdirSync(ADDITIONS, { recursive: true })
writeFileSync(join(OVERRIDES, `${ferries.id}.svg`), ferries.svg)
for (const p of [corporation, green, dark]) writeFileSync(join(ADDITIONS, `${p.id}.svg`), p.svg)
writeFileSync(join(ADDITIONS, 'additions.json'), JSON.stringify(additions, null, 2) + '\n')
for (const p of [ferries, corporation, green, dark]) console.log(`${p.id}: ${hashOf(p).bytes} bytes`)
