const FUR = '#b5b2a9'
const YELLOW = '#dcae1a'
const BLUE = '#1c37a4'
const RED = '#b51a1c'
const WHITE = '#f3f2f0'
const BLACK = '#17151a'
const GREEN = '#2c8a4d'
const ID = 'canada-games-1993-coyote-ontario'

/** The games coyote standing on its Kamloops plate, on a pin 300 by 271. `flag` is drawn 147 by 74 and set in its hand. */
export function flagCoyote(k, { cut, flag, name }) {
  const g = k.metal
  const t = (part, fill, width = 2.200) => k.p(k.traced(ID, part), fill, g, width) + k.p(k.traced(ID, part), fill)
  const word = { font: 'rokkitt-800', fill: g, stroke: g, strokeWidth: 0.6 }
  return [
    k.layer('Ground', k.p(cut, g)),
    k.layer('Plate', k.p(k.rect(160, 61, 9, 7, 202), BLACK)),
    k.layer('Coyote',
      t('fur', FUR), k.p('M31 79L36 84L42 80L42 86L47 86L41 93L36 92L33 96L33 88L29 87Z', BLACK),
      t('yellow', YELLOW), t('blue', BLUE), t('white', WHITE),
      k.p('M92 47L94 62Q98 70 104 69L103 64Q96 62 92 47Z', BLACK), k.p('M95 60Q99 68 104 67L102 61Q98 59 95 60Z', RED), k.p(k.ellipse(125, 59.500, 4, 3.200), BLACK, g, 1.600),
      k.c(99.500, 41.500, 1.600, BLACK), k.c(108.500, 43, 1.600, BLACK),
      k.p('M83 89L106 94L101 122L75 116Z', WHITE, g, 2), k.p('M84 101L89 98L93 102L98 100L97 111L82 108Z', GREEN, g, 1), k.l('M86 93L101 96.500', g, 1.600),
      k.l('M34 24Q38 21 40 25M33 30Q38 26 43 30', g, 1.800)),
    k.layer('Flag', k.l('M97 162L76 214', g, 5), `<g transform="matrix(0.9456 0.3333 -0.3243 0.9459 153 9)">${flag}</g>`),
    name,
    k.layer('Kamloops 1993', k.text('KAMLOOPS 1993', { x: 88, y: 235.500, h: 13, w: 146, ...word }), k.text('CANADA GAMES', { x: 88, y: 254, h: 13, w: 146, ...word }), k.text('TM', { x: 149, y: 216, h: 5.500, w: 13, font: 'arimo-700', fill: g })),
    k.layer('Rim', k.p(cut, 'none', g, 6))
  ]
}

export default {
  id: ID,
  title: 'Kamloops coyote with the flag of Ontario',
  place: 'Kamloops',
  topic: 'games',
  listings: ['298356651856'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 271], mm: 32, sizeFrom: 'ruler', ground: '#d6aa51', when: '1993', maker: 'Spectrum',
  blurb: 'The Canada Games coyote waves for Ontario.',
  about: [
    'Teams from every part of the country came to Kamloops for the 1993 Canada Games, and the mascot had a flag for them. On this pin the coyote carries Ontario’s.',
    'One paw is up in a wave. The yellow singlet has a race number with a small green hill, taken from the Games mark.'
  ],
  details: [
    { part: 'Coyote', label: 'The coyote', words: 'The mascot is dressed to run, in a yellow singlet, blue shorts and blue shoes, with a big open grin.' },
    { part: 'Flag', label: 'Ontario’s flag', words: 'The red ensign has the Union Flag in the corner and Ontario’s shield on the right. It flies on a bare gold plate.' },
    { part: 'Kamloops 1993', label: 'Kamloops 1993 Canada Games', words: 'The mascot stands on a black plate with raised gold letters.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'smooth', text: [{ lines: ['SPECTRUM', '(604) 682-6151'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M149 1Q150 -0.500 153 0.500L297 53Q300 54 299 57L267 149Q265 153 261 152L137 109C132 116 132 130 129 142C123 147 123 152 123 162V180C123 188 128 194 136 196H165Q174 196 174 205V262Q174 271 165 271H9Q0 271 0 262V206Q0 196 10 196H36C46 194 48 186 48 176L50 152L55 138L51 130C44 126 30 112 26 98L23 78Q22 72 28 73L42 75C36 64 33 50 32 42C24 36 19 30 19 20Q20 12 29 13C34 8 40 8 45 10C53 11 56 18 56 30L80 31L79 18Q81 12 88 14C94 16 98 20 102 23C108 19 116 17 122 17Q128 18 128 24L127 38L137 42Z',
  draw(k) {
    const g = k.metal
    // The Union Flag for a canton 74 by 37.
    const jack = k.p(k.rect(74, 37), BLUE) + `<clipPath id="canton"><path d="${k.rect(74, 37)}"/></clipPath><g clip-path="url(#canton)">` +
      k.l('M0 0L74 37M74 0L0 37', g, 8) + k.l('M0 0L74 37M74 0L0 37', RED, 4) + k.l('M37 0V37M0 18.500H74', g, 14) + k.l('M37 0V37M0 18.500H74', RED, 9.500) + '</g>' + k.p(k.rect(74, 37), 'none', g, 2.600)
    const shield = 'M106 20H134V38C134 48 128 54 120 58C112 54 106 48 106 38Z'
    const leaf = 'M0 -5L1.500 -2.500L4 -3L3 1L1 2L0 5L-1 2L-3 1L-4 -3L-1.500 -2.500Z'
    const flag = k.p(k.rect(147, 74), RED, g, 2) + jack + k.p(shield, BLACK, g, 2.600) + k.p('M107 21H133V32H107Z', WHITE) + k.l('M120 20V32M107 26.500H133', RED, 3.200) + k.l('M106 32.500H134', g, 2) + [[113, 39], [127, 39], [120, 49]].map(([x, y]) => k.p(k.shift(leaf, { x, y }), g)).join('') + k.text('ONTARIO', { x: 75, y: 92, h: 10.500, w: 82, font: 'jost-700', fill: BLACK })
    return flagCoyote(k, { cut: this.cut, flag, name: [] })
  }
}
