const BLUE = '#1b409f'
const GREEN = '#17634f'
const CREAM = '#fbf7e8'
const ID = 'western-redcedar-official-tree'

export default {
  id: ID,
  title: 'Western redcedar, official tree', place: 'British Columbia', topic: 'public',
  listings: ['147707733755'],
  kind: 'enamel', enamel: 'hard', metal: 'copper',
  size: [278, 300], mm: 23, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'British Columbia’s official tree stands taller than its own sign.',
  about: [
    'The western redcedar was made the official tree of British Columbia in 1988. Coastal carvers, builders and weavers had been relying on it for thousands of years by then.',
    'The pin slopes uphill from left to right, like the land the tree likes to grow on, and steps down at the top left to make room for its pointed crown. The lines are copper, close to the colour of the bark.'
  ],
  details: [
    { part: 'Tree', label: 'The western redcedar', words: 'Drooping branches and a flared trunk, with little copper glints among the green.' },
    { part: 'British Columbia', label: 'British Columbia', words: 'Tall narrow letters climb the slope, blue on blue inside copper outlines.' },
    { part: 'Official Tree', label: 'Official tree', words: 'A green band follows the same slope.' },
    { part: 'Name', label: 'Western Redcedar', words: 'Large, light letters, with redcedar spelled as one word because it is not a true cedar.' }
  ],
  links: [],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 42Q0 31 10 28L66 9Q82 4 94 9Q102 14 103 25Q103 36 114 35L236 3Q254 -2 266 5Q278 13 278 30V274Q278 300 254 300H26Q0 300 0 274Z',
  draw(k) {
    const M = k.metal
    const tall = (words, y, x, w) => `<g transform="matrix(1 -0.26 0 1 0 ${y})">${k.text(words, { x, y: 0, h: 45, w, align: 'left', font: 'tinos-700', fill: BLUE, stroke: M, strokeWidth: 4.2 })}</g>`
    const light = (words, y, x, w) => k.text(words, { x, y, h: 36, w, align: 'left', font: 'archivo-narrow-400', fill: M, stroke: M, strokeWidth: 0.200 })
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Sky', k.p('M-6 40L74 6Q98 4 97 25Q96 43 108 42L240 4Q270 0 274 30V118Q262 102 242 106L104 146Q90 149 80 138L-6 118Z', BLUE, M, 3.400), k.l('M0 74L42 60', M, 3)),
      k.layer('British Columbia', tall('BRITISH', 121, 105, 141), tall('COLUMBIA', 170, 97, 166)),
      k.layer('Official Tree', k.p('M80 162L240 118.500Q264 113 267 138V174Q264 150 244 155L80 199Z', GREEN, M, 3.400), k.pathText('OFFICIAL TREE', { along: 'M97 186.500L250 145.500', h: 18, w: 148, font: 'jost-400', fill: M, stroke: M, strokeWidth: 1.100 })),
      k.layer('Tree', k.p(k.traced(ID, 'tree'), GREEN, M, 5.500), k.p(k.traced(ID, 'tree'), GREEN),
        [[42, 80, 4, 6, 40], [43, 104, 4, 6, 20], [62, 91, 5, 4, 10], [61, 106, 5, 5, 0], [63, 140, 4, 6, -20], [41, 150, 4, 6, 30], [61, 154, 4, 6, -20], [62, 176, 5, 9, -10], [42, 214, 4, 8, 10], [63, 212, 5, 8, -15]].map(([x, y, rx, ry, a]) => k.rot(a, x, y, k.e(x, y, rx, ry, M)))),
      k.layer('Name', light('Western', 240, 110, 132), light('Redcedar', 286, 90, 152)),
      k.layer('Rim', k.p(this.cut, 'none', M, 14))
    ]
  }
}
