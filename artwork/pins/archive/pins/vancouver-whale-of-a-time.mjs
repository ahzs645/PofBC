const SKY = '#7fd2e8'
const YELLOW = '#ecd63c'
const INK = '#17191d'
const ID = 'vancouver-whale-of-a-time'

export default {
  id: ID,
  title: 'I Had a Whale of a Time! in Vancouver',
  place: 'Vancouver',
  topic: 'towns',
  listings: ['307187550820'], lot: true,
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: SKY,
  blurb: 'An orca leaps past the Harbour Centre tower.',
  about: [
    'A killer whale leaps across the front of Harbour Centre, close enough to flick its tail at the windows.',
    'The joke, the tower and a red maple leaf made this an easy souvenir to pick up in Vancouver.'
  ],
  details: [
    { part: 'Whale', label: 'The orca', words: 'The whale is drawn in black and white, with its eye patch, white chin and tall back fin all in place.' },
    { part: 'Tower', label: 'Harbour Centre', words: 'The tower’s round lookout and mast stand over yellow walls full of small square windows.' },
    { part: 'Leaf', label: 'Maple leaf', words: 'One red leaf balances the picture on the right.' },
    { part: 'Greeting', label: 'I had a Whale of a time!', words: 'The greeting runs over the top and carries on underneath: “in Vancouver B.C.”' }
  ],
  links: [
    { label: 'Destination Vancouver identity', to: { view: 'gallery', logos: 'collected-destination-vancouver' } }
  ],
  backSeen: true,
  draw(k) {
    const win = (x, y, w = 4, h = 3.4) => k.rect(w, h, 0.8, x, y)
    const y = (d) => k.p(d, YELLOW, INK, 1.1)
    const windows = Array.from({ length: 21 }, (_, i) => 134.500 + i * 5.72)
    return [
      k.layer('Ground', k.p(k.rect(300, 300), SKY)),
      k.layer('Tower',
        y('M126 131L124 172L127 252Q131 254 135 254.500L133 128Z'),
        k.p(windows.map((v) => `M127.500 ${v + 1}L132 ${v}V${v + 2.4}L127.800 ${v + 3.200}Z`).join(''), INK),
        y('M133 128H156V256Q145 256 135 254.500Z'), y('M166 126H189L195.500 250Q183 254.500 168 256Z'),
        y('M150 126H172V255H158Z'), y('M145 108H171V127H145Z'),
        k.p('M152 105H160L165 256H157.500Z', INK),
        k.l('M154.500 108L161 256M149 109V127M167 109V127M163 128L166.500 255', INK, 1.1),
        k.l('M157 108V126M160.500 130L164 254', YELLOW, 1.2),
        k.p(windows.map((v) => [138, 144.400, 150.800].map((x, i) => i || v > 0 ? win(x - 1 + (v - 134) * 0.012, v) : '').join('') + [168.200, 175, 181.800].map((x) => win(x + (v - 134) * 0.05, v - 1)).join('')).join(''), 'none', INK, 0.9),
        y('M134 101H181L178.500 108Q172 111 158 111Q142 111 137 108Z'),
        y('M129 94Q157 100 184 94L183 100Q157 106 131 100Z'),
        y('M126 87.500Q157 78 188.500 87.500L187 92Q157 98.500 128 92Z'),
        k.p('M127 90.500Q157 97 188 90L186 95Q157 101.500 129.500 95Z', INK), k.p('M130.500 99.500Q157 105.500 184 99.500L181 102.500Q157 107.500 134 102.500Z', INK),
        y('M138.500 75Q156 70.500 174.500 75V82.500Q156 78.500 138.500 82.500Z'),
        k.l('M153.500 33.500L155.300 72', INK, 3.4), k.l('M154.500 41L155.300 72', YELLOW, 1.5),
        k.p([[153, 41.500], [153.800, 50], [154.400, 60.500]].map(([x, v]) => k.rect(5.600, 3.200, 1.2, x - 2.800, v - 1.600)).join(''), YELLOW, INK, 1),
        k.p('M153.600 33.500L149.600 34.500L150.400 37.600L153.900 37Z', INK)),
      k.layer('Whale', k.p(k.traced(ID, 'black'), INK), k.p(k.traced(ID, 'white'), '#fbfaf5')),
      k.layer('Leaf', k.p(k.traced(ID, 'leaf'), '#df2f3c'), k.l('M243.300 158L244 174.500', '#df2f3c', 1.6)),
      k.layer('Greeting',
        k.arcText('I had a Whale of a time!', { cx: 150, cy: 150, r: 121, at: -1, h: 15.500, span: 131, font: 'caprasimo-400', fill: INK, stroke: INK, strokeWidth: 0.5 }),
        k.text('in', { x: 33, y: 203.500, h: 14.500, w: 22, font: 'caprasimo-400', fill: INK, turn: -4 })),
      k.layer('Vancouver',
        k.arcText('VANCOUVER', { cx: 150, cy: 150, r: 137, at: 187, inside: true, h: 27, span: 107, font: 'caprasimo-400', fill: INK, stroke: INK, strokeWidth: 0.6 }),
        k.arcText('B.C.', { cx: 150, cy: 150, r: 131, at: 122, inside: true, h: 14.500, span: 17, font: 'caprasimo-400', fill: INK, stroke: INK, strokeWidth: 0.6 }))
    ]
  }
}
