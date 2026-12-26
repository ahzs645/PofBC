const PURPLE = '#35127f'
const PINK = '#ee2f6d'
const INK = '#171216'
const WHITE = '#f4f1ee'
const ID = 'vancouver-first-night-1992'

export default {
  id: ID,
  title: 'First Night, New Year’s Eve 1992',
  place: 'Vancouver', topic: 'festivals',
  listings: ['315214228583'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'ruler', ground: PURPLE, when: '1992', maker: 'Creadis, Vancouver',
  blurb: 'A clock stands moments from midnight on a slash of hot pink paint.',
  about: [
    'First Night was Vancouver’s New Year’s Eve party in the arts. This is the button for New Year’s Eve 1992.',
    'Its clock has almost run out. The two white hands close on twelve against a streak of pink paint, over tall white letters on purple.'
  ],
  details: [
    { part: 'Clock', label: 'Almost midnight', words: 'Four white dots stand for the hours. The hands meet at the bottom and leave one last sliver of the old year between them.' },
    { part: 'Brush stroke', label: 'The brush stroke', words: 'The paint has ragged dry ends and laps over the tops of the letters.' },
    { part: 'First Night', label: 'First Night', words: 'The name is set in very tall, very heavy capitals.' },
    { part: 'Vancouver', label: 'Vancouver', words: 'The city’s name is spread wide along the bottom, one small letter at a time.' }
  ],
  links: [],
  edgeText: { text: 'Creadis Vancouver 604 299-7485', at: 180, cap: 1.05 }, backing: {}, backSeen: true,
  draw(k) {
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), PURPLE)),
      k.layer('First Night', k.p(k.traced(ID, 'name'), WHITE), k.c(274.500, 174.500, 5, 'none', WHITE, 0.9), k.text('R', { x: 274.600, y: 177.300, h: 5.4, font: 'arimo-700', fill: WHITE })),
      k.layer('Brush stroke', k.p(k.traced(ID, 'brush'), PINK)),
      k.layer('Clock', k.c(147, 65, 33, INK), [[147, 37], [176.500, 65], [147.500, 93.500], [118, 66]].map(([x, y]) => k.c(x, y, 2, WHITE)).join(''),
        k.p('M137.800 41.500Q138.500 39.500 140.500 41L145.500 56V43.500Q147.200 41.800 148.800 43.500V65Q147 67 145.500 65Z', WHITE), k.p('M141 47L144.800 58.500V62Z', INK)),
      k.layer('New Year’s Eve', k.text('New Year’s Eve', { x: 149.300, y: 199.800, h: 13.200, w: 105, font: 'eb-garamond-700', fill: WHITE, stroke: WHITE, strokeWidth: 0.5 }), k.p(k.traced(ID, 'year'), PINK)),
      k.layer('Vancouver', [...'VANCOUVER'].map((c, i) => k.arcText(c, { cx: 150, cy: 150, r: 134.500, h: 12.600, at: 232 - 13.060 * i, inside: true, font: 'oswald-600', fill: WHITE })).join(''))
    ]
  }
}
