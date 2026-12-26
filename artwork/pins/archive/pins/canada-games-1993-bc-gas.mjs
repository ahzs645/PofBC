import { gamesMark } from './canada-games-1993-volunteer.mjs'

const NAVY = '#1c2f7a'
const BLUE = '#3f78c4'
const BLACK = '#17171a'

export default {
  id: 'canada-games-1993-bc-gas',
  title: 'BC Gas luggage tag, 1993 Canada Games',
  place: 'Kamloops',
  topic: 'games',
  listings: ['296872239087'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [142, 300], mm: 13.5, sizeFrom: 'ruler', ground: '#d6aa51', when: '1993', maker: 'Spectrum',
  blurb: 'A golden luggage tag for anyone packing for Kamloops.',
  about: [
    'BC Gas marked the 1993 Canada Games with a pin cut like a luggage tag. The company’s blue flame sits where the string would go.',
    'The full Games mark fills the navy panel below, and a second panel gives the destination: Kamloops, British Columbia.'
  ],
  details: [
    { part: 'BC Gas', label: 'BC Gas', words: 'A flame inside a ring, in the light blue of burning gas, over the company’s name in black.' },
    { part: 'Games mark', label: 'The Games mark', words: 'Striped hills, a maple leaf sun and the name of the Games in two languages, all in gold.' },
    { part: 'Kamloops', label: 'The destination', words: 'Kamloops is in capitals and British Columbia in handwriting, like an address on a tag.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'smooth', text: [{ lines: ['SPECTRUM', '(604) 682-6151'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M44 0H98Q101 0 102.500 2.500L141 73Q142 75 142 78V297Q142 300 139 300H3Q0 300 0 297V78Q0 75 1 73L39.500 2.500Q41 0 44 0Z',
  draw(k) {
    const g = k.metal
    const mark = gamesMark(k, { ink: { year: g, bars: g, hills: g, water: g, disc: g, leaf: NAVY, up: g, down: g }, weight: 2.600 })
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('BC Gas',
        k.c(71, 31, 20, 'none', BLUE, 5), k.p('M71 11C73 22 76 27 80 33C84 40 83 46 80 53C80 44 77 38 71 28C65 38 62 44 62 53C59 46 58 40 62 33C66 27 69 22 71 11Z', BLUE, BLUE, 2.400),
        k.text('BC', { x: 47, y: 76, h: 17, w: 31, font: 'nunito-900', fill: BLACK }), k.text('Gas', { x: 88, y: 76, h: 18, w: 43, font: 'nunito-900', fill: BLACK })),
      k.layer('Panels', k.p(k.rect(127, 173, 0, 7.500, 82), NAVY), k.p(k.rect(127, 32, 0, 7.500, 260), NAVY)),
      k.layer('Games mark', k.move(14, 90, mark.year + mark.bars + mark.hills + mark.sun, 0.638, 0.573), k.move(14, 107.5, mark.words, 0.638, 0.506)),
      k.layer('Kamloops', k.text('KAMLOOPS', { x: 71, y: 272, h: 8.500, w: 90, font: 'arimo-700', fill: g }), k.text('British Columbia', { x: 71, y: 287, h: 9.500, w: 106, font: 'damion-400', fill: g, stroke: g, strokeWidth: 0.7 }))
    ]
  }
}
