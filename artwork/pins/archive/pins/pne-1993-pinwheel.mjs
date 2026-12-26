import { pinwheel } from './pne-1982-more-than-a-fair.mjs'

const WHITE = '#e9edf6'
const BLUE = '#1b2f9c'

export default {
  id: 'pne-1993-pinwheel',
  title: 'PNE 1993, tall letters', place: 'Vancouver', topic: 'expo-pne',
  listings: ['325664547458'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 24, sizeFrom: 'ruler', ground: WHITE, when: '1993',
  blurb: 'Skyscraper initials in red, purple and blue, with a pinwheel caught on the E.',
  about: [
    'Tall narrow letters fill this round pin from the 1993 Pacific National Exhibition. They pass from red through purple to blue.',
    'The fair’s pinwheel spins off the middle arm of the E, in a lighter blue. The year is spread out along a bar underneath, one raised numeral at a time.'
  ],
  details: [
    { part: 'PNE', label: 'The tall initials', words: 'Each letter has its own colour and a gold edge.' },
    { part: 'Pinwheel', label: 'The pinwheel', words: 'Eight blue pieces with gold folds turn on a white hub.' },
    { part: 'Year', label: 'Vancouver 1993', words: 'The city’s name matches the width of the letters, with the year in a blue bar below.' }
  ],
  links: [], backing: { pattern: 'pebbled', fitting: 'locking-clutch' }, backSeen: true,
  draw(k) {
    const edge = (d, fill) => k.p(d, fill, k.metal, 3)
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), WHITE)),
      k.layer('PNE',
        k.p('M54 50H82Q102 50 102 72V124Q102 145 82 145H74V224H54ZM74 82V110H79Q84 110 84 104V88Q84 82 79 82Z', '#a8171d', k.metal, 3),
        edge('M108 49H128L139 106V49H156.500V223H138L126 148V223H108Z', '#5e2057'),
        edge('M164 49H204V81H184V108H204V146H184V186H204V223H164Z', BLUE)),
      k.layer('Pinwheel', k.p(pinwheel(k, { x: 238.500, y: 146, r: 55, gap: 0, sharp: true }), '#2263c6', k.metal, 3), k.p(k.star(238.500, 146, 7, 3, 4), WHITE)),
      k.layer('Year', k.text('VANCOUVER', { x: 129, y: 239.500, h: 14, w: 149, font: 'questrial-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.7 }),
        edge(k.rect(150, 16, 0, 54, 242.500), BLUE), [['1', 62], ['9', 105], ['9', 149], ['3', 194]].map(([n, x]) => k.text(n, { x, y: 254.500, h: 8, w: n === '1' ? 5 : 10, font: 'arimo-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.6 })).join('')),
      k.layer('Rim', k.c(150, 150, 150, 'none', k.metal, 9))
    ]
  }
}
