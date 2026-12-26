import { star } from '../../../../scripts/pins/archive/kit.mjs'
const [NAVY, PALE] = ['#0d1452', '#7ba4dc']

export default {
  id: 'prince-george-festival-of-trees-2003',
  title: '10th Festival of Trees, 2003',
  place: 'Prince George',
  topic: 'festivals',
  listings: ['274744680389'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [243, 300], mm: 25, sizeFrom: 'ruler', ground: NAVY, when: '2003',
  blurb: 'A Christmas tree scribbled in one long loop of silver ribbon.',
  about: ['Prince George’s Festival of Trees reached its tenth year in 2003 and marked it with this oval pin.', 'There is no green in it at all. The tree is silver ribbon on midnight blue, hung with glassy blue balls, and the words are tucked in where its trunk would be.'],
  details: [
    { part: 'Tree', label: 'The ribbon', words: 'It loops back and forth from the star on top, and gets wider with every turn.' },
    { part: 'Ornaments', label: 'The ornaments', words: 'Five round blue balls and a handful of loose stars, some of them just off the tree.' },
    { part: 'Lettering', label: 'Festival of Trees', words: 'The F and the T have long tails that curl out to the left like more ribbon.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'ribbed', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M121.500 0A121.500 150 0 1 0 121.500 300A121.500 150 0 1 0 121.500 0Z',
  draw(k) {
    const m = k.metal
    const ribbon = ['M112 26Q109 36 126 33Q104 38 105 47Q108 52 122 45Q138 43 140 51Q137 60 120 56Q98 55 93 66Q102 72 118 62Q142 59 151 70Q150 79 136 76Q100 69 84 80Q82 92 104 86Q128 85 150 97Q168 98 167 89Q160 84 145 90Q124 104 100 97Q74 95 74 105Q84 110 100 106',
      'M100 106Q80 112 76 122Q90 128 108 114Q130 108 154 119Q157 110 144 105Q166 100 173 116Q173 126 150 125Q118 122 88 143Q55 152 55 139Q66 130 90 136Q112 134 132 151Q152 158 153 148Q150 138 143 137Q176 131 195 156Q176 158 164 153Q192 160 201 179Q170 179 156 167Q130 152 94 155Q106 162 108 171',
      'M88 158Q58 153 36 161Q32 171 45 175'].join('')
    const ball = (x, y, r) => k.c(x, y, r, PALE, m, 3)
    const bright = (x, y, r, turn = 0) => k.p(star(x, y, r, r * 0.42, 5, turn), PALE, m, 2.400)
    const small = (x, y, r) => k.p(star(x, y, r, r * 0.42, 5, 12), m)
    const words = (t, at) => k.text(t, { font: 'tinos-700', fill: m, ...at })
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Tree', k.l(ribbon, m, 6), k.l(ribbon, k.struck, 1.8)),
      k.layer('Ornaments', bright(122, 21, 14), bright(151, 56, 11, 10), bright(59, 123, 12, -10), bright(134, 173, 9, 15), ball(126, 56, 4.500), ball(112, 99, 8.500), ball(125, 130, 12), ball(72, 157, 8.500), ball(157, 169, 9.500),
        small(173, 101, 6), small(140, 100, 7), small(154, 189, 6.500), small(191, 142, 5), small(205, 190, 6), small(89, 64, 5), small(48, 147, 5.500), small(35, 182, 4.500), k.e(178, 131, 4.500, 6, m), k.e(118, 171, 3.500, 5, m), k.c(107, 124, 3, m), k.c(152, 80, 2.500, m), k.c(136, 143, 3, m), k.e(102, 145, 5, 4, m),
        k.p('M46 185Q28 196 29 212Q42 217 56 212Q36 206 46 185Z', m)),
      k.layer('Lettering',
        words('10', { x: 61, y: 196, h: 27, w: 27 }), words('th', { x: 86, y: 181, h: 17, w: 17 }),
        k.l('M72 192Q94 180 118 182Q134 182 145 178M112 183Q100 206 84 221M74 208Q74 202 84 203Q96 205 108 202M52 218Q54 228 70 226Q92 216 116 217Q132 218 137 211M114 217Q106 236 92 250Q76 262 58 257L53 252', m, 3.600),
        words('estival', { x: 155, y: 212, h: 19, w: 84 }), words('OF', { x: 83, y: 241, h: 9, w: 19 }), words('rees', { x: 137, y: 239, h: 18, w: 50 }),
        k.text('PRINCE GEORGE', { x: 145, y: 256, h: 11.5, w: 92, font: 'archivo-narrow-700', fill: m }), words('2003', { x: 144, y: 274, h: 13, w: 44 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 10))
    ]
  }
}
