import { readFileSync } from 'node:fs'
import { DOMParser } from '@xmldom/xmldom'
import { capitals } from './lettering.mjs'

function shapes(file) {
  const svg = readFileSync(new URL('../../../public/initiatives/' + file, import.meta.url), 'utf8')
  return new DOMParser().parseFromString(svg, 'image/svg+xml').getElementsByTagName('path')
}
function fit(shape, [x, y, w, h], [u, v, width, height]) {
  return `<path d="${shape.getAttribute('d')}" transform="translate(${u} ${v}) scale(${+(width / w).toFixed(6)} ${+(height / h).toFixed(6)}) translate(${-x} ${-y})"/>`
}

export const campaigns = {
  'be-bear-aware-paw-lockup': {
    notes: 'The checklist drawing uses the campaign’s six shared paw and claw paths. Each claw fits its own position on the scan. The three overlapping words have large initials and smaller capitals.',
    fidelityNote: 'The type is an approximation in Tinos Bold. The small mark beside the first B is preserved as an outline. The scan gives too little detail to read it.',
    body() {
      const [paw, ...claws] = Array.from(shapes('bear-aware-1997/components/bear-paw.svg'))
      return `<g id="campaign-paw">
${fit(paw, [5, 40, 211, 184], [40, 49, 159, 150])}
${fit(claws[0], [104, 0, 51, 32], [119, 16, 39, 27])}
${fit(claws[1], [159, 14, 30, 46], [161, 30, 23, 39])}
${fit(claws[2], [183, 46, 31, 43], [180, 55, 23, 38])}
${fit(claws[3], [203, 76, 31, 44], [195, 81, 22, 37])}
${fit(claws[4], [219, 109, 29, 39], [205, 107, 21, 35])}
</g>
<path id="small-mark" d="M13 174L15 165L21 162L23 164L29 163L28 173L25 173L24 171L20 173Z M19 168L23 166L24 168L19 170Z"/>
<g id="be-bear-aware" fill="#000">
<g id="be">${capitals('B', 161, 21, '31-52')}${capitals('E', 167, 14, '51-67')}</g>
<g id="bear">${capitals('B', 180, 20, '36-56')}${capitals('EAR', 185, 14, '56-71 70-89 88-106')}</g>
<g id="aware">${capitals('A', 201, 20, '42-67')}${capitals('WARE', 201, 15, '57-80 77-95 94-114 113-128')}</g>
</g>`
    },
  },
  'bc-e-team-period-print-2001': {
    notes: 'The printed emblem uses the B, C and E•TEAM outlines from the enamel pin drawing. Each is sized to the newsletter. The square border and thin mountain line follow the print.',
    fidelityNote: 'The newsletter image is 136 pixels square. Letter corners and the join at the first peak are approximate. The print gives no date for the manufacture of the pin.',
    body() {
      const paths = Array.from(shapes('environment-youth-team/bc-e-team-flat.svg'))
      const glyph = (id, source, target) => fit(paths.find(path => path.getAttribute('id') === 'ect-' + id), source, target)
      return `<path id="square" d="M0 0H136V136H0Z M4 5H133V133H4Z"/>
<clipPath id="above-ridge"><path d="M4 89L51.5 56.5L83.5 76L102 68.5L133 93V5H4Z"/></clipPath>
<g id="initials" clip-path="url(#above-ridge)">
${glyph('letter-b', [145,137,389,321], [19,18,53,45])}
${glyph('letter-c', [545,134,319,330], [72,17,47,47])}
</g>
<path id="ridge" fill="none" stroke="#000000" stroke-width="1.25" d="M3.5 89L51.5 56.5L83.5 76L102 68.5L133 93"/>
<g id="team">
${glyph('letter-e-1', [145,665,94,180], [18,93,13,25])}
${glyph('separator-dot', [250,746,63,62], [34,104,9,8])}
${glyph('letter-t', [329,665,101,180], [43,93,15,25])}
${glyph('letter-e-2', [440,665,89,180], [59,93,13,25])}
${glyph('letter-a', [542,665,134,180], [73,93,20,25])}
${glyph('letter-m', [702,665,165,180], [95,93,26,25])}
</g>`
    },
  },
}
