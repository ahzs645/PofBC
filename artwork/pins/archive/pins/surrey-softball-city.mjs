const BLUE = '#5b8bdc'
const GREEN = '#17702f'
const YELLOW = '#f3cd1b'
const RED = '#b3231f'
const BLACK = '#15110f'
const ID = 'surrey-softball-city'

export default {
  id: ID,
  title: 'Softball City, Surrey',
  place: 'Surrey',
  topic: 'games',
  listings: ['236223407590'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [272, 300], mm: 28, sizeFrom: 'usual', ground: '#d6aa51',
  blurb: 'Five yellow softballs line up on a green diamond.',
  about: [
    'Softball City is Surrey’s big ball park, and its pin holds nothing back. The diamond has a double border in red and blue, and five bright yellow balls march across the grass.',
    'A red script with a long flying tail sweeps over everything and ends on a gold home base with the city’s name.'
  ],
  details: [
    { part: 'Diamond', label: 'The diamond', words: 'A ball field seen as a sign, green inside red inside blue.' },
    { part: 'Balls', label: 'The softballs', words: 'Five balls in a row, each with its black stitches turned a little further.' },
    { part: 'City', label: 'City', words: 'Fat red script with a black shadow. The tail of the y curls back like a pitch.' },
    { part: 'Surrey', label: 'Surrey B.C.', words: 'Black letters bend along the polished gold foot.' }
  ],
  links: [{ label: 'Surrey identity', to: { view: 'gallery', logos: 'collected-municipality-surrey' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M127 3Q132 -2 137 3L144 10H161Q165 10 168 13L186 30H235Q240 28 242 33L250 58Q252 68 242 68H227L270 110Q273 113 270 117L222 163L240 178Q243 182 239 187L231 202L260 220Q264 223 261 227C234 272 184 300 128 300C76 296 34 266 8 231Q6 227 9 224L33 205Q37 202 41 206L50 213C52 200 52 186 55 170L2 117Q-1 113 2 110L45 68H25Q17 68 17 60L18 52L15 41Q14 32 24 32H77L98 13Q101 10 105 10H119Z',
  draw(k) {
    const g = k.metal
    const flat = (d, fill, line = 4) => k.p(d, fill, g, line) + k.p(d, fill)
    const balls = [[56, 116, 25, -28], [96, 111, 26, -12], [212, 116, 25, 40], [174, 111, 26, 20], [134, 109, 27, 6]]
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Diamond',
        k.p('M5 113L102 14H118L20 113L118 212L100 208Z M267 113L163 14H148L250 113L190 172L200 180Z', BLUE, g, 2.600),
        k.p('M133 6L246 113L133 220L22 113Z', RED, g, 3), k.p('M133 14L234 113L133 210L32 113Z', GREEN, g, 3.400),
        k.p('M96 196L110 208L122 232L104 238L84 200Z', GREEN), k.p('M88 193L112 220L104 226L82 206Z M116 236L128 230L120 244ZM150 222L168 210L156 226Z', BLUE, g, 2)),
      k.layer('Balls', balls.map(([x, y, r, turn]) => k.c(x, y, r, YELLOW, g, 3) + k.rot(turn, x, y, k.l(Array.from({ length: 9 }, (_, i) => { const u = (i - 4) / 4; const [a, b] = [x + u * r * 0.8, y + 2 + 5 * u * u * (turn > 0 ? 1 : -1)]; return `M${a.toFixed(1)} ${(b - 2.4).toFixed(1)}V${(b + 2.4).toFixed(1)}` }).join(''), BLACK, 2.200))).join('')),
      k.layer('Softball', k.text('SOFTBALL', { x: 133, y: 63, h: 28, w: 226, font: 'alfa-slab-one-400', fill: BLUE, stroke: g, strokeWidth: 9 }), k.text('SOFTBALL', { x: 133, y: 63, h: 28, w: 226, font: 'alfa-slab-one-400', fill: BLUE, stroke: k.struck, strokeWidth: 0.8 })),
      k.layer('Surrey', k.p('M34 206L8 226C40 272 80 298 128 299C184 299 234 270 262 223L232 203L180 204C150 246 110 258 74 226Z', g),
        k.arcText('SURREY B.C.', { cx: 135, cy: 137, r: 153, h: 24, span: 106, at: 181, inside: true, font: 'varela-round-400', fill: BLACK, stroke: BLACK, strokeWidth: 3.600 })),
      k.layer('City', flat(k.traced(ID, 'black') + k.traced(ID, 'tail'), BLACK), flat(k.traced(ID, 'red'), RED, 4.6)),
      k.layer('Rim', k.p(this.cut, 'none', g, 5))
    ]
  }
}
