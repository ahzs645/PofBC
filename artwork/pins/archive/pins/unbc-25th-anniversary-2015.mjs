const [TEAL, PLUM, LIME, PURPLE, WHITE] = ['#0a2730', '#33293d', '#7fae2b', '#7d1c84', '#f1eef2']

export default {
  id: 'unbc-25th-anniversary-2015',
  title: 'UNBC turns 25, 1990 to 2015',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['188237259013'],
  kind: 'square', enamel: 'printed', metal: 'gold',
  size: [269, 300], mm: 22, sizeFrom: 'usual', ground: TEAL, when: '2015',
  blurb: 'Three bright lines meet behind a dark disc that reads UNBC 25.',
  about: ['The University of Northern British Columbia dates itself from 1990, and in 2015 it gave out this pin for its first twenty-five years.', 'It is a printed picture set in a deep gold tray, like a tiny framed poster. The purple line runs uphill from one date to the other.'],
  details: [
    { part: 'Lines', label: 'The three lines', words: 'Lime, gold and purple, each of a different thickness, all aimed at the middle.' },
    { part: 'Disc', label: 'The disc', words: 'Heavy white letters on plum, inside a thin pale ring.' },
    { part: 'Rim', label: 'The tray', words: 'A raised gold frame with a grainy inner step and rounded corners.' }
  ],
  links: [{ label: 'University of Northern British Columbia identity', to: { view: 'gallery', logos: 'collected-university-of-northern-bc' } }],
  backing: { pattern: 'lettered', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['MADE IN', 'CANADA'], style: 'raised' }] }, backSeen: true,
  cut: 'M12 0H257Q269 0 269 12V288Q269 300 257 300H12Q0 300 0 288V12Q0 0 12 0Z',
  draw(k) {
    const m = k.metal
    const date = (words, x, y) => k.text(words, { x, y, h: 12, w: 42, font: 'arimo-400', turn: -15.5, fill: WHITE, stroke: WHITE, strokeWidth: 0.4 })
    return [
      k.layer('Ground', k.p(this.cut, TEAL)),
      k.layer('Lines', k.l('M80 12L191 286', '#c0932a', 5), k.p('M155 12H180L112 286H87Z', LIME), k.l('M10 181.500L256 110', PURPLE, 6)),
      k.layer('Disc', k.c(134.5, 147, 59, PLUM, WHITE, 4), k.text('UNBC', { x: 134.5, y: 136, h: 16.5, w: 72, font: 'archivo-black-400', fill: WHITE }), k.text('25', { x: 134.5, y: 177, h: 37, w: 73, font: 'archivo-black-400', fill: WHITE })),
      k.layer('Dates', date('1990', 48, 168), date('2015', 216, 117)),
      k.layer('Rim', k.p(k.rect(251, 282, 6, 9, 9), 'none', m, 18), k.p(k.rect(235, 266, 2, 17, 17), 'none', k.struck, 1.6), k.p(k.rect(249, 280, 6, 10, 10), 'none', k.struck, 1.6), k.p(this.cut, 'none', m, 7))
    ]
  }
}
