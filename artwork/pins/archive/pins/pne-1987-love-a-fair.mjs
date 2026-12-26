const SILVER = '#dcdad4'
const INK = '#231f20'
const RED = '#d8432f'
const ID = 'pne-1987-love-a-fair'

export default {
  id: ID,
  title: 'PNE ’87, Love A’Fair', place: 'Vancouver', topic: 'expo-pne',
  listings: ['257548179900'],
  kind: 'square', size: [177, 300], mm: 70, sizeFrom: 'usual', ground: SILVER, when: '1987',
  blurb: 'A tall silver button with a pun, and a pinwheel bouncing off across the night.',
  about: [
    'The Pacific National Exhibition called its 1987 fair a Love A’Fair. The words hop up and down on thin, elegant letters, half on black and half on silver.',
    'Where a letter crosses the curve it changes colour, from silver to black. The dates below run from August 22 to September 7.'
  ],
  details: [
    { part: 'Love A’Fair', label: 'Love A’Fair', words: 'No two letters stand on the same line, as if they were dancing.' },
    { part: 'Bouncing pinwheel', label: 'The bouncing pinwheel', words: 'The fair’s little pinwheel leaves a trail of red dashes as it skips over the words.' },
    { part: 'Dates', label: 'August 22 to September 7', words: 'The dates and the place sit at the foot in plain narrow red type.' }
  ],
  links: [],
  cut: 'M13 0H164Q177 0 177 13V287Q177 300 164 300H13Q0 300 0 287V13Q0 0 13 0Z',
  draw(k) {
    const line = (words, y, w) => k.text(words, { x: 15.5, y, h: 12.3, w, align: 'left', font: 'archivo-narrow-400', fill: RED })
    const didone = (words, x, w) => k.text(words, { x, y: 83, h: 43, w, font: 'playfair-display-700', fill: RED })
    return [
      k.layer('Ground', k.p(k.rect(190, 312, 0, -6, -6), SILVER)),
      k.layer('Night', k.p(k.rect(161.800, 62, 0, 6.700, 26), INK), k.p(k.rect(161.800, 14, 0, 6.700, 12), RED)),
      k.layer('Love A’Fair', k.p(k.traced(ID, 'ink'), INK)),
      k.layer('PNE ’87', didone('P', 21.500, 11.500), didone('N', 53, 13), didone('E', 86, 11), didone('’', 118, 3.200), didone('8', 125.500, 11), didone('7', 154, 11)),
      k.layer('Bouncing pinwheel', `<path d="M10 137Q15 124 27 114M38 107Q61 95 76 107Q87 118 90 135M91.500 133Q95 123 106 121Q122 117 133 131.500" fill="none" stroke="${RED}" stroke-width="2.600" stroke-dasharray="7.500 4"/>`,
        k.p('M132 135L136.500 137V140.500L142.500 138.500L141 143.500H137.500L140 150L134.500 148.500L134 145.500L127.500 148.500L128.500 143L131.500 142L126.500 137.500L132 139Z', RED), k.c(134.200, 142.500, 1, INK)),
      k.layer('Dates', line('August 22-', 247.500, 74.500), line('September 7', 267, 81), line('Vancouver BC, Canada', 286.500, 147))
    ]
  }
}
