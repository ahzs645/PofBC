const YELLOW = '#e2ae14'
const DARK = '#7d5f0a'
const BLUE = '#0f3f86'
const WHITE = '#ece6da'
const GREY = '#8c8778'
const RED = '#b51c1f'
const GREEN = '#0f5c33'
const ID = 'vancouver-1986-canada-place'

export default {
  id: ID,
  title: 'I visited Canada Place', place: 'Vancouver', topic: 'expo-pne',
  listings: ['115859166541'],
  kind: 'round', size: [300, 300], mm: 56, sizeFrom: 'ruler', ground: YELLOW, when: '1986',
  blurb: 'The white sails of Canada Place in their first summer.',
  about: [
    'Canada Place opened in 1986 as Canada’s own pavilion for Expo 86. This souvenir button shows it as it looks from the water, built like a ship with five white sails.',
    'The hotel tower rides at the stern in gold. The bow points down the inlet across a broad blue band.'
  ],
  details: [
    { part: 'Canada Place', label: 'Canada Place', words: 'Five peaks of white fabric rise over the long promenade decks. They still mark the building today.' },
    { part: 'Name', label: 'The name', words: 'The letter A has no crossbar, so each one stands up like a sail.' },
    { part: 'Leaf', label: 'The maple leaf', words: 'A red leaf closes the design at the foot.' }
  ],
  links: [], backSeen: true,
  draw(k) {
    const t = (name, fill, ...more) => k.p(k.traced(ID, name), fill, ...more)
    const floors = (x0, x1, y0, y1, step = 3) => k.l(k.repeat(Math.round((y1 - y0) / step) + 1, (i) => `M${x0} ${(y0 + i * step).toFixed(1)}H${x1}`), DARK, 0.9)
    const columns = k.repeat(39, (i) => `M${72 + i * 4} 176V${(184.500 - i * 0.02).toFixed(1)}`)
    // Capitals whose A is a bare chevron: the V turned over.
    const name = [['V', 107, 14], ['', 121, 14], ['N', 131, 11], ['C', 144, 13], ['O', 158.500, 14.500], ['U', 172, 10.500], ['V', 184, 13.500], ['E', 195, 8], ['R', 204.500, 9]]
    const thin = { font: 'questrial-400', fill: GREEN }
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), YELLOW)),
      k.layer('Water', k.p(k.polygon([-5, 127.500], [305, 126.500], [305, 200], [-5, 200], [-5, 173], [18, 173]), BLUE), k.p('M-5 172.500H19Q32 186 39 211L48 206L46 199.500L-5 215Z', YELLOW)),
      k.layer('Canada Place',
        k.l('M18 173Q31 186 38.500 209', GREEN, 1.200),
        k.p('M44 188L56 186.500H268L274 188.500L269 192.500L58 193.500L48 197Z', GREY),
        k.p('M84 150H109.500Q115 146 117 136Q120 145 127 149Q131 145 133 136Q136 145 142.500 149Q146.500 145 148 136Q151 145 157 149Q161 145 162.500 136Q166 145 172 149Q176 145 178 136Q182 146 190 149.500Q194 149 195.500 147Q196.500 152 199 152Q208 151.500 212 147Q214 152 217 155Q222 154.500 222.500 160Q225 163 224 167L231 170.500Q240 171 246 167.500L252 167L263 172L261 177L253 180L274 187L268 190H56L46 186L42 176L84 168Z', WHITE, GREY, 0.6),
        k.l('M109.500 150Q122 152 134 162.500Q142 162 144 149Q146 162 153 162.500Q160 162 162 147Q164 162 170 162.500Q177 162 179 147Q181 162 187 162.500Q194 162 195.500 148Q198 162 204 162.500Q211 162 212 148M109.500 150Q118 151 127 149Q137 153 143.500 148Q153 153 162 147Q171 153 179 147Q188 152 195.500 148M212 150Q214 156 218 159', GREY, 0.8),
        k.l('M144 148V164.500M162 146V164.500M179 146V164.500M195.500 148V164.500M212 148V164.500', GREY, 1.600), k.l('M136 162.600H216M100 165.200H221M214 161H222M213 163.200H224M100 172.600H204M226 173.800H262', GREY, 0.9), k.p('M202 171.500H219L221 170H228L225 174H204Z', GREY),
        k.p([106, 122, 138, 155, 172, 184].map((x) => k.rect(8, 5, 0.5, x, 167.200)).join(''), WHITE, GREY, 0.9),
        k.p('M226 176H258L250 182L248 185H228Z', GREY), k.l('M240 176V184M245 176V184M231 180.500H252', WHITE, 1),
        k.p('M22 169L28 166L52 172L42 186L48 204L39 208Q32 186 19 173Z', WHITE), k.l(columns, GREY, 2), k.l('M58 174.500H226M58 186.500H264', GREY, 0.9),
        k.p('M36 122L44 119.500H81V137H84V152H90L101 156L98 166L90 168.500H42V175H40V169L30 172L23 166L27 153L36 146Z', YELLOW),
        floors(49, 81, 124, 136), floors(61, 84, 139, 151), floors(44, 98, 158.500, 167.500, 3), k.l('M36 122V146L27 153M36 146L44 157V168M30 156V171', DARK, 0.9),
        k.p('M36 122L44 119H80.500V121.500H48V137H61V152.500H40V128Z', GREY), k.p('M44 119H80.500V121.500H48L46 124H37Z', WHITE), k.p('M47.500 119A6.500 6.500 0 0 1 60.500 119Z', GREY), k.p('M41 152.500H86L82 156H45Z', WHITE),
        k.l('M42 126V151M45.500 126V151M50 139V151M54 139V151M58 139V151', WHITE, 0.9),
        k.p(k.repeat(7, (i) => k.ellipse(34.500 + i * 2.300, 176 + i * 4.900, 2.300, 2.900)), GREEN)),
      k.layer('Name', t('canada', RED, WHITE, 2), t('canada', RED), t('place', BLUE, WHITE, 2), t('place', BLUE),
        name.map(([c, x, w]) => c ? k.text(c, { x, y: 122.500, h: 12.600, w, ...thin }) : k.move(x, 0, k.text('V', { x: 0, y: -109.900, h: 12.600, w, ...thin }), 1, -1)).join(''), k.text('TM', { x: 214.500, y: 113, h: 3, font: 'arimo-700', fill: GREEN }), k.text('TM', { x: 55, y: 206, h: 3, font: 'arimo-700', fill: GREEN })),
      k.layer('I visited', k.arcText('I VISITED', { cx: 154, cy: 166, r: 133, h: 13.200, at: 0, span: 56, font: 'archivo-black-400', fill: GREEN, stroke: GREEN, strokeWidth: 0.4 })),
      k.layer('Year', k.text('1986', { x: 148.500, y: 229.500, h: 27.500, w: 83, font: 'jost-700', fill: BLUE, stroke: BLUE, strokeWidth: 0.8 })),
      k.layer('Leaf', k.l('M147 266V281', GREY, 2.600), t('leaf', RED, GREY, 3), t('leaf', RED))
    ]
  }
}
