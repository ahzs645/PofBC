const PURPLE = '#7c3a63'
const GREEN = '#12453f'
const WHITE = '#f0eef0'
const PINK = '#d39aa8'
const RED = '#b31712'
const BLACK = '#231c1c'
const WINE = '#5f0f10'

export default {
  id: 'burnaby-festivals-1996',
  title: 'Burnaby Festivals ’96',
  place: 'Burnaby',
  topic: 'festivals',
  listings: ['197630271603'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 282], mm: 29, sizeFrom: 'ruler', ground: '#d6aa51', when: '1996', maker: 'Artiss, Regina',
  blurb: 'A white carousel horse leaps out of the frame, roses in its mane.',
  about: ['Burnaby’s festivals pin for 1996 puts a carousel horse in full gallop. Its head and hooves break right through the edge of the pin.', 'The horse is dressed for the fair, with pink roses, a purple bridle and a twisted gold pole behind. A small ribbon below carries the letters BC and a white dogwood.'],
  details: [
    { part: 'Horse', label: 'The carousel horse', words: 'The mane streams back in long white locks, and the front hooves are painted purple.' },
    { part: 'Roses', label: 'The roses', words: 'Pink roses are braided into the mane and heaped over the saddle.' },
    { part: 'Festivals', label: 'Festivals', words: 'The word swoops across the foot of the pin in fat red script.' },
    { part: 'Burnaby', label: 'Burnaby ’96', words: 'The city and the year climb the left side in raised gold.' }
  ],
  links: [{ label: 'Burnaby identity', to: { view: 'gallery', logos: 'collected-municipality-burnaby' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', text: [{ lines: ['ARTISS', 'REGINA', 'CANADA'], x: 0, y: -0.26, style: 'sunk' }] }, backSeen: true,
  cut: 'M0 11L150 5Q160 0 172 0Q188 4 200 15Q214 11 228 11Q240 12 244 26Q250 34 260 37L259 46Q268 46 267 54Q266 64 257 71L255 83L243 90L231 107Q226 124 215 130V138Q236 131 252 133Q263 140 264 156Q268 164 278 173L286 185Q300 190 299 200L298 226Q300 238 293 246Q280 256 262 259L264 272L256 274L245 268Q226 280 210 279L200 272L184 276V282L178 281L150 260Q128 263 104 261Q84 262 60 261Q44 268 34 276Q20 281 9 275Q0 266 0 250Z',
  draw(k) {
    const t = (name) => k.traced(this.id, name)
    const rose = ([x, y, r], i) => {
      const petals = k.repeat(6, (n) => k.c(x + r * 0.62 * Math.sin(n * Math.PI / 3 + i), y - r * 0.62 * Math.cos(n * Math.PI / 3 + i), r * 0.42, PINK, k.metal, 2.4))
      return petals + k.c(x, y, r * 0.78, PINK) + k.c(x, y, r * 0.42, PINK, k.metal, 2) + k.c(x, y, r * 0.12, k.metal)
    }
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Panel', k.p('M3 15L41 13V228L30 232Q10 228 3 240Z', PURPLE), k.p(t('green'), GREEN),
        k.l(Array.from({ length: 10 }, (_, i) => `M69 ${14 + 9.5 * i}Q74 ${20 + 9.5 * i} 79 ${18 + 9.5 * i}`).join(''), k.struck, 1.6)),
      k.layer('Horse', k.p(t('white'), WHITE), k.p(t('purple'), PURPLE), k.p(t('dark'), BLACK), k.c(215.5, 66, 5, k.metal, k.struck, 1.5)),
      k.layer('Roses',
        k.p('M56 152Q62 144 76 146L88 143L87 158L80 160L84 175L66 174L54 173L60 164ZM100 142Q112 134 128 134Q144 134 150 144L156 146L148 157L136 160L132 168H112L104 168L100 154Z', GREEN, k.metal, 2),
        k.l('M86 116L112 121L144 122M98 124Q112 130 120 126T144 128M96 131Q110 134 118 130', k.struck, 1.8), k.c(121, 127, 4, k.metal, k.struck, 1.6),
        [[157, 57, 12], [184, 57.5, 13], [142, 73, 12], [69, 137, 9], [84.5, 137, 8.5], [70, 160, 10.5], [70.5, 178, 8.5], [112, 149, 11], [132.5, 148.5, 11.5], [123.5, 166.5, 10]].map(rose)),
      k.layer('Burnaby', k.text('BURNABY ’96', { x: 34, y: 124, h: 24, w: 212, turn: -90, font: 'libre-baskerville-700', fill: k.metal })),
      k.layer('Festivals', k.p(t('red'), RED)),
      k.layer('Ribbon', k.p('M152 256L160 251Q190 247 214 251L244 251L262 264Q244 265 228 272Q210 278 200 268L187 270L179 277Z', WINE, k.metal, 6), k.p('M152 256L160 251Q190 247 214 251L244 251L262 264Q244 265 228 272Q210 278 200 268L187 270L179 277Z', WINE),
        k.text('B', { x: 174, y: 268, h: 14, w: 14, turn: 10, font: 'libre-baskerville-700', fill: RED, stroke: k.metal, strokeWidth: 3 }),
        k.text('C', { x: 205, y: 268, h: 14, w: 14, turn: -4, font: 'libre-baskerville-700', fill: RED, stroke: k.metal, strokeWidth: 3 }),
        k.repeat(4, (n) => k.p(k.shift('M0 0C-8 -4 -7 -10 -2.5 -10.5L0 -8.5L2.5 -10.5C7 -10 8 -4 0 0Z', { x: 230, y: 261, turn: 90 * n + 20 }), WHITE, k.metal, 1.2)), k.c(230, 261, 1.6, k.metal)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
