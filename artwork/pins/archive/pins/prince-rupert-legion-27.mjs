const ID = 'prince-rupert-legion-27'
const [CREAM, RED, ORANGE, YELLOW, TEAL, NAVY] = ['#f8e9bd', '#dc1530', '#f2772f', '#fcc10c', '#60a7ab', '#16326f']

export default {
  id: ID,
  title: 'Prince Rupert Legion, Branch 27', place: 'Prince Rupert', topic: 'north',
  listings: ['147704067823'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [289, 300], mm: 30, sizeFrom: 'usual', ground: NAVY,
  blurb: 'A salmon leaps between a rainbow and a ribbon, under a crown.',
  about: ['Branch 27 of the Royal Canadian Legion put its whole harbour on one pin. A salmon curls out of the blue water, and a rainbow rises on the left to a royal crown.', 'A long blue ribbon carries the branch’s name. It runs from the crown down the right side, loops, and finishes across the foot, so the pin has no straight edge at all.'],
  details: [
    { part: 'Salmon', label: 'The salmon', words: 'Bare gold metal with cream lines for the gill, the belly and the fins.' },
    { part: 'Crown', label: 'The crown', words: 'It leans with the rainbow, showing cream arches and red panels.' },
    { part: 'Rainbow', label: 'The rainbow', words: 'Three broad bands of red, orange and yellow.' },
    { part: 'Ribbon', label: 'Royal Canadian Legion, Br. #27', words: 'Gold letters follow every bend of the ribbon.' }
  ],
  links: [{ label: 'Prince Rupert identity', to: { view: 'gallery', logos: 'collected-municipality-prince-rupert' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M56 64Q46 63 40 56Q35 45 42 36Q50 30 60 26Q58 11 70 4Q80 -4 87 6Q101 -4 117 3Q127 9 131 16L160 19Q167 25 169 37L222 61Q264 87 280 118Q292 150 287 180Q272 215 242 250Q216 277 170 280L112 275Q105 290 86 299Q72 302 62 285Q44 263 29 245Q4 212 1 172Q-2 130 20 104Q34 80 56 64Z',
  draw(k) {
    const part = (name, fill) => k.p(k.traced(ID, name), fill)
    const shape = (d, fill) => k.p(d, fill, k.metal, 2.600)
    const word = { font: 'oswald-600', fill: k.metal, fit: true }
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Rainbow', shape('M55 71Q15 118 13 162Q12 206 40 246L48 236Q26 202 27 162Q30 116 62 77Z', RED), shape('M62 77L70 84Q43 122 42 164Q43 203 60 231Q54 238 48 236Q26 202 27 162Q30 116 62 77Z', ORANGE), shape('M70 84L78 91Q57 128 57 165Q59 200 75 223L60 231Q43 203 42 164Q43 122 70 84Z', YELLOW)),
      k.layer('Water', part('teal', TEAL)),
      k.layer('Salmon', part('cream', CREAM), k.c(141, 118, 2.200, k.struck)),
      k.layer('Crown', k.p('M40 57Q36 40 56 32Q62 26 62 18Q63 8 74 8Q82 9 84 16Q102 0 120 8Q128 14 124 24Q110 10 100 16Q88 24 84 38Q60 34 48 44Q44 52 47 62Z', CREAM, k.metal, 2.400), k.repeat(6, (i) => k.c([43, 47, 54, 90, 101, 112][i], [50, 40, 34, 13, 8.500, 9][i], 1.900, k.metal)), shape('M54 62Q57 50 72 46Q82 45 87 54L91 63Q84 72 72 78Q58 73 54 62ZM92 35Q102 27 118 26Q125 36 123 48L101 59Q94 54 90 44Z', RED), k.p(k.star(74, 61, 10, 4.500, 5, -30) + k.star(108, 42, 10, 4.500, 5, -30) + k.star(91, 54, 8, 4, 4, 20), k.metal), k.p('M63 14L72 17L74 9L79 16L85 16L80 23L84 33L74 28L66 28L70 21Z', k.metal)),
      k.layer('Ribbon', shape('M123 27H136V34H124ZM128 37H137V43L132 46ZM139 27H162L165 40L139 42Z', NAVY),
        shape('M126 49L134 44L166 41Q226 66 256 102Q281 138 277 170L269 192Q262 168 250 150Q232 124 196 100L128 64Q123 56 126 49Z', NAVY), shape('M228 163Q236 153 248 153Q260 172 265 190Q264 216 250 238Q253 218 249 200Q246 184 232 170Z', NAVY),
        shape('M41 249Q46 236 60 230Q80 222 110 223Q150 229 190 226Q225 220 247 200Q250 202 250 212V236Q226 266 190 270Q150 272 110 267Q84 268 72 282L44 260Q40 255 41 249Z', NAVY), shape('M226 168Q207 176 205 192Q206 210 222 214Q238 212 246 200Q228 198 225 184Q222 176 226 168Z', NAVY), shape('M74 277Q80 270 98 272Q102 278 98 286Q88 293 78 290Q72 286 74 277Z', NAVY), k.l('M79 277L85 284L93 273', k.metal, 2.600),
        k.pathText('ROYAL CANADIAN LEGION', { ...word, along: 'M141 61Q178 79 207 95Q240 115 254 138Q261 150 266 166', h: 13 }), k.pathText('BR. #27 PRINCE RUPERT B.C.', { ...word, along: 'M56 267Q72 252 96 250Q124 251 150 256Q186 262 212 251Q231 243 243 226', h: 13.500 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
