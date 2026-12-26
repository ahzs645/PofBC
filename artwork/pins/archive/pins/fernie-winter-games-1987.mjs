const WHITE = '#efeff1'
const BLUE = '#6d9ad0'
const INK = '#23252e'
const ID = 'fernie-winter-games-1987'

export default {
  id: ID,
  title: 'Fernie, home of the ’87 B.C. Winter Games',
  place: 'Fernie',
  topic: 'games',
  listings: ['316827915612'], lot: true,
  kind: 'oval',
  size: [300, 174], mm: 70, sizeFrom: 'usual', ground: WHITE, when: '1987',
  blurb: 'Three snowy peaks and a very confident town.',
  about: [
    'Fernie hosted the B.C. Winter Games in 1987 and gave itself a second title on the same button: Outdoor Capital of B.C.',
    'The mountains that stand round the town are drawn in ink, white with snow under an arch of blue sky.'
  ],
  details: [
    { part: 'Mountains', label: 'The mountains', words: 'Loose black brush marks pick out the ridges, and bare white does the rest.' },
    { part: 'Games', label: 'Home of the Games', words: 'The words follow the top edge from one side of the oval to the other.' },
    { part: 'Slogan', label: 'Outdoor Capital of B.C.', words: 'The slogan is in quick slanted capitals, signed simply Fernie.' }
  ],
  links: [
    { label: 'Fernie identity', to: { view: 'gallery', logos: 'collected-municipality-fernie' } },
    { label: 'Fernie flag', to: { view: 'flags', flag: 'cha-345-flag-3' } },
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } }
  ],
  backColor: '#c3c8cc', backSeen: false,
  cut: 'M150 0A150 87 0 1 0 150 174A150 87 0 1 0 150 0Z',
  draw(k) {
    const hand = { font: 'patrick-hand-400', fill: INK, stroke: INK, strokeWidth: 0.5 }
    return [
      k.layer('Ground', k.p(k.ellipse(150, 87, 150, 87), WHITE)),
      k.layer('Sky', k.p('M25 113C28 60 92 25 152 23C212 23 268 50 279 91Q262 88 254 76Q244 56 226 43L198 68L176 40Q172 34 144 34Q132 44 122 68L118 80L106 81Q96 60 82 54Q68 68 50 95Q38 108 25 113Z', BLUE)),
      k.layer('Mountains', k.p(k.traced(ID, 'ink'), INK)),
      k.layer('Games', k.pathText('HOME OF ’87 B.C. WINTER GAMES', { along: 'M23 88C46 40 98 18 152 18C208 18 256 38 279 67', h: 12.500, fit: true, font: 'jost-700', fill: INK })),
      k.layer('Slogan', k.pathText('“OUTDOOR CAPITAL OF B.C.”', { along: 'M56 138L254 124', h: 13, fit: true, ...hand }), k.pathText('- FERNIE -', { along: 'M116 153L188 148', h: 11, fit: true, ...hand }))
    ]
  }
}
