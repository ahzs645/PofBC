const WHITE = '#eeebe2'
const NAVY = '#151b3c'
const RED = '#b3262b'
const YELLOW = '#f0b91d'

// The big T is one shape with its underline. The other letters are strokes: [path, width].
const TEE = 'M30 41.500L82.500 33L77.500 57H71.300L74 42Q65 41.500 62.500 45Q60.500 48 60 53L53 105.500H110.500V112H18.500V105.500H38L47.300 52Q47.500 48.500 43 48.500Q37 48.500 36 53L33.500 64H26Z'
const LETTERS = [
  ['M65 65.500H85Q93.500 66 92.500 74Q90 82.500 79 83', 6], ['M73.300 66L67.500 97', 7], ['M61 97.500H74.500', 5.600], ['M77.500 82L88 98', 7],
  ['M84 97.500H104.500', 5.600], ['M111.500 66L99 97', 5.500], ['M107 65.500H118.500', 5.600], ['M104 87.500H120', 5], ['M114.500 66L127.500 109', 8.500],
  ['M124 97.500H142', 5.600], ['M140.500 66L135.500 97', 7.500], ['M133 65.500H147.500', 5.600],
  ['M150 65.500H161', 5.600], ['M155.500 66L150.500 97', 6], ['M144.500 97.500H158.500', 5.600], ['M157.500 65L176.500 99', 8.500], ['M182 66L177 100', 6], ['M174.500 65.500H188', 5.600],
  ['M206 65.500H217', 5.600], ['M212 66L207.500 97', 6], ['M202 97.500H216', 5.600], ['M214 65L233 99', 8.500], ['M238.500 66L233.500 100', 6], ['M231 65.500H244', 5.600],
  ['M277 71Q269 65.500 262 66Q247 68 246 84Q247 97.500 259 97.500Q269 96.500 274 86', 7], ['M279.500 63.500L277.500 76', 4.500], ['M260.500 84.500H279.500', 5], ['M276.500 84L273.500 100.500', 6],
  ['M118.500 109H277', 6]
]
const FLAG = [
  ['M213.500 32Q222 28.500 232 29L230.500 35Q220 35 212.500 40Z', RED],
  ['M211.500 43Q220 37.500 230 37.500L229 43Q220 43 210.500 50Z', NAVY],
  ['M210 53Q219 46 228.500 45.500L228 50.500Q218 51 208.500 59.500Z', NAVY],
  ['M232 40L234 31L236 29L237.500 25L241 24.500L243 21.500L246 22.300L249 20.500L251 23L254.500 24L255 27L257.500 29L255.500 34.500Q245 35.500 238 39.500Q234 42.500 232 40Z', YELLOW],
  ['M231.500 45Q236 45 243 40.500Q249 37 254 37L252.500 42.500Q246 43 239 48Q234 51 231 49Z', NAVY],
  ['M230.500 52.500Q235 53.500 242 48.500Q247 45.500 252 45L251 50.500Q244 51 238 56Q232 59.500 229.500 56Z', NAVY],
  ['M257 34Q264 33 272 28.500L271 34.500Q264 37.500 256 39.500Z', RED],
  ['M255 42Q264 41 270.500 37.500L270 43Q262 46.500 254 48Z', NAVY],
  ['M253.500 50.500Q262 50 269.500 46L269 50.500Q262 53 252.500 55.500Z', NAVY]
]

export default {
  id: 'lottery-corporation-training',
  title: 'B.C. Lottery Corporation Training',
  place: 'British Columbia',
  topic: 'public',
  listings: ['257730280731'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 151], mm: 25, sizeFrom: 'usual', ground: WHITE, maker: 'Capilano',
  blurb: 'A pencil steps in for a letter and flies the lottery’s flag.',
  about: ['The British Columbia Lottery Corporation gave its training its own logo, and somebody clearly had fun with it.', 'The second I in Training is a pencil, standing on its point. The company’s rising sun and waves fly from it like a flag from a pole.'],
  details: [
    { part: 'Training', label: 'Training', words: 'The letters lean and lock together. The tall T runs into an underline, and the leg of the A drops down to start the next one.' },
    { part: 'Pencil', label: 'The pencil', words: 'It has grooved sides, a red eraser on top and a small dark point touching the line below.' },
    { part: 'Flag', label: 'The flag', words: 'A golden sun rises between bands of red and navy, the corporation’s mark of the day.' },
    { part: 'Corporation', label: 'British Columbia Lottery Corporation', words: 'The full name sits underneath in fine, hand-drawn gold letters.' }
  ],
  links: [{ label: 'BCLC identity', to: { view: 'gallery', logos: 'bclc' } }],
  backing: { pattern: 'lettered', repeat: 'CAPILANO', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M12 0H288Q300 0 300 12V139Q300 151 288 151H12Q0 151 0 139V12Q0 0 12 0Z',
  draw(k) {
    const cut = this.cut
    const stroke = (d, colour, width) => k.p(d, 'none', colour, width).replace('<path', '<path stroke-linecap="butt" stroke-linejoin="miter"')
    // The gold round a letter: the same stroke, wider and a little longer at both ends.
    const longer = (d) => d.split('M').filter(Boolean).map((piece) => {
      const n = piece.match(/[MLHVQ]|-?\d+(\.\d+)?/g)
      const points = piece.replace(/H(-?[\d.]+)/, (_, x) => `L${x} ${n[1]}`).match(/-?\d+(\.\d+)?/g).map(Number)
      const away = (x, y, fromX, fromY) => { const long = Math.hypot(x - fromX, y - fromY); return [x + 2.2 * (x - fromX) / long, y + 2.2 * (y - fromY) / long].map((v) => v.toFixed(2)).join(' ') }
      const [a, b, c, e] = points
      const [w, x, y, z] = points.slice(-4)
      return `M${away(a, b, c, e)}L${a} ${b}${piece.replace(/^-?[\d.]+ -?[\d.]+/, '')}L${away(y, z, w, x)}`
    }).join('')
    return [
      k.layer('Ground', k.p(cut, WHITE)),
      k.layer('Training',
        k.p(TEE, NAVY, k.metal, 4.500), LETTERS.map(([d, width]) => stroke(longer(d), k.metal, width + 4.500)),
        LETTERS.map(([d, width]) => stroke(d, NAVY, width - 0.500)), k.p('M114 74L118.500 85H108.800Z', k.metal)),
      k.layer('Pencil',
        k.p('M198.500 22.500Q200 17.500 205.500 18.500Q212 19.500 211 25L201 91H188.500Z', k.metal), k.p('M201.500 23.300Q202 20.500 205 21Q209 21.700 208.500 24.700Z', RED),
        k.l('M199 33L191.800 88M203 33.500L195.500 88.500M207 34L199 89', NAVY, 1.900), k.p('M190 95H197.500L192 107Z', NAVY, k.metal, 2.200)),
      k.layer('Flag', FLAG.map(([d]) => k.p(d, k.metal, k.metal, 3)), FLAG.map(([d, colour]) => k.p(d, colour))),
      k.layer('Corporation', k.text('British Columbia Lottery Corporation', { x: 152, y: 132, h: 12, w: 265, font: 'patrick-hand-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.7 })),
      k.layer('Rim', k.p(cut, 'none', k.metal, 8))
    ]
  }
}
