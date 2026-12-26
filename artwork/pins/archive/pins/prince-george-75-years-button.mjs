const [PAPER, GREEN, BROWN] = ['#ece5cb', '#1c5a3d', '#5b3a24']

export default {
  id: 'prince-george-75-years-button',
  title: 'Prince George, On the Go: the button',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['275595263939'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'ruler', ground: PAPER, when: '1990',
  blurb: 'The city’s 75th birthday badge, printed in green and brown on parchment.',
  about: ['For its 75th anniversary Prince George had both a gold pin and this larger tin button, with the same artwork on each.', 'Three evergreens stand upright on the left while everything else climbs to the right. Three quarters of a century are behind it, and the line at the foot promises “An exciting future”.'],
  details: [
    { part: 'Evergreens', label: 'Three evergreens', words: 'Their branches are joined into one long zigzag, with a thin green line all the way round.' },
    { part: 'Numerals', label: '75', words: 'Big brown numbers with a green shadow.' },
    { part: 'On the Go', label: 'On the Go', words: 'The slogan is on a sash that runs across the numbers.' },
    { part: 'Motto', label: 'A proud past', words: 'The motto is printed out of a solid green bar.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backColor: '#17181b', backSeen: true,
  draw(k) {
    const upper = 'M124 133Q126 128 130 127L190 111L186 123Q178 137 172 151L152 156L162 138L140 143Q134 146 131 153L122 156Q120 142 124 133ZM197 109L260 93Q256 106 246 110L206 121L202 134Q225 125 236 131L190 144Q192 124 197 109Z'
    const lower = 'M145 176L177 168Q168 185 166 201L133 209Q138 190 145 176ZM240 150L262 146Q265 168 250 179Q230 193 205 189Q188 187 186 178Q190 168 205 170Q212 172 212 179Q226 179 232 168Q238 160 240 150Z'
    const tree = 'M46 142L45 150L42 207M78 130L77 150L72 210M113 122L111 150L105 213M29 158L46 149L61 162L78 147L92 163L112 134L125 164M27 178L44 169L60 180L76 166L93 184L109 163M27 199L43 189L58 203L74 189L90 206L107 187'
    const edge = 'M26 154L40 146Q34 134 46 133.500Q57 136 53 147L61 153L72 143Q73 137 71 132Q70 122 78 122Q88 124 86 132L83 138V143L91 153L107 129Q102 116 113 115Q122 117 120 127L128 125L130 160L114 185L110 218L98 216L99 205L90 215L79 203L78 214L66 213L67 202L58 211L49 203L48 211L35 209V200L23 208L25 194L36 187V179L24 187L25 175L37 167L38 160L25 169Z'
    const serif = { turn: -14.500, fill: GREEN, font: 'tinos-400' }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), PAPER)),
      k.layer('Evergreens', k.p(edge, PAPER, GREEN, 1.900), k.p(tree, 'none', GREEN, 4.600), k.c(46, 141.500, 4.200, GREEN), k.c(78, 130, 4.200, GREEN), k.c(113, 122.500, 4.200, GREEN)),
      k.layer('Panels', k.p('M118 127L266 85L257 128L124 162Z', PAPER, GREEN, 2.400), k.p('M114 184L262 146L258 176L112 212Z', PAPER, GREEN, 2.400)),
      k.layer('Numerals', k.p(k.shift(upper + lower, { x: 6, y: 2.500 }), GREEN), k.p(upper + lower, BROWN)),
      k.layer('On the Go', k.p('M123 162L272 123L268 147L114 187Z', PAPER, GREEN, 2.600), k.text('ON THE GO', { ...serif, x: 189, y: 166, h: 18.500, w: 142, stroke: GREEN, strokeWidth: 0.700 })),
      k.layer('City', k.text('PRINCE GEORGE, B.C.', { ...serif, x: 193, y: 101, h: 9.500, w: 140, stroke: GREEN, strokeWidth: 0.300 })),
      k.layer('Years', k.text('1915-1990', { x: 65, y: 234, h: 11.500, w: 78, turn: 7, font: 'rokkitt-500', fill: GREEN, stroke: GREEN, strokeWidth: 0.700 })),
      k.layer('Motto', k.p('M112 211L262 175L256 215L109 249Z', GREEN), k.text('A PROUD PAST', { x: 160, y: 219.500, h: 8.600, w: 85, turn: -13.500, font: 'tinos-700', fill: PAPER }), k.text('AN EXCITING FUTURE', { x: 184, y: 226, h: 8.600, w: 129, turn: -13.500, font: 'tinos-700', fill: PAPER }))
    ]
  }
}
