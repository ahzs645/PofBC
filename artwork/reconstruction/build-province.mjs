// Additional treatments in the provincial catalogue. Do not renumber the
// specimens or replace a reference with a drawing made from that reference.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { CATALOGUE_DIR, PROVINCE_SPECIMENS } from '../../src/arms/armsData.js'
import { compare, exportPng, placed } from './proof.mjs'
import { decode, hash } from './contours.mjs'
import { otherPrints } from './province/other-prints.mjs'
import { lowCrown } from './province/low-crown.mjs'
import { guide } from './province/guide.mjs'
import { objects } from './province/objects.mjs'
import { earlier } from './province/earlier.mjs'
import { foley } from './province/foley.mjs'
import { proposals } from './province/lorne.mjs'
import { printing } from './province/printing.mjs'
import { recent, ambulance } from './province/recent.mjs'

process.env.POFBC_FITTER ??= 'curves'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const output = process.env.PROOF_DIR
const index = resolve(root, 'src/arms/provinceDrawings.json')
const path = file => resolve(root, 'public', file)
const spec = number => PROVINCE_SPECIMENS.find(entry => entry.number === number)
const image = number => resolve(root, CATALOGUE_DIR, 'reference', spec(number).image)
const requested = process.argv.slice(2).map(Number)
const jobs = { ...earlier, ...guide, ...objects, 3: proposals, 9: { build: foley }, ...lowCrown, ...otherPrints, ...printing, ...recent }
const records = existsSync(index) && requested.length ? JSON.parse(readFileSync(index)) : {}
const proofs = {}
const save = (file, value) => writeFileSync(file, JSON.stringify(value, null, 2) + '\n')
const toFrame = (box, w, h, x, y) => [w, h, +(box[0] - x).toFixed(3), +(box[1] - y).toFixed(3), ...box.slice(2)]

function updateBadge(master) {
  const file = 'identity-collected/reconstructions/bc-ambulance-service.svg'
  const id = 'source-recovered-bc-ambulance-service'
  const list = resolve(root, 'src/gallery/rasterReconstructions.json')
  const gallery = JSON.parse(readFileSync(list))
  const svg = ambulance(master)
  if (/<image|data:image|\bhref=/.test(svg)) throw Error('Bitmap in badge')
  writeFileSync(path(file), svg)
  gallery[id] = {
    sourceId: id, reconstructionOf: id, file, sha256: hash(svg), darkBackground: false,
    notes: 'The two navy rings and both arcs of lettering are the earlier project paths. The centre uses the same reconstructed colour drawing as Nos. 22 and 24 of the provincial catalogue.',
    fidelityNote: 'The earlier version embeds a bitmap from the supplied badge. This version replaces that centre with editable paths. The shading and motto are approximate.',
    reconstructionDate: '2026-12-27',
    references: [{ label: 'Provincial Secretary’s annual report · colour plate on page 8', url: spec(22).sources[0].url + '#page=8' }]
  }
  save(list, gallery)
}

for (const n of requested) if (!jobs[n]) throw Error('Unknown provincial drawing ' + n)
for (const [key, job] of Object.entries(jobs)) {
  const n = Number(key)
  if (requested.length && !requested.includes(n) && !requested.includes(job.use ?? job.from)) continue
  const { id, title } = spec(n)
  const { rect, placement, use, from } = job
  const source = image(n)
  const original = await decode(source, { crop: rect })
  const { width, height } = original.native.info
  const full = rect && await sharp(source).metadata()
  const crop = rect && { rect, width: full.width, height: full.height }
  const frame = placement && toFrame(placement, width, height, rect?.[0] ?? 0, rect?.[1] ?? 0)
  const master = (use || from) && records[spec(use ?? from).id]
  const file = use ? master?.file : 'arms/reconstructions/province-' + id + '.svg'
  let svg
  if (use || from) {
    if (!master || hash(readFileSync(path(master.file))) !== master.sha256) throw Error('Rebuild No. ' + (use ?? from))
    svg = readFileSync(path(master.file), 'utf8')
  }
  if (!use) {
    const built = await job.build({ id, title, source, original, rect, image }, svg)
    svg = built.svg
    if (/<(?:image|script|text|foreignObject)\b|\bhref=(?!"#period-arms")|data:image|NaN/.test(svg)) throw Error('Check ' + id)
    mkdirSync(dirname(path(file)), { recursive: true })
    writeFileSync(path(file), svg)
    if (n === 22) updateBadge(svg)
  }
  records[id] = { file, sha256: hash(svg), sourceSha256: hash(original.bytes), crop, frame, use, from }
  if (process.env.PNG_DIR) await exportPng(svg, process.env.PNG_DIR, id)
  proofs[id] = await compare({ native: original.native, svg: frame ? placed(svg, frame) : svg }, 'light', output, id)
  console.log(n, id, svg.length, proofs[id])
}
save(index, Object.fromEntries(PROVINCE_SPECIMENS.filter(({ id }) => records[id]).map(({ id }) => [id, records[id]])))
if (output) {
  const scores = resolve(output, 'scores.json')
  save(scores, { ...(requested.length && existsSync(scores) ? JSON.parse(readFileSync(scores)) : {}), ...proofs })
}
