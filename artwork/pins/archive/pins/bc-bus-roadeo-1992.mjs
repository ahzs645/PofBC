const WHITE = '#efedf2'

export default {
  id: 'bc-bus-roadeo-1992',
  title: 'B.C. Bus Rodeo 1992', place: 'British Columbia',
  topic: 'transit', when: '1992',
  listings: ['286411781277'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [238, 300], mm: 20, sizeFrom: 'usual', ground: WHITE,
  blurb: 'A white cowboy boot for a contest where the horses were all under the hood.',
  about: ['The bus drivers’ contest took its cowboy joke to heart in 1992 and made its pin a boot, white enamel edged in gold.', 'This one spells it RODEO. The pins of 1991, 1993, 1994 and 1998 all say ROADEO.'],
  details: [
    { part: 'Lettering', label: 'B.C. BUS RODEO 1992', words: 'Three lines of gold letters climb the leg on a slant.' },
    { part: 'Strap', label: 'The harness strap', words: 'A strap and round ring cross the ankle, as on a rider’s boot.' }
  ],
  links: [{ label: 'BC Transit identity', to: { view: 'gallery', logos: 'bc-transit' } }],
  cut: 'M15 22Q28 9 55 4Q95 -3.500 118 3Q134 7 139 16Q146 32 144 76Q141 112 133 150Q130 182 141 206Q150 223 165 227Q185 232 205 231Q222 234 233 256Q240 271 236 281Q234 286 225 286L150 290Q115 291 95 279Q80 268 64 262Q60 274 58 296Q57.500 300 53 300H28Q24 300 23 296Q20 270 17 258Q8 245 3 233Q-1 226 0.500 220Q1 215 6 212Q12 206 15 203Q13 195 14 188Z',
  draw(k) {
    const line = (words, x, y, h, w) => k.text(words, { x, y, h, w, font: 'arimo-700', track: 0.06, turn: -5, fill: k.metal })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8)),
      k.layer('Lettering', line('B.C. BUS', 81, 50, 17, 114), line('RODEO', 78, 81, 19, 100), line('1992', 80, 131, 29, 98)),
      k.layer('Strap', k.l('M4 222L62 203', k.metal, 5), k.l('M86 197H139M87 208H144', k.metal, 3.2), k.c(74, 206, 13.500, WHITE, k.metal, 4.5), k.l('M62 203L69 201', k.metal, 4))
    ]
  }
}
