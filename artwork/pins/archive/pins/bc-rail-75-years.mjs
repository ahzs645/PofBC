import { railName } from './bc-rail-wordmark.mjs'

const WHITE = '#eef0ee'
const BLUE = '#16265c'
const RED = '#c4202c'
const diamond = (t) => `M150 ${88 - t * 0.572}L${150 + t} 88L150 ${88 + t * 0.572}L${150 - t} 88Z`

export default {
  id: 'bc-rail-75-years',
  title: 'BC Rail, 1912 to 1987', place: 'British Columbia',
  topic: 'transit', when: '1987',
  listings: ['127053623366'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 176], mm: 25, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'Seventy-five years of the railway in a white and gold diamond.',
  about: [
    'BC Rail turned 75 in 1987. It began in 1912 as the Pacific Great Eastern, and this pin counts from there.',
    'The two years stand above and below the railway’s name, and the long diamond comes to a point at either end, as if it were pulling the name along.'
  ],
  details: [
    { part: 'Name', label: 'BC RAIL', words: 'Red BC, blue RAIL, and the blue line beneath them, all walled in gold.' },
    { part: 'Years', label: '1912 and 1987', words: 'The railway’s founding year on top and its 75th birthday below.' },
    { part: 'Frame', label: 'Stepped frame', words: 'A broad gold border drops a step before it meets the white.' }
  ],
  links: [{ label: 'BC Rail identity', to: { view: 'gallery', logos: 'collected-bc-railway-company' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M147.500 1.500Q150 0 152.500 1.500L299 86.500Q301 88 299 89.500L152.500 174.500Q150 176 147.500 174.500L1 89.500Q-1 88 1 86.500Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Frame', k.p(this.cut + diamond(125), k.metal).replace('<path ', '<path fill-rule="evenodd" '), k.p(diamond(133), 'none', k.struck, 1.6)),
      k.layer('Name', railName(k, { x: 64, y: 67, sx: 0.695, sy: 0.72, lean: 8, red: RED, blue: BLUE, width: 3.2 })),
      k.layer('Years', ...['1912', '1987'].map((year, i) => k.text(year, { x: 149, y: i ? 135 : 60, h: 21, w: i ? 52 : 46, font: 'archivo-narrow-700', track: 0.08, fill: BLUE, stroke: k.metal, strokeWidth: 4 })))
    ]
  }
}
