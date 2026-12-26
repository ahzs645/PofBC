const CREAM = '#efe3cd'
const BROWN = '#4a2a22'
const RED = '#c5303a'

export default {
  id: 'vancouver-grey-cup-fanfare-1983',
  title: 'Fanfare ’83, Grey Cup in Vancouver',
  place: 'Vancouver',
  topic: 'games',
  listings: ['236113999226'],
  kind: 'oval',
  size: [300, 174], mm: 70, sizeFrom: 'ruler', ground: BROWN, when: '1983',
  blurb: 'A button printed as a football, for the first Grey Cup under the dome.',
  about: [
    'The 1983 Grey Cup came to Vancouver in the same year that BC Place opened, and the party around it was called Fanfare ’83. The button is a whole football, laces and seams included.',
    'A second, smaller ball in the middle carries the name, with a red maple leaf bursting through and the new stadium underneath.'
  ],
  details: [
    { part: 'Football', label: 'The football', words: 'Brown seams divide the cream panels, and the laces peek over the top.' },
    { part: 'Fanfare', label: 'Fanfare ’83', words: 'Outlined letters bend across a brown ball.' },
    { part: 'Leaf', label: 'Coupe Grey Cup', words: 'The trophy’s name shares its middle word between French and English.' },
    { part: 'Stadium', label: 'BC Place', words: 'The air-supported roof puffs up over the concourse.' }
  ],
  links: [
    { label: 'BC Place identity', to: { view: 'gallery', logos: 'collected-sub-bc-place' } },
    { label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }
  ],
  backSeen: true,
  draw(k) {
    const side = [[162, 51], [174, 44], [171, 68], [190, 60], [189, 71.5], [206, 71], [194, 83], [203, 91], [172, 93]]
    const leaf = k.polygon([155, 38], ...side, ...side.map(([x, y]) => [310 - x, y]).reverse())
    const serif = { font: 'playfair-display-700', fill: CREAM }
    return [
      k.layer('Ground', k.p(k.rect(300, 174), BROWN)),
      k.layer('Football',
        k.p('M7 74C10 40 74 6 150 6C226 6 288 36 293 74Q293 76 290 76L207 74H102L12 77Q7 77 7 74Z', CREAM), k.p('M7 86Q7 84 10 84L102 82H207L290 84Q294 84 293 88C284 130 226 161 150 161C74 161 14 126 7 86Z', CREAM), k.p('M101 60H208V96H101Z', CREAM),
        [116, 131, 146, 161, 176].map((x, i) => k.p(k.rect(11, 4, 2, x - 5.5, 1.6 + 0.45 * Math.abs(i - 2)), CREAM)).join('')),
      k.layer('Fanfare', k.e(154, 46.500, 53, 24, BROWN), k.pathText('FANFARE ’83', { along: 'M110 53Q154 29 199 53', h: 10.5, w: 90, font: 'graduate-400', fill: BROWN, stroke: CREAM, strokeWidth: 2.2 })),
      k.layer('Leaf', k.p(leaf, CREAM, CREAM, 2.200), k.p(leaf, RED),
        k.text('COUPE', { x: 155, y: 62, h: 9.5, w: 27, ...serif, stroke: CREAM, strokeWidth: 0.4 }), k.text('GREY', { x: 155, y: 73, h: 9.5, w: 22, ...serif, stroke: CREAM, strokeWidth: 0.4 }), k.text('CUP', { x: 155, y: 84, h: 9.5, w: 18, ...serif, stroke: CREAM, strokeWidth: 0.4 }), k.text('VANCOUVER B.C.', { x: 155, y: 90.500, h: 5, w: 38, font: 'archivo-narrow-700', fill: CREAM })),
      k.layer('Stadium', k.move(0, 8, k.p('M117 92Q120 85 134 84Q155 80 176 84Q190 85 193 92V95H117Z', BROWN) +
        k.l('M155 82V92M146 83L143 92M164 83L167 92M137 84L132 92M173 84L178 92M129 86L122 92M181 86L188 92', CREAM, 1) + k.p('M116 95H194L197 101H113Z', BROWN) + k.l('M121 98.500H137M145 98.500H165M173 98.500H189', CREAM, 1.400) + k.c(203, 97, 3, 'none', BROWN, 0.800) + k.text('C', { x: 203, y: 98.600, h: 3.200, font: 'arimo-700', fill: BROWN }))),
      k.layer('Lettering', k.text('1983 GREY CUP', { x: 154, y: 122, h: 9.500, w: 104, font: 'arimo-700', track: 0.05, fill: BROWN }), k.text('Vancouver, B.C.', { x: 154, y: 138, h: 10, w: 89, font: 'arimo-700', fill: BROWN }))
    ]
  }
}
