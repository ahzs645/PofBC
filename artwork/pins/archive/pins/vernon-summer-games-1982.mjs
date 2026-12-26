const WHITE = '#f3f3ee'
const GREEN = '#2f8a38'

export default {
  id: 'vernon-summer-games-1982',
  title: 'B.C. Summer Games, Vernon 1982',
  place: 'Vernon',
  topic: 'games',
  listings: ['385641015847'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 21, sizeFrom: 'ruler', ground: WHITE, when: '1982',
  blurb: 'The torch and dogwood of the early B.C. Games, with Vernon at the foot.',
  about: [
    'Vernon hosted the B.C. Summer Games in 1982. The pin is not much bigger than a dime and still finds room for the Games, the year, the host city and the emblem.',
    'The emblem is a gold torch in front of a green flag, with the dogwood of British Columbia beside it.'
  ],
  details: [
    { part: 'Torch', label: 'The torch', words: 'The flame stands clear of the flag, with gold lines licking up through the red.' },
    { part: 'Flag', label: 'The dogwood flag', words: 'Five pointed petals open on the green, each one marked with a small gold cluster.' },
    { part: 'Lettering', label: 'Games and host', words: 'The Games arch over the top and Vernon curves along the bottom, all in slim gold letters.' }
  ],
  links: [
    { label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } },
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } }
  ],
  backing: { pattern: 'waffle', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const g = k.metal
    const [x, y] = [165.500, 171]
    const five = (d) => Array.from({ length: 5 }, (_, i) => k.shift(d, { x, y, turn: 72 * i })).join('')
    const word = { font: 'archivo-narrow-400', fill: g, stroke: g, strokeWidth: 0.7 }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Flag', k.p(k.rect(166, 107, 0, 65, 118.500), GREEN, g, 5),
        k.p(five('M0 -4C-7 -12 -15 -16 -13 -27C-11 -34 -3 -36 0 -43C3 -36 11 -34 13 -27C15 -16 7 -12 0 -4Z'), WHITE, g, 4),
        k.p(five('M0 -9L-3.500 -15C-8 -15 -8 -20 -5 -21L-2.500 -19C-3.500 -23 -1.500 -26 0 -26C1.500 -26 3.500 -23 2.500 -19L5 -21C8 -20 8 -15 3.500 -15Z'), g), k.l(five('M0 0V-9'), g, 2.600), k.c(x, y, 4, g)),
      k.layer('Torch',
        k.p('M79 116H116L111 128H84Z', g), k.l('M80 131.500H115', GREEN, 4), k.p('M83 134H115V140Q107 142 106 148V224H91.500V148Q91 142 83 140Z', g),
        k.p('M85 116C76 104 77 91 85 78L89 86C91 77 96 73 101 68C105 74 109 79 111 88L115 80C120 92 119 105 110 116Z', '#c3202a', g, 4),
        k.l('M91 105C87 97 89 91 92 86L94 95C96 88 98 84 100 78C103 86 105 92 105 98L109 92C111 100 110 105 107 109', g, 2.800)),
      k.layer('Lettering',
        k.arcText('B.C.  SUMMER  GAMES', { cx: 150, cy: 150, r: 112.500, h: 28, span: 181, at: 0.5, ...word, track: 0.12 }),
        k.text('1982', { x: 168, y: 108, h: 32, w: 83, ...word, strokeWidth: 1.2 }),
        k.arcText('VERNON', { cx: 150, cy: 150, r: 133, h: 26, span: 85, at: 178, inside: true, ...word })),
      k.layer('Rim', k.p(this.cut, 'none', g, 10))
    ]
  }
}
