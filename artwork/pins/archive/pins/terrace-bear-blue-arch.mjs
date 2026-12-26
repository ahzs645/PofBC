const LOGO = 'public/identity-municipal/terrace/parks-recreation-master-plan-2016-logo.svg'
const [SLATE, BLUE, WHITE] = ['#56667f', '#1f41ad', '#e6ebf4']

/** The bear of the city's mark walking before its arch. `x`, `y` and `s` place it; `n` is the metal line's width. */
export function cityBear(k, { x, y, s, sy = s, white = WHITE, blue = BLUE, n = 3 }) {
  const at = (d) => k.shift(d, { x, y, sx: s, sy })
  return [
    k.p(at('M122 106L196 51L260 43Q300 38 328 42L360 29L396 20L412 2Q420 -1 421 18H431L440 5Q444 4 443 19L470 28Q476 31 476 36L512 46Q516 52 514 57L490 64Q476 69 480 73L500 70Q504 78 498 79L470 84Q458 90 450 97L443 99L418 157L410 215L427 254L431 303Q430 308 413 307L396 287H338Q347 296 346 307Q318 311 303 301L291 285H138L140 294H98L79 268Z'), white, k.metal, n),
    k.p(at('M122 264Q160 245 200 213L225 260L254 280L268 284H121Z'), blue, k.metal, n * 0.8),
    k.p(at('M247 231L251 219L290 284L274 281L266 274Z'), blue, k.metal, n * 0.6),
    k.p(at('M349 210Q327 222 323 250L326 285L394 286L402 274Q378 262 372 257Z'), blue, k.metal, n * 0.8),
    k.l(at('M200 213L247 208L253 196M349 210Q358 201 371 199'), k.metal, n * 0.8),
    k.p(at('M462 35L472 38L462 41Z'), k.metal)
  ]
}

export default {
  id: 'terrace-bear-blue-arch',
  title: 'Terrace’s white bear under the arch', place: 'Terrace', topic: 'north',
  listings: ['296872250414'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 200], mm: 24, sizeFrom: 'ruler', ground: SLATE,
  blurb: 'The city’s Kermode bear strides out of a blue arch above its name.',
  about: ['A white Kermode bear walks across the top of this pin, too big for the arch behind it. Its ears and its nose break right through the edge.', 'The same bear and arch are the emblem of the City of Terrace. Here they stand on a slate blue plaque with the name in raised metal.'],
  details: [
    { part: 'Bear', label: 'The bear', words: 'Straight cuts and sharp corners make it look carved from stone.' },
    { part: 'Arch', label: 'The arch', words: 'Deep blue inside a slate band, like a sky at dusk.' },
    { part: 'Name', label: 'Terrace', words: 'Bracketed serif capitals over a line of plain ones.' }
  ],
  uses: [LOGO],
  links: [{ label: 'Terrace identity', to: { view: 'gallery', logos: 'collected-municipality-terrace' } }],
  backing: { pattern: 'lettered', repeat: 'TAIWAN', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 108Q0 103 5 103H29Q33 102 34 97Q38 62 62 37Q96 2 150 1Q174 1 190 6Q197 0 210 0Q217 0 222 3L238 11L248 17Q252 23 249 32Q248 40 247 46Q266 68 271 98Q272 102 276 103H295Q300 103 300 108V195Q300 200 295 200H5Q0 200 0 195Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, SLATE)),
      k.layer('Arch', k.p('M50 107Q54 60 82 36Q112 13 150 13Q190 14 218 36Q248 62 253 107Z', BLUE, k.metal, 3.200)),
      k.layer('Panel', k.p('M9 109H291V191H9Z', SLATE, k.metal, 3), k.l('M34 105H271', k.metal, 4)),
      k.layer('Bear', cityBear(k, { x: 56.500, y: 4.500, s: 0.362 })),
      k.layer('Name', k.text('TERRACE', { x: 152, y: 147, h: 21, w: 187, font: 'besley-700', fill: k.metal }), k.text('BRITISH', { x: 20, y: 174, h: 14, w: 105, align: 'left', font: 'jost-700', fill: k.metal }), k.text('COLUMBIA', { x: 281, y: 174, h: 14, w: 131, align: 'right', font: 'jost-700', fill: k.metal })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
