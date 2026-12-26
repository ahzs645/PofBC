const [MINT, YELLOW, CREAM, LEAF, BLACK] = ['#8fc4a6', '#e0ac22', '#dfcf9e', '#77a53c', '#17191a']
// The right half of the frame, from the top middle to the foot, mirrored for the left.
const HALF = [[134, -0.5, 137, 10], [138, 20, 143, 21], [158, 8, 174, 18], [184, 28, 181, 41], [198, 36, 212, 44], [220, 58, 208, 74], [204, 78, 212, 81], [230, 92, 234, 112], [234, 128, 226, 138], [226, 146, 230, 156], [236, 176, 224, 190], [218, 196, 208, 199], [204, 206, 212, 214], [220, 226, 210, 237], [200, 242, 191, 240], [186, 252, 186, 264], [188, 284, 188, 300], [168, 288, 146, 273], [136, 272, 133, 281], [128, 290, 117, 290]]
const flip = (x) => +(234 - x).toFixed(1)
const LEFT = HALF.map(([cx, cy], i) => [flip(cx), cy, ...(i ? [flip(HALF[i - 1][2]), HALF[i - 1][3]] : [117, 0])]).reverse()
const CUT = 'M117 0' + [...HALF, ...LEFT].map((q) => 'Q' + q.join(' ')).join('') + 'Z'
const SHIELD = 'M70 67H164Q170 96 200 102Q200 150 186 182Q168 222 117 255Q66 222 48 182Q34 150 34 102Q64 96 70 67Z'

export default {
  id: 'hudsons-hope-dinosaur',
  title: 'Hudson’s Hope dinosaur shield',
  place: 'Hudson’s Hope',
  topic: 'north',
  listings: ['307291252645'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [234, 300], mm: 23, sizeFrom: 'usual', ground: MINT,
  blurb: 'A spotted dinosaur gets the full royal treatment in a frame of silver scrolls.',
  about: ['Hudson’s Hope is dinosaur country, known for the fossil footprints found along the Peace River canyon, so the town’s souvenir shield stars a long-necked local.', 'The picture is as simple as a colouring book and the frame is anything but. Silver curls and beads run all the way round, like the edge of a grand old mirror.'],
  details: [
    { part: 'Dinosaur', label: 'The dinosaur', words: 'Cream with black spots and a small smile, strolling past two leafy plants.' },
    { part: 'Frame', label: 'The silver frame', words: 'Deep scrolls with a round bead tucked into each one.' },
    { part: 'Lettering', label: 'Hudson’s Hope', words: 'The town across the top, and British Columbia running down the two sides to the point.' }
  ],
  links: [
    { label: 'Hudson\'s Hope identity', to: { view: 'gallery', logos: 'collected-municipality-hudson-s-hope' } },
    { label: 'Hudson’s Hope', to: { view: 'flags', flag: 'commons-flag-of-hudson-s-hope-british-columbia' } }
  ],
  backing: { fitting: 'locking-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['JAPAN'], style: 'raised' }] }, backSeen: true,
  cut: CUT,
  draw(k) {
    const both = (d, w) => k.l(d, k.struck, w) + k.move(234, 0, k.l(d, k.struck, w), -1, 1)
    const beads = [[168, 29], [200, 56], [220, 124], [217, 180], [204, 226], [172, 256]].map(([x, y]) => k.c(x, y, 5, k.metal, k.struck, 2) + k.c(234 - x, y, 5, k.metal, k.struck, 2)).join('')
    const plant = (x, y, s) => k.move(x, y, k.p('M0 0Q-2 -12 -14 -12L-6 -16Q-12 -24 -20 -26L-8 -26Q-10 -36 -8 -46Q-2 -38 0 -28Q2 -40 8 -50Q8 -36 6 -26L18 -28Q12 -20 6 -16L16 -14Q4 -12 0 0Z', LEAF), s)
    const type = { font: 'archivo-narrow-700', fill: BLACK }
    return [
      k.layer('Ground', k.p(CUT, k.metal)),
      k.layer('Frame', both('M117 6V58M126 6Q126 40 160 58M134 24Q140 48 176 58M108 62H166M146 24Q156 44 178 44M158 20Q152 36 166 40Q180 40 180 28M176 64Q188 76 204 70Q214 58 206 46M190 46Q184 60 194 68M176 76Q196 80 210 96Q222 108 224 114M184 90Q204 96 212 116M206 104Q208 122 214 134M210 140Q206 160 212 172M220 140Q218 156 226 170M204 146Q202 170 206 188Q196 210 184 224M196 206Q196 232 206 236M190 214Q178 234 160 248M150 252Q170 238 184 250Q188 262 178 268Q164 270 162 258M146 262Q160 280 184 290M176 274L184 282M132 262Q126 268 128 280', 2.400), beads, k.c(117, 275, 7, k.metal, k.struck, 2.200)),
      k.layer('Shield', k.p(SHIELD, YELLOW, k.struck, 4), k.p('M74 72H160Q168 100 195 106Q194 146 180 178Q162 216 117 246Q72 216 54 178Q40 146 39 106Q66 100 74 72Z', MINT)),
      k.layer('Plants', plant(115, 150, 0.85), plant(144, 149, 0.78)),
      k.layer('Dinosaur', k.p('M146 151Q154 141 171 145L162 149L170 154L161 154Q169 160 167 172L159 161Q155 153 146 151Z', BLACK), k.p('M74 120Q79 114 88 116Q93 121 93 129Q95 136 91 138Q86 137 84 133L79 132Q77 140 79 150Q82 161 92 162Q100 161 108 155Q122 146 138 147Q152 150 157 163Q164 170 161 178L152 173Q148 179 146 187L143 196Q146 202 140 205H126Q124 200 130 196Q124 188 125 183H108L107 193Q110 201 106 206H92L88 203L92 198L89 181Q76 175 70 160Q66 146 68 134Q69 126 74 120Z', CREAM, BLACK, 2.600),
        k.l('M100 172L101 192L99 204M97 182V196M130 164Q124 176 131 194M139 168Q143 180 138 194M112 157H116M120 153.500H124M128 152H132M136 153.500H140M111 163L115 162M120 164H126M132 160H137M98 168L106 169M112 170L118 167M116 176L122 177M74 149V153M72.500 139V142M77 158L79 161M151 160L154 166M82 169L86 172', BLACK, 1.900), k.c(83, 121.500, 1.400, BLACK), k.l('M87 131L91 130', BLACK, 1.200)),
      k.layer('Lettering', k.text('HUDSON’S HOPE', { ...type, x: 115, y: 101, h: 12.500, w: 82 }), k.pathText('BRITISH', { ...type, along: 'M56 161Q66 194 88 222', h: 11.500, fit: true }), k.pathText('COLUMBIA', { ...type, along: 'M134 232Q164 206 178 156', h: 11.500, fit: true })),
      k.layer('Rim', k.p(CUT, 'none', k.metal, 4))
    ]
  }
}
