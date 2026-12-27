// Keep the published PDFs intact. The following *comparisons* place those
// same contours on the ink and margins of the raster editions.
import { readFileSync } from 'node:fs'
import { DOMParser } from '@xmldom/xmldom'
import { contour } from '../contours.mjs'

function paths(key) {
  const file = new URL('../../../public/identity-archival-reports/' + key + '.svg', import.meta.url)
  const doc = new DOMParser().parseFromString(readFileSync(file, 'utf8'), 'image/svg+xml')
  return Array.from(doc.getElementsByTagName('path')).filter(p => p.parentNode.localName === 'g')
}
function layer(id, elements, [x, y, a, d, left, top], inks = {}) {
  const content = elements.map(p => {
    for (const key of ['fill', 'stroke']) {
      const colour = p.getAttribute(key)
      if (inks[colour]) p.setAttribute(key, inks[colour])
    }
    return '  ' + p.toString().replaceAll(' xmlns="http://www.w3.org/2000/svg"', '')
  }).join('\n')
  return `<g id="${id}" fill-rule="nonzero" transform="translate(${x} ${y}) scale(${a} ${d}) translate(${-left} ${-top})">
${content}
</g>`
}

function landscape(stacked) {
  // Both publications put the pond, sky and reeds in the first 22 pairs
  // of filled and stroked paths. Use the larger print for both placements.
  const wide = paths('hctf-foundation-horizontal-plan')
  const type = stacked ? paths('hctf-foundation-stacked-quality-waters') : wide
  if (wide.length !== 79 || type.length !== 79) throw Error('Check HCTF group ranges')
  return layer('pond-and-reeds', wide.slice(0, 44), stacked
    ? [174.2, 4.4, 6.656, 6.651, 15.682, 592.882]
    : [29.1, 25.85, 4.551, 4.568, 15.682, 592.882],
  { '#4d90cd': '#4b90cd', '#2fb457': '#30b457' }) + '\n' +
    layer('foundation-name', type.slice(44), stacked
      ? [.406, 2.8, 12.045, 12.055, 100.608, 70.061]
      : [29.7, 25.697, 4.5662, 4.5792, 15.682, 592.882], { '#231f20': '#000000' })
}

function mosaic() {
  const parts = paths('wali-mosaic-inspection')
  // In the PDF's painting order. The solid interiors in the 2020 transparent
  // PNG and the 2023 instructions agree for all fourteen paths.
  const sky = '#8dd7f7', sun = '#fff100', lime = '#8bc53f', grass = '#3fac49'
  const inks = [sky, sun, lime, sky, grass, lime, grass, lime, lime, grass, grass, sun, sky, '#58595b']
  if (parts.length !== inks.length) throw Error('Check the mosaic')
  parts.forEach((path, i) => path.setAttribute('fill', inks[i]))
  const position = [65.81, 27.64, 29.45, 29.38, 56.998, 56.791]
  return layer('mosaic', parts.slice(0, -1), position) + '\n' + layer('name', parts.slice(-1), position)
}

function upright() {
  const matrices = JSON.parse(readFileSync(new URL('./wcat-2012.json', import.meta.url), 'utf8'))
  const letters = paths('wcat-upright-reverse')
  if (letters.length !== matrices.length) throw Error('Check 2012 positions')
  letters.forEach((p, i) => p.setAttribute('transform', matrices[i]))
  return layer('tribunal', letters, [0, 0, 2, 2, 116, 657])
}

async function overlap({ drawing: { native } }) {
  if (native.info.width !== 2016) throw Error('Expected the transparent WCAT source')
  const line = (id, include) => contour(native, (r, g, b, x, y, a) =>
    include(x, y) ? a / 255 : 0, { id, fill: '#ffffff', scale: 2, corner: .95, tolerance: .84 })
  return `<g id="overlapping-w">
  <path fill="#ffffff" d="M52.5 38.2H74.3L156 206.1 233.7 38.2H255.8L168.4 227H143.5Z"/>
  <path fill="#77b08d" d="M145.7 38.2H167.5L245.6 206.1 327 38.2H349L258.1 227H232.7Z"/>
  <path fill="#d0e4d8" d="M200.6 109.4 211.8 133.5 200.7 157.9 189.5 133.4Z"/>
</g>
${await line('cat', (x, y) => x > 346 && x < 910 && (y > 60 || x > 362))}
${await line('workers-compensation', (x, y) => x > 910 && y < 148)}
${await line('appeal-tribunal', (x, y) => x > 910 && y > 148)}`
}

export const editions = {
  'hctf-foundation-horizontal': {
    notes: 'The same circle of water and reeds appears above the name in the stacked version.',
    fidelityNote: 'Paths from the 2022 strategic plan are fitted to the colours and margins of the foundation’s horizontal PNG. The gaps along the waterline vary slightly.',
    body: () => landscape(false)
  },
  'hctf-foundation-stacked': {
    notes: 'This version combines the landscape seen in the horizontal signature with three lines of the name from the 2015 Quality Waters report.',
    fidelityNote: 'The landscape and type are aligned to the foundation’s stacked PNG. The waterline and the spaces between the lines are approximate.',
    body: () => landscape(true)
  },
  'agriculture-classroom-book': {
    notes: 'The farm buildings, wheat, open book, name and website use the 2024 annual report outlines.',
    fidelityNote: 'The colours and placement follow the 2025 annual report. The image edges touch the illustration and the final letters.',
    body: () => layer('classroom', paths('agriculture-classroom-book-annual-report'),
      [-1, -.07, 2.744, 2.747, 17.501, 678.672],
      { '#7fb539': '#7fb439', '#b73274': '#b63374' })
  },
  'agriculture-council-landscape': {
    notes: 'The Farmer ID Card application supplies the landscape, the four initials and the line below.',
    fidelityNote: 'The letterhead has a slightly different navy and yellow. The position and panel dimensions follow its embedded image.',
    body: () => layer('council', paths('agriculture-council-landscape-farmer-id'),
      [.01, .33, 3.7972, 3.7921, 45, 79.101], { '#001948': '#071848', '#ffc225': '#fec223' })
  },
  'wali-mosaic': {
    notes: 'The one-ink housing inspection form supplies the original thirteen mosaic pieces and the name. The initiative’s transparent PNG supplies the colours.',
    fidelityNote: 'The four mosaic colours and grey lettering also appear in the smaller version on the 2023 employer instructions. The colour placement is reconstructed.',
    body: mosaic
  },
  'wcat-upright': {
    notes: 'The 2012 report names Arial Black and Arial Bold but omits the fonts. The tribunal’s 2010 annual report embeds both in the same wording.',
    fidelityNote: 'The drawing places the earlier letter outlines at the positions recorded on the 2012 cover. A PDF viewer’s substitute letters appear in the comparison image. The font editions could differ.',
    body: upright
  },
  'wcat-overlap': {
    notes: 'The pale diamond marks the crossing of the white and green strokes. The tribunal’s transparent file also preserves the narrower lower line.',
    fidelityNote: 'The W is drawn from its straight edges and intersection. The other letters follow the 2,016-pixel file. The 2024 annual report repeats the signature on a blue panel.',
    body: overlap
  }
}
