import { HUNDRED, WATER } from './vancouver-1986-centennial-100.mjs'

const CREAM = '#efece0'
const MAROON = '#411a1f'
const BLUE = '#5f98dc'
const GREEN = '#2f8f17'
const ID = 'vancouver-1986-city-of-the-century'

export default {
  id: ID,
  title: 'Vancouver, city of the century', place: 'Vancouver', topic: 'expo-pne',
  listings: ['237029260191'],
  kind: 'square', size: [175, 300], mm: 44, sizeFrom: 'ruler', ground: MAROON, when: '1986',
  blurb: 'The centennial 100 on a bank’s birthday button for the city.',
  about: [
    'Vancouver called itself the “city of the century” when it turned 100 in 1986. The Canadian Imperial Bank of Commerce handed the slogan on with this tall button.',
    'The city’s centennial mark is drawn here in fine printed stripes, with mountains and harbour inside the number 100. A band of blue and green tilts it uphill.'
  ],
  details: [
    { part: 'Hundred', label: 'The 100', words: 'Green stripes make the mountains and blue ones the water. The snow and the skyline are left white.' },
    { part: 'Slogan', label: 'City of the century', words: 'The slogan climbs under the mark in soft round letters.' },
    { part: 'Years', label: '1886 to 1986', words: 'The two years march up the slope, one numeral at a time.' },
    { part: 'Bank', label: 'The bank', words: 'The bank signs at the foot with its name and its two chevrons.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }], backSeen: true,
  cut: 'M24 0H151Q175 0 175 24V276Q175 300 151 300H24Q0 300 0 276V24Q0 0 24 0Z',
  draw(k) {
    const slope = -0.2126   // 12 degrees up to the right
    const band = (a, b, fill) => k.p(k.polygon([-3, a + 0.6], [178, a + 178 * slope], [178, b + 178 * slope], [-3, b + 0.6]), fill)
    // The mark is set on the slope at just under half the size of the enamel pin's.
    const set = (body) => `<g transform="translate(30.5 168.5) rotate(-11.5) scale(0.49) translate(-17 -155)">${body}</g>`
    const stripes = Array.from({ length: 28 }, (_, i) => `M20 ${36 + i * 4.2}H297`).join('')
    const years = [['1', 16.5, 232], ['8', 34.5, 228], ['8', 53.5, 223.5], ['6', 74, 219], ['1', 103.500, 211.500], ['9', 121.500, 207.500], ['8', 141.500, 203], ['6', 161, 199]]
    return [
      k.layer('Ground', k.p(k.rect(185, 310, 0, -5, -5), MAROON)),
      k.layer('Bands', band(46, 224, CREAM), band(50, 57.500, GREEN), band(60, 66, BLUE), band(202, 208, BLUE), band(212, 219.500, GREEN)),
      k.layer('Vancouver', k.text('VANCOUVER', { x: 88, y: 72.500, h: 15, w: 130, turn: -11.5, font: 'nunito-900', fill: BLUE })),
      k.layer('Hundred', set(k.p(k.traced('vancouver-1986-centennial-100', 'forest'), GREEN) + k.p(WATER, BLUE) + k.l(stripes, CREAM, 1.300) + k.p(HUNDRED, 'none', BLUE, 3.400)),
        k.c(158.500, 135.500, 3.300, 'none', BLUE, 0.7), k.text('c', { x: 158.500, y: 137.200, h: 4.200, font: 'arimo-700', fill: BLUE })),
      k.layer('Slogan', k.text('city of the century', { x: 85.500, y: 173.5, h: 11.500, w: 122, turn: -11.5, font: 'comfortaa-700', fill: BLUE, stroke: BLUE, strokeWidth: 1.1 })),
      k.layer('Years', years.map(([n, x, y]) => k.text(n, { x, y: y + 6.500, h: 13, turn: -11, font: 'jost-500', fill: CREAM, stroke: CREAM, strokeWidth: 0.4 })).join(''), k.l('M86 219.500L93.500 218', CREAM, 1.800)),
      k.layer('Bank', k.p('M85.500 246.500H89.500L83.800 254L89.800 262H85.600L79.700 254.200ZM93.500 246.500H97.500L103.200 254L97.200 262H93L98.800 254Z', CREAM), k.p('M90 251H91.200V265H89.700ZM92 251H93.200L93.500 265H92Z', CREAM),
        k.text('CANADIAN IMPERIAL', { x: 91, y: 277.800, h: 5.800, w: 101, font: 'libre-franklin-500', fill: CREAM, stroke: CREAM, strokeWidth: 0.2 }), k.text('BANK OF COMMERCE', { x: 91, y: 288.500, h: 7.200, w: 133, font: 'libre-franklin-800', fill: CREAM }))
    ]
  }
}
