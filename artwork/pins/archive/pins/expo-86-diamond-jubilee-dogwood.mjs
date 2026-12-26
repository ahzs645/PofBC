const SLATE = '#56597a'
const RED = '#a31a12'
const GREEN = '#1c5a2a'
const WHITE = '#f6f1e4'
const YELLOW = '#e6a713'
const ID = 'expo-86-diamond-jubilee-dogwood'

export default {
  id: ID,
  title: 'Diamond Jubilee dogwood, Expo ’86', place: 'Vancouver', topic: 'expo-pne',
  listings: ['940190834666'],
  kind: 'enamel', enamel: 'soft', metal: 'gold', size: [262, 300], mm: 25, sizeFrom: 'ruler', ground: SLATE, when: '1986',
  // A cut diamond on its point with a crown standing on it. The drawing is ten units left of its trace.
  cut: 'M129 300L1 124Q-1 112 3 106Q10 95 42 84Q62 77 74 76Q78 69 94 67L107 67L105 58L93 55Q93 48 88 44Q83 37 84 27Q87 14 98 10Q108 7 118 9Q121 7 120.500 3Q122 0 125.500 0Q130 0 131 3Q130.500 7 134 9Q146 7 155 11Q166 17 166 29Q167 38 161 44Q157 49 158 56L156 68L161 73Q215 82 246 101Q259 107 261.500 116Q263 124 256 134Z',
  blurb: 'A crown, a dogwood and a cut diamond mark sixty years, 1926 to 1986.',
  about: [
    'The whole pin is a cut diamond standing on its point, with a crown on top. Diamond is the sign for sixty years, and the ribbon gives the dates 1926 and 1986.',
    'The Queen was born in 1926, and 1986 was also the year of the fair. British Columbia’s flower, the Pacific dogwood, spreads across the red globe in the middle.'
  ],
  details: [
    { part: 'Dogwood', label: 'The dogwood', words: 'Four white petals and a yellow centre sit over dark green leaves, with one petal reaching past the globe.' },
    { part: 'Crown', label: 'The crown', words: 'The royal crown is mostly bare gold, with red showing between its arches.' },
    { part: 'Ribbon', label: '1926 to 1986', words: 'A white ribbon with folded ends wraps round the red globe.' },
    { part: 'Diamond', label: 'The facets', words: 'Gold lines cut the slate blue into facets that all run down to one point.' }
  ],
  links: [{ label: 'Expo 86', to: { view: 'events', event: 'expo-86' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true,
  draw(k) {
    const gold = k.metal
    const on = (...parts) => k.move(-10, 0, parts.flat(Infinity).join(''))
    const line = (d, w = 2.6) => k.l(d, gold, w)
    const petal = (d) => k.p(d, WHITE, gold, 2.6)
    const fleur = (x) => k.move(x, 47, k.p('M0 -7Q4 -3 1.500 1Q6 -5 9 -1Q10 3 6 3.500Q3 3 1.800 3V7H-1.800V3Q-3 3 -6 3.500Q-10 3 -9 -1Q-6 -5 -1.500 1Q-4 -3 0 -7Z', gold), 0.95)
    return [
      k.layer('Ground', k.p(this.cut, SLATE)),
      k.layer('Diamond', on(
        line('M13 113L28 109L38 115L62 122L80 124M13 119L33 130L52 135L76 138M38 115L33 130M62 122L52 135M28 109L31 95M28 109L20 122'),
        line('M200 127L213 127L238 123L270 117M202 143L222 144L246 137L268 131M213 127L222 144M238 123L246 137M247 101L254 113L268 124'),
        line('M33 130L139 292M52 135L139 292M65 137L139 292M222 144L139 292M246 137L139 292M234 141L139 292M112 226L139 292M126 228L139 292M146 229L139 292M160 228L139 292M173 226L139 292M100 222L139 292', 2.4))),
      k.layer('Jubilee', on(k.pathText('DIAMOND', { along: 'M35 106.500Q60 93.500 94 89.500', h: 9, w: 57, font: 'jost-700', fill: gold }), k.pathText('JUBILEE', { along: 'M182 94.500Q214 100 246 115', h: 9.500, w: 57, font: 'jost-700', fill: gold }))),
      k.layer('Globe', on(k.e(139, 145, 64, 73, RED, gold, 3), k.p('M96 212Q145 184 195 209Q197 214 192 219Q172 230 143 230Q113 229 98 219Z', RED, gold, 3),
        k.arcText('EXPO ’86', { cx: 139, cy: 137, r: 41, h: 13.500, at: 70, span: 116, font: 'jost-500', fill: gold, stroke: gold, strokeWidth: 1 }))),
      k.layer('Ribbon', on(
        k.p('M78 200L87 197L99 213L95 220L90 217Z', WHITE, gold, 2.6), k.p('M199 212L213 203L218 207L204 224L199 219Z', WHITE, gold, 2.6),
        k.p('M82 188Q145 164 214 192L201 212Q145 188 93 206Z', WHITE, gold, 2.8),
        k.pathText('1926 - 1986', { along: 'M92 200.500Q146 181 204 204.500', h: 13, w: 98, font: 'jost-500', fill: gold, stroke: gold, strokeWidth: 0.9 }))),
      k.layer('Crown', on(
        k.p('M98 34Q95 16 110 11Q124 8 135 14Q146 8 160 11Q177 17 175 34L166 56L164 70Q139 62 114 70L112 56Z', gold),
        k.p('M99 37Q114 27 131 33L132 57Q120 55 107 60Z', RED, gold, 2), k.p('M138 33Q156 27 173 37L164 60Q152 55 139 57Z', RED, gold, 2),
        fleur(118), fleur(153.500), k.p('M135 36L139 47L135 57L131 47Z', gold),
        k.l('M100 33Q110 17 131 24M170 33Q160 17 140 24M135.500 14V31', k.struck, 1.4), k.c(135.500, 20, 4, gold, k.struck, 1.2),
        k.l('M133 5H138M135.500 2V9', k.struck, 1),
        [-1, 1].map((s) => k.repeat(6, (i) => { const a = (12 + i * 17) * Math.PI / 180; return k.c(+(135.500 + s * (8 + 27 * Math.sin(a * 0.85))).toFixed(1), +(35 - 22 * Math.cos(a * 0.75)).toFixed(1), 1.200, k.struck) })),
        k.p('M117 60.500L127 58.500V65L118 67.500ZM131 58H141V64H131ZM145 58.500L155 60.500L154 67.500L145 65Z', 'none', k.struck, 1.2))),
      k.layer('Dogwood', on(
        k.p('M84 72Q104 72 105 88Q107 98 107 107Q94 96 90 84Z', GREEN, gold, 2.6), k.p('M68 160L66 142Q66 128 84 124L104 122Q92 140 84 152Z', GREEN, gold, 2.6), k.p('M118 119Q140 104 157 111Q166 116 172 133Q156 134 146 130Q134 126 118 119Z', GREEN, gold, 2.6),
        line('M90 76L105 104M97 77L98 88M88 84L99 90M70 156Q82 134 100 123M70 142L78 142M88 128L86 134M128 118Q150 118 168 130M142 113L148 117M136 121L148 124', 2.2),
        petal('M110 122C105 105 96 92 80 91C73 91 69 95 60 102C73 104 76 110 82 116C90 124 98 125 110 122Z'),
        petal('M112 116C110 96 122 84 146 77C142 91 146 104 139 111C133 118 122 120 112 116Z'),
        petal('M114 122C132 122 151 130 155 142C157 148 156 152 158 161C151 154 146 158 139 156C127 153 119 139 114 122Z'),
        petal('M112 126C121 133 118 147 112 156C104 166 94 166 82 169C88 160 84 154 86 146C88 133 98 125 112 126Z'),
        line('M98 109L104 113M95 114L101 116M120 104L123 109M126 106L124 111M103 132L102 138M109 134L110 140M124 128L129 134M128 126L133 130', 2.2),
        k.c(112, 121, 10.500, YELLOW, gold, 2.8))),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
