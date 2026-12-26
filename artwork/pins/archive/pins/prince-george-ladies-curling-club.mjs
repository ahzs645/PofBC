const YELLOW = '#f8e667'
const WHITE = '#f8f6ee'
const BLACK = '#1c1512'
const RED = '#cf2c1c'

export default {
  id: 'prince-george-ladies-curling-club',
  title: 'Prince George Ladies Curling Club',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['820496231115'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [203, 300], mm: 20, sizeFrom: 'usual', ground: YELLOW,
  blurb: 'Mr. PG goes curling in a tuque and scarf, broom in one hand and a stone under the other.',
  about: ['The Ladies Curling Club dressed Prince George’s log man for the rink. He wears a red tuque with a black pompom, holds a corn broom over his shoulder and rests a hand on a curling stone.', 'He is drawn as real squared timber here, with every edge of every log picked out in gold.'],
  details: [
    { part: 'Mr. PG', label: 'Mr. PG', words: 'A square peg of a nose, round eyes, and the city’s initials in big black letters down his chest.' },
    { part: 'Broom', label: 'Corn broom', words: 'The straw broom fans out behind his head, the kind curlers swept with before brushes took over.' },
    { part: 'Curling stone', label: 'The stone', words: 'The club’s name wraps round the black stone in three curved lines.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth', fitting: 'screw-nut' }, backSeen: true,
  cut: 'M126 0Q130 10 126 22Q125 32 131 43Q145 60 147 75Q150 86 146.500 91L161 116L167 119L172 130L171.500 139L190 138L203 155L193 170L196.500 183Q195 190 188 188.500L158 239.500H176Q181 244 180.500 258L159 277.500H130L124.500 274L121 278H104Q98 297 72 300Q30 300 6 268Q0 257 0 243Q5 226 39 215L21 160L12.500 143.500L29 117L46 96L47 82L52 76Q36 71 35 55Q37 45 46 35Q42 22 47 12Q55 4 67 13.500L79 10Q88 5.500 100 10Q111 2 126 0Z',
  draw(k) {
    const w = 2.2
    const log = (d, fill = YELLOW) => k.p(d, fill, k.metal, w)
    const edge = (d) => k.l(d, k.metal, 1.9)
    const word = (words, along, h) => k.pathText(words, { along, h, font: 'jost-700', track: 0.08, fill: k.metal })
    return [
      k.layer('Ground', k.p(this.cut, YELLOW)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6)),
      k.layer('Broom',
        log('M103 12L126 1.500Q129 12 125.500 22Q124.500 34 131 46Q144 62 145 76Q138 83 126 81L106 66Q110 42 103 12Z'),
        log('M106 58L127 52L142 78L126 81L105 66Z', RED),
        edge('M108 14L116 44M114 11L121 42M120 8L124 38M112 46L130 45M112 53L134 51M108 61L139 59M112 69L143 67M119 77L145 74M115 42L128 81M121 40L135 81M127 42L142 78')),
      k.layer('Tuque and scarf',
        log('M68 22Q42 28 36.500 54Q36 69 51 76.500L72 76L60 48Z', WHITE),
        log('M48.500 38L58 28Q62 23.500 68 22L62 34L55 44L49 43.500Z', RED), log('M41 48Q49 44 57 46L61 56Q50 62 40.500 57Z', RED), log('M40 62.500L58 61L63 67Q50 69 41 67Z', RED), log('M46 72Q55 69 66 70.500Q63 77 49 75.500Z', RED),
        log('M62 21Q84 1 106 19L103 28Q84 12 66 30Z', RED), edge('M71 15L74 23M79 11L81 20M87 10V19M95 11.500L93 20M101 15L98 23'),
        k.p(k.shift(k.ellipse(0, 0, 7.5, 9.5), { x: 54, y: 19, turn: 25 }), BLACK, k.metal, w)),
      k.layer('Mr. PG',
        // Spaces between his limbs are white.
        log('M54 130L67 186L91 198L86 236L76 213L60 211L40 143Z', WHITE), log('M122 189L165 177L130 241L105 252Z', WHITE), log('M124 90L139 91L150 114L132 112Z', WHITE), log('M135 134L150 139L152 148L139 147Z', WHITE),
        // Far leg, bent, with its boot.
        log('M143 164L166 155L190 139L202.500 155L183 173L148 183Z'), edge('M146 170L191 156L202 155M191 156L194 170M166 163L190 139'), log('M165 178L183 172L186 180L152 232L141 252L131 253Z'), edge('M178 175L137 246'),
        log('M103.500 262L130 241L136 253L155 240H177L180 258L158 276H131L125.500 271L121 276.500H103.500Z'), edge('M103.500 262.500L156 264L177 243M156 264L157.500 275'),
        log('M91 197L98 199L122 189L106 252L95 242L86 236Z'), edge('M101 199L94 241'),
        log('M46 86L76 77L122 80L68 92L49 91Z'), log('M49 91.500L68 92L98 199L67 186L54 130L64 118Z'), log('M68 92L121 81L148 182L98 199Z'),
        log('M47 96L62 99L67 118L38 143L14 143.500L30 116Z'), edge('M62 100L24 131'), log('M14 143.500L38 142.500L60 211L48 217L40 214L24 168Z'), edge('M25 147L53 214'), log('M48 217L60 211L76 213L87 237L76 240L66 229L50 226Z'),
        log('M139 90L146 89L195 182Q194 189 187 187.500Z', BLACK),
        log('M120 86L140 77L146.500 78V86L141 92L126 91Z'), log('M131 112L146 119L160 116L168 124L171 134L156 142L146 137L137 136Z'), edge('M146 119L144 128L149 138M133 120L144 128L136 132'),
        log('M72 77Q86 85 102 71L105 80L91 87L76 84Z'), k.c(82.500, 47.500, 27, YELLOW, k.metal, w),
        k.c(71.500, 45, 5.200, YELLOW, k.metal, 1.8), k.c(97, 39, 5.200, YELLOW, k.metal, 1.8), k.p('M79 47L90 44.500L92 52L81 54.500ZM90 44.500L93.500 43.700L95 51L92 52', YELLOW, k.metal, 1.8), k.p('M76.500 60Q86 63 96 58.500Q93 68.500 85 68.500Q78.500 67.500 76.500 60Z', YELLOW, k.metal, 1.8), edge('M65 35Q70 32 74 35M89 30Q94 27 98 30'),
        k.p('M82 98L104 93Q114 96 114 106Q113 114 99.500 117L103 131L91 134.500ZM92 105.500L94.500 113L104 110Q108.500 105 104 101.500Z', BLACK, k.metal, w),
        k.p('M93 140L113 134Q123 134 126 144.500L117.500 147.500L114 144L102 147.500L108 166L119 163L117 157.500L110 159L108.500 153L123.500 149L130.500 168L107.500 176L101 173Z', BLACK, k.metal, w)),
      k.layer('Curling stone',
        k.p('M39 216Q3 224 1.500 246Q4 276 38 292Q70 303 94 286Q108 270 103 252Q98 238 76 240L66 229L50 226L45 215Z', BLACK, k.metal, w),
        edge('M36 217Q44 246 98 240M11 226Q42 265 104 260M3 247Q36 287 98 281'),
        word('LADIES', 'M26 240Q52 257 88 254', 11), word('CURLING', 'M11 248Q42 278 90 276', 11), word('CLUB', 'M18 273Q44 292 76 293', 10.5))
    ]
  }
}
