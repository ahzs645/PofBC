const PIN = 'bc-parks-canadian-flag-moose'
const RED = '#e2402c'
const BROWN = '#643f12'
const KHAKI = '#cfc4a6'
const CREAM = '#f0e9b0'
const INK = '#26211e'

export default {
  id: PIN,
  title: 'Jerry the Moose with the Canadian flag',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['116058614354'],
  kind: 'enamel', enamel: 'hard', metal: 'silver',
  size: [300, 268], mm: 30, sizeFrom: 'ruler', ground: RED, maker: 'Sharkz Coins',
  blurb: 'Jerry the Moose in a park ranger’s uniform, holding up the Maple Leaf.',
  about: ['The parks’ mascot has joined the staff. Jerry the Moose wears the ranger’s hat and shirt and carries a Canadian flag on a tall pole.', 'Flag and antlers burst out of the oval, over a landscape of trees stamped into bare silver.'],
  details: [
    { part: 'Jerry', label: 'Jerry the Moose', words: 'Khaki shirt, two buttoned pockets, a shoulder patch and a big grin.' },
    { part: 'Flag', label: 'The flag', words: 'The Maple Leaf flies past the left edge of the pin.' },
    { part: 'Trees', label: 'The background', words: 'Hills and spruces have no colour, only rough and polished metal.' },
    { part: 'Band', label: 'BC Parks', words: 'The name curves along a red band at the foot.' }
  ],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'stippled', fitting: 'rubber-clutch', text: [{ lines: ['Custom pins & coins', 'www.sharkzcoins.ca', 'CANADA'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M22 57Q30 55 41 62Q66 44 96 39Q125 34 160 38L193 43Q197 34 208 22L215 6Q224 -5 234 5Q235 16 243 31Q242 38 237 43Q242 48 250 46Q256 53 258 66L270 63Q275 55 288 54Q297 56 294 68L283 78L280 98Q296 124 298 150Q303 190 262 222Q225 252 170 265Q120 273 70 245Q30 220 10 180Q-3 150 1 138Q5 122 10 117L14 105L21 80Z',
  draw(k) {
    const cell = (name, fill) => k.p(k.traced(PIN, name), fill)
    const edge = (...names) => names.map((name) => k.p(k.traced(PIN, name), k.struck, k.struck, 4))
    // The band and the flag are one red trace; the flag's pieces lie at the top left.
    const flag = k.traced(PIN, 'red').split('Z').filter((d) => { const [x, y] = d.slice(1).split(/[ CL]/).map(Number); return x < 112 && y < 126 }).map((d) => d + 'Z').join('')
    const spruce = (x, y, h, w) => k.p(k.polygon([x, y], [x + w * 0.3, y + h * 0.3], [x + w * 0.18, y + h * 0.3], [x + w * 0.42, y + h * 0.62], [x + w * 0.25, y + h * 0.62], [x + w * 0.55, y + h], [x - w * 0.55, y + h], [x - w * 0.25, y + h * 0.62], [x - w * 0.42, y + h * 0.62], [x - w * 0.18, y + h * 0.3], [x - w * 0.3, y + h * 0.3]), k.struck)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Trees', spruce(32, 148, 30, 20), spruce(50, 152, 38, 28), spruce(66, 164, 28, 20), spruce(250, 146, 58, 40), spruce(268, 160, 36, 24), spruce(236, 166, 40, 22), spruce(116, 178, 26, 16)),
      k.layer('Band', cell('red', RED)),
      k.layer('Flag', k.p('M107 68L113 69L90 209L84 207Z', k.metal, k.struck, 2.4), edge('white'), k.p(flag, k.struck, k.struck, 4), cell('white', '#f4f0e6'), k.p(flag, RED)),
      k.layer('Jerry', edge('brown', 'khaki', 'cream'),
        cell('brown', BROWN), k.e(144, 82, 9, 8, BROWN), k.p('M178 113Q190 112 196 103L193 118Q186 124 180 120Z', '#f8f6ee', k.struck, 2), k.p('M213 100Q220 96 216 104Z', BROWN),
        cell('khaki', KHAKI), cell('cream', CREAM),
        k.e(204, 86, 4.6, 5.6, '#f8f6ee', k.struck, 1.6), k.e(211, 85, 3.4, 5, '#f8f6ee', k.struck, 1.6), k.c(205, 88, 2, INK), k.c(211, 87, 1.8, INK),
        k.c(141, 79, 3, INK, k.metal, 1.4), k.c(149, 85, 3, INK, k.metal, 1.4), k.c(228, 62, 3.4, 'none', INK, 1.8),
        k.p('M149 154L163 158L161 163L148 159Z', INK), k.p('M216 167L227 164L229 181L219 184Z', INK), k.l('M172 160Q163 180 158 226', k.struck, 2.4)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
