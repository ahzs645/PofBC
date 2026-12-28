// node artwork/reconstruction/import-children.mjs 273883.pdf
// LLBC 123456789/273883, Weighing the Evidence (1999), PDF page 2.
// Keep the original 23 letter and punctuation outlines and the filled and stroked figures.
// The only sampled artwork inside the mark is one mathematically linear, single-row
// ramp, placed four times behind the original clipping paths.
import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { DOMParser } from '@xmldom/xmldom'
import { hash } from './contours.mjs'

const checksum = 'd13eaac12a1f893f719f6f3045423364b408d3836152902863a1d0663b73013c'
const file = process.argv[2]
if (hash(readFileSync(file)) !== checksum) throw Error('Expected the 1999 report supplied by LLBC')
const pdf = execFileSync('python3', ['-c', `
import fitz, sys
doc = fitz.open(sys.argv[1])
ramp = fitz.Pixmap(doc, 515)
assert ramp.width == 182 and ramp.height == 1
assert ramp.samples == b"".join(bytes([0,0,0,k]) for k in range(182))
assert len(doc[1].get_image_rects(515)) == 4
print(doc[1].get_svg_image())
`, file], { encoding: 'utf8', maxBuffer: 5e6 })
const dom = new DOMParser().parseFromString(pdf, 'image/svg+xml')
const paths = Array.from(dom.getElementsByTagName('path')).filter(el => el.getAttribute('fill') === '#00529c')
const ramps = []
const shape = element => {
  if (element.getAttribute('transform') !== 'matrix(1,0,0,-1,0,792)') throw Error('PDF axis changed')
  return element.getAttribute('d')
}
const shadows = [11, 14, 16, 18].map((clip, i) => {
  const mask = dom.getElementById('clip_' + clip)
  const path = shape(mask.getElementsByTagName('path')[0])
  const group = Array.from(dom.getElementsByTagName('g')).find(g => g.getAttribute('clip-path') === 'url(#clip_' + clip + ')')
  const placed = Array.from(group.getElementsByTagName('g')).find(g => g.hasAttribute('transform'))
  const [a, b, c, d, e, f] = placed.getAttribute('transform').slice(7, -1).split(',').map(Number)
  if (Math.abs(a * c + b * d) > .0001) throw Error('Non-orthogonal placement')
  // Invert the page axis and retain its registration. On paper, 181/255 black equals #4a4a4a.
  const x = n => +(e + n * a).toFixed(6)
  const y = n => +(792 - f - n * b).toFixed(6)
  ramps.push(`  <linearGradient id="shade-${i}" gradientUnits="userSpaceOnUse" x1="${x(.5)}" y1="${y(.5)}" x2="${x(181.5)}" y2="${y(181.5)}">
    <stop stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity=".70980392"/>
  </linearGradient>`)
  return `  <path fill="url(#shade-${i})" d="${path}"/>`
})
if (paths.length !== 25) throw Error('Unexpected shapes')
function group(name, start, end) {
  const stroke = start === 0 ? ' stroke="#00529c" stroke-width=".275"' : ''
  return `<g id="${name}"${stroke}>\n` + paths.slice(start, end).map(path => {
    if (stroke && shape(path) !== shape(path.nextSibling.nextSibling)) throw Error('Stroke does not follow path')
    return `  <path d="${shape(path)}"/>`
  }).join('\n') + '\n</g>'
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="652" viewBox="87.4 95.3 105 81.5" role="img" aria-labelledby="title desc">
<title id="title">The Children’s Commission</title>
<desc id="desc">Blue figures and lettering from the cover of the 1999 annual report. The four shadow shapes use the original linear tint ramp, converted to SVG gradients.</desc>
<defs>
${ramps.join('\n')}
</defs>
<g id="published" data-pdf-sha256="${checksum}" transform="matrix(1,0,0,-1,0,792)" fill="#00529c">
<g id="shadows">
${shadows.join('\n')}
</g>
${group('four-figures', 0, 2)}
${group('the', 2, 5)}
${group('childrens', 15)}
${group('commission', 5, 15)}
</g>
</svg>
`
const index = 'src/gallery/publicationArtwork.json'
const records = JSON.parse(readFileSync(index))
const agency = records.find(r => r.id === 'childrens-commission')
const master = agency.assets.find(a => a.id === 'childrens-commission-figures-blue')
writeFileSync('public/' + master.file, svg)
master.sha256 = hash(svg)
writeFileSync(index, JSON.stringify(records, null, 2) + '\n')
console.log(master.file, master.sha256)
