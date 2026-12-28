// node artwork/reconstruction/import-covers.mjs directory
// Put each cited PDF in directory under its asset ID plus .pdf. Extraction
// recipes (region, page, count and PDF digest) live on the publication assets.
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { DOMParser } from '@xmldom/xmldom'
import { hash, escapeXml } from './contours.mjs'

const directory = process.argv[2]
const index = 'src/gallery/publicationArtwork.json'
const publications = JSON.parse(readFileSync(index))
const all = (doc, tag) => Array.from(doc.getElementsByTagName(tag))
function extract(id, { page, region, pdfSha256, paths = 0, glyphs = 0 }, positionsOnly = false) {
  const pdf = resolve(directory, id + '.pdf')
  if (hash(readFileSync(pdf)) !== pdfSha256) throw Error('Expected the archived edition of ' + id)
  const source = execFileSync('python3', ['-c', `
import sys, fitz
sys.path.insert(0, 'scripts')
from pdf_vector_region import produce
with fitz.open(sys.argv[1]) as d:
    page = d[${page - 1}]
    if ${glyphs} and not ${Number(positionsOnly)}:
        assert all(d.extract_font(f[0])[3] for f in page.get_fonts() if 'Arial-' in f[3] and 'Narrow' not in f[3])
    data, box, count = produce(dict(id='mark', page=${page}, region=${JSON.stringify(region)}), d)
    assert count == dict(paths=${paths}, glyphs=${glyphs}, images=0, text=0), count
    sys.stdout.buffer.write(data)
`, pdf], { encoding: 'utf8' })
  return new DOMParser().parseFromString(source, 'image/svg+xml')
}

const letters = doc => all(doc, 'use').filter(node => node.getAttribute('data-text').trim()).map(node => ({
  letter: node.getAttribute('data-text'),
  d: doc.getElementById(node.getAttribute('xlink:href').slice(1)).getAttribute('d'),
  matrix: node.getAttribute('transform')
}))

function tribunal(doc) {
  const glyphs = letters(doc)
  if (glyphs.map(g => g.letter).join('') !== 'Workers’CompensationAppealTribunalWCAT') throw Error('Check WCAT lettering')
  const path = ({ d, matrix }) => `  <path transform="${matrix}" d="${d}"/>`
  return `<g fill="#ffffff">
<g id="initials">
${glyphs.slice(-4).map(path).join('\n')}
</g>
<g id="tribunal-name">
${glyphs.slice(0, -4).map(path).join('\n')}
</g>
</g>`
}

const stable = value => +value.toFixed(5)
for (const record of publications) {
  for (const asset of record.assets) {
    if (!asset.extraction.pdfSha256) continue
    const doc = extract(asset.id, asset.extraction)
    const [x, y, w, h] = doc.documentElement.getAttribute('viewBox').split(' ').map(Number)
    // The PDF region extractor measures paths at their centre lines.
    const pad = all(doc, 'path').some(p => p.getAttribute('stroke')) ? .18 : .005
    const bounds = [x - pad, y - pad, w + 2 * pad, h + 2 * pad].map(stable)
    const scale = Math.round(1400 / bounds[2])
    const body = asset.extraction.glyphs ? tribunal(doc)
      : doc.documentElement.toString().split(/<svg\b[^>]*>/)[1].split('</svg>')[0].trim()
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${stable(bounds[2] * scale)}" height="${stable(bounds[3] * scale)}" viewBox="${bounds.join(' ')}" role="img" aria-labelledby="title desc">
<title id="title">${escapeXml(asset.publisher + ' · ' + asset.label)}</title>
<desc id="desc">${escapeXml(asset.sourceLocator + ' ' + asset.extraction.method)}</desc>
${body}
</svg>
`
    if (/<(use|text|image|foreignObject|script)\b|href=|data:image/i.test(svg)) throw Error('Check ' + asset.id)
    asset.sha256 = hash(svg)
    writeFileSync('public/' + asset.file, svg)
    console.log(asset.id, asset.sha256)
  }
}

// A separate version places the same glyphs at the positions in the 2012
// cover. That document names the faces but has no embedded outlines.
// Retain its matrices only. Never use the PDF viewer's substitution paths.
const cover = extract('wcat-upright', {
  pdfSha256: '8cf6173e8197f9bd3eae533889d9df93674e5654b0ee05e23f2793cac69e8b1d',
  page: 2, region: [110, 652, 512, 722], glyphs: 43
}, true)
const type = letters(cover)
if (type.map(g => g.letter).join('') !== 'WCATWorkers’CompensationAppealTribunal') throw Error('Check 2012 placement')
writeFileSync('artwork/reconstruction/gallery/wcat-2012.json',
  JSON.stringify(type.map(g => g.matrix), null, 2) + '\n')
writeFileSync(index, JSON.stringify(publications, null, 2) + '\n')
