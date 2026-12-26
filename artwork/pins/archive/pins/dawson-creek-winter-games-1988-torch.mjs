const GREEN = '#1e4522'
const PETAL = '#a98f45'
const RED = '#7d1633'
const DARK = '#3a2a16'

export default {
  id: 'dawson-creek-winter-games-1988-torch',
  title: 'Dawson Creek ’88 torch and dogwood',
  place: 'Dawson Creek',
  topic: 'games',
  listings: ['116410013876'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [274, 300], mm: 23, sizeFrom: 'usual', ground: GREEN, when: '1988',
  blurb: 'The torch burns right through the top of this Winter Games pin.',
  about: [
    'Dawson Creek’s pin for the 1988 B.C. Winter Games takes the Games badge of the 1980s, a torch beside a dogwood on green, and lets the flame break out over the top edge.',
    'The gold dogwood fills most of the flag, with a dotted centre and fine lines running into each petal.'
  ],
  details: [
    { part: 'Torch', label: 'The torch', words: 'A slim bronze shaft and a ringed gold bowl carry a deep red flame, and the edge of the pin is cut to follow it.' },
    { part: 'Dogwood', label: 'The dogwood', words: 'British Columbia’s flower, with five pointed petals in dull gold.' },
    { part: 'Lettering', label: 'Dawson Creek 88', words: 'The host city and the year sit at the top right, and the Games run along the bottom.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Dawson Creek identity', to: { view: 'gallery', logos: 'collected-municipality-dawson-creek' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M12 78C16 74 18 68 17 58C16 48 17 38 13 21C20 23 24 27 27 33C33 26 38 12 43 0C49 8 55 18 58 32C66 31 72 40 74 58C77 66 84 72 92 73H258Q274 74 274 90V288Q274 300 262 300H12Q0 300 0 288V90Q0 80 12 78Z',
  draw(k) {
    const g = k.metal
    const petals = [0, 72, 144, 216, 288].map((turn) => k.shift('M-15 -20C-24 -34 -30 -48 -24 -62C-20 -72 -8 -78 0 -83C8 -76 20 -70 25 -60C29 -48 24 -34 15 -20Z', { x: 155, y: 188, turn: turn - 3, scale: 0.95 }))
    const veins = [0, 72, 144, 216, 288].map((turn) => k.shift('M-9 -26L-14 -42M0 -26V-48M9 -26L14 -46', { x: 155, y: 188, turn: turn - 3, scale: 0.95 })).join('')
    const dots = [[1, 0], [6, 7], [12, 13]].flatMap(([n, r]) => Array.from({ length: n }, (_, i) => k.ellipse(+(155 + (n > 1 ? r : 0) * Math.cos(i * 2 * Math.PI / n)).toFixed(2), +(190 + (n > 1 ? r : 0) * Math.sin(i * 2 * Math.PI / n)).toFixed(2), 1.500))).join('')
    const word = { fill: g, stroke: g, font: 'jost-400' }
    return [
      k.layer('Ground', k.p(this.cut, GREEN)),
      k.layer('Dogwood', petals.map((d) => k.p(d, PETAL, g, 3.600)).join(''), k.l(veins, g, 3), k.c(155, 189, 20.5, PETAL, g, 3.200), k.p(dots, g)),
      k.layer('Torch',
        k.p('M34 102H56L53 140V258H36V140Z', DARK, g, 2.400),
        k.p('M20 73C16 58 20 44 15 24C22 27 25 32 27 39C34 30 39 16 43 5C49 14 54 24 56 38C63 34 69 44 70 58C70 66 68 70 66 74Z', RED, g, 3.600),
        k.p('M20 71H66L62 80H24Z', g), k.l('M22 84H64M16 92H74M25 98H61', g, 3.400), k.p('M26 84H60L57 104H33Z', g), k.l('M25 88H62M26 95H60', DARK, 1.600)),
      k.layer('Lettering',
        k.text('DAWSON CREEK', { x: 167, y: 101, h: 17, w: 173, ...word, strokeWidth: 0.9 }), k.text('88', { x: 225, y: 142, h: 34, w: 56, ...word, strokeWidth: 1.2 }),
        k.text('B.C. WINTER GAMES', { x: 135, y: 287, h: 20, w: 226, ...word, strokeWidth: 1.5 })),
      k.layer('Rim', k.p(this.cut, 'none', g, 8))
    ]
  }
}
