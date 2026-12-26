const NAVY = '#16205c'
const WHITE = '#eeece6'
const ID = 'dawson-creek-winter-games-1988-milo'

export default {
  id: ID,
  title: 'Milo at the 1988 B.C. Winter Games',
  place: 'Dawson Creek',
  topic: 'games',
  listings: ['336957515928'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: NAVY, when: '1988',
  blurb: 'A square-headed character in a vest waves hello from Dawson Creek.',
  about: [
    'Dawson Creek hosted the B.C. Winter Games in 1988 and sent out this cheerful fellow, with a head like a block, big gloves and bigger shoes. The name down the front of the vest reads Milo.',
    'He is drawn like an old cartoon, in navy blue with every line in gold.'
  ],
  details: [
    { part: 'Milo', label: 'Milo', words: 'One glove waves and the other rests on a hip. The letters M, I, L and O run down the edge of the vest.' },
    { part: 'Ring', label: 'The Games and the host', words: 'Two stars divide the ring: the 1988 Games above, Dawson Creek below.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Dawson Creek identity', to: { view: 'gallery', logos: 'collected-municipality-dawson-creek' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const g = k.metal
    const word = { cx: 150, cy: 150, font: 'varela-round-400', fill: g, stroke: g, strokeWidth: 1.9 }
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Disc', k.c(150, 150, 111, WHITE, g, 5)),
      k.layer('Milo', k.p(k.traced(ID, 'outline'), g), k.p(k.traced(ID, 'blue'), NAVY), k.p(k.traced(ID, 'white') + k.traced(ID, 'legs'), WHITE),
        k.p(k.ellipse(129.300, 88, 2.200, 2) + k.ellipse(153.300, 83.500, 2.200, 1.800), WHITE)),
      k.layer('Ring',
        k.arcText('1988 B.C. WINTER GAMES', { ...word, r: 120, h: 17, span: 158, at: 0 }),
        k.arcText('DAWSON CREEK, B.C.', { ...word, r: 137, h: 17.500, span: 130, at: 179, inside: true }),
        k.p(k.star(21, 165, 9.500, 4, 5, -8) + k.star(279, 165, 9.500, 4, 5, 8), g)),
      k.layer('Rim', k.p(this.cut, 'none', g, 9))
    ]
  }
}
