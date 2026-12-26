import { pinwheel } from './pne-1982-more-than-a-fair.mjs'

const SKY = '#7aa6e0'
const PALE = '#e4e8f4'
const BLACK = '#17171c'
const ID = 'pne-1994-carousel'

// Each horse: its outline, its saddle, and the lines raised inside it.
const HORSES = {
  left: {
    coat: 'M44 170Q36 171 30 170Q23 174 24 181L25 189L20 199Q18 204 23 203Q28 201 32 194L34 199L43 205L47 211Q51 213 51 208L50 203L43 196Q50 194 53 190Q58 188 64 191H78L83 196L95 193Q95 199 98 202Q101 204 102 200Q102 196 104 193Q107 198 111 198Q115 198 114 195Q109 188 98 186H91V178Q92 176 95 180Q97 182 99 180Q104 175 107 168Q108 165 104 162Q104 159 100 158L98 154Q95 152 93 155L88 155Q87 159 83 158Q82 163 78 162Q78 166 74 166Q72 170 69 171Z',
    saddle: 'M44 170L47 167Q50 169 52 173Q60 175 68 172Q72 173 68 180L64 187H56Q50 183 47 176Z',
    lines: 'M29 184Q27 177 32 176Q37 176 36 181Q34 184 31 184M92 170V174'
  },
  black: {
    coat: 'M129 123.500Q124 124 121 127L114 129Q111 131 111 140V150L114 159L112 166Q113 170 118 167Q124 168 127 163Q128 156 122 153L119 152Q126 150 130 146L136 143L164 146Q166 151 171 152L181 154Q182 158 178 161Q173 162 173 165Q174 168 179 166Q185 161 185 153V148Q183 145 175 145L179 132L180 117Q183 119 182 126H187Q190 117 189 110L187 102L184 104Q180 102 176 105L171 105Q170 108 167 109L165 115L160 123L150 124H136Z',
    saddle: 'M130 123.500L135 119.500Q141 124 150 124H161Q164 131 160 138L145 141H138V136L127 136.500Q125 133 130 131Z',
    lines: 'M119 157.500Q122 160 120 164'
  },
  right: {
    coat: 'M216 169Q206 167 201 166.500Q195 170 196 179V186L190 198Q191 202 195 199L202 188L207 191Q209 196 213 196L218 203Q222 204 221 199L215 191Q221 190 225 186L248 187Q252 191 262 189L264 190Q265 195 261 195Q258 200 263 199H271Q274 198 271 189L271 185Q268 182 260 182L258 177L264 178Q271 174 273 164L276 157L268 151Q259 149 252 153L246 162L243 168H225Z',
    saddle: 'M217 169L220 165Q226 169 235 168.500H246Q249 175 246 183H213Q211 180 217 179Z',
    lines: 'M201 179Q200 174 204 174H209Q208 181 203 181M263 165L260 176'
  }
}

export default {
  id: ID,
  title: 'PNE ’94, carousel horses', place: 'Vancouver', topic: 'expo-pne',
  listings: ['296872249956'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 250], mm: 24, sizeFrom: 'ruler', ground: PALE, when: '1994',
  blurb: 'Three horses gallop round under the tent roof of a carousel.',
  about: [
    'The pin for the 1994 Pacific National Exhibition is a whole carousel, cut to the outline of its peaked roof.',
    'Gold poles divide the pale blue, and three horses with gold saddles leap across them. The fair’s red pinwheel hangs in the gable beside its initials.'
  ],
  details: [
    { part: 'Horses', label: 'The horses', words: 'Two white horses reach out below a black one, all three at full gallop on their poles.' },
    { part: 'PNE', label: 'PNE in three colours', words: 'The initials go from purple through blue to green, next to the red pinwheel.' },
    { part: 'Base', label: 'Vancouver ’94', words: 'The city and year stand in raised gold on a black base.' }
  ],
  links: [], backing: { pattern: 'pebbled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M150 0Q177 24 219 31Q246 64 292 75Q300 77 300 81Q297 93 290 97V247Q290 250 287 250H13Q10 250 10 247V97Q3 93 0 81Q0 77 8 75Q54 64 81 31Q123 24 150 0Z',
  draw(k) {
    const cut = this.cut
    const horse = (name, coat) => k.p(HORSES[name].coat, coat, k.metal, 2.600) + k.p(HORSES[name].saddle, k.metal, k.metal, 1) + k.l(HORSES[name].lines, k.metal, 2)
    const letter = (c, x, w, fill) => k.text(c, { x, y: 90, h: 41, w, align: 'left', font: 'arimo-700', fill, stroke: k.metal, strokeWidth: 5.400 }) + k.text(c, { x, y: 90, h: 41, w, align: 'left', font: 'arimo-700', fill })
    return [
      k.layer('Ground', k.p(cut, PALE)),
      k.layer('Carousel', k.p(k.rect(284, 128, 0, 8, 97), SKY), [67, 154.700, 241].map((x) => k.l(`M${x} 97V223`, k.metal, 3.400)).join(''), k.l('M6 97H294', k.metal, 4)),
      k.layer('Horses', horse('left', '#f2f3f8'), horse('black', BLACK), horse('right', '#f2f3f8')),
      k.layer('Pinwheel', k.p(pinwheel(k, { x: 93, y: 65, r: 30, gap: 0, sharp: true }), '#a3202f', k.metal, 2.600)),
      k.layer('PNE', letter('P', 123, 25, '#4d2f8c'), letter('N', 156, 27, '#214fa3'), letter('E', 193, 25, '#3b8f6b')),
      k.layer('Base', k.p(k.rect(284, 26, 0, 8, 222), BLACK, k.metal, 3.400), k.text('VANCOUVER', { x: 32, y: 242, h: 14.500, w: 170, align: 'left', font: 'arimo-700', fill: k.metal }), k.text('’94', { x: 226, y: 242, h: 14.500, w: 36, align: 'left', font: 'arimo-700', fill: k.metal })),
      k.layer('Rim', k.p(cut, 'none', k.metal, 8))
    ]
  }
}
