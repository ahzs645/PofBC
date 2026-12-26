const NAVY = '#22206e'
const YELLOW = '#e2a72e'
const WHITE = '#f1eef0'

export default {
  id: 'bc-bus-roadeo-1994',
  title: 'B.C. Bus Roadeo 1994', place: 'British Columbia',
  topic: 'transit', when: '1994',
  listings: ['286411783073'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 188], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'A round white badge with a navy ribbon flying out on both sides.',
  about: ['The 1994 B.C. Bus Roadeo went for a classic: a white roundel with a yellow ring, wrapped in a navy ribbon whose ends fly out like wings.', 'The province sits above the ribbon, the year below it and the contest’s name across the front.'],
  details: [
    { part: 'Ribbon', label: 'BUS ROADEO', words: 'The ribbon bows upward over the badge, folds behind itself and ends in two swallowtails.' },
    { part: 'Ring', label: 'The yellow ring', words: 'A band of yellow enamel runs behind the ribbon, edged in gold on both sides.' },
    { part: 'Year', label: 'B.C. and 1994', words: 'The two short lines sit in the white centre in raised gold.' }
  ],
  links: [{ label: 'BC Transit identity', to: { view: 'gallery', logos: 'bc-transit' } }],
  cut: 'M0 117Q-0.500 115 2 114L47 99V86Q47 81 52 79L57.750 76A94 94 0 0 1 242.250 76L248 79Q253 81 253 86V99L298 114Q300.500 115 300 117Q299.500 118.500 298 119L265 134L282 173Q283.500 178 278 177L212.700 164A94 94 0 0 1 87.300 164L22 177Q16.500 178 18 173L35 134L2 119Q0.500 118.500 0 117Z',
  draw(k) {
    const tail = 'M62 107L29 116L57 129L43 153L88 145L84 118Z'
    const flip = (d) => `<g transform="matrix(-1 0 0 1 300 0)">${d}</g>`
    const end = k.p(tail, NAVY, k.metal, 3)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7)),
      k.layer('Ring', k.c(150, 94, 79, YELLOW, k.metal, 3), k.c(150, 94, 66, WHITE, k.metal, 3)),
      k.layer('Year', k.text('B.C.', { x: 153, y: 52, h: 18, w: 39, font: 'arimo-700', fill: k.metal }), k.text('1994', { x: 150, y: 140, h: 22, w: 55, font: 'arimo-700', track: 0.06, fill: k.metal })),
      k.layer('Ribbon', end, flip(end), k.p('M59 84Q150 36 241 84Q239 108 230 131Q150 79 70 131Q61 108 59 84Z', NAVY, k.metal, 3.2),
        k.pathText('BUS ROADEO', { along: 'M74 110Q150 70 226 110', h: 19.5, w: 144, font: 'arimo-700', track: 0.08, fill: k.metal }))
    ]
  }
}
