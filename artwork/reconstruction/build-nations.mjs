// Run npm ci in this directory and at the repository root.
// POFBC_FITTER=potrace selects the external Potrace 1.16 contour fitter.
// Rebuilding the website itself uses only the committed paths and thumbnails.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, parse, resolve } from 'node:path'
import sharp from 'sharp'
import { hash, render } from './contours.mjs'
import { compare, exportPng } from './proof.mjs'
import { fitFor } from './nation-fits.mjs'
import { shareParts, componentSource } from './nation-parts.mjs'
import { reviewFor } from './nation-review.mjs'
import { enhancement, localFit } from './nation-adjustments.mjs'

process.env.POFBC_FITTER ??= 'curves'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const dir = resolve(root, 'public/first-nations')
const output = resolve(dir, 'reconstructions')
const index = resolve(root, 'research/first-nations/reconstructions.json')
const requested = process.argv.slice(2)
const catalogue = JSON.parse(readFileSync(resolve(dir, 'catalogue.json')))
const manifest = requested.length && existsSync(index) ? JSON.parse(readFileSync(index)) : {}
// Only fit components from sources held in the same catalogue revision.
const vectors = new Map()
const records = new Map()
for (const nation of catalogue.nations) {
  const held = new Set(nation.logos.filter(logo => !logo.preferredSource).map(logo => parse(logo.file).name))
  for (const logo of nation.logos) {
    const key = parse(logo.file).name
    const source = resolve(root, 'public', logo.file)
    if (logo.isVector) vectors.set(key, { logo, source })
    if (logo.isVector || logo.preferredSource) continue
    const master = componentSource(key)
    if (master && !held.has(master)) throw Error('Check the source of ' + key + ' in ' + nation.id)
    const localOnly = !master
    const { note, attention } = reviewFor(key, logo)
    const title = logo.label
    records.set(key, { localOnly, id: logo.id, source, title, note, attention, logo, settings: localOnly ? localFit(key, fitFor(key)) : fitFor(key) })
  }
}
mkdirSync(output, { recursive: true })
for (const key of requested) if (!records.has(key)) throw Error('No raster source ' + key)
const proofDir = process.env.PROOF_DIR
const report = {}
for (const [key, record] of records) {
  if (requested.length && !requested.includes(key)) continue
  const { id, logo, note, attention, settings } = record
  const drawing = await shareParts(key, record, records, vectors)
  if (settings.finish) drawing.svg = await settings.finish(drawing)
  if (record.localOnly) drawing.svg = enhancement(key, drawing).svg
  const { svg, sourceSha256, width, height } = drawing
  const shared = [drawing.shared, drawing.sharedWords].filter(Boolean)
  if (sourceSha256 !== logo.sha256) throw Error('Source changed for ' + key)
  const preview = await sharp(render(svg, 480).asPng()).webp({ quality: 91, effort: 4 }).toBuffer()
  const base = resolve(output, key)
  writeFileSync(base + '.svg', svg)
  writeFileSync(base + '.webp', preview)
  manifest[id] = { sourceSha256, file: key + '.svg', sha256: hash(svg), previewSha256: hash(preview),
    width, height, note, ...(attention && { attention }), ...(settings.crop && { crop: settings.crop }), ...(shared.length && { shared }) }
  const proof = await compare(drawing, logo.ground, proofDir, key)
  if (process.env.PNG_DIR) await exportPng(svg, process.env.PNG_DIR, key)
  report[key] = { ...proof, bytes: svg.length, inks: drawing.colours }
  console.log(key, proof.mean, proof.over64, Math.round(svg.length / 1024), drawing.colours)
}
const ordered = Object.fromEntries([...records.values()].filter(({id}) => manifest[id]).map(({id}) => [id, manifest[id]]))
writeFileSync(index, JSON.stringify(ordered, null, 2) + '\n')
if (proofDir) {
  const summary = resolve(proofDir, 'scores.json')
  const previous = requested.length && existsSync(summary) ? JSON.parse(readFileSync(summary)) : {}
  writeFileSync(summary, JSON.stringify({ ...previous, ...report }, null, 2))
}
