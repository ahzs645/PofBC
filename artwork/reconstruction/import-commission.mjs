// node artwork/reconstruction/import-commission.mjs AnnualReport0001.pdf
// https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/5aa9e770-a39a-4f4a-8458-c2e563993b73/content
// PyMuPDF 1.26.6 is used only to read the PDF's geometry and inspect XObjects.
import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { DOMParser } from '@xmldom/xmldom'
import { hash, decode } from './contours.mjs'
import { compare } from './proof.mjs'

const sha = 'b254550c2d1e67a1b06b9d318482bd777f96dba50b78877beb4564cdd48ea43a'
const pdf = process.argv[2]
if (hash(readFileSync(pdf)) !== sha) throw Error('Expected the original 2000/01 annual report')
const data = execFileSync('python3', ['-c', `
import fitz, sys
document = fitz.open(sys.argv[1])
for ref in [221,222,223,224]:
    assert not any(fitz.Pixmap(document,ref).samples)
print(document[1].get_svg_image())
`, pdf], { encoding: 'utf8', maxBuffer: 5e6 })

const tree = new DOMParser().parseFromString(data, 'image/svg+xml')
const paths = Array.from(tree.getElementsByTagName('path')).filter(el => el.parentNode.localName === 'g')
const clip = n => tree.getElementById('clip_' + n).getElementsByTagName('path')[0].getAttribute('d')
if (paths.length !== 97 || clip(5) !== paths[44].getAttribute('d') || clip(7) !== clip(5)) throw Error('Verify clipping paths')

// Use the sun's original outline. XObject 220 is a 41 × 31 ramp, clipped to
// these same rays. A two-stop ramp follows the grey samples along its radii.
// The remaining XObjects are entirely black, so their clipping paths suffice.
const clips = { 57: 9, 65: 11, 66: 13, 80: 15 }
const geometry = []
for (let i = 4; i < 92; i++) {
  const path = paths[i]
  if (path.getAttribute('transform') !== 'matrix(1,0,0,-1,0,792)' || path.hasAttribute('fill-rule')) throw Error('Check path ' + i)
  if (i === 4) geometry.push('<g id="commission-name">')
  if (i === 40) geometry.push('</g>', '<g id="provincial-sun">')
  const ink = i === 44 ? 'url(#rays)' : path.getAttribute('fill')
  geometry.push('  <path' + (ink ? ' fill="' + ink + '"' : '') + ' d="' + path.getAttribute('d') + '"/>')
  if (clips[i]) geometry.push('  <path d="' + clip(clips[i]) + '"/>')
}
geometry.push('</g>')
const id = 'historical-source-human-rights-2001-lockup'
const index = 'src/gallery/rasterReconstructions.json'
const records = JSON.parse(readFileSync(index))
const record = records[id]
const notes = 'The 36 letter outlines and the sun’s contours come from page 2 of the Commission’s 2000/01 annual report. Four solid black images are represented by their original clipping paths.'
const fidelityNote = 'The tonal transition on the rays is fitted to the small printed gradient. The blue of the cover remains in the source image.'
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="796" height="180" viewBox="375 54 199 45" role="img" aria-labelledby="title desc">
<title id="title">British Columbia Human Rights Commission · reconstruction</title>
<desc id="desc">${notes} ${fidelityNote}</desc>
<defs>
  <radialGradient id="rays" gradientUnits="userSpaceOnUse" cx="400.98" cy="712.6" r="21.55">
    <stop offset=".512" stop-color="#ffffff"/>
    <stop offset="1" stop-color="#000000"/>
  </radialGradient>
</defs>
<g data-source="${record.sourceId}" data-pdf-sha256="${sha}" transform="matrix(1,0,0,-1,0,792)" fill="#000000">
${geometry.join('\n')}
</g>
</svg>
`
writeFileSync('public/' + record.file, svg)
Object.assign(record, { sha256: hash(svg), notes, fidelityNote, reconstructionDate: '2026-12-27',
  references: [{label: 'Annual report 2000/01 · page 2', url: 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/273922'}] })
writeFileSync(index, JSON.stringify(records, null, 2) + '\n')
const { native } = await decode('public/identity-archival-reports/bchrc-2000-01-cover-colour.png', {})
console.log(id, await compare({ native, svg }, '#456baf', process.env.PROOF_DIR, id))
