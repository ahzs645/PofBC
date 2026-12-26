const ID = 'vancouver-city-hall'

export default {
  id: ID,
  title: 'Vancouver City Hall', place: 'Vancouver', topic: 'towns',
  listings: ['147700812710'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [300, 300], mm: 21, sizeFrom: 'ruler', ground: '#b39459',
  blurb: 'The stepped Art Deco tower of City Hall, struck in old brass.',
  about: [
    'Vancouver’s City Hall opened in 1936 on the slope above False Creek, and its stepped white tower is one of the city’s Art Deco landmarks.',
    'The pin has no colour at all. The building, the flag, the banner and the harbour waves are sunk into brass and darkened, like a carving on an old medal.'
  ],
  details: [
    { part: 'City Hall', label: 'City Hall', words: 'The tower steps up through wings and shoulders to the clock and the flag. Every window is a single dark slot.' },
    { part: 'Banner', label: 'City of Vancouver', words: 'The banner is wider than the ring around the scene, so the edge of the pin bulges to hold it.' },
    { part: 'Waves', label: 'The waves', words: 'Four ragged lines of water fill the bottom of the medal.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: { pattern: 'woven', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['MADE IN', 'CANADA'], style: 'raised' }] }, backSeen: true,
  cut: 'M150 0A150 150 0 0 1 296 180Q302 190 298 203C294 221 288 235 278 240Q268 246 256 256A150 150 0 0 1 44 256Q32 246 22 240C12 235 6 221 2 203Q-2 190 4 180A150 150 0 0 1 150 0Z',
  draw(k) {
    const D = k.struck
    const both = (d) => k.l(d, D, 3.4) + `<g transform="translate(300 0) scale(-1 1)">${k.l(d, D, 3.4)}</g>`
    const half = 'M136 141V61H145.500M124 141V68H136M102.500 141V111H124M59 141V128H102.500M32.500 190V147L48 142H152M39.700 190V146M32.500 190L48 192V144.500H104.500V194H48M104.500 189.500H142M122.500 142V189M134 142V189'
    const slots = 'M145 86V141M114 125V141M61.500 153V178M72 153V178M82.500 153V178M93 153V178M114.500 152V174M144 154V171M73 137.500V141M88 137.500V141'
    const dots = [[61.500, 186], [72, 186], [82.500, 186], [93, 186], [114.500, 182]]
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Ring', k.l('M23.500 193A132.500 132.500 0 1 1 276.500 193M260 231.500A132.500 132.500 0 0 1 40 231.500', D, 8)),
      k.layer('City Hall', both(half), both(slots), dots.map(([x, y]) => k.c(x, y, 2.2, D) + k.c(300 - x, y, 2.2, D)),
        k.c(150, 73.500, 6.500, 'none', D, 2.8), k.p('M142 195V178H158V195Z', D), k.p('M149 62V41.500H164V49.500H152V62Z', D)),
      k.layer('Banner', k.p('M15 198H285L271 228H29Z', D), k.text('CITY OF VANCOUVER', { x: 150, y: 221, h: 15.500, w: 242, font: 'jost-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.6 })),
      k.layer('Waves', k.p('M58 238L73 233L84 238.500L99 233L116 238.500L126 234.500L142 239L126 237L116 241L99 236L84 241.500L73 236ZM168 239L188 235.500L203 239.500L217 235L235 240L217 238L203 242L188 238.500ZM81 253L99 247L126 252L154 247.500L183 253.500L200 249.500L219 255L200 252.500L183 256.500L154 250.500L126 255L99 250ZM106 268.500L130 264L146 268L162 264L188 269.500L162 267L146 271L130 267Z', D, D, 0.8))
    ]
  }
}
