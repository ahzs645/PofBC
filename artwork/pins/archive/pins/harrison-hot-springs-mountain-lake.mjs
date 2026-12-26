const BLUE = '#1b72c2'
const RED = '#cf2f27'
const SKY = '#8fd0ef'
const WHITE = '#f7f7f3'
const SLATE = '#6f8ca3'
const GREEN = '#17967c'
const FIR = '#0e4a3b'
const LAKE = '#1f55c4'
const YELLOW = '#efb21f'

// The left half of the red band's stepped edge, top to bottom.
const STEPS = [[150, 16], [139, 25], [121.500, 25], [121.500, 41], [102.500, 41], [102.500, 58.500], [84, 58.500], [84, 74], [69, 74], [69, 89.500], [51, 89.500], [51, 107], [33, 107], [33, 123], [20.500, 135.500], [31, 146], [31, 160.500], [48.500, 160.500], [48.500, 177.500], [65.500, 177.500], [65.500, 194.500], [83, 194.500], [83, 212]]
const STONES = [[130, 36], [112, 53], [94, 70], [78, 85], [61, 101], [43, 118], [42, 152], [60, 169], [77, 185]]

export default {
  id: 'harrison-hot-springs-mountain-lake',
  title: 'Harrison Hot Springs', place: 'Harrison Hot Springs', topic: 'towns',
  listings: ['168870123375'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 278], mm: 26, sizeFrom: 'ruler', ground: BLUE, maker: 'Gift Craft',
  blurb: 'Lake, forest and snow peaks inside a bright stepped border.',
  about: [
    'Stand on the beach at Harrison Hot Springs and this is the view: a blue lake running north between green slopes, with snow behind.',
    'The scene sits in a diamond, and a red and blue border steps round it like the edge of a woven blanket.'
  ],
  details: [
    { part: 'Mountains', label: 'The mountains', words: 'White peaks stand over a blue-grey range, each one lined in fine gold.' },
    { part: 'Lake', label: 'Harrison Lake', words: 'The lake lies flat and deep blue, with a green point of land and a pair of dark firs in front.' },
    { part: 'Border', label: 'The border', words: 'Red steps climb round all four sides, set with small gold diamonds.' },
    { part: 'Name', label: 'Harrison Hot Springs, B.C.', words: 'The name is hand lettered on a white plaque that breaks out of the frame.' }
  ],
  links: [
    { label: 'Harrison Hot Springs identity', to: { view: 'gallery', logos: 'collected-municipality-harrison-hot-springs' } },
    { label: 'Harrison Hot Springs, anniversary flag', to: { view: 'flags', flag: 'commons-flag-of-harrison-hot-springs' } }
  ],
  backing: { pattern: 'waffle', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['© Gift Craft', 'China'], style: 'raised' }] }, backSeen: true,
  cut: 'M150 0L300 137L220 211L229 223L210 252H178L150 278L122 252H99L78 223L85 211L0 137Z',
  draw(k) {
    const on = (d, fill) => k.p(d, fill, k.metal, 2.600)
    const mirror = ([x, y]) => [300 - x, y]
    const plaque = 'M100 197H207L229 223L209 251H100L78 223Z'
    return [
      k.layer('Ground', k.p(this.cut, BLUE)),
      k.layer('Sky', k.p('M150 28L262 132H38Z', SKY), k.c(150, 59, 11.500, YELLOW, k.metal, 3)),
      k.layer('Mountains',
        on('M30 142L70 104L88 101L97 92L106 98L118 96L131 101L138 106L145 92L150 90L156 93L164 81L170 84L177 91L190 93L201 101L206 96L215 91L226 92L250 118V145H30Z', WHITE),
        k.l('M97 95L99 102L92 110M107 102L117 111M111 100L127 110M155 95L146 106M166 86L176 100M160 100L166 107M184 101L194 105M201 101L218 113L224 121M208 104L221 98', k.metal, 2.200),
        on('M67 111L77 115L83 113L93 121L101 124L109 122L117 128L122 118L134 126L138 114L146 113L158 118L160 110L176 115L188 117L193 110L210 115L224 121L235 117L239 110L247 116L258 126V146H84L80 134Z', SLATE), k.l('M138 114L142 122L152 126L159 137L167 142', k.metal, 2.200)),
      k.layer('Slopes',
        on('M34 137L50 137L54 130L60 126.500L66 133L72 129L79 132L84 139L92 139L97 143L106 138L114 133L124 140L139 137L150 131L158 138L167 142L172 133L184 128L194 132L210 128L224 135L231 130L243 131L246 126L254 121L268 134L236 162H60Z', GREEN),
        k.l('M56 150L60 146L66 152L74 150L82 157L90 154L100 158L108 155M194 158L202 153L206 145L214 140L228 143L232 138L246 139L250 133L256 141', k.metal, 2.400)),
      k.layer('Lake', on('M120 158.500H240L204 197H110Z', LAKE),
        on('M60 160L104 152L128 153L140 155L146 161L153 163L156 170L164 176L138 178L132 197H90Z', GREEN),
        on('M113 145L108 155L111 157L105 166L108 168L102 176L96 163L90 178L94 180L88 197H137L134 187L138 181L131 176L133 170L125 165L127 159L119 155Z', FIR), k.l('M102 176L106 184L104 190L109 197', k.metal, 2)),
      k.layer('Border',
        k.p(`${k.polygon(...STEPS, [150, 259], ...STEPS.slice(1).reverse().map(mirror))}M150 30L36 135.500L103 200H197L264 135.500Z`, RED, k.metal, 2.600).replace('<path', '<path fill-rule="evenodd"'),
        [...STONES, ...STONES.map(mirror)].map(([x, y]) => k.p(k.polygon([x, y - 5], [x + 5, y], [x, y + 5], [x - 5, y]), YELLOW, k.metal, 2.200))),
      k.layer('Name', k.p(plaque, WHITE, k.metal, 4),
        k.text('HARRISON', { x: 153, y: 217, h: 11, w: 72, font: 'patrick-hand-400', fill: k.struck, stroke: k.struck, strokeWidth: 0.9 }),
        k.text('HOT SPRINGS, B.C.', { x: 153.500, y: 237, h: 11, w: 121, font: 'patrick-hand-400', fill: k.struck, stroke: k.struck, strokeWidth: 0.9 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
