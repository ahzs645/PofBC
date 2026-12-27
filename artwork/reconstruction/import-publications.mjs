// node artwork/reconstruction/import-publications.mjs path/to/LLBC-pdfs
// Named by the final component of each LLBC handle, without the wrapper's query string.
// Read the original outlines, with the repository's region extractor and PyMuPDF 1.26.6.
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { DOMParser } from '@xmldom/xmldom'
import sharp from 'sharp'
import { hash } from './contours.mjs'

const publicationIndex = 'src/gallery/publicationArtwork.json'
const publications = JSON.parse(readFileSync(publicationIndex))
const assets = publications.flatMap(r => r.assets)
const directory = process.argv[2]
const checksums = {
  323251: '3a86aff1e046d8b516521bba67afaa8dd4026b716adaa47d88817f1d29949e87',
  274012: '5ed1908fcb76c21353ed5c60febe20284cdcf53bead08ee0263cfeb9fac7645e',
  284583: '5c7a45ec77ded0b2cb0a5c9df6022aecd92a8dd934df828f76d5f4605a07aeb2',
  289618: '62570cde7dc56ca401974b9d1ddddf93d855069a8726cfe3a760870e755e9d1a',
  289613: '37dc18ba8d6ebce4e6e7961a9ec85de21da63c1edf4a889e58ba4d6ece1dd3c0'
}

function region(id, page, rect, paths, glyphs = 0) {
  const pdf = resolve(directory, id + '.pdf')
  if (hash(readFileSync(pdf)) !== checksums[id]) throw Error('Expected LLBC document ' + id)
  const svg = execFileSync('python3', ['-c', `
import fitz, sys
sys.path.insert(0, 'scripts')
from pdf_vector_region import produce
with fitz.open(sys.argv[1]) as doc:
    p = doc[${page - 1}]
    if ${id} == 274012:
        assert doc.extract_font(p.get_fonts()[0][0])[3]
    svg, _, n = produce(dict(page=${page}, region=${JSON.stringify(rect)}, id=${id}), doc)
    assert n == dict(paths=${paths}, glyphs=${glyphs}, images=0, text=0), n
    sys.stdout.buffer.write(svg)
`, pdf], { encoding: 'utf8' })
  return new DOMParser().parseFromString(svg, 'image/svg+xml')
}

const all = (doc, tag) => Array.from(doc.getElementsByTagName(tag))
const visible = doc => all(doc, 'path').filter(p => ['g', 'svg'].includes(p.parentNode.localName))
const glyphs = doc => all(doc, 'use').filter(u => u.getAttribute('data-text') !== ' ').map(u => {
  const char = u.getAttribute('data-text')
  const outline = doc.getElementById(u.getAttribute('xlink:href').slice(1))
  return { char, d: outline.getAttribute('d'), matrix: u.getAttribute('transform') }
})

function publish(id, title, box, width, height, body) {
  const entry = assets.find(a => a.id === id)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${box}" role="img" aria-labelledby="title desc">
<title id="title">${title}</title>
<desc id="desc">${entry.extraction.method}</desc>
${body}
</svg>
`
  if (/<(use|text|image)\b|href=|data:image/.test(svg)) throw Error(id)
  entry.sha256 = hash(svg)
  writeFileSync('public/' + entry.file, svg)
  console.log(id, entry.sha256)
}

const map = region(323251, 2, [670, 280, 772, 387], 233)
const elements = visible(map)
if (elements.filter(p => p.getAttribute('fill') === '#dedfdf').length !== 230) throw Error('Check coastline')
const lines = elements.slice(-3).map((p, i) =>
  `<g id="${['british-columbia', 'multicultural', 'advisory-council'][i]}">${p}</g>`)
const outline = all(map, 'clipPath')[0]
publish('multicultural-council-outline-2008', 'British Columbia Multicultural Advisory Council',
  '674.339 289.125 91.321 91.238', 913.21, 912.38,
  `<defs>${outline}</defs>
<g clip-path="url(#clip_37)">
<g id="coastline">
${elements.slice(0, -3).join('\n')}
</g>
${lines.join('\n')}
</g>`)

const fish = region(274012, 2, [266, 95, 372, 240], 5, 19)
const type = glyphs(fish)
if (type.map(g => g.char).join('') !== 'FISHERIESRENEWALBC') throw Error('Check inscription')
const [panel, ...curves] = visible(fish)
const inscription = type.map(({ d, matrix }) => `  <path transform="${matrix}" d="${d}"/>`)
publish('fisheries-renewal-black-1998', 'Fisheries Renewal BC', '268.445 96.647 102.076 141.782', 1020.76, 1417.82,
  `${panel}
<g fill="#ffffff">
<g id="fisheries">
${inscription.slice(0, 9).join('\n')}
</g>
<g id="renewal-bc">
${inscription.slice(9).join('\n')}
</g>
<g id="fish-and-reflection">
${curves.join('\n')}
</g>
</g>`)

// Record only the components the documents actually supply. The 1998/99
// colour report references Futura-Bold without embedding its outlines.
const colourFish = region(284583, 2, [230, 163, 370, 346], 205, 19)
const arch = region(289613, 4, [390, 42, 485, 68], 1)
const stencil = resolve(directory, '289618.pdf')
if (hash(readFileSync(stencil)) !== checksums[289618]) throw Error('Expected Towards a Learning Province')
const alpha = execFileSync('python3', ['-c', `
import fitz, sys
with fitz.open(sys.argv[1]) as doc:
    m = fitz.Pixmap(doc, 236)
    assert doc[1].get_images()[0][0] == 236
    assert m.alpha and m.n == 1 and m.width == 1500 and m.height == 636
    sys.stdout.buffer.write(m.samples)
`, stencil])
const paper = await sharp(alpha, { raw: { width: 1500, height: 636, channels: 1 } })
  .negate().toColourspace('b-w').png().toBuffer()
const specimen = assets.find(a => a.id === 'c2t2-wave-2000')
writeFileSync('public/' + specimen.file, paper)
specimen.sha256 = hash(paper)
const parts = {
  fish: { handle: 284583, page: 2, d: visible(colourFish).slice(-2).map(p => p.getAttribute('d')) },
  centre: {
    handle: 289613, page: 4, d: visible(arch)[0].getAttribute('d')
  }
}
writeFileSync('artwork/reconstruction/gallery/report-parts.json', JSON.stringify(parts, null, 2) + '\n')
writeFileSync(publicationIndex, JSON.stringify(publications, null, 2) + '\n')
