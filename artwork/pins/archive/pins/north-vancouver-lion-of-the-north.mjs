const CREAM = '#ebdfc4'
const OLIVE = '#6b6148'
const INK = '#2c2415'
const BLUE = '#274285'
const RED = '#c5302b'
const ID = 'north-vancouver-lion-of-the-north'

export default {
  id: ID,
  title: 'North Vancouver, Lion of the North', place: 'North Vancouver', topic: 'towns',
  listings: ['336264498288'],
  kind: 'round', size: [300, 300], mm: 28, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'Two sleepy red lions watch a sailing ship under a pair of white peaks.',
  about: ['“Lion of the North” suits a city that lives below the twin mountains called the Lions. Two red lion faces look out from the shield, each under its own white peak.', 'Between them a full-rigged ship rides on blue waves. The ring gives the city’s name, and two scrolls add “Inc. 1907”, the year it was incorporated.'],
  details: [
    { part: 'Lions', label: 'The two lions', words: 'Both look a little tired. Their eyes slide sideways, towards the ship.' },
    { part: 'Ship', label: 'The ship', words: 'Three masts, a long bowsprit and a row of open gunports, drawn in fine brown line.' },
    { part: 'Scrolls', label: 'Inc. 1907', words: 'Two scrolls wrap the ring, one on each side.' },
    { part: 'Words', label: 'Lion of the North', words: 'The city’s name goes over the top of the ring and the motto along the bottom.' }
  ],
  links: [{ label: 'North Vancouver (City) identity', to: { view: 'gallery', logos: 'collected-municipality-north-vancouver-city' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  draw(k) {
    const line = (d, w = 1.300) => k.l(d, INK, w)
    const lion = (x, y) => k.move(x, y,
      k.p('M-29 -21Q-22 -26 -15 -22Q-7 -26 0 -21Q8 -25 15 -22Q22 -25 29 -23Q29 -13 23 -10Q24 4 14 8Q10 18 1 18Q-8 18 -11 9Q-23 4 -23 -9Q-29 -14 -29 -21Z', RED, INK, 1.400)
      + k.p('M-15 -11Q-9 -13 -4 -8Q-4 -1 -8 -1Q-14 -2 -15 -11ZM16 -11Q9 -13 4 -8Q5 -1 9 -2Q15 -3 16 -11Z', CREAM, INK, 1.100) + k.p('M-13 -11.500Q-8 -13 -5 -9L-6 -5Q-12 -4 -13 -11.500ZM15 -11.500Q9 -13 6 -9L7 -5Q13 -4 15 -11.500Z', INK)
      + line('M-17 -14Q-9 -17 -3 -10L-4 2H4L3 -10Q9 -17 18 -14M0 -21V-15M-26 -18L-22 -13M26 -19L22 -13M-14 5Q-8 0 -1 5Q6 0 13 4M-1 5V9M-10 10Q-1 5 9 9', 1.200))
    const petals = (x, y) => k.repeat(5, (i) => k.rot(72 * i, x, y, k.e(x, y - 6, 4.600, 5, CREAM, INK, 1))) + k.c(x, y, 3.400, INK)
    const maple = (x, y, s) => k.move(x - 50 * s, y - 50 * s, k.p(k.leaf, RED), s, s) + line(`M${x} ${y + 3}V${y + 14}`, 1.600)
    const wave = (x, y, w, h) => `M${x} ${y}q${w / 8} 4 ${w / 4} 0t${w / 4} 0t${w / 4} 0t${w / 4} 0v${h}q${-w / 8} -4 ${-w / 4} 0t${-w / 4} 0t${-w / 4} 0t${-w / 4} 0Z`
    const shield = 'M68 55H238V102Q238 140 233 158Q224 196 196 234Q180 256 156.500 275Q132 256 114 234Q86 196 74 158Q67 140 68 102Z'
    const letters = { cx: 150, cy: 150, h: 15, font: 'cinzel-700', fill: INK }
    return [
      k.layer('Ground', k.p(k.rect(340, 340, 0, -20, -20), CREAM)),
      k.layer('Ring', k.c(150, 150, 132, 'none', INK, 27), k.c(150, 150, 132, 'none', OLIVE, 24), k.c(150, 150, 115, 'none', INK, 1)),
      k.layer('Shield', k.p('M101 24H212L206 55H107Z', CREAM),
        k.p(shield, CREAM), `<clipPath id="shield"><path d="${shield}"/></clipPath><g clip-path="url(#shield)">`,
        k.p('M68 55H238V101L197 77L157 100L113 77L68 102Z', BLUE), k.p(wave(68, 194, 172, 14), BLUE), k.p(wave(68, 220, 172, 15), BLUE), k.p('M100 246Q130 243 157 245T210 243V262Q182 256 157 256Q134 256 120 264Z', BLUE), '</g>', k.p(shield, 'none', INK, 1.600)),
      k.layer('Crown', k.p('M102 24Q156 13 212 24L206 52Q156 41 107 52Z', CREAM, INK, 1.500), maple(112, 34, 0.150), petals(131, 33), maple(157, 30, 0.210), petals(184, 33), maple(203, 34, 0.150), k.l('M107 52Q156 41 206 52', INK, 1.400)),
      k.layer('Lions', lion(110.500, 118), lion(196, 115)),
      k.layer('Ship', k.p('M117 188Q160 196 204 184L198 194Q160 200 124 194Z', CREAM), k.p(k.traced(ID, 'ship'), INK)),
      k.layer('Words', k.arcText('CITY OF NORTH VANCOUVER', { ...letters, r: 125, at: -2, span: 170 }), k.arcText('LION OF THE NORTH', { ...letters, r: 139, inside: true, at: 177, span: 118 })),
      k.layer('Scrolls',
        ...[['M1 168L4 165Q42 166 76 161L81 165L82 183L78 187Q42 192 5 194L1 190Z', 'M76 187Q88 180 86 190Q78 196 72 190M40 192Q54 200 60 210L64 201Q72 208 71 216L58 217Q58 206 38 199Z'], ['M299 157L295 154Q262 158 235 155L229 158L231 176L235 181Q264 180 297 177L300 173Z', 'M236 181Q224 178 226 187Q236 190 244 182M256 181Q244 190 242 203L248 206Q252 194 262 184Z']].map(([band, curl]) => k.p(curl, OLIVE, INK, 1.400) + k.p(band, OLIVE, INK, 1.800)),
        k.text('INC.', { x: 41, y: 184, h: 13, w: 46, turn: -3, font: 'cinzel-700', fill: INK }), k.text('1907', { x: 266, y: 173, h: 13, w: 46, turn: -1, font: 'cinzel-700', fill: INK }))
    ]
  }
}
