import { gamesMark } from './canada-games-1993-volunteer.mjs'

const BLUE = '#26348a'
const RED = '#b5343a'

export default {
  id: 'canada-games-1993-mark',
  title: '1993 Jeux du Canada Games, Kamloops, in four colours',
  place: 'Kamloops',
  topic: 'games',
  listings: ['276737594116'], lot: true,
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [210, 300], mm: 18, sizeFrom: 'usual', ground: '#d6aa51', when: '1993',
  blurb: 'Green hills, a gold sun and blue water, set straight into polished metal.',
  about: [
    'This small plate shows the full mark of the 1993 Canada Games in its colours: green hills, blue water, a yellow sun with a maple leaf, and the name in red and blue.',
    'It was sold on a card with five others for the games of August 8 to 21, 1993, in Kamloops.'
  ],
  details: [
    { part: 'Hills', label: 'Hills and water', words: 'Stripes of green turn to blue at the bottom, where the hills meet the river.' },
    { part: 'Sun', label: 'The sun', words: 'A maple leaf stands in the middle of a round yellow sun. The two blue lines above dip to point at it.' },
    { part: 'Words', label: 'Two languages, one Canada', words: '“Canada” changes from red to blue halfway down each letter, so it finishes “Jeux du” and starts the “Games”.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M4 0H206Q210 0 210 4V296Q210 300 206 300H4Q0 300 0 296V4Q0 0 4 0Z',
  draw(k) {
    const mark = gamesMark(k, { x: 16, y: 10, ink: { year: BLUE, bars: BLUE, hills: '#1d7343', water: BLUE, disc: '#e5b71f', leaf: k.metal, up: RED, down: BLUE }, weight: 1.6 })
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Year', mark.year), k.layer('Hills', mark.bars, mark.hills), k.layer('Sun', mark.sun), k.layer('Words', mark.words),
      k.layer('Registered', k.c(200, 283, 6, 'none', BLUE, 1.500), k.text('R', { x: 200.200, y: 286.300, h: 6.600, font: 'arimo-700', fill: BLUE })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
