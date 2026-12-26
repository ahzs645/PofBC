const INK = '#16150f'
const RED = '#c3161c'
const ORANGE = '#e5701a'
const YELLOW = '#f6da2c'
const GREEN = '#1c7a4c'

export default {
  id: 'cranbrook-sun-in-sunglasses',
  title: 'Cranbrook, sun in sunglasses', place: 'Cranbrook',
  topic: 'towns',
  listings: ['333510096650'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 199], mm: 25, sizeFrom: 'ruler', ground: '#d6aa51',
  blurb: 'A smiling sun in dark glasses peeks over the town’s name, under a rainbow.',
  about: ['The sun has its dark glasses on, a round nose and a crooked little smile, and it settles down behind the word Cranbrook.', 'The rainbow comes to ground straight through the name. The first letter has to stand outside, all alone on its own gold tab.'],
  details: [
    { part: 'Sun', label: 'The sun', words: 'Its rays fill the space under the arch with yellow points.' },
    { part: 'Rainbow', label: 'The rainbow', words: 'Red, orange, yellow and green panels run up from the foot of the pin.' },
    { part: 'Name', label: 'Cranbrook B.C., Canada', words: 'Chunky black letters, with “canada” in lower case underneath.' }
  ],
  links: [{ label: 'Cranbrook identity', to: { view: 'gallery', logos: 'collected-municipality-cranbrook' } }],
  backing: { pattern: 'waffle', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M19 199Q15 199 15 195Q17 160 27 136L33 119Q27 123 21.500 123A21.500 21.500 0 1 1 41 92Q58 58 82 38Q118 2 166 0Q212 2 240 30Q258 48 268 72Q284 72 290 82Q293 94 293 112Q300 113 300 120Q299 128 292 128H228L230 166Q229 173 222 173H62Q56 173 56 179L53 195Q53 199 49 199Z',
  draw(k) {
    const M = k.metal
    const name = (words, o) => [k.text(words, { align: 'left', ...o, fill: M, stroke: M, strokeWidth: 8 }), k.text(words, { align: 'left', ...o, fill: INK, stroke: INK, strokeWidth: 0.8 })]
    const lines = [name('C', { x: 4, y: 117.500, h: 29.500, w: 24, font: 'arimo-700' }), name('ranbrook', { x: 73, y: 122.500, h: 36, w: 154, font: 'archivo-narrow-700' }), name('B.C.', { x: 239, y: 122.500, h: 35, w: 57, font: 'archivo-narrow-700' }), name('canada', { x: 60, y: 168, h: 34, w: 169, track: 0.07, font: 'arimo-700' })]
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Sun',
        k.p('M172 18L160 22L152 30L129 40L146 45L140 51L126 56L144 62L139 69L128 74L143 79L136 88V96H272L263 74Q252 44 222 23L196 17Z', YELLOW, M, 3),
        k.l('M106 60L128 50M98 76L126 66M96 90L122 82M126 28Q134 32 140 26', k.struck, 2.2),
        k.l('M200 20Q203 27 210 26Q216 26 217 21M221 25Q222 33 229 34Q235 34 235 30M238 38Q237 47 245 49M247 54Q246 62 256 64M255 72Q262 66 268 74', M, 2.6),
        k.l('M165 50Q160 66 165 82L170 94M184 30Q200 24 216 31M224 42Q236 50 238 66Q238 82 232 94', M, 2.6),
        k.l('M168 50Q172 68 192 70Q210 69 216 50M174 73Q184 80 203 77M187 69V77M193 69V77M187 56L191 50L196 60M215 52L221 62', M, 2.4),
        k.p('M163 42Q163 33 173 32.500Q184 33 192 41.500Q200 33 212 32.500Q222 33 222 42Q220 50 210 50Q200 49 192 42.500Q184 50 174 51Q164 51 163 42Z', INK, M, 2.8), k.l('M179 33Q174 42 171 50M206 33Q207 42 209 50M184 37V47M200 37V47', M, 2.2)),
      k.layer('Rainbow',
        k.p('M22 195Q24 146 40 107Q50 82 66 63V103Q52 142 50 195Z', RED, M, 3), k.p('M69.500 59Q92 28 119.500 17V37Q92 60 69.500 92Z', ORANGE, M, 3),
        k.p('M119.500 17Q144 5 173.500 5V17Q146 19 119.500 37Z', YELLOW, M, 3), k.p('M173.500 5Q187 6 200 12V18Q187 16 173.500 17Z', GREEN, M, 3), k.p('M203 14Q212 17 221 25L203 19Z', GREEN, M, 2.4)),
      k.layer('Name', lines.map(([a]) => a), lines.map(([, b]) => b)),
      k.layer('Rim', k.p(this.cut, 'none', M, 6))
    ]
  }
}
