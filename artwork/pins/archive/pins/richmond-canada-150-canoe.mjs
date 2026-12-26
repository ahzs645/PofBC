const ID = 'richmond-canada-150-canoe'
const SKY = '#1b8fbb'
const WATER = '#63b3cf'
const WOOD = '#a5744d'
const DARK = '#59351b'
const YELLOW = '#ecc614'
const SKIN = '#e9cda2'
const PEN = '#2a1d16'
const RED = '#a01f2e'
const MAROON = '#4d1420'

export default {
  id: ID,
  title: 'Richmond Canada 150 canoe', place: 'Richmond', topic: 'towns',
  listings: ['285200630319'],
  kind: 'round', size: [300, 300], mm: 64, sizeFrom: 'ruler', ground: SKY, when: '2017',
  blurb: 'A paddler in a yellow shirt pulls a brown canoe across the button.',
  about: [
    'Richmond marked Canada’s 150th birthday in 2017 with a button that looks as if it came straight off somebody’s drawing table: marker colours, pen outlines and a paddler with no face to give the game away.',
    'The city’s anniversary emblem sits in the sky. Half of its maple leaf turns into a long-necked heron, a bird at home along Richmond’s dykes.'
  ],
  details: [
    { part: 'Paddler', label: 'The paddler', words: 'Straight pen lines give the arms and shirt their angles. The cap is pulled down against the sun.' },
    { part: 'Canoe', label: 'The canoe', words: 'Only the middle of the canoe fits. The gunwale sweeps up to the bow at the right edge.' },
    { part: 'Emblem', label: 'Richmond Canada 150', words: 'A red maple leaf and a dark heron share one outline.' }
  ],
  links: [{ label: 'Richmond identity', to: { view: 'gallery', logos: 'collected-municipality-richmond' } }],
  backing: { fitting: 'safety-pin' }, backSeen: true,
  draw(k) {
    const line = [PEN, 1.300]
    const din = { font: 'oswald-600', align: 'left' }
    return [
      k.layer('Ground', k.p(k.rect(330, 330, 0, -15, -15), SKY)),
      k.layer('Water', k.p('M-15 235L140 231L315 205V315H-15Z', WATER), k.l('M40 253Q90 257 150 251T275 240M52 256Q120 264 200 260T262 260', '#2f7f9c', 0.900)),
      k.layer('Canoe', k.p('M-10 134.500H28L80 143H140L166 136Q200 134 240 142Q275 146 310 130V206Q230 216 150 230Q80 241 20 241L-10 220Z', WOOD), k.l('M166 135.500Q200 134.500 240 141.500Q262 144 285 138M-10 135.500H27', DARK, 4), k.l('M10 189.500Q80 190 150 180.500Q215 173 252 158Q280 146 304 131', DARK, 7), k.l('M20 236Q100 233 180 218Q240 207 300 201', '#8a5c34', 6), k.l('M20 238Q100 235 180 220Q240 209 300 203', DARK, 1.300)),
      k.layer('Paddler', k.p('M44 78L43 90Q42 98 45 101L66 111L64 104Q74 101 80 96L83 90L80 86L84 85Q82 80 77 81L60 78Z', SKIN),
        k.p('M66 110.500L95 104L106 87L109 74.500L106 70L113 66.500L118.500 66L121 75L113.500 80.500L110 109L81 121.500L76 121Z', SKIN, ...line),
        k.p('M42.500 78V66Q50 58 64 58Q78 60 82 71L84 78.500L98 91L80 90L79 87L85 86L77 81L60 78.500Z', '#93705a', ...line), k.p('M79 87L85 85L98 91L80 90Z', DARK),
        k.p('M43 101L66 110.500L76.500 121.500L79.500 142V185L23 187L25 143L30.500 116Z', YELLOW, ...line),
        k.p('M58 117.500L143 130L153 124.500L163.500 127.500L164 137L132 142H53Z', SKIN, ...line), k.p('M58 117L47 114.500L33 124L31 134L50.500 144.500Z', YELLOW, ...line)),
      k.layer('Paddle', k.p('M113 75.500L117.500 73.500L152.500 121.500L147.500 124ZM160.500 138.500L165.500 136.500L198 170L206.500 173L231 208.500L206 214.500L184.500 184L185 172Z', DARK, PEN, 1), k.l('M187 171L200 187', PEN, 1)),
      k.layer('Emblem', k.p(k.traced(ID, 'emblem'), MAROON), k.p(k.traced(ID, 'leaf'), RED), k.l('M164 57V74M170 56L174 71', MAROON, 0.900),
        k.text('RICHMOND', { x: 183, y: 55.800, h: 12.500, w: 69, ...din, fill: MAROON }), k.text('CANADA 150', { x: 183, y: 72, h: 12.500, w: 70, ...din, fill: RED }))
    ]
  }
}
