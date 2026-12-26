const WHITE = '#eeebe6'
const NAVY = '#1c3c68'
const BLUE = '#1d3f87'
const RED = '#b3352c'
const GREEN = '#1f6a50'
const NIGHT = '#141f38'

export default {
  id: 'kelowna-regatta-since-1906',
  title: 'Kelowna Regatta, since 1906',
  place: 'Kelowna', topic: 'festivals',
  listings: ['265702417124'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 248], mm: 28, sizeFrom: 'usual', ground: WHITE,
  blurb: 'The lake, the hills and the old floating bridge, all on one small shield.',
  about: [
    'Kelowna’s regatta goes back to 1906, and this pin dresses the fact up in style, with tall inline capitals and racing stripes either side of a shield.',
    'The shield is a view up Okanagan Lake. A gold moon hangs over green hills, and the floating bridge crosses the water with its two lift towers standing up from the deck.'
  ],
  details: [
    { part: 'Shield', label: 'The shield', words: 'Water is drawn in ribbons of blue, green and white, with the towers reflected below the bridge.' },
    { part: 'Regatta', label: 'The Regatta lettering', words: 'A long R and a long A bracket the word, and a white line runs down inside every thick stroke.' },
    { part: 'Stripes', label: 'The stripes', words: 'Red and navy bars fly out from both sides of the shield like pennants.' },
    { part: 'Wake', label: 'The wake', words: 'Blue swells and a twisted gold rope roll along the bottom.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backing: { fitting: 'butterfly-clutch' }, backSeen: false,
  cut: 'M6 0H294Q300 0 300 6V242Q300 248 294 248H6Q0 248 0 242V6Q0 0 6 0Z',
  draw(k) {
    const g = k.metal
    const thin = (d) => k.l(d, NAVY, 2.600)
    const thick = (d, width = 7.400) => `<g stroke-linecap="butt">${k.l(d, NAVY, width)}${k.l(d, WHITE, 1.300)}</g>`
    const within = 'M112 93H190V150Q188 180 151 198Q114 180 112 150Z'
    const ripple = (y, colour, width) => k.l(`M108 ${y}Q118 ${y - 1.4} 128 ${y}T148 ${y}T168 ${y}T194 ${y}`, colour, width)
    const stripe = (y, a, b, colour) => k.p(k.rect(106 - a, 8.500, 1, a, y - 4.200) + k.rect(b - 194, 8.500, 1, 194, y - 4.200), colour, g, 2.800)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Kelowna', [...'KELOWNA'].map((letter, i) => k.text(letter, { x: 69.500 + 26.300 * i, y: 26 - 0.3 * i, h: 11, font: 'arimo-700', fill: NAVY })).join('')),
      k.layer('Regatta',
        thick('M29 31V122', 8.500), thin('M20 31H46M20 122H39M33 78Q46 78 53 66'), thick('M44 31Q56 34 56 54Q56 70 44 76', 7), k.l('M42 79L48 108Q51 124 61 114', NAVY, 5.200),
        thick('M71 35V66', 7.600), thin('M64 35H91V43M64 66H92V56M74 50H86M86 46V54'),
        thick('M107 36.500Q94 50 107 64.500', 7.800), thin('M127 45V38Q118 33 107 35Q100 38 98 46M98 55Q100 64 108 66Q119 67 127 61V52M118 52H131'),
        thin('M135 66L153 33M141 56H161M130 66H141M158 66H175'), thick('M152 33L167 66'),
        thick('M189 35V65'), thin('M174 43V35H204V43M183 65H196'), thick('M221 34.500V64'), thin('M206 42.500V34.500H236V42.500M215 64H228'),
        thin('M257 24L241 116M247 79H265M235 117H247M263 117H280'), thick('M256.500 24L272.500 116', 8.500),
        thick('M62 76H237', 5.600)),
      k.layer('Stripes', stripe(130, 63, 237, RED), stripe(147, 73, 227, NIGHT), stripe(164, 82, 218, RED)),
      k.layer('Wake', k.p('M36 206Q62 188 92 198Q112 206 128 212Q100 214 82 207Q60 199 36 206ZM76 195Q92 186 108 195Q126 206 150 211Q174 206 192 195Q208 186 224 194Q206 192 194 200Q176 212 151 216Q124 214 106 203Q92 194 76 195ZM264 203Q238 189 210 198Q190 208 172 213Q200 213 218 207Q240 198 264 203Z', BLUE),
        k.l('M22 217Q48 203 76 207Q112 214 151 216Q190 214 222 206Q252 203 278 215', g, 2.600), k.l('M14 221L20 215M18 221L25 213M23 219L30 211M286 219L280 213M282 219L275 211M277 217L270 209', g, 2.600)),
      k.layer('Shield',
        k.p('M101 85H199V150Q195 188 151 208Q105 188 101 150Z', RED, g, 3), k.p('M107 89H195V150Q191 184 151 203Q111 184 107 150Z', NIGHT, g, 2),
        `<clipPath id="regatta-shield"><path d="${within}"/></clipPath><g clip-path="url(#regatta-shield)">`,
        k.p(within, BLUE), k.p('M110 92H192V116H110Z', NIGHT), k.p('M110 118Q126 112 138 111Q148 112 160 117Q176 110 192 106V124H110Z', GREEN, g, 2.400),
        ripple(123, WHITE, 2.400), ripple(130, WHITE, 2), ripple(136, WHITE, 2), ripple(150, GREEN, 6.500), ripple(154.500, WHITE, 2), ripple(162, GREEN, 5), ripple(165.500, WHITE, 2), ripple(173, GREEN, 5), ripple(176.500, WHITE, 2), ripple(185, GREEN, 5), ripple(188, WHITE, 2), k.p('M130 193H172V200H130Z', GREEN),
        k.l('M133 157L130 160L135 163L131 167L134 171L132 178M167 157L171 160L166 163L170 167L167 171L169 178', WHITE, 1.600), '</g>',
        k.p('M112 140H135Q151 136 167 140H190V146.500H112Z', g), k.l('M116 145L120 141L124 145L128 141M140 145L144 140L148 145L152 140L156 145L160 141M174 145L178 141L182 145L186 141', k.struck, 1.200),
        k.p('M127 127H135L134 148Q134 153 131 153Q128 153 128 148ZM164 127H172L171 148Q171 153 168 153Q165 153 165 148Z', g), k.c(160, 105, 6.200, g), k.p(within, 'none', g, 2.600)),
      k.layer('Since 1906', [...'SINCE'].map((letter, i) => k.text(letter, { x: 68 + 18.200 * i, y: 236 - 0.4 * i, h: 14, font: 'cinzel-700', fill: NAVY, stroke: NAVY, strokeWidth: 0.5 })).join(''), [...'1906'].map((letter, i) => k.text(letter, { x: 176 + 19 * i, y: 234.500 - 0.4 * i, h: 14, font: 'cinzel-700', fill: NAVY, stroke: NAVY, strokeWidth: 0.5 })).join('')),
      k.layer('Rim', k.p(this.cut, 'none', g, 7))
    ]
  }
}
