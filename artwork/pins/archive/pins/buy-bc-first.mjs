import { wavingFlag } from './bc-pavilion-brushed-gold.mjs'

const BLUE = '#1d2379'
const RIM = '#34309a'
const WHITE = '#f7f7f4'

export default {
  id: 'buy-bc-first',
  title: 'Buy B.C. First',
  place: 'British Columbia',
  topic: 'public',
  listings: ['114087972863'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: RIM,
  blurb: '“Quality with care” over the waving flag, and FIRST in packing crate letters.',
  about: [
    'Buy B.C. First, says this button, and the biggest word on it is FIRST. It is set in heavy stencil letters, the kind sprayed on fruit boxes and shipping crates.',
    'The provincial flag waves above under the promise “Quality with care”.'
  ],
  details: [
    { part: 'Flag', label: 'The waving flag', words: 'British Columbia’s flag ripples from left to right, with the sun rising in the middle of it.' },
    { part: 'First', label: 'First', words: 'Small gaps cut each letter where a real stencil needs its bridges.' },
    { part: 'Motto', label: 'Quality with care', words: 'The promise runs round the top of the ring, and Buy B.C. finishes the sentence at the foot.' }
  ],
  links: [
    { label: 'Buy BC', to: { view: 'initiatives', initiative: 'buy-bc' } },
    { label: 'Buy BC identity', to: { view: 'gallery', logos: 'specimens-buy-bc' } }
  ],
  backSeen: true,
  draw(k) {
    const letters = { cx: 150, cy: 150, font: 'tinos-700', fill: BLUE, stroke: BLUE, strokeWidth: 0.5 }
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), RIM), k.c(150, 150, 133, WHITE)),
      k.layer('Ring', `<path d="M48.300 154A101.700 101.700 0 0 1 251.700 154" fill="none" stroke="${BLUE}" stroke-width="4.400" stroke-linecap="butt"/>`, k.p('M99 237Q150 264 201 237Q178 254 150 254Q122 254 99 237Z', BLUE)),
      k.layer('Flag', wavingFlag(k, { x: 98, y: 74, w: 107, h: 81, blue: BLUE, red: '#e2352f', sun: '#e9d30c' })),
      k.layer('First', k.p(k.traced('buy-bc-first', 'first'), BLUE)),
      k.layer('Motto', k.arcText('QUALITY WITH CARE', { ...letters, r: 111, h: 16.500, span: 141 }), k.arcText('BUY B.C.', { ...letters, r: 122.500, h: 17, inside: true, at: 181, span: 57 }))
    ]
  }
}
