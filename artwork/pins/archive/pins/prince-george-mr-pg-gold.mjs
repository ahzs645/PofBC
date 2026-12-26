const [YELLOW, BROWN, BLUE, CREAM] = ['#b7a52f', '#4f2a18', '#235168', '#efe0c0']

export default {
  id: 'prince-george-mr-pg-gold',
  title: 'Mr. PG in gold',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['206025457839'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [160, 300], mm: 12.3, sizeFrom: 'ruler', ground: BROWN,
  blurb: 'A slim gold Mr. PG lifts one fist, with the city’s name under his feet.',
  about: ['This Mr. PG is all pin. There is no map or badge behind him, just his own outline in gold, from his round yellow face to the curved base he stands on.', 'It is a small thing, not much taller than a quarter, and the maker still found room for a grin, two fists and the full name of the city.'],
  details: [
    { part: 'Mr. PG', label: 'Mr. PG', words: 'One hand rests on his hip and the other is in the air, with a dash of blue sky under each arm.' },
    { part: 'Face', label: 'The face', words: 'A wide open smile and a peg nose, all in raised gold on yellow.' },
    { part: 'Base', label: 'Prince George, B.C.', words: 'The brown base bends like a rocker, and the gold letters follow it.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'waffle', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M65 0A31 31 0 0 1 74 60L87 58Q91 60 92 70L116 88L139 74L137 64Q141 56 148 56L160 77L143 89L117 104L94 134L92 168L107 246L124 238Q138 250 145 266Q142 276 125 285Q95 298 65 300Q30 298 8 283L-1 270Q3 256 12 242L31 250L43 168L42 153Q26 152 26 138L31 131L0 101L41 67Q42 59 48 58L57 60A31 31 0 0 1 65 0Z',
  draw(k) {
    const m = k.metal
    const log = (d) => k.p(d, BROWN, m, 3)
    const dots = [[66, 192], [64, 201], [70, 203], [62, 210], [68, 212], [73, 213], [60, 220], [66, 222], [72, 222], [58, 231], [64, 232], [70, 231], [76, 232], [56, 240], [62, 242], [68, 241], [74, 242], [80, 243], [54, 250], [60, 251], [66, 251], [72, 252], [78, 252]]
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Between', k.p('M22 102L41 87V118Z', BLUE), k.p('M91 88L112 102L91 124Z', BLUE), k.p('M66 172L84 257H50Z', k.struck), k.p(dots.map(([x, y]) => k.ellipse(x, y, 2.100)).join(''), m)),
      k.layer('Mr. PG',
        log('M41 72L42 83L17 102L4 101Z'), log('M4 101L17 102L41 123L34 130Z'), log('M91 73L115 91L117 101L91 85Z'), log('M115 91L141 75L145 85L117 101Z'),
        k.p('M31 134L43 128L47 137L40 149Q30 150 29 141Z', YELLOW, m, 3), k.l('M34 141L42 137', m, 1.800), k.p('M141 66Q144 59 149 60L157 77L147 83L140 73Z', YELLOW, m, 3), k.l('M146 66L151 74', m, 1.800),
        log('M46 168H63L50 258L34 253Z'), log('M70 168H88L105 251L89 257Z'), log('M43 61H87L90 163L66 168L43 163Z'),
        k.p('M53 74H75V145H53Z', YELLOW, m, 3.600), k.text('P', { x: 65, y: 104, h: 19, w: 12, font: 'nunito-900', fill: m }), k.text('G', { x: 64.5, y: 132, h: 19, w: 13, font: 'nunito-900', fill: m })),
      k.layer('Face', k.c(65, 30.500, 28, YELLOW, m, 3), k.p('M46 30Q56 35 65 35Q75 35 84 30Q82 47 67 49Q51 47 46 30Z', CREAM, m, 3), k.p('M58 24V10Q65 3 72 10V24Q65 28 58 24Z', YELLOW, m, 2.600), k.l('M58 17Q65 21 72 17M41 21Q46 14 52 21M78 20Q84 13 89 20', m, 2.600)),
      k.layer('Base', k.p('M13 247Q65 276 124 243Q135 252 141 266Q108 296 65 296Q26 294 3 270Q6 258 13 247Z', BROWN, m, 3),
        k.pathText('PRINCE GEORGE', { along: 'M15 263Q67 288 129 261', h: 9.500, w: 112, font: 'jost-700', fill: m }), k.text('B. C.', { x: 68, y: 291.500, h: 9, w: 34, font: 'jost-700', fill: m })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
