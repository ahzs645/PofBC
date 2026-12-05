#!/usr/bin/env node
// BC Ferries cloth patches, drawn in PofBC:
//
//   node artwork/patches/bc-ferries/build.mjs   (then python3 artwork/patches/bc-ferries/measure.py)
//
// - S56-O37, British Columbia / Ferries: redrawn over the library's drawing (an override,
//   src/patches/overrides) from its collector-board crop, 72 × 33 pixels: black-edged with a gold
//   keyline, BRITISH COLUMBIA over about ±72° and FERRIES one line raised well above the base, as the
//   2026-11-08 review asked.
// - BCF-corporation-arch, British Columbia / Ferry / Corporation, gold arch: the same construction,
//   from a supplied photograph of the patch (source/patch-pile.jpg).
// - BCF-dogwood-roundel and BCF-dogwood-roundel-dark: the green roundel, BRITISH COLUMBIA ·
//   FERRY CORPORATION · around a white dogwood, from supplied photographs (source/dogwood-round-
//   jacket.jpg, source/dogwood-round-dark.png). The flower is the corporation's own geometric dogwood,
//   the outline cut out of the flag in its 2000/01 annual report (public/identity-archival-reports/
//   bcf-2001-dogwood-lockup-white.svg, gallery mark bcf-2001-dogwood-lockup-white).
//
// The arches are Patcher's standard semicircle (vendor/patcher/library/supplied/bc-parks-semicircles/
// compose.mjs and src/shapes.js): a true semicircle of radius 48, its field the exact inset by the
// border width, the upper wording on a concentric arc an even clearance (GAP) inside the field and the
// lower on straight baselines. The photographed patches are a little flatter (the Ferry Corporation
// arch) or much flatter (S56-O37's crop) than a semicircle; the standard shape is kept all the same,
// and the wording is placed by its measured sizes, spans and baselines. The roundels are circles.
//
// The lettering's face is chosen per patch in LETTERING, from the candidates fonts.mjs scored against
// the photographs (fonts.mjs, fonts.json). Every measurement below is in the drawing's units: R = 48
// for the arches, 50 for the roundel.

import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { arc, face, line, width } from '../../../vendor/patcher/library/supplied/lettering/lettering.mjs'
import { insetPath, outlinePath } from '../../../vendor/patcher/src/shapes.js'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '../../..')
const OVERRIDES = join(ROOT, 'src/patches/overrides')
const ADDITIONS = join(ROOT, 'src/patches/additions')
const n = (v) => (Math.abs(v) < 5e-6 ? '0' : Number(v.toFixed(4)).toString())

/**
 * A glyph table: one of Patcher's (vendor/patcher/library/supplied/lettering/glyphs) by name, or
 * one of this folder's (glyphs/<name>.json, made by fonts.mjs from the fonts it names).
 */
export function faceOf (name) {
  try { return JSON.parse(readFileSync(join(HERE, 'glyphs', `${name}.json`), 'utf8')) } catch { return face(name) }
}

/**
 * Each patch's lettering: its face, and how much heavier than the font the embroidered letters
 * are, in drawing units (each letter gets an outline of its own colour that wide, half of it outside).
 * Chosen by fonts.mjs (see fonts.json for the scores).
 */
export const LETTERING = JSON.parse(readFileSync(join(HERE, 'lettering.json'), 'utf8'))

/** Tracking that puts the first and last letters' centres `half` degrees either side of the middle. */
function arcTracking (f, text, capHeight, radius, half) {
  const letters = text.replace(/ /g, '')
  const s = capHeight / f.capHeight
  const ends = (f.glyphs[letters[0]].adv + f.glyphs[letters.at(-1)].adv) * s / 2
  const want = (2 * half * Math.PI / 180) * radius + ends
  return (want - width(f, text, capHeight)) / (letters.length - 1)
}

/** Tracking that makes a straight line `length` wide. */
const lineTracking = (f, text, capHeight, length) =>
  (length - width(f, text, capHeight)) / (text.replace(/ /g, '').length - 1)

const heavy = (markup, extra) => extra ? markup.replace(/<path d="([^"]*)" fill="([^"]*)" transform="([^"]*scale\(([-\d.]+) ([-\d.]+)\)[^"]*)"\/>/g,
  (_, d, fill, transform, sx, sy) => `<path d="${d}" fill="${fill}" stroke="${fill}" stroke-width="${n(extra / Math.abs(Number(sy)))}" stroke-linejoin="round" transform="${transform}"/>`) : markup

// ------------------------------------------------------------------ the gold arches

const ARCH_R = 48
const ARCH_SCALE = 5
/** Clearance between the upper wording's capitals and the field's arc, as compose.mjs sets it. */
const GAP = 2.6
const SEMICIRCLE = { shape: 'semicircle', cx: 0, cy: 0, r: ARCH_R }

/**
 * An arch patch on the standard semicircle. A `keyline` is a thin line of thread just inside the
 * border, the field inset by both. The upper wording's end letters' centres are ±`half` degrees from
 * the top; each lower line is centred, `width` wide, its baseline `baseline` above the base.
 */
function arch ({ id, title, desc, colours, border, keyline = 0, upper, lines, lettering }) {
  const f = faceOf(lettering.face)
  const inner = border + keyline
  const radius = ARCH_R - inner - GAP - upper.cap
  const body =
    `<path data-component="edge" d="${outlinePath(SEMICIRCLE)}" fill="${colours.border}"/>` +
    (keyline ? `<path data-component="keyline" d="${insetPath(SEMICIRCLE, border)}" fill="${colours.thread}"/>` : '') +
    `<path data-component="field" d="${insetPath(SEMICIRCLE, inner)}" fill="${colours.field}"/>` +
    heavy(arc(f, upper.text, { cx: 0, cy: 0, radius, capHeight: upper.cap, fill: colours.thread, tracking: arcTracking(f, upper.text, upper.cap, radius, upper.half) }), lettering.heavy) +
    lines.map(({ text, cap, width: w, baseline }) =>
      heavy(line(f, text, { x: 0, y: -baseline, capHeight: cap, fill: colours.thread, tracking: lineTracking(f, text, cap, w) }), lettering.heavy)).join('')
  return {
    id,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${2 * ARCH_R * ARCH_SCALE} ${ARCH_R * ARCH_SCALE}" role="img">` +
      `<title>${title}</title><desc>${desc}</desc>` +
      `<g transform="translate(${ARCH_R * ARCH_SCALE} ${ARCH_R * ARCH_SCALE}) scale(${ARCH_SCALE})" data-construction="semicircle R=${ARCH_R}">${body}</g></svg>`
  }
}

const fontNote = (lettering) => `Lettering is outlined ${faceOf(lettering.face).font.replace(/ \(.*$/, '')}, chosen from twenty faces set against the photograph, by score and by eye (artwork/patches/bc-ferries/fonts.py, fonts.json); the embroidered alphabet itself is not identified.`

const ARCH_DESC = 'Constructed geometry, Patcher’s standard semicircle: a true semicircle, its field the exact inset by the border width, the upper wording on a concentric arc an even clearance inside the field and the lower on straight baselines, the wording sized and spaced to the photograph.'

function arches (L) {
  const ferries = arch({
    id: 'S56-O37',
    title: 'British Columbia / Ferries — black arch',
    desc: ARCH_DESC.replace('its field the exact inset', 'a gold keyline inside the black edge, its field the exact inset') + ` Lettering is outlined ${faceOf(L['S56-O37'].face).font.replace(/ \(.*$/, '')}, the Ferry Corporation arch’s face: the collector-board photograph, 72 × 33 pixels, cannot tell faces apart. It shows the arch flatter than a semicircle.`,
    // The crop (registered by its base in measure.py, 0.68 px to the unit) shows a black merrowed
    // edge with a thin gold keyline inside it, and gold lettering on black twill: BRITISH COLUMBIA
    // with its end letters' centres about ±72° from the top, caps about 5.5; FERRIES about 45 wide,
    // caps 6.8, its baseline 10.5 above the base. The gold is the library's: the crop is too small to
    // sample. Its arch is flatter than the semicircle (about 2.4 : 1).
    colours: { border: '#161415', field: '#282325', thread: '#c19a4f' },
    border: 3,
    keyline: 0.8,
    upper: { text: 'BRITISH COLUMBIA', cap: 5.5, half: 72 },
    lines: [{ text: 'FERRIES', cap: 6.8, width: 45, baseline: 10.5 }],
    lettering: L['S56-O37']
  })
  const corporation = arch({
    id: 'BCF-corporation-arch',
    title: 'British Columbia / Ferry / Corporation — gold arch',
    desc: ARCH_DESC + ' ' + fontNote(L['BCF-corporation-arch']),
    // Sampled from the photograph: gold thread and the navy twill.
    colours: { border: '#b4a023', field: '#0f1330', thread: '#b4a023' },
    border: 3,
    // Measured on the registered photograph (measure.py): BRITISH COLUMBIA's end letters' centres
    // about ±58° from the top, caps 6.2; FERRY 25 wide on a baseline 17.5 above the base,
    // CORPORATION 63 wide on one 7.0 above it, both with caps 6.2.
    upper: { text: 'BRITISH COLUMBIA', cap: 6.2, half: 58 },
    lines: [
      { text: 'FERRY', cap: 6.2, width: 25, baseline: 17.5 },
      { text: 'CORPORATION', cap: 6.2, width: 63, baseline: 7.0 }
    ],
    lettering: L['BCF-corporation-arch']
  })
  return { ferries, corporation }
}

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

function roundel ({ id, title, desc, colours, ring, lettering }) {
  const D = dogwood()
  const f = faceOf(lettering.face)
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
    heavy(arc(f, 'BRITISH COLUMBIA', { cx: 0, cy: 0, radius: top, capHeight: cap, fill: colours.thread, tracking: arcTracking(f, 'BRITISH COLUMBIA', cap, top, 70.5) }), lettering.heavy) +
    heavy(arc(f, 'FERRY CORPORATION', { cx: 0, cy: 0, radius: bottom, capHeight: cap, fill: colours.thread, side: 'bottom', tracking: arcTracking(f, 'FERRY CORPORATION', cap, bottom, 75) }), lettering.heavy) +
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

const ROUND_DESC = 'A round cloth patch: BRITISH COLUMBIA over the top and FERRY CORPORATION under the bottom, a dot between them on each side, around a white dogwood. The flower is the corporation’s own geometric dogwood, the outline cut out of the flag in its 2000/01 annual report, outlined in dark thread.'

function roundels (L) {
  const green = roundel({
  id: 'BCF-dogwood-roundel',
  title: 'British Columbia · Ferry Corporation — dogwood roundel',
  desc: ROUND_DESC + ' ' + fontNote(L['BCF-dogwood-roundel']),
  lettering: L['BCF-dogwood-roundel'],
  // Sampled from the jacket photograph: green twill, darker green merrowed edge, white thread, dark
  // grey outline.
  colours: { border: '#127a50', field: '#3fae84', thread: '#f2f5f0', petals: '#f2f5f0', outline: '#313233' }
})

const dark = roundel({
  id: 'BCF-dogwood-roundel-dark',
  title: 'British Columbia · Ferry Corporation — dark green dogwood roundel',
  desc: ROUND_DESC + ' This edition is dark green with a ring around the flower, from a small screenshot. ' + fontNote(L['BCF-dogwood-roundel-dark']),
  lettering: L['BCF-dogwood-roundel-dark'],
  // Sampled from the screenshot, lifted a little: it is small and dim.
  colours: { border: '#456a5c', field: '#24473f', thread: '#e6ebe8', petals: '#e6ebe8', outline: '#1d2322', ring: '#1b3731' },
  ring: { radius: 26, width: 1.6 }
})
  return { green, dark }
}

/** The four drawings, lettered as `lettering` says. */
export const designs = (lettering = LETTERING) => ({ ...arches(lettering), ...roundels(lettering) })

// ------------------------------------------------------------------ write

const sha = (text) => createHash('sha256').update(text).digest('hex')
const hashOf = (p) => ({ sha256: sha(p.svg), bytes: Buffer.byteLength(p.svg) })
const SUPPLIED = 'The photograph was supplied to PofBC in December 2026 and is kept with the drawing’s build.'
const SOURCE = 'https://github.com/ahzs645/PofBC/blob/main/artwork/patches/bc-ferries/source/'
const faceName = (lettering) => faceOf(lettering.face).font.replace(/ \(.*$/, '')

function write ({ ferries, corporation, green, dark }, L = LETTERING) {
  // S56-O37 is the library's design redrawn: its record in overrides.json carries the new drawing's
  // hash and what it can and cannot show.
  const overridesFile = join(OVERRIDES, 'overrides.json')
  const overrides = JSON.parse(readFileSync(overridesFile, 'utf8'))
  overrides[ferries.id] = {
    label: 'British Columbia / Ferries — black arch',
    quality: 'Constructed semicircle, wording measured from the collector-board crop',
    ...hashOf(ferries),
    limitations: `Redrawn in PofBC on Patcher’s standard semicircle, after registering the drawing to the collector-board crop by its base (artwork/patches/bc-ferries/measure.py). The crop, 72 × 33 pixels, shows a black merrowed edge with a thin gold keyline inside it, BRITISH COLUMBIA over about ±72° and FERRIES raised well above the base; the sizes and places of the words are measured from it. Its arch is flatter than a semicircle, about 2.4 times as wide as it is tall (round patches on the same board come out round, so the photograph is not squashed); the standard shape is kept. The lettering is outlined ${faceName(L[ferries.id])}, the Ferry Corporation arch’s face (artwork/patches/bc-ferries/fonts.py): at this size the crop cannot tell faces apart. The gold is the library’s, the crop being too small to sample. Built by artwork/patches/bc-ferries/build.mjs.`
  }
  writeFileSync(overridesFile, JSON.stringify(overrides, null, 2) + '\n')

  // The new designs, filed under BC Ferries: additions.json is what src/patches/library.js adds to
  // the library. Each sighting is the supplied photograph, its registered crop in sourceCrops.json.
  const added = [
    {
      patch: corporation,
      label: 'British Columbia / Ferry / Corporation — gold arch',
      quality: 'Constructed semicircle, wording measured from a photograph',
      family: 'bc-ferries-gold-arch',
      sighting: 'PofBC-bcf-corporation-arch',
      photo: 'patch-pile.jpg',
      limitations: `Drawn in PofBC on Patcher’s standard semicircle from a supplied photograph of a pile of BC Ferry Corporation patches, after registering the drawing to it (artwork/patches/bc-ferries/measure.py). The sizes, spans and baselines of the three lines and the gold-on-navy colours are measured from the photograph; the patch’s own arch is a little fuller in the shoulders than the semicircle. The lettering is outlined ${faceName(L[corporation.id])}, chosen from twenty faces set against the photograph, by score and by eye (artwork/patches/bc-ferries/fonts.py, fonts.json); the embroidered alphabet itself is not identified. The merrowed edge’s stitches are not drawn. ${SUPPLIED} Built by artwork/patches/bc-ferries/build.mjs.`
    },
    {
      patch: green,
      label: 'British Columbia · Ferry Corporation — dogwood roundel',
      variant: 'Green',
      quality: 'Constructed roundel, measured from a photograph; flower from the corporation’s own artwork',
      family: 'bc-ferries-dogwood-roundel',
      sighting: 'PofBC-bcf-dogwood-roundel',
      photo: 'dogwood-round-jacket.jpg',
      limitations: `Drawn in PofBC from a supplied photograph of the patch sewn on a jacket, after registering the drawing to it (artwork/patches/bc-ferries/measure.py). The flower is the British Columbia Ferry Corporation’s own geometric dogwood, the outline cut out of the flag in its 2000/01 annual report (gallery mark bcf-2001-dogwood-lockup-white), placed and sized to the embroidered one; the embroidered flower also has dark veins on its petals and a dark centre disc, which are not drawn. The lettering is outlined ${faceName(L[green.id])}, chosen from twenty faces set against the photograph, by score and by eye (artwork/patches/bc-ferries/fonts.py, fonts.json); the embroidered alphabet itself is not identified. Colours are sampled from the photograph. ${SUPPLIED} Built by artwork/patches/bc-ferries/build.mjs.`
    },
    {
      patch: dark,
      label: 'British Columbia · Ferry Corporation — dark green dogwood roundel',
      variant: 'Dark green',
      quality: 'Constructed roundel from a small screenshot; flower from the corporation’s own artwork',
      family: 'bc-ferries-dogwood-roundel',
      sighting: 'PofBC-bcf-dogwood-roundel-dark',
      photo: 'dogwood-round-dark.png',
      limitations: `Drawn in PofBC on the green roundel’s construction from a supplied screenshot 230 × 209 pixels, after registering the drawing to it (artwork/patches/bc-ferries/measure.py): dark green twill, a lighter edge and a dark ring around the flower. The screenshot is too small and blurred to confirm the lettering’s exact size or spacing, or the ring’s width; they follow the green roundel, as does the face, outlined ${faceName(L[dark.id])}. The flower is the corporation’s own geometric dogwood (gallery mark bcf-2001-dogwood-lockup-white). Colours are sampled from the screenshot and lifted. ${SUPPLIED} Built by artwork/patches/bc-ferries/build.mjs.`
    }
  ]
  const additions = {
    note: 'BC Ferries designs drawn in PofBC that are not in the Patcher library: built by artwork/patches/bc-ferries/build.mjs.',
    orgs: {
      'bc-ferries': added.map(({ patch, sighting, photo, ...record }) => ({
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
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) write(designs())
