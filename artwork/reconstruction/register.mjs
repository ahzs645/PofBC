// Fit a single translation and uniform scale to each pair of original files.
// A theme preview often has a new crop. Never use it to establish registration.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { findGalleryEntry } from '../../src/gallery/collections.js'
import gallery from '../../src/gallery/rasterReconstructions.json' with { type: 'json' }
import { studyImages } from '../../src/gallery/comparisonSources.js'
import earlier from '../../src/gallery/comparisonSources.json' with { type: 'json' }
import { CATALOGUE_DIR, provinceStoryEntries } from '../../src/arms/armsData.js'
import { decode, render } from './contours.mjs'
import { compare, placed } from './proof.mjs'
import { details } from './gallery-fits.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const requested = process.argv.slice(2)
const output = process.env.PROOF_DIR
const report = {}
const frames = { gallery: {}, province: {} }
const pairs = Object.entries(gallery).map(([id, drawing]) => {
  const entry = findGalleryEntry(id)
  const published = entry.versions.find(item => item.id === drawing.sourceId)
  if (!published || published.reconstruction) throw Error('Missing reference for ' + id)
  return { id, source: 'public/' + published.file, file: 'public/' + drawing.file, dark: drawing.darkBackground }
})
for (const [id, pair] of Object.entries(earlier)) {
  const { versions } = findGalleryEntry(pair.entry)
  const drawing = versions.find(v => v.id === id)
  const original = versions.find(v => v.id === pair.source)
  const study = studyImages[pair.reference]
  if (!drawing || (!original && !study) || gallery[id]) throw Error('Check gallery pair ' + id)
  pairs.push({ id, source: study ? fileURLToPath(study.url) : 'public/' + original.file, file: 'public/' + drawing.file, dark: pair.dark })
}
const province = provinceStoryEntries()
for (const entry of province.filter(item => item.follows)) {
  const parent = province.find(item => item.number === entry.follows)
  pairs.push({ id: entry.id, source: CATALOGUE_DIR + '/reference/' + parent.lead.image,
    file: CATALOGUE_DIR + '/reference/' + entry.lead.image, section: 'province' })
}

const round = value => +value.toFixed(3)
const side = 360
async function projections(image, dark) {
  const { data, info: { width, height } } = await image.resize(side, side, { fit: 'inside' })
    .flatten({ background: dark ? '#292b34' : '#ffffff' }).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const cols = new Float64Array(width)
  const rows = new Float64Array(height)
  for (let i = 0; i < width * height; i++) {
    const base = dark ? 42 : 255
    const delta = Math.max(...[0, 1, 2].map(j => Math.abs(data[i * 3 + j] - base)))
    if (delta < 53) continue
    const value = Math.min(1, delta / 170)
    cols[i % width] += value
    rows[Math.floor(i / width)] += value
  }
  return [cols, rows].map(values => {
    const sum = values.reduce((a, b) => a + b, 0)
    const normalized = values.map(n => n / (sum || 1))
    let total = 0
    const distribution = normalized.map(n => (total += n))
    const start = Math.max(0, distribution.findIndex(p => p > 0.001))
    const end = distribution.findLastIndex(p => p < 0.999) + 2
    return { values: normalized, size: values.length, centre: (start + end) / 2, span: Math.max(1, end - start) }
  })
}

function axis(one, two, scale, shift) {
  // Cross-correlate the profiles of the two ink fields, including spaces.
  let score = 0
  const a = one.values, b = two.values
  for (let i = 0; i < a.length; i++) {
    const x = (i + 0.5 - shift) / scale - 0.5
    const j = Math.floor(x)
    score += Math.min(a[i], ((b[j] ?? 0) * (1 - (x - j)) + (b[j + 1] ?? 0) * (x - j)) / scale)
  }
  return score
}

function fit(a, b) {
  const wide = a[0].span > a[1].span ? 0 : 1
  const ratio = a[wide].span / b[wide].span
  let best = -1, frame
  for (const pass of [0.01, 0.001]) {
    const base = frame?.scale ?? ratio
    for (let step = -10; step <= 10; step++) {
      const scale = base * (1 + pass * step)
      const shifts = []
      let score = 0
      for (let i = 0; i < 2; i++) {
        let peak = -1, at
        const centre = a[i].centre - b[i].centre * scale
        for (let d = -11; d <= 11; d++) {
          const offset = centre + d
          const candidate = axis(a[i], b[i], scale, offset)
          if (candidate > peak) { peak = candidate; at = offset }
        }
        shifts.push(at)
        score += peak
      }
      if (score > best) { best = score; frame = { scale, shifts } }
    }
  }
  return { box: [a[0].size, a[1].size, ...frame.shifts, ...b.map(t => t.size * frame.scale)].map(round), score: round(best / 2) }
}

for (const { id, file, source, dark, section = 'gallery' } of pairs) {
  if (requested.length && !requested.includes(id)) continue
  const svg = readFileSync(resolve(root, file), 'utf8')
  const { rect, placement, paper } = details[id] ?? {}
  const { native } = await decode(resolve(root, source), { crop: rect })
  const original = rect && await sharp(resolve(root, source)).metadata()
  const crop = rect && { rect, width: original.width, height: original.height }
  const a = await projections(sharp(native.data, { raw: native.info }), dark)
  const b = await projections(sharp(render(svg, side).asPng()), dark)
  const { box, score } = fit(a, b)
  const ground = paper ?? (dark ? 'dark' : 'light')
  const natural = [a[0].size, a[1].size, 0, 0, a[0].size, a[1].size]
  const baseline = await compare({ native, svg: placed(svg, natural) }, ground, null, id, side)
  const measured = await compare({ native, svg: placed(svg, box) }, ground, null, id, side)
  const ratio = b[0].size * a[1].size / (a[0].size * b[1].size)
  const use = !rect && !paper && score > 0.18 &&
    (measured.mean + 0.35 < baseline.mean || (Math.abs(1 - ratio) > 0.02 && measured.mean <= baseline.mean + 0.15))
  const { width, height } = native.info
  const [x, y, dw, dh, ...shear] = placement ?? []
  const final = placement ? [width, height, x - (rect?.[0] ?? 0), y - (rect?.[1] ?? 0), dw, dh, ...shear]
    : use ? box : natural
  const proof = await compare({ native, svg: placed(svg, final) }, ground, output, id, 590)
  const frame = placement || use ? final : undefined
  if (section === 'gallery' || frame || crop || paper) {
    // The gallery uses the presence of a frame to offer comparison. Keep
    // the original canvas explicit even when the files already coincide.
    frames[section][id] = section === 'province'
      ? frame
      : { crop, frame: frame ?? [width, height, 0, 0, width, height], paper }
  }
  report[id] = { ...proof, score, frame: final, crop, paper }
  console.log(id, proof.mean, proof.over64, score, use ? 'fit' : 'canvas')
}

if (output) {
  mkdirSync(output, { recursive: true })
  const scores = resolve(output, 'scores.json')
  const previous = requested.length && existsSync(scores) ? JSON.parse(readFileSync(scores)) : {}
  writeFileSync(scores, JSON.stringify({ ...previous, ...report }, null, 2) + '\n')
}
if (!requested.length) {
  for (const [key, dir] of [['gallery', 'gallery'], ['province', 'arms']]) {
    const rows = Object.entries(frames[key]).map(([id, box]) => '  "' + id + '": ' + JSON.stringify(box))
    writeFileSync(resolve(root, 'src', dir, 'reconstructionFrames.json'), '{\n' + rows.join(',\n') + '\n}\n')
  }
}
