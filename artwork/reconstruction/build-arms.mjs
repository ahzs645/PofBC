// Build editable drawings only from illustrations. Keep original grants, photographs,
// official samples and independent renderings in the archive with their own credits.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import sharp from 'sharp'
import { HOLDERS, ACQUISITION_DIR } from '../../src/arms/armsData.js'
import { hash, decode } from './contours.mjs'
import { drawArm } from './arm-components.mjs'
import { masterFor, sharedParts } from './arm-shares.mjs'
import { letterScroll } from './civic-lettering.mjs'
import { armFit, curveArmFit } from './arm-fits.mjs'
import { armReview } from './arm-review.mjs'
import { vectorMatches } from '../../src/arms/vectorMatches.js'
import { compare, exportPng, placed } from './proof.mjs'

process.env.POFBC_FITTER ??= 'curves'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const { records } = JSON.parse(readFileSync(resolve(root, ACQUISITION_DIR, 'provenance/registry-manifest.json')))
const register = new Map(records.map(record => [record.project_id, record]))
const portMoody = HOLDERS.find(h => h.id === 'city-of-port-moody')
function registeredMottos(id) {
  if (['port-moody-bailey-1988', 'port-moody-full-2018'].includes(id)) return { mottos: [portMoody.motto.text] }
  const [, number, kind] = id.split('-')
  if (!id.startsWith('cha-') || !['arms', 'badge'].includes(kind)) return {}
  const text = register.get(number)?.page_text ?? ''
  const mottos = [...text.matchAll(/^Motto\nBlazon\n([^\n]+)/gm)]
    .map(m => m[1].replace(/(?:;|\. This\b.*|\.)$/, ''))
  return mottos.length ? { mottos } : {}
}
// Vancouver Island University’s confirmation reuses all three illustrations.
// The two JPEG encodings differ slightly. Check each pair against the grant
// before sharing and keep the confirmation's own source digest.
async function confirmedCopy(id, source, originals) {
  if (id === 'victoria-current') {
    // A tightly cropped transparent copy, registered on the original paper.
    const sourceId = 'cha-502-arms-1'
    const scan = await sharp(originals.get(sourceId)).extract({ left: 19, top: 16, width: 451, height: 427 }).removeAlpha().raw().toBuffer()
    const cutout = await sharp(source).flatten({ background: 'white' }).raw().toBuffer()
    if (scan.length !== cutout.length || scan.some((v, i) => Math.abs(v - cutout[i]) > 30)) throw Error('Check the Victoria margins')
    return sourceId
  }
  if (!id.startsWith('cha-3027-')) return
  const grant = id.replace('cha-3027-', 'cha-529-')
  const decodeRGB = path => sharp(path).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const a = await decodeRGB(originals.get(grant))
  const b = await decodeRGB(source)
  if (a.info.width !== b.info.width || a.info.height !== b.info.height || a.data.length !== b.data.length
    || a.data.some((value, i) => Math.abs(value - b.data[i]) > 15)) {
    throw Error('Review the confirmation illustration for ' + id)
  }
  return grant
}
const drawingsPath = resolve(root, 'src/gallery/rasterReconstructions.json')
const gallery = JSON.parse(readFileSync(drawingsPath))
const existing = {
  'institution-port-moody-police-official': 'port-moody-police-colour-crest',
  'institution-saanich-police-lockup-official': 'saanich-police-horizontal'
}
const shared = { 'cha-1353-arms-1': 'source-recovered-municipal-lake-cowichan-website-logo' }
// No. 7 uses the complete Makaristos photograph in build-province.mjs.
const windowPhoto = 'province-older-arms-window-makaristos'
const requested = process.argv.slice(2)
// A new badge changes its flag. A new print changes its colour versions. Build the masters before placing them.
for (const id of Object.keys(sharedParts)) {
  if (requested.includes(masterFor(id)) && !requested.includes(id)) requested.push(id)
}
const ordered = HOLDERS.flatMap(h => h.artwork).sort((a, b) => Number(!!masterFor(a.id)) - Number(!!masterFor(b.id)))
const dir = resolve(root, 'public/arms/reconstructions')
const index = resolve(root, 'src/arms/reconstructions.json')
const manifest = requested.length && existsSync(index) ? JSON.parse(readFileSync(index)) : {}
const seen = new Map()
const originals = new Map()
const proofDir = process.env.PROOF_DIR
const report = {}
mkdirSync(dir, { recursive: true })
for (const item of ordered) {
  const { id, title } = item
  if (vectorMatches[id] || item.vector || item.kind === 'letters-patent' || id === windowPhoto) continue
  const source = item.original ? resolve(root, ACQUISITION_DIR, 'assets', item.original) : resolve(root, 'src/arms/images', item.file)
  const sourceSha256 = hash(readFileSync(source))
  const other = seen.get(sourceSha256) ?? await confirmedCopy(id, source, originals)
  if (other) {
    if (manifest[other]) {
      const { mottos, ...drawing } = manifest[other]
      manifest[id] = { ...drawing, sourceSha256, sharedWith: other, ...registeredMottos(id) }
      if (id === 'victoria-current') {
        const frame = [451, 427, -19, -16, drawing.width, drawing.height]
        Object.assign(manifest[id], { frame, ...armReview(item, 451) })
        if (proofDir && (!requested.length || requested.includes(other))) {
          const { native } = await decode(source, {})
          const svg = placed(readFileSync(resolve(root, 'public', drawing.file), 'utf8'), frame)
          report[id] = await compare({ native, svg }, 'light', proofDir, id)
        }
      }
    }
    continue
  }
  seen.set(sourceSha256, id)
  originals.set(id, source)
  if (requested.length && !requested.includes(id)) continue
  const { width, height } = await sharp(source).metadata()
  const side = Math.max(width, height)
  const settings = process.env.POFBC_FITTER === 'curves' ? curveArmFit(item, side) : armFit(item, side)
  const ref = existing[id] ?? shared[id]
  const file = ref ? gallery[ref].file : 'arms/reconstructions/' + id + '.svg'
  const { note, attention } = armReview(item, side)
  const path = resolve(root, 'public', file)
  const master = masterFor(id)
  const layer = master && { ...manifest[master], svg: readFileSync(resolve(root, 'public', manifest[master].file), 'utf8') }
  if (layer && hash(layer.svg) !== layer.sha256) throw Error('Rebuild ' + master)
  const drawing = existing[id]
    ? { ...await decode(source, {}), svg: readFileSync(path, 'utf8') }
    : await drawArm({ source, title, id, note, settings, master: layer, motto: registeredMottos(id).mottos?.[0] })
  // Page 1 of the 2020 public hearing minutes, PDF object 24, uses this
  // black-and-white file as a stencil. Preserve its original bytes and
  // match the polarity of the actual impression for display and proof.
  let reference
  if (id === 'port-moody-simplified-mono-2020') {
    reference = 'port-moody-minutes.png'
    const print = resolve(root, 'src/arms/images', reference)
    await sharp(source).negate({ alpha: false }).png().toFile(print)
    drawing.native = (await decode(print, {})).native
  }
  drawing.svg = letterScroll(id, drawing.svg)
  const { svg } = drawing
  const sha256 = hash(svg)
  if (existing[id]) {
    if (sha256 !== gallery[ref].sha256) throw Error(id)
  } else {
    writeFileSync(path, svg)
    if (ref) Object.assign(gallery[ref], { sha256, bytes: Buffer.byteLength(svg) })
  }
  manifest[id] = { file, sourceSha256, sha256, width, height, note, ...registeredMottos(id),
    ...(reference && { reference }), ...(master && { master }),
    ...(sharedParts[id] && { component: sharedParts[id] }),
    ...(attention && { attention: true }), ...(ref && { gallery: ref }) }
  const proof = await compare(drawing, 'light', proofDir, id)
  if (process.env.PNG_DIR) await exportPng(svg, process.env.PNG_DIR, id)
  report[id] = { ...proof, bytes: svg.length, inks: drawing.colours }
  console.log(id, proof.mean, proof.over64, Math.round(svg.length / 1024), drawing.colours)
}
for (const id of requested) if (!manifest[id] || manifest[id].sharedWith) throw Error('Expected a primary source ' + id)
writeFileSync(index, JSON.stringify(manifest, null, 2) + '\n')
for (const [id, ref] of Object.entries(shared)) {
  if (!manifest[id]) continue
  const current = JSON.parse(readFileSync(drawingsPath))
  Object.assign(current[ref], { sha256: manifest[id].sha256, bytes: gallery[ref].bytes })
  writeFileSync(drawingsPath, JSON.stringify(current, null, 2) + '\n')
}
if (proofDir) {
  const summary = resolve(proofDir, 'scores.json')
  const previous = requested.length && existsSync(summary) ? JSON.parse(readFileSync(summary)) : {}
  writeFileSync(summary, JSON.stringify({ ...previous, ...report }, null, 2) + '\n')
}
