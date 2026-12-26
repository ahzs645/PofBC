const NAVY = '#1d1f78'

export default {
  id: 'prince-george-minor-hockey',
  title: 'Greater Prince George Minor Hockey Association',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['257243007722'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 245], mm: 31, sizeFrom: 'ruler', ground: NAVY,
  blurb: 'A royal blue crown for Prince George, held up by a pair of hockey sticks.',
  about: ['Prince George gets a crown to go with its name on this Minor Hockey Association pin.', 'Look closer and the crown is made of hockey: two sticks stand as its sides, and in the middle a player leans into the puck inside a ring of lettering.'],
  details: [
    { part: 'Crown', label: 'The crown', words: 'Twenty-two gold beads run round the arch, with a square cross at the top.' },
    { part: 'Sticks', label: 'Hockey sticks', words: 'A stick leans on each side, blade down, over a band of gold diamonds.' },
    { part: 'Player', label: 'The player', words: 'A few gold lines make a player with stick and puck, and two linked rings at each shoulder.' },
    { part: 'Association', label: 'The association', words: 'The full name fits in two arcs, one outside the ring and one inside.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M115 12Q115 0 127 0H173Q185 0 185 12V32Q203 22 228 23.500Q262 26 284 58Q300 82 300 108Q298 124 290 140L244 198Q251 207 252 221Q252 236 238 243Q232 246.500 226 244Q150 231 74 244Q68 246.500 62 243Q48 236 48 221Q49 207 56 198L10 140Q2 124 0 108Q0 82 16 58Q38 26 72 23.500Q97 22 115 32Z',
  draw(k) {
    const m = k.metal
    const both = (d) => d + k.shift(d, { sx: -1, x: 300 })
    const line = (d, w = 2.600) => k.p(both(d), 'none', m, w)
    const beads = [[127, 53, 8.500], [105, 45, 8.300], [83, 41, 8.500], [62, 45, 8.300], [45, 54, 8.300], [31, 67, 8], [24, 85, 7.600], [22.500, 102, 7.200], [28, 118, 6.800], [36.500, 133.500, 6.500], [46, 148, 6.200]]
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Rim', k.p(this.cut, 'none', m, 8)),
      k.layer('Crown', k.p(both(beads.map(([x, y, r]) => k.ellipse(x, y, r)).join('')), m), line('M150 72Q128 71 108 62Q86 53 66 55Q40 60 33 85Q28 110 40 128L73 184', 3),
        line('M151 13H135L141 27L127 20V44L141 38V55L133 68', 2.800), k.p('M150 21L155.500 31L150 41L144.500 31Z', m), k.l('M150 38V60L142 70M150 60L158 70', m, 2.600)),
      k.layer('Sticks',
        k.p(both('M58 154H79L89 192L72 186ZM88 153H98Q106 180 150 192V199H98Z'), m), k.p(both('M70 158L77 170L78 180L69 169ZM97 158L105 172L98 184L93 170ZM106 187H117L114 191H105ZM121 187H127L133 191H120ZM112 194H128V196H112ZM134 194H146V196H134Z'), NAVY),
        k.p(both('M74 184Q90 184 97 198L78 223Q64 220 68 207Q74 200 70 192Z'), m), k.p(both('M76 189H86V192H75ZM74 196H86V199H73ZM73 204H80L73 214Q69 210 73 204Z'), NAVY),
        k.p(both('M58.500 78H68L98 197L80 222L72 222L89 197Z'), NAVY, m, 2.800), line('M86 203L91 206M83 207L88 210'), k.l('M74 223Q150 216 226 223', m, 3.200)),
      k.layer('Player',
        k.p([[133, 125], [124.500, 137], [167, 125], [175.500, 137]].map(([x, y]) => k.ellipse(x, y, 8.300)).join(''), 'none', m, 2.600),
        k.l('M137 122L144 113Q150 108 156 113L163 122M144 119L138 136H142L144 131V145L138 156M156 119L158 134V147M166 133L158 147L150 164L141 180H132M150 160L160 177L167 174L154 151M138 156L133 166H126', m, 2.800), k.c(132.500, 156, 3.800, m)),
      k.layer('Association', k.p('M97 153A53.500 53.500 0 1 1 203 153', 'none', m, 2.800),
        k.arcText('GREATER PRINCE GEORGE', { cx: 150, cy: 142, r: 58, h: 11.500, at: 0, span: 168, font: 'jost-700', fill: m }),
        k.arcText('MINOR HOCKEY ASSOCIATION', { cx: 150, cy: 142, r: 40.500, h: 9.500, at: 0, span: 202, font: 'jost-700', track: 0, fill: m })),
      k.layer('City', k.text('PRINCE GEORGE B.C.', { x: 150, y: 215, h: 12.500, w: 108, font: 'jost-700', fill: m }))
    ]
  }
}
