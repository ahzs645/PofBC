const ID = '100-mile-house-stagecoach-brown'
const [BROWN, TAN, GREEN, MAROON, GREY, BLACK] = ['#57382a', '#8d7a62', '#1b2a28', '#842330', '#d2d1c6', '#141414']

export default {
  id: ID,
  title: '100 Mile House stagecoach with gold wheels',
  place: '100 Mile House',
  topic: 'north',
  listings: ['336924737068'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 216], mm: 25, sizeFrom: 'ruler', ground: '#d6aa51',
  blurb: 'A stagecoach in brown and maroon with the town’s name painted on its side.',
  about: ['Stagecoaches on the Cariboo Road put 100 Mile House on the map, and this one carries the name on its side like a travelling sign.', 'It is a finely built little pin. The wheels have pale rims and spokes with ribbed gold between them, and the driver’s pole sticks out past the front.'],
  details: [
    { part: 'Coach', label: 'The coach', words: 'Brown panels, a maroon door and a railed roof, each cell of colour edged in gold.' },
    { part: 'Sign', label: 'The sign', words: '100 Mile House, B.C. Canada, in chunky typewriter letters on dark green.' },
    { part: 'Wheels', label: 'The wheels', words: 'Grooved gold shimmers between the spokes, and three gaps let the maroon body show through.' }
  ],
  links: [
    { label: '100 Mile House identity', to: { view: 'gallery', logos: 'collected-municipality-100-mile-house' } },
    { label: 'Gold Rush Trail identity', to: { view: 'gallery', logos: 'collected-gold-rush-trail-tourism' } }
  ],
  cut: 'M42 24L44 17L52 16L53 1L68 0C77.6 0.8 87.2 1.5 100 2C112.8 2.5 132 2.5 145 3C158 3.5 168 4.2 178 5L196 20C202.5 21.6 209 23.2 215 25C221 26.8 227.7 28.3 232 31C236.3 33.7 239.2 37.2 241 41C242.8 44.8 242.9 49.4 243 54L239 57L239 67L263 81L267 76L274 76C277 69.1 280 62.2 283 58C285.7 54.3 288.8 52.6 292 51L298 55L294 64L300 69L299 76L289 83C288 87.6 287 92.2 284 97C281 101.8 274.5 108.2 271 112C267.9 115.3 265.5 117.7 263 120C269.2 121.8 275.5 123.7 280 127C284.5 130.3 287.7 134.5 290 140C292.3 145.5 293.8 153.3 294 160C294.2 166.7 293.2 174 291 180C288.8 186 285.5 191.5 281 196C276.5 200.5 269.7 204.7 264 207C258.3 209.3 252.7 210.2 247 210C241.3 209.8 235.5 208.7 230 206C224.5 203.3 218.2 198.7 214 194C209.8 189.3 207 183.8 205 178C203 172.2 202.5 165.6 202 159C192.2 161.2 182.3 163.5 170 163C157.7 162.5 142.8 159.2 128 156C128 161 128 166 126 172C124 178 120.5 186.2 116 192C111.5 197.8 105 203.3 99 207C93 210.7 85.8 212.5 80 214C74.2 215.5 70.3 216.3 64 216C57.7 215.7 49 214.8 42 212C35 209.2 27.7 204.3 22 199C16.3 193.7 11.5 186.5 8 180C4.5 173.5 2.2 166.7 1 160C-0.2 153.3 -0.2 146.5 1 140C2.2 133.5 4.8 126.8 8 121C11.2 115.2 15.7 109.5 20 105C24.3 100.5 28.8 96.8 34 94C39.2 91.2 45.1 89.6 51 88L42 24Z',
  draw(k) {
    const part = (name, colour, ...line) => k.p(k.traced(ID, name), colour, ...line)
    const typed = (words, x, y, h, w) => k.text(words, { x, y, h, w, font: 'courier-prime-700', fill: k.metal, stroke: k.metal, strokeWidth: 1 })
    const point = (x, y, r, deg) => `${(x + r * Math.sin(deg * Math.PI / 180)).toFixed(1)} ${(y - r * Math.cos(deg * Math.PI / 180)).toFixed(1)}`
    /** A wheel: a pale disc with wedges cut between its spokes, each one edged and ribbed in metal. */
    const wheel = (x, y, r, n, inner, outer, maroon) => k.c(x, y, r, GREY, k.metal, 3) + Array.from({ length: n }, (_, i) => {
      const mid = (i + 0.5) * 360 / n
      const [near, far] = [180 / n - 260 / inner, 180 / n - 170 / outer]
      const wedge = `M${point(x, y, inner, mid - near)}L${point(x, y, outer, mid - far)}A${outer} ${outer} 0 0 1 ${point(x, y, outer, mid + far)}L${point(x, y, inner, mid + near)}Z`
      const ribs = [0.5, 0.64, 0.78, 0.9].map((share) => `M${point(x, y, outer * share, mid - far * 0.8)}L${point(x, y, outer * share, mid + far * 0.8)}`).join('')
      return i < maroon ? k.p(wedge, MAROON, k.metal, 2.600) : k.l(ribs, k.metal, 1.600).replace(/^/, k.p(wedge, k.struck, k.metal, 2.600))
    }).join('') + k.c(x, y, r * 0.150, BLACK, k.metal, 3)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Coach', part('roof', TAN), part('sides', BROWN), part('door', MAROON), part('hood', MAROON), part('bench', MAROON), part('frame', MAROON), part('boot', MAROON), part('seat', k.struck), k.l('M243 86L258 95M242 94L254 102M241 102L249 106', k.metal, 2), k.l(k.traced(ID, 'pole'), k.metal, 3)),
      k.layer('Sign', part('panel', GREEN), part('lights', GREEN), typed('100 MILE', 124.500, 53, 11.500, 101), typed('HOUSE', 124, 71, 11, 64), typed('B.C. CANADA', 124.500, 88, 9, 95)),
      k.layer('Wheels', wheel(63.500, 151.500, 62, 12, 17, 53, 3), wheel(247.500, 164, 44, 13, 13, 37, 0)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
