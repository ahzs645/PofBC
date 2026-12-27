// Composes a layout or colour of a logo that a source documents but that is not held as a vector,
// from parts the gallery does hold as vectors: the parts' own paths, unchanged, placed in the
// source's order, proportion and spacing. Nothing here is drawn, and no colour is chosen here.
//
//   node scripts/build-recreated-logos.mjs          composes, compares and writes
//   node scripts/build-recreated-logos.mjs --check  composes again and fails on any difference
//
// RECIPES below names, for each layout, the held vector, which of its paths make up each part, and
// the published image the layout is measured from. Each part is placed by fitting it to that image:
// its scale and position are the ones with the least difference between the two when the composed
// drawing is laid over the image at the image's own size. Every colour version keeps the layout's
// one geometry and takes the inks its own published image shows; it is compared with that image.
//
// The comparison is recorded with each version (src/gallery/recreatedLogos.json) and a version below
// MINIMUM_OVERLAP is refused, not written. `overlap` is the share of inked pixels the two agree on
// (intersection over union) at the published image's own size, where one pixel of a letter's edge is
// a large part of its stroke; `strayed` is the share of inked pixels more than one pixel away from
// the other's ink, which is what a wrong shape or a wrong place would raise.
//
// Never for a First Nation's logo, which is shown only as the Nation published it.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads'
import { Resvg } from '@resvg/resvg-js'
import { ALL_COLLECTED_BODIES } from '../src/gallery/collectedBodies.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DIRECTORY = 'identity-collected/recreated'
export const MANIFEST = 'src/gallery/recreatedLogos.json'
export const MINIMUM_OVERLAP = 0.8
export const MAXIMUM_STRAYED = 0.02

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, at) => from + at)

// Kelowna International Airport: the 2025 guide shows three rosette layouts, each in full colour,
// black and reversed, and three wordmarks. The stacked layout is held as native paths.
const YLW = {
  rosette: range(27, 86),
  ylw: range(87, 89),
  kelowna: range(0, 6), international: range(7, 19), airport: range(20, 26)
}
const YLW_GUIDE = 'the City of Kelowna’s Brand & Visual Identity Guidelines, 2025'

/** A line whose letters the source spaces differently: a part for each, left to right, between `edges`. */
const spaced = (name, paths, edges, [top, bottom]) => ({
  parts: Object.fromEntries(paths.map((path, at) => [`${name}-${at + 1}`, [path]])),
  regions: Object.fromEntries(paths.map((_, at) => [`${name}-${at + 1}`, [edges[at], top, edges[at + 1], bottom]]))
})
const KRT_ROCKIES = spaced('rockies', [17, 22, 18, 23, 19, 24, 20], [0, 34, 77, 121, 167, 196, 238, 272], [180, 220])
const KRT_TOURISM = spaced('tourism', range(3, 9), [0, 29, 73, 117, 159, 192, 232, 272], [221, 251])

export const RECIPES = [
  {
    body: 'airport-cylw', vector: 'airport-cylw-signature-vector', parts: YLW, guide: YLW_GUIDE,
    layout: 'stacked', asHeld: true,
    versions: [
      { source: 'airport-cylw-guide-stacked-black', colour: 'black', ink: '#000000' },
      { source: 'airport-cylw-guide-stacked-reverse', colour: 'reversed', ink: '#ffffff', ground: '#231f20' }
    ]
  },
  {
    body: 'airport-cylw', vector: 'airport-cylw-signature-vector', parts: YLW, guide: YLW_GUIDE,
    layout: 'horizontal', from: 'airport-cylw-guide-horizontal-colour',
    regions: { rosette: [0, 0, 98, 94], ylw: [100, 0, 292, 94], kelowna: [293, 0, 440, 36], international: [293, 37, 440, 59], airport: [293, 61, 440, 94] },
    sameScale: [['kelowna', 'international', 'airport']],
    versions: [
      { source: 'airport-cylw-guide-horizontal-colour', colour: 'full colour' },
      { source: 'airport-cylw-guide-horizontal-black', colour: 'black', ink: '#000000' },
      { source: 'airport-cylw-guide-horizontal-reverse', colour: 'reversed', ink: '#ffffff', ground: '#231f20' }
    ]
  },
  {
    body: 'airport-cylw', vector: 'airport-cylw-signature-vector', parts: YLW, guide: YLW_GUIDE,
    layout: 'vertical', from: 'airport-cylw-guide-vertical-colour',
    regions: { rosette: [0, 0, 192, 155], ylw: [0, 165, 192, 249], kelowna: [0, 252, 192, 277], international: [0, 278, 192, 302], airport: [0, 303, 192, 330] },
    sameScale: [['kelowna', 'international', 'airport']],
    versions: [
      { source: 'airport-cylw-guide-vertical-colour', colour: 'full colour' },
      { source: 'airport-cylw-guide-vertical-black', colour: 'black', ink: '#000000' },
      { source: 'airport-cylw-guide-vertical-reverse', colour: 'reversed', ink: '#ffffff', ground: '#231f20' }
    ]
  },
  // The three wordmarks of the same guide: the lettering of the layouts above without the rosette.
  {
    body: 'airport-cylw', vector: 'airport-cylw-signature-vector', parts: YLW, guide: YLW_GUIDE,
    layout: 'horizontal wordmark', from: 'airport-cylw-guide-horizontal-wordmark',
    regions: { ylw: [0, 0, 184, 70], kelowna: [185, 0, 330, 23], international: [185, 24, 330, 45], airport: [185, 46, 330, 70] },
    sameScale: [['kelowna', 'international', 'airport']],
    versions: [{ source: 'airport-cylw-guide-horizontal-wordmark', colour: 'full colour' }]
  },
  {
    body: 'airport-cylw', vector: 'airport-cylw-signature-vector', parts: YLW, guide: YLW_GUIDE,
    layout: 'stacked wordmark', from: 'airport-cylw-guide-stacked-wordmark',
    regions: { ylw: [0, 0, 187, 72], kelowna: [0, 73, 187, 100], international: [0, 101, 187, 124], airport: [0, 125, 187, 151] },
    sameScale: [['kelowna', 'international', 'airport']],
    versions: [{ source: 'airport-cylw-guide-stacked-wordmark', colour: 'full colour' }]
  },
  {
    body: 'airport-cylw', vector: 'airport-cylw-signature-vector', parts: YLW, guide: YLW_GUIDE,
    layout: 'initials', from: 'airport-cylw-guide-ylw-wordmark',
    regions: { ylw: [0, 0, 187, 75] },
    versions: [{ source: 'airport-cylw-guide-ylw-wordmark', colour: 'full colour' }]
  },
  // Kootenay Rockies Tourism: the symbol above the name, held only as a JPEG; the same symbol and
  // lettering side by side are native paths in the 2024 Governance Manual. The stacked layout sets
  // its second and third lines wider, so their letters are placed one by one, at one size a line.
  {
    body: 'kootenay-rockies-tourism', vector: 'krt-horizontal-vector', guide: 'a Destination BC grant guide of February 2024',
    parts: { symbol: range(0, 2), kootenay: [...range(10, 16), 21], ...KRT_ROCKIES.parts, ...KRT_TOURISM.parts },
    layout: 'stacked', from: 'krt-stacked',
    regions: { symbol: [0, 0, 272, 137], kootenay: [0, 138, 272, 179], ...KRT_ROCKIES.regions, ...KRT_TOURISM.regions },
    sameLine: [Object.keys(KRT_ROCKIES.parts), Object.keys(KRT_TOURISM.parts)],
    versions: [{ source: 'krt-stacked', colour: 'full colour' }]
  }
]

// ── The held vector, as paths ────────────────────────────────────────────────────────────────────

const assets = new Map(ALL_COLLECTED_BODIES.flatMap((body) => body.assets.map((asset) => [asset.id, { ...asset, body: body.id }])))
const publicFile = (file) => resolve(root, 'public', file)
const sha256 = (value) => createHash('sha256').update(value).digest('hex')

/** A drawing's filled paths in order, each as published: its own `d`, transform, fill and rule. */
const pathsOf = (svg) => [...svg.replace(/<defs>[\s\S]*?<\/defs>/g, '').matchAll(/<path\b([^>]*?)\/?>/g)].map(([, text]) => {
  const attribute = (name) => text.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1]
  return { d: attribute('d'), transform: attribute('transform'), fill: attribute('fill'), rule: attribute('fill-rule') }
})
const draw = ({ d, transform, fill, rule }, ink) =>
  `<path d="${d}"${transform ? ` transform="${transform}"` : ''} fill="${ink ?? fill}"${rule ? ` fill-rule="${rule}"` : ''}/>`

const svgOf = (body, [x, y, width, height], size = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${width} ${height}"${size}>${body}</svg>`
const boxOf = (body) => {
  const { x, y, width, height } = new Resvg(svgOf(body, [-5000, -5000, 10000, 10000]), { font: { loadSystemFonts: false } }).getBBox()
  return { x, y, width, height }
}

// ── Images as ink ────────────────────────────────────────────────────────────────────────────────

const imageOf = (asset) => {
  const bytes = readFileSync(publicFile(asset.file))
  if (sha256(bytes) !== asset.sha256) throw new Error(`${asset.file} is not the file its record describes`)
  const type = asset.format === 'jpg' ? 'jpeg' : asset.format
  let width, height
  if (type === 'png') [width, height] = [bytes.readUInt32BE(16), bytes.readUInt32BE(20)]
  else for (let at = 2; !width; at += 2 + bytes.readUInt16BE(at + 2)) {
    if (bytes[at + 1] >= 0xc0 && bytes[at + 1] <= 0xc3) [height, width] = [bytes.readUInt16BE(at + 5), bytes.readUInt16BE(at + 7)]
  }
  return { width, height, body: `<image width="${width}" height="${height}" href="data:image/${type};base64,${bytes.toString('base64')}"/>` }
}
const rgb = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16))

/** The colours of a drawing on a ground, at a pixel size. */
const pixels = (body, width, height, ground, x = 0, y = 0) => new Resvg(
  svgOf(`<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${ground}"/>${body}`, [x, y, width, height], ` width="${width}" height="${height}"`),
  { font: { loadSystemFonts: false } }).render().pixels

/** How far each pixel is from the bare ground, 0 to 1: the ink, whatever its colour. */
const inkOf = (data, ground) => {
  const base = rgb(ground)
  const ink = new Float32Array(data.length / 4)
  for (let at = 0; at < ink.length; at++) ink[at] = Math.max(...base.map((value, channel) => Math.abs(data[at * 4 + channel] - value))) / 255
  return ink
}
const INKED = 0.25

const extent = (ink, width, [x0, y0, x1, y1]) => {
  let [left, top, right, bottom] = [x1, y1, x0, y0]
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (ink[y * width + x] > INKED) {
    left = Math.min(left, x); right = Math.max(right, x + 1); top = Math.min(top, y); bottom = Math.max(bottom, y + 1)
  }
  return { x: left, y: top, width: right - left, height: bottom - top }
}

// ── Fitting ──────────────────────────────────────────────────────────────────────────────────────

// A hundredth of a pixel of the published image: finer than its edges can show.
const SETTLED = 0.01

/** Moves one value at a time, by ever smaller steps, to the least difference. */
const settle = (start, steps, costOf) => {
  let [best, cost] = [start, costOf(start)]
  let size = steps
  while (size.at(-1) > SETTLED) {
    let moved = false
    for (let at = 0; at < best.length; at++) for (const sign of [1, -1]) {
      const next = best.map((value, index) => index === at ? value + sign * size[at] : value)
      const nextCost = costOf(next)
      if (nextCost < cost) { best = next; cost = nextCost; moved = true }
    }
    if (!moved) size = size.map((step) => step / 2)
  }
  return best
}

const placed = (body, { scale, x, y }) => `<g transform="matrix(${scale} 0 0 ${scale} ${x} ${y})">${body}</g>`
const round = (value, places = 4) => Number(value.toFixed(places))

/** The scale and position of each part (and of parts that share a scale) that best cover the image. */
const placements = (recipe, bodies) => {
  const { width, height, body } = imageOf(assets.get(recipe.from))
  const target = pixels(body, width, height, '#ffffff')
  const ink = inkOf(target, '#ffffff')
  // Parts that share a scale; those of one line also share its baseline, as in the held file.
  const lines = recipe.sameLine ?? []
  const groups = [...(recipe.sameScale ?? []), ...lines]
  for (const part of Object.keys(recipe.regions)) if (!groups.flat().includes(part)) groups.push([part])
  const found = {}
  for (const group of groups) {
    const boxes = group.map((part) => boxOf(bodies[part]))
    const seen = group.map((part) => extent(ink, width, recipe.regions[part]))
    // The widest part says the scale best; every part starts at its own corner in the image.
    const widest = seen.reduce((most, each, at) => each.width > seen[most].width ? at : most, 0)
    const scale = seen[widest].width / boxes[widest].width
    const line = lines.includes(group)
    const [across, down] = [(at) => 1 + at * (line ? 1 : 2), (at) => line ? group.length + 1 : 2 + at * 2]
    const start = []
    start[0] = scale
    group.forEach((_, at) => {
      start[across(at)] = seen[at].x - boxes[at].x * scale
      start[down(at)] = seen[at].y - boxes[at].y * scale
    })
    // Each part is drawn and compared within its own region, once for each place it is tried at.
    const tried = new Map()
    const costAt = (part, scale, x, y) => {
      const key = [part, scale, x, y].join()
      if (tried.has(key)) return tried.get(key)
      const [x0, y0, x1, y1] = recipe.regions[part]
      const [columns, rows] = [x1 - x0, y1 - y0]
      const data = pixels(placed(bodies[part], { scale, x, y }), columns, rows, '#ffffff', x0, y0)
      let sum = 0
      for (let row = 0; row < rows; row++) for (let column = 0; column < columns; column++) {
        const [here, there] = [(row * columns + column) * 4, ((row + y0) * width + column + x0) * 4]
        for (let channel = 0; channel < 3; channel++) sum += Math.abs(data[here + channel] - target[there + channel])
      }
      tried.set(key, sum)
      return sum
    }
    const cost = (values) => group.reduce((sum, part, at) => sum + costAt(part, values[0], values[across(at)], values[down(at)]), 0)
    // Scaling about the drawing's origin moves a part, so scale steps are as small as a pixel there.
    const reach = Math.max(...boxes.map(({ x, y, width: w, height: h }) => Math.max(Math.abs(x) + w, Math.abs(y) + h)))
    const values = settle(start, [1 / reach, ...start.slice(1).map(() => 0.5)], cost)
    group.forEach((part, at) => {
      found[part] = { scale: round(values[0], 5), x: round(values[across(at)], 3), y: round(values[down(at)], 3) }
    })
  }
  return found
}

// ── Comparing ────────────────────────────────────────────────────────────────────────────────────

/** The finished drawing laid over a published image, moved and scaled as a whole to fit it. */
const compare = (body, box, source, ground) => {
  const { width, height, body: image } = imageOf(source)
  const ink = inkOf(pixels(image, width, height, ground), ground)
  const seen = extent(ink, width, [0, 0, width, height])
  const at = ([scale, x, y]) => inkOf(pixels(placed(body, { scale, x, y }), width, height, ground), ground)
  const cost = (values) => {
    const drawn = at(values)
    let sum = 0
    for (let pixel = 0; pixel < ink.length; pixel++) sum += Math.abs(drawn[pixel] - ink[pixel])
    return sum
  }
  const scale = seen.height / box.height
  const values = settle([scale, seen.x - box.x * scale, seen.y - box.y * scale], [2 / Math.max(box.width, box.height), 0.5, 0.5], cost)
  const drawn = at(values)
  const near = (map, x, y) => {
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const [nx, ny] = [x + dx, y + dy]
      if (nx >= 0 && ny >= 0 && nx < width && ny < height && map[ny * width + nx] > INKED) return true
    }
    return false
  }
  let [both, either, strayed] = [0, 0, 0]
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const [a, b] = [drawn[y * width + x] > INKED, ink[y * width + x] > INKED]
    if (a || b) either++
    if (a && b) both++
    else if ((a && !near(ink, x, y)) || (b && !near(drawn, x, y))) strayed++
  }
  return { width, height, overlap: round(both / either, 3), strayed: round(strayed / either, 4), fit: values.map((value) => round(value, 5)) }
}

// ── Writing ──────────────────────────────────────────────────────────────────────────────────────

const COLOUR_NOTES = {
  'full colour': 'in the held artwork’s own colours', black: 'in the one black the source prints', reversed: 'in the white the source prints on a dark ground'
}

const compose = (recipes) => {
  const records = {}
  for (const recipe of recipes) {
    const held = assets.get(recipe.vector)
    if (!held?.isVector || held.containsRaster || held.reconstruction) throw new Error(`${recipe.vector} is not a held source vector`)
    const svg = readFileSync(publicFile(held.file), 'utf8')
    if (sha256(svg) !== held.sha256) throw new Error(`${held.file} is not the file its record describes`)
    const paths = pathsOf(svg)
    const names = recipe.asHeld ? Object.keys(recipe.parts) : Object.keys(recipe.regions)
    const bodyOf = (part, ink) => recipe.parts[part].map((at) => draw(paths[at], ink)).join('')
    // A layout held whole keeps its own arrangement; the others are measured from their image.
    const places = recipe.asHeld ? null : placements(recipe, Object.fromEntries(names.map((part) => [part, bodyOf(part)])))
    const layoutOf = (ink) => names.map((part) => places ? placed(bodyOf(part, ink), places[part]) : bodyOf(part, ink)).join('')
    const box = boxOf(layoutOf())
    for (const { source: id, colour, ink, ground } of recipe.versions) {
      const source = assets.get(id)
      if (source.body !== recipe.body || held.body !== recipe.body) throw new Error(`${id} and ${recipe.vector} belong to different bodies`)
      const body = layoutOf(ink)
      const comparison = compare(body, box, source, ground ?? '#ffffff')
      if (comparison.overlap < MINIMUM_OVERLAP || comparison.strayed > MAXIMUM_STRAYED) {
        throw new Error(`${id} is not covered by the held parts: ${JSON.stringify(comparison)}`)
      }
      const file = `${DIRECTORY}/${id}.svg`
      const text = svgOf(`<title>${source.label}, recreated from the held artwork</title>${body}`,
        [box.x, box.y, box.width, box.height].map((value) => round(value, 3))) + '\n'
      records[id] = {
        file, text,
        record: {
          file, sha256: sha256(text), layout: recipe.layout, colour, parts: names, vector: recipe.vector,
          ...(ground ? { darkBackground: true } : {}),
          notes: `${names.length > 1 ? 'The parts' : 'The lettering'} of the held vector${recipe.asHeld ? '' : `, placed as ${recipe.guide} shows them`}, ${COLOUR_NOTES[colour]}. The paths are the held file’s own; none is redrawn.`,
          comparison: { source: id, method: 'overlay at the published image’s own size', width: comparison.width, height: comparison.height, overlap: comparison.overlap, strayed: comparison.strayed },
          ...(places ? { placement: places } : {})
        }
      }
    }
  }
  return records
}

/** Every recipe's versions, the recipes composed side by side. */
export const composeAll = async () => Object.assign({}, ...await Promise.all(RECIPES.map((_, at) => new Promise((done, fail) => {
  const worker = new Worker(fileURLToPath(import.meta.url), { workerData: { recipe: at } })
  worker.once('message', done)
  worker.once('error', fail)
}))))

if (!isMainThread && workerData?.recipe !== undefined) parentPort.postMessage(compose([RECIPES[workerData.recipe]]))
else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check')
  const records = await composeAll()
  const manifest = JSON.stringify(Object.fromEntries(Object.entries(records).map(([id, { record }]) => [id, record])), null, 2) + '\n'
  const files = [[resolve(root, MANIFEST), manifest], ...Object.values(records).map(({ file, text }) => [publicFile(file), text])]
  const read = (file) => { try { return readFileSync(file, 'utf8') } catch { return null } }
  const stale = files.filter(([file, text]) => read(file) !== text).map(([file]) => file)
  if (check && stale.length) {
    console.error(`Out of date, run node scripts/build-recreated-logos.mjs:\n${stale.join('\n')}`)
    process.exit(1)
  }
  if (!check) for (const [file, text] of files) { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, text) }
  for (const [id, { record: { comparison } }] of Object.entries(records)) console.log(`${id}: overlap ${comparison.overlap}, strayed ${comparison.strayed}`)
  console.log(`${Object.keys(records).length} recreated versions ${check ? 'match' : 'written'}`)
}
