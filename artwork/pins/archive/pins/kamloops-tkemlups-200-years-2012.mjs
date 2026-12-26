const WHITE = '#fbfbf8'
const YELLOW = '#d5a21c'
const RED = '#8b171c'
const BLUE = '#17539a'
const PALE = '#7fb0dd'

export default {
  id: 'kamloops-tkemlups-200-years-2012',
  title: '2 Rivers, 2 Peoples, 200 Years', place: 'Kamloops', topic: 'towns',
  listings: ['386249904084'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [234, 300], mm: 19, sizeFrom: 'ruler', ground: WHITE, when: '2012',
  blurb: 'Two figures curl round the meeting rivers for the 2012 bicentennial.',
  about: [
    'Kamloops and Tk’emlúps marked two hundred years together in 2012, and the pin counts it off: two rivers, two peoples, 200 years.',
    'A red figure and a gold one bend round the same blue water. The North and South Thompson rivers meet here, and the place takes its name from the meeting.'
  ],
  details: [
    { part: 'Figures', label: 'Two peoples', words: 'Each figure is a plain disc for a head and one long curved arm. The red one holds the gold one inside its reach.' },
    { part: 'Rivers', label: 'Two rivers', words: 'Fine pale lines run through the blue, bending together as the two currents do.' },
    { part: 'Words', label: 'Words round the ring', words: 'Two rivers in blue on the left, two peoples in red on the right and 200 years in gold beneath.' },
    { part: 'Names', label: 'The two names', words: 'Kamloops and Tk’emlups stand side by side over the dates 1812 and 2012.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'woven', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['MADE IN CANADA'], style: 'raised' }] }, backSeen: true,
  cut: 'M12 243H50.400A116 116 0 0 1 114.500 32A40 40 0 1 1 189.500 57A116 116 0 0 1 183.600 243H222Q233.500 243 233.500 254V289Q233.500 300 222 300H12Q0.500 300 0.500 289V254Q0.500 243 12 243Z',
  draw(k) {
    const face = 'michroma-400'
    const word = (words, x, h, w, fill, y = 266) => k.text(words, { x, y, h, w, font: face, align: 'left', fill, stroke: fill, strokeWidth: 0.9 })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Figures',
        k.c(152.500, 34, 28.500, RED),
        k.c(119, 146, 82, RED),
        k.l('M168 78L178 69M176 86L190 74M184 97L198 85M189 109L203 100', WHITE, 1.3),
        k.c(110, 160, 73, WHITE), k.c(90, 67, 28, WHITE), k.c(90, 67, 22, YELLOW),
        k.c(110, 159, 68, YELLOW), k.c(113, 171, 56, WHITE)),
      k.layer('Rivers',
        k.p('M76 129Q86 138 92 154Q95 161 104 160C124 158 134 136 160 140A56 56 0 1 1 76 129Z', BLUE),
        k.l('M82 134C92 152 90 168 104 168C126 168 132 146 165 152M80 142C90 160 88 176 104 176C128 176 134 154 167 162M78 150C88 170 86 184 105 184C128 184 136 164 167 173M76 158C86 180 84 192 106 192C130 192 138 176 164 185', PALE, 1.7)),
      k.layer('Words',
        k.arcText('2 RIVERS', { cx: 117, cy: 148, r: 85, h: 10, at: -77, span: 72, font: face, fill: BLUE, stroke: BLUE, strokeWidth: 1.4 }),
        k.arcText('2 PEOPLES', { cx: 117, cy: 148, r: 91, h: 11, at: 76, span: 83, font: face, fill: RED, stroke: RED, strokeWidth: 1.4 }),
        k.arcText('200 YEARS', { cx: 117, cy: 148, r: 99, h: 12.500, at: 179, inside: true, span: 97, font: face, fill: YELLOW, stroke: YELLOW, strokeWidth: 1.6 })),
      k.layer('Names',
        word('K', 16, 11, 12, BLUE), word('AMLOOPS', 29.500, 8.500, 82, BLUE), k.l('M114 267L119 254', YELLOW, 2),
        word('T', 121, 11, 12, RED), word('K', 133.500, 8.500, 10.500, RED), k.l('M147.500 254V258', RED, 2), word('EMLUPS', 151, 8.500, 64, RED)),
      k.layer('Years', k.text('1812 - 2012', { x: 117, y: 291, h: 17.500, w: 198, font: face, fill: YELLOW, stroke: YELLOW, strokeWidth: 1.8 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
