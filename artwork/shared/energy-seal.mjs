// Rebuild the one-ink impression from the catalogue drawing and measured type.
// Measurements use the untrimmed 403 x 391 forecast cover crop as the registration frame.
import { readFileSync } from 'node:fs'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import { openSync } from 'fontkit'
import letters from './energy-lettering.json' with { type: 'json' }
import catalogue from '../../research/identity/arms-variants-2026-11-14/catalogue.json' with { type: 'json' }

const ink = '#151515'
const paper = '#ffffff'
const face = openSync(new URL('../../src/fonts/stand-in/texgyreheros-bold.ttf', import.meta.url))
const master = catalogue.entries.find(entry => entry.id === 'reconstruction-colour-ornate')
if (master.catalogueNumber !== 33) throw Error('Check the number of the ornate reconstruction')

function inscription(label, positions) {
  if (positions.map(([letter]) => letter).join('') !== label.replaceAll(' ', '')) throw Error(label)
  const glyphs = positions.map(([letter, x, y, angle, width, height], i) => {
    const glyph = face.glyphForCodePoint(letter.codePointAt(0))
    const { minX, minY, maxX, maxY } = glyph.bbox
    const outline = glyph.path.mapPoints((a, b) => [
      width * ((a - minX) / (maxX - minX) - 0.5),
      height * (0.5 - (b - minY) / (maxY - minY)),
    ]).toSVG()
    return `    <path id="${label.split(' ')[0].toLowerCase()}-${i + 1}-${letter}" transform="translate(${x} ${y}) rotate(${angle})" d="${outline}"/>`
  })
  return `  <g aria-label="${label}" fill="${ink}">\n${glyphs.join('\n')}\n  </g>`
}

function engravedArms() {
  const file = new URL('../../research/identity/arms-variants-2026-11-14/' + master.imagePath, import.meta.url)
  const document = new DOMParser().parseFromString(readFileSync(file, 'utf8'), 'image/svg+xml')
  const byId = id => document.getElementById(id)
  const palette = { '#168fc1': ink, '#171513': ink, '#cd365a': ink, '#ae3343': ink,
    '#ffc928': paper, '#fff5df': paper, '#ee3429': paper }
  // Keep the drawing's original layers, shield clipping and outlined motto. Match the
  // dark velvet of the crown and the clear centre of the sun on the annual report.
  for (const node of Array.from(document.getElementsByTagName('*'))) {
    if (node.tagName === 'path' && !node.getAttribute('d')) {
      node.parentNode.removeChild(node)
      continue
    }
    for (const attr of ['fill', 'stroke']) {
      const colour = node.getAttribute(attr)
      if (!colour || colour === 'none') continue
      if (!palette[colour]) throw Error('Unmapped ink ' + colour)
      const velvet = colour === '#ee3429' && node.parentNode === byId('royal-crown')
      node.setAttribute(attr, velvet ? ink : palette[colour])
    }
  }
  byId('sun-rays').setAttribute('stroke-width', '6')
  byId('cross-of-st-george').setAttribute('stroke-width', '4')
  const disk = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
  for (const [attr, value] of Object.entries({ id: 'seal-sun', cx: 671, cy: 988, r: 75, fill: paper, stroke: ink, 'stroke-width': 6 })) {
    disk.setAttribute(attr, String(value))
  }
  byId('setting-sun').appendChild(disk)
  const serializer = new XMLSerializer()
  return Array.from(document.documentElement.childNodes)
    .filter(node => node.nodeType === 1 && !['title', 'desc'].includes(node.tagName))
    .map(node => serializer.serializeToString(node)).join('\n')
}

export function energySeal() {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="403" height="391" viewBox="0 0 403 391" role="img" aria-labelledby="title desc">
  <title id="title">British Columbia Energy Commission seal · reconstruction</title>
  <desc id="desc">One-ink adaptation of British Columbia arms no. 33. Ring lettering fitted to the September 1978 forecast. The 1975 annual report shows the ram and the clear centre of the sun. Fine engraving and type are approximate.</desc>
  <g id="provincial-arms" data-specimen="${master.id}" transform="translate(95 75.3) scale(.171 .175)">
${engravedArms()}
  </g>
${inscription('BRITISH COLUMBIA', letters.slice(0, 15))}
${inscription('ENERGY COMMISSION', letters.slice(15))}
</svg>\n`
}
