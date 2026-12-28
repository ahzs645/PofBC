// Page 3 survives inside the cropped, native monochrome example. Its crop
// shifts all illustration and glyph coordinates by (-164, -586) points.
// Recover the original marked exercises without downloading the PDF again.
import { readFileSync, writeFileSync } from 'node:fs'
import { DOMParser } from '@xmldom/xmldom'

const file = new URL('../../../src/arms/artwork/province-official-monochrome-sample.svg', import.meta.url)
const svg = readFileSync(file, 'utf8')
const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
const uses = Array.from(doc.getElementsByTagName('use'))
const round = n => +n.toFixed(6)
function move(matrix) {
  const parts = matrix.match(/-?(?:\d*\.?\d+)/g).map(Number)
  if (parts.length !== 6 || !matrix.startsWith('matrix(')) throw Error(matrix)
  parts[4] = round(parts[4] + 164)
  parts[5] = round(parts[5] + 586)
  return 'matrix(' + parts.join(',') + ')'
}

function label(text, position) {
  const start = uses.findIndex(n => n.getAttribute('data-text') === text[0] &&
    n.getAttribute('transform').endsWith(position + ')'))
  const chars = uses.slice(start, start + text.length)
  if (start === -1 || chars.map(c => c.getAttribute('data-text')).join('') !== text) throw Error(text)
  return chars.map(n => {
    const outline = doc.getElementById(n.getAttribute('xlink:href').slice(1))
    return { d: outline.getAttribute('d'), transform: move(n.getAttribute('transform')) }
  })
}
const group = Array.from(doc.getElementsByTagName('g')).find(e => e.getAttribute('clip-path') === 'url(#clip_32)')
const paths = Array.from(group.getElementsByTagName('path')).map(node => {
  const record = Object.fromEntries(Array.from(node.attributes).map(({ name, value }) => [name, value]))
  record.transform = move(record.transform)
  return record
})
const { fill, transform, d } = paths.pop()
const contours = d.split('M').slice(1).map(part => 'M' + part)
if (paths.length !== 25 || contours.length !== 22 || fill !== '#2251a3') throw Error('Review page 3')
const source = {
  sha256: '63c989830ffa9d761af1a2505ecbf15a943e7919f1dd113027a714b6ff4371f2',
  page: 3,
  sample: label('SAMPLE', ',146.0293,-75.95099'),
  labels: [label('[A]', ',9.25,-151.18'), label('[B]', ',146.5,-151.18'), label('[C]', ',283.75,-151.18')],
  shield: paths,
  wordmark: { fill, transform, contours }
}
writeFileSync(new URL('./guide.json', import.meta.url), JSON.stringify(source, null, 2) + '\n')
