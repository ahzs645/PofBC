const CREAM = '#eae6c6'
const GREEN = '#174a2c'
const YELLOW = '#efac1e'
const RED = '#d8432e'
const INK = '#262724'
const ID = 'merritt-coat-of-arms-75'

export default {
  id: ID,
  title: 'Merritt 75, the city arms', place: 'Merritt', topic: 'towns',
  listings: ['124186528718'],
  kind: 'round', size: [300, 300], mm: 32, sizeFrom: 'usual', ground: CREAM,
  blurb: 'Merritt’s sunny green shield between two animals, with a big 75 on top.',
  about: ['Merritt’s coat of arms in full colour on a cream button. The gold sun on green is the same badge that flies on the city’s flag.', 'The colours did not quite line up on the press, so the animals and the gold leaves carry a bright pink and yellow edge.'],
  details: [
    { part: 'Shield', label: 'The sun shield', words: 'A gold sun with wavy rays on deep green.' },
    { part: 'Crest', label: 'The leaves', words: 'Two green sprays and a row of red and gold leaves stand over the shield.' },
    { part: 'Animals', label: 'The two animals', words: 'They stand up on a green mound and hold the shield between them. The one on the left has a long bushy tail.' },
    { part: 'Words', label: '75, Merritt', words: 'Black letters above and below, with the name bent to follow the edge.' }
  ],
  links: [
    { label: 'Flag of the City of Merritt', to: { view: 'flags', flag: 'cha-447-flag-2' } },
    { label: 'Merritt identity', to: { view: 'gallery', logos: 'collected-municipality-merritt' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: true,
  draw(k) {
    const trace = (name, fill) => k.p(k.traced(ID, name), fill)
    const ray = (i, long) => k.rot(22.500 * i, 148, 152, k.p(`M145.500 143Q144 ${150 - long} 149 ${144 - long}Q148 ${154 - long} 150.500 143Z`, YELLOW, '#d9791f', 0.700))
    const body = (d) => k.p(d, '#f5e7c4', '#c9566a', 1.600)
    const ribbon = (d) => k.p(d, CREAM, RED, 1.400)
    return [
      k.layer('Ground', k.p(k.rect(340, 340, 0, -20, -20), CREAM)),
      k.layer('Mound', k.p('M70 206Q84 186 112 183H186Q216 186 234 205Q222 220 200 227Q184 243 150 246Q118 242 104 229Q82 221 70 206Z', GREEN, RED, 1.200),
        ribbon('M106 206L134 200L146 201L142 212L112 219L118 227L108 224Z'), ribbon('M160 200L188 206L198 206L196 224L186 228L190 219L166 212Z'), ribbon('M137 217L152 220L168 217L166 230L152 233L138 230Z'), k.l('M112 212L142 205M164 205L192 213M142 225L163 225', INK, 3)),
      k.layer('Animals',
        body('M72 117Q64 130 63 146Q62 162 69 168Q77 170 81 158L83 166L87 178L90 190L87 201L97 207L101 202L96 190L99 176L104 173L122 176L121 124L110 118L103 104L102 88L95 80L89 91Q84 92 81 94L71 91L75 103L81 108Q86 114 83 125Q80 136 81 146Q72 150 70 138Q68 128 72 117Z'),
        body('M186 124L195 112L206 99L216 95L223 87L227 91L232 93L229 104L222 112L216 125L214 134L218 147Q229 142 231 154Q230 164 223 163L225 176L227 192L223 203L213 201L218 192L217 183L208 175L184 176Z'),
        trace('shade', '#7a3f48'), k.l('M78 100L82 98M89 99L93 97M84 105H88M220 97L224 96M203 104L212 106', INK, 1.500)),
      k.layer('Crest', trace('yellow', YELLOW), trace('red', RED), trace('green', GREEN)),
      k.layer('Shield', k.p('M119 121Q134 124 150 121Q168 124 186 121Q190 152 178 172Q168 188 152 198Q132 186 124 170Q116 152 119 121Z', GREEN, RED, 1.200), k.repeat(16, (i) => ray(i, i % 2 ? 12 : 19)), k.c(148, 152, 8.500, YELLOW, '#d9791f', 1.400)),
      k.layer('Words', k.text('75', { x: 148, y: 55, h: 30, w: 53, slant: 4, font: 'jost-700', fill: INK }), k.arcText('Merritt', { cx: 150, cy: 150, r: 127, h: 29, inside: true, at: 180, span: 72, font: 'jost-700', fill: INK, stroke: INK, strokeWidth: 0.600 }))
    ]
  }
}
