const RED = '#c21c3a'
const WHITE = '#e4e6e8'
const BLACK = '#1b181b'
const ID = 'nanaimo-faith-and-labour'
const FLAG = 'public/flags/imported/flag-of-nanaimo-canada.svg'

export default {
  id: ID,
  title: 'City of Nanaimo, Faith and Labour', place: 'Nanaimo', topic: 'towns',
  listings: ['366813924297'],
  kind: 'enamel', enamel: 'soft', metal: 'gold', size: [218, 300], mm: 14, sizeFrom: 'ruler', ground: '#d6aa51',
  cut: 'M109 0Q122 1 138 19Q144 27 143 32L142 48L147 62L152 50Q160 39 176 33L183 31Q186 44 183 56Q194 58 196 68Q198 86 188 106L184 113Q200 121 208 138Q213 146 208 154Q202 160 194 166Q188 180 190 194L196 203L213 217L204 230L218 249Q196 276 164 289Q136 300 109 300T54 289Q22 276 0 249L14 230L5 217L22 203L28 194Q30 180 24 166Q16 160 10 154Q5 146 10 138Q18 121 34 113L30 106Q20 86 22 68Q24 58 35 56Q32 44 42 34Q56 27 72 28Q78 16 88 9Q98 0 109 0Z',
  blurb: 'The city’s arms in gold, red and white, with its motto on a black ribbon.',
  about: ['The shield is the one that flies on Nanaimo’s flag. A red cross divides it, with a sailing ship in the first quarter and black diamonds in the last.', 'Above it are a knight’s helmet and a little round tower, with red mantling curling down both sides. “Faith and Labour” is the motto.'],
  details: [
    { part: 'Shield', label: 'The shield', words: 'The ship recalls the harbour, and the black diamonds stand for the coal that built the city.' },
    { part: 'Helmet and tower', label: 'Helmet and tower', words: 'White enamel fills the helmet and the tower that stands on it.' },
    { part: 'Motto', label: 'Faith and Labour', words: 'The three words sit on three folds of black ribbon.' },
    { part: 'City', label: 'City of Nanaimo, B.C.', words: 'A white band along the foot of the pin gives the city’s name.' }
  ],
  uses: [FLAG],
  links: [
    { label: 'Nanaimo flag', to: { view: 'flags', flag: 'commons-flag-of-nanaimo-canada' } },
    { label: 'Nanaimo identity', to: { view: 'gallery', logos: 'collected-municipality-nanaimo' } }
  ],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['TAIWAN'], style: 'raised' }] }, backSeen: true,
  draw(k) {
    const m = k.metal
    const red = k.p(k.traced(ID, 'red'), RED)
    const mirror = (markup) => k.move(218, 0, markup, -1, 1)
    const diamond = (x, y) => k.p(k.polygon([x, y - 5.500], [x + 3.600, y], [x, y + 5.500], [x - 3.600, y]), BLACK, m, 1.800)
    const shield = 'M55 120H163V196Q162 222 109 232Q56 222 55 196Z'
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Mantling', red, mirror(red), k.l('M70 34L75 50L70 68L68 76M82 34L84 50L78 66', k.struck, 1.400), mirror(k.l('M70 34L75 50L70 68L68 76M82 34L84 50L78 66', k.struck, 1.400))),
      k.layer('Helmet and tower', k.p('M96 15Q109 4 122 15Q109 13 96 15Z', BLACK), k.p(k.traced(ID, 'white'), WHITE)),
      k.layer('Shield',
        `<clipPath id="arms"><path d="${shield}"/></clipPath><g clip-path="url(#arms)">`, k.p(k.rect(110, 114, 0, 54, 119), WHITE),
        k.reuse(FLAG, { crop: [15, 20, 295, 205], x: 60, y: 127, w: 38, h: 30, colours: { '#ffffff': WHITE, '#e61400': m, '#522f16': m, '#000000': m, '#0065ff': m } }),
        k.p('M56 158Q62 155 68 158T80 158T92 158T104 158V164H56Z', m),
        k.l('M109 118V234M54 175H164', m, 18), k.l('M109 118V234M54 175H164', RED, 11.500),
        ...[[127, 195], [150, 195], [138.500, 204], [127, 213], [150, 212], [138.500, 222]].map(([x, y]) => diamond(x, y)), '</g>',
        k.p(shield, 'none', m, 4)),
      k.layer('Motto', k.p('M12 216L22 206Q56 238 109 239Q162 238 196 206L206 216L200 229Q160 262 109 263Q58 262 18 229Z', BLACK, m, 2.600), k.l('M85 240L87 262M133 240L131 262M22 206L25 230M196 206L193 230', m, 2.400),
        ...[['FAITH', -23.500, 16.500], ['LABOUR', 23, 19]].map(([words, at, span]) => k.arcText(words, { cx: 109, cy: 112, r: 147.500, h: 14.500, at: 180 - at, span: span - 1, inside: true, font: 'archivo-narrow-700', fill: m })), k.text('and', { x: 109, y: 258, h: 14, w: 33, font: 'archivo-narrow-700', fill: m })),
      k.layer('City', k.p('M8 245L17 233Q58 266 109 267T201 233L210 245Q170 292 109 293T8 245Z', WHITE, m, 2.200), k.pathText('City of Nanaimo, B.C.', { along: 'M17 251Q58 286 109 287.500T201 251', h: 13, w: 170, font: 'archivo-narrow-700', fill: m })),
      k.layer('Rim', k.p(this.cut, 'none', m, 5))
    ]
  }
}
