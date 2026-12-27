// Rebuild gallery artwork from its cited sources. Always resolve the particular
// file in derivedFrom. A single entry can collect several printed versions.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { findGalleryEntry } from '../../src/gallery/collections.js'
import { hash, escapeXml, decode } from './contours.mjs'
import { compare, placed } from './proof.mjs'
import { details } from './gallery-fits.mjs'
import { gamesMarks } from './gallery/games.mjs'
import { reportMarks } from './gallery/reports.mjs'
import { medals } from './gallery/medals.mjs'
import { asi } from './gallery/asi.mjs'
import { guideBadges } from './gallery/guide-badges.mjs'
import { wineStores } from './gallery/wine-stores.mjs'
import { tourismWordmarks } from './gallery/tourism-wordmarks.mjs'
import { tourismPictures } from './gallery/tourism-pictures.mjs'
import { island } from './gallery/island.mjs'
import { trails } from './gallery/trails.mjs'
import { wayfinding } from './gallery/wayfinding.mjs'
import { outfitters } from './gallery/outfitters.mjs'
import { naramata } from './gallery/naramata.mjs'
import { inserts } from './gallery/inserts.mjs'
import { gateway } from './gallery/gateway.mjs'
import { museums } from './gallery/museum.mjs'
import { kelowna } from './gallery/kelowna.mjs'
import { northernAirports } from './gallery/northern-airports.mjs'
import { airportSignatures } from './gallery/airport-signatures.mjs'
import { libraryBlock } from './gallery/linocut.mjs'
import { fundAndStores } from './gallery/fund-and-stores.mjs'
import { regional } from './gallery/regional.mjs'
import { thompsonNicola } from './gallery/thompson-nicola.mjs'
import { districtPrints } from './gallery/district-prints.mjs'
import { northernTowns } from './gallery/northern-towns.mjs'
import { visitorLettering } from './gallery/visitor-lettering.mjs'
import { anmore } from './gallery/anmore.mjs'
import { reportComponents } from './gallery/report-marks.mjs'
import { municipalParts } from './gallery/municipal-parts.mjs'
import { portHardy } from './gallery/port-hardy.mjs'
import { civicHeaders } from './gallery/civic-headers.mjs'
import { forestBoard } from './gallery/forest-board.mjs'
import { districtCrest } from './gallery/hardy-crest.mjs'
import { historicalDistricts } from './gallery/historical-districts.mjs'
import { sharedDistricts } from './gallery/shared-districts.mjs'
import { district50 } from './gallery/district-50.mjs'
import { flightDetails } from './gallery/shared-airports.mjs'
import { boardHands } from './gallery/board-hands.mjs'
import { legalServices } from './gallery/legal-services.mjs'
import { fishingAssociation } from './gallery/fishing-association.mjs'
import { outdoorPlay } from './gallery/outside-play.mjs'
import { granisle } from './gallery/granisle.mjs'
import { spallumcheen } from './gallery/spallumcheen.mjs'
import { princeGeorge } from './gallery/prince-george.mjs'
import { campbellRiver } from './gallery/campbell-river.mjs'
import { cariboo } from './gallery/cariboo.mjs'
import { shading } from './gallery/shading.mjs'
import { colourways } from './gallery/colourways.mjs'
import { geology } from './gallery/geology.mjs'
import { taylor } from './gallery/taylor.mjs'
import { institute } from './gallery/institute.mjs'
import { publicHealth } from './gallery/badge.mjs'
import { council } from './gallery/council.mjs'
import { okanagan } from './gallery/okanagan.mjs'
import { chetwynd } from './gallery/chetwynd.mjs'
import { bulkley } from './gallery/bulkley.mjs'
import { civicMarks } from './gallery/civic-marks.mjs'
import { campaigns } from './gallery/campaigns.mjs'
import { forests } from './gallery/forests.mjs'
import { moyie } from './gallery/moyie.mjs'
import { nvit } from './gallery/nvit.mjs'
import { orbit } from './gallery/orbit.mjs'
import { initials } from './gallery/initials.mjs'
import { courts } from './gallery/courts.mjs'
import { editions } from './gallery/editions.mjs'
import { printedComponents } from './gallery/printed-components.mjs'
import { commissions } from './gallery/commissions.mjs'
import { illustrated } from './gallery/illustrated.mjs'
import { electric } from './gallery/electric.mjs'
import { script } from './gallery/printed-script.mjs'
import { signatures } from './gallery/signatures.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const index = resolve(root, 'src/gallery/rasterReconstructions.json')
const records = JSON.parse(readFileSync(index))
const args = process.argv.slice(2)
const list = args.includes('--list')
const proofOnly = args.includes('--proof-only')
const requested = args.filter(arg => !['--list', '--proof-only'].includes(arg))
// Use the same curve fitter as the registered exports. An explicit choice
// of the original Potrace fitter is still available to illustrators.
process.env.POFBC_FITTER ??= 'curves'
const drawings = { ...princeGeorge, ...spallumcheen, ...granisle, ...outdoorPlay, ...fishingAssociation, ...legalServices, ...boardHands, ...flightDetails, ...district50, ...sharedDistricts, ...historicalDistricts, ...districtCrest, ...forestBoard, ...civicHeaders, ...portHardy, ...municipalParts, ...reportComponents, ...anmore, ...visitorLettering, ...northernTowns, ...districtPrints, ...thompsonNicola, ...regional, ...fundAndStores, ...libraryBlock, ...airportSignatures, ...northernAirports, ...kelowna, ...museums, ...gateway, ...inserts, ...naramata, ...outfitters, ...wayfinding, ...trails, ...island, ...tourismPictures, ...tourismWordmarks, ...wineStores, ...guideBadges, ...asi, ...medals, ...reportMarks, ...gamesMarks, ...cariboo, ...shading, ...colourways, ...geology, ...taylor, ...institute, ...publicHealth, ...council, ...okanagan, ...chetwynd, ...bulkley, ...civicMarks, ...campaigns, ...forests, ...moyie, ...nvit, ...orbit, ...initials, ...courts, ...editions, ...printedComponents, ...commissions, ...illustrated, ...electric, ...script, ...signatures, ...campbellRiver }
const pub = file => resolve(root, 'public', file)

function reference(id) {
  const entry = findGalleryEntry(id)
  if (!entry?.versions || !records[id]) throw Error('Missing source record for ' + id)
  const original = entry.versions.find(item => item.id === records[id].sourceId)
  if (!original || original.reconstruction || original.isVector) throw Error('Check source for ' + id)
  return { source: pub(original.file), title: original.label ?? entry.label, id: original.id, sha256: original.sha256 }
}

// Working recipes can describe material still under review. Only an
// expressly registered recipe may overwrite the catalogue's illustration.
const pending = []
for (const id of requested) {
  if (!Object.hasOwn(drawings, id)) throw Error('Unknown drawing ' + id)
  if (records[id]?.builder !== 'gallery') throw Error('No registered gallery build for ' + id)
}
for (const [id, record] of Object.entries(records)) {
  if (record.builder === 'gallery' && !drawings[id]) throw Error('Missing recipe for ' + id)
}
for (const [id, spec] of Object.entries(drawings)) {
  if (requested.length && !requested.includes(id)) continue
  const record = records[id]
  if (record?.builder !== 'gallery') continue
  const ref = reference(id)
  if (list) {
    console.log(id, ref.id, record.file)
    continue
  }
  const { notes, fidelityNote, fill = '#000000' } = spec
  const crop = details[id]?.rect
  const drawing = await decode(ref.source, { crop })
  if (ref.sha256 && hash(drawing.bytes) !== ref.sha256) throw Error('Source changed for ' + id)
  // A browser reports integer pixel dimensions for SVGs. Retain the
  // fractional PDF viewBox so the fitted paths still meet the page edges.
  if (!crop && ref.source.endsWith('.svg')) {
    const box = drawing.bytes.toString().match(/\bviewBox="([^"]+)"/)[1].split(/[ ,]+/).map(Number)
    drawing.width = box[2]
    drawing.height = box[3]
  }
  const { width: originalWidth, height: originalHeight } = drawing
  const [width, height] = spec.canvas ?? [originalWidth, originalHeight + (spec.extraHeight ?? 0)]
  if (spec.canvas && !details[id]?.placement) throw Error('Provide a comparison placement for ' + id)
  const body = await spec.body({ ...ref, crop, reference, drawing })
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(ref.title)} · ${record.preliminary ? 'preliminary ' : ''}reconstruction</title>
  <desc id="desc">${escapeXml(notes + ' ' + fidelityNote)}</desc>
  <g id="design" data-source="${ref.id}" data-sha256="${hash(drawing.bytes)}" fill="${fill}" fill-rule="evenodd">
${body}
  </g>
</svg>
`
  if (/<(image|text|script|foreignObject)\b|\bhref\s*=|data:image/i.test(svg) || /NaN|undefined/.test(svg)) {
    throw Error('Invalid drawing ' + id)
  }
  const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map(match => match[1])
  if (new Set(ids).size !== ids.length) throw Error('Duplicate ID in ' + id)
  for (const [, target] of svg.matchAll(/url\(#([^)]+)\)/g)) {
    if (!ids.includes(target)) throw Error('Missing definition ' + target + ' in ' + id)
  }
  pending.push([pub(record.file), svg])
  Object.assign(record, { sha256: hash(svg), notes, fidelityNote, reconstructionDate: '2026-12-27' })
  if (record.bytes != null) record.bytes = Buffer.byteLength(svg)
  const ground = details[id]?.paper ?? (record.darkBackground ? 'dark' : 'light')
  // The source can include only part of a complete signature. Honour its
  // published crop and any measured offset in both proofing and registration.
  const fit = details[id]?.placement
  const frame = fit ? [originalWidth, originalHeight, fit[0] - (crop?.[0] ?? 0), fit[1] - (crop?.[1] ?? 0), ...fit.slice(2)]
    : height === originalHeight ? null : [width, originalHeight, 0, 0, width, height]
  const proof = frame ? placed(svg, frame) : svg
  console.log(id, await compare({ ...drawing, svg: proof }, ground, process.env.PROOF_DIR, id))
}
// Validate every selection and render its proof before writing any output.
if (!list && !proofOnly && pending.length) {
  for (const [path, svg] of pending) writeFileSync(path, svg)
  writeFileSync(index, JSON.stringify(records, null, 2) + '\n')
}
