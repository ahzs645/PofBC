const BLUE = '#1b2f85'
const SHADE = '#1f2d63'
const WHITE = '#eeeef2'
const ROCK = '#aab1c6'
const GREEN = '#1d3a29'
const BLACK = '#131110'

export default {
  id: 'mount-robson-park-goat',
  title: 'Mount Robson Park',
  place: 'Mount Robson',
  topic: 'parks',
  listings: ['275796350430'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 269], mm: 26, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'A white mountain goat on a rock, with the park’s carved sign below and the great peak behind.',
  about: ['The top of this pin is the mountain itself, Mount Robson, cut to its snowy outline with a tall fir at the edge.', 'Down in front is the park’s roadside sign: dark timber set into a stone base, with the name in raised letters. A white goat stands on the rock above it.'],
  details: [
    { part: 'Snow', label: 'The mountain', words: 'White snowfields run down long gold ridges into deep blue.' },
    { part: 'Goat', label: 'The goat', words: 'White enamel with a gold edge, exactly in the middle of the scene.' },
    { part: 'Sign', label: 'The sign', words: 'MOUNT ROBSON PARK, in three lines on black, between piled stones.' },
    { part: 'Trees', label: 'The trees', words: 'A tall fir on the right, and rounder trees with bare trunks on the left.' }
  ],
  links: [{ label: 'Visit the Robson Valley identity', to: { view: 'gallery', logos: 'collected-robson-valley-tourism' } }, { label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.14 }] }, backSeen: true,
  cut: 'M0 265V76Q8 64 20 50Q32 32 48 23Q80 14 104 3Q120 -3 139 1Q156 12 171 22Q182 26 195 22Q215 22 233 32Q250 35 263 30L269 9Q274 3 280 10L291 34L297 64L300 100V265Q300 269 296 269H4Q0 269 0 265Z',
  draw(k) {
    const gold = k.metal
    const cell = (d, fill, w = 3) => k.p(d, fill, gold, w)
    const marks = (points, size = 1) => k.l(points.map(([x, y], i) => i % 3 === 0 ? `M${x} ${y}q${4 * size} ${-4 * size} ${8 * size} 0` : i % 3 === 1 ? `M${x} ${y}l${6 * size} ${4 * size}l${3 * size} ${-3 * size}` : `M${x} ${y}q${-1 * size} ${5 * size} ${6 * size} ${5 * size}`).join(''), gold, 2.2)
    return [
      k.layer('Ground', k.p(this.cut, BLUE)),
      k.layer('Snow',
        cell('M24 49Q38 32 50 26Q82 18 113 6L114 13L108 25Q95 38 85 44L60 73Q54 76 52 72L62 57L55 58L49 40L43 50L35 51Z', WHITE),
        cell('M117 6Q130 14 140 26L150 33L139 35L144 44L146 56Q160 70 165 82L163 93Q158 95 156 88Q152 74 144 63Q126 52 120 44L112 20Q116 14 117 6Z', WHITE),
        cell('M122 4Q132 2 138 4Q155 16 169 26Q182 30 196 26Q215 27 233 36L230 41L200 42L206 50L222 53L232 66L250 72L258 84L250 91Q240 82 222 77Q205 62 188 50L178 56L172 55L170 47Q150 38 140 25Z', WHITE)),
      k.layer('Slope', cell('M2 79Q28 110 55 121Q75 125 100 139L112 151L88 156L82 172L90 195L84 212L90 222L60 250H0Z', SHADE)),
      k.layer('Goat',
        cell('M104 134Q120 130 135 134Q160 142 185 151L218 158L216 166H86L88 157L112 153L116 150Z', ROCK), k.l('M126 145L140 147L152 158', gold, 2.6),
        cell('M88 113Q88 98 94 91Q104 82 118 82Q135 84 146 93Q162 96 168 110Q172 122 163 128L164 143L154 141L148 137L142 128H130Q126 134 116 132Q110 122 105 113Q96 116 88 113Z', WHITE, 3.4), k.l('M129 102Q132 114 129 126M146 110Q139 116 142 128M162 128Q154 133 154 140M102 92Q106 98 105 110', gold, 2.4), k.c(95, 100, 1.6, gold)),
      k.layer('Sign', cell('M88 165H217L235 141L254 147L246 166L236 168L196 228H74L92 219L85 211L92 194L82 177Z', BLACK),
        k.text('MOUNT', { x: 152, y: 184, h: 14.5, w: 95, font: 'arimo-700', fill: gold, stroke: gold, strokeWidth: 0.8 }), k.text('ROBSON', { x: 152, y: 205, h: 14.5, w: 111, font: 'arimo-700', fill: gold, stroke: gold, strokeWidth: 0.8 }), k.text('PARK', { x: 152, y: 225, h: 14, w: 71, font: 'arimo-700', fill: gold, stroke: gold, strokeWidth: 0.8 })),
      k.layer('Stones', cell('M73 230H200V260H60Z', ROCK), cell('M236 168Q247 164 257 173L290 260H200V230Z', ROCK),
        marks([[78, 240], [92, 238], [108, 240], [122, 237], [138, 240], [152, 238], [168, 240], [184, 237], [72, 250], [86, 251], [100, 249], [116, 251], [130, 249], [146, 251], [160, 249], [176, 251], [190, 249]], 0.95),
        marks([[238, 180], [246, 188], [232, 192], [222, 206], [240, 204], [252, 210], [214, 222], [230, 220], [244, 226], [210, 238], [226, 240], [262, 238], [216, 252], [240, 252], [266, 252]])),
      k.layer('Trees',
        k.p('M2 162L12 178L4 196L14 212L50 224L70 222L72 206L77 200L76 190L82 176L60 170L40 170Z', gold),
        cell('M6 160Q20 148 38 147Q55 146 62 152L70 168L55 173L40 172L12 180L4 174Z', GREEN), cell('M28 182L48 174V188L28 187Z', GREEN), cell('M54 178L76 173L79 185L70 190L52 186Z', GREEN), cell('M4 198Q14 190 30 190L42 195L46 208L30 213L4 208Z', GREEN), cell('M44 194L74 193L75 203L48 206Z', GREEN), cell('M46 210L68 209L69 220L48 222Z', GREEN),
        ...[[4, 9, 211], [13, 23, 214], [27, 33, 216], [38, 43, 216], [47, 51, 224], [55, 58, 224]].map(([a, b, top]) => cell(`M${a} ${top}H${b}V260H${a}Z`, '#171a33', 2.4)),
        cell('M274 11L266 36L272 37L261 69L268 70L254 88L247 109L252 110L238 139L255 147L247 167L259 176L292 260H302V100L292 60L286 38Z', GREEN),
        k.l('M286 40L276 68L282 69L266 97L272 98L254 128L268 128L258 164L266 165L260 180M276 102L268 127M276 102L288 130L280 131L293 164L285 165L298 188M276 222H300', gold, 2.8)),
      k.layer('Base', k.p('M0 260H300V265Q300 269 296 269H4Q0 269 0 265Z', gold)),
      k.layer('Rim', k.p(this.cut, 'none', gold, 7))
    ]
  }
}
