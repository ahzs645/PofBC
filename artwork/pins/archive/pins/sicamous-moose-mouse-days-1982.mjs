const NAVY = '#1c2560'
const CREAM = '#f0e9d6'
const ID = 'sicamous-moose-mouse-days-1982'

export default {
  id: ID,
  title: 'Moose Mouse Days, Sicamous 1982',
  place: 'Sicamous', topic: 'festivals',
  listings: ['336644105239'],
  kind: 'round', size: [300, 300], mm: 58, sizeFrom: 'ruler', ground: NAVY, when: '1982',
  blurb: 'Half moose, half mouse, and laughing all the way down the hill.',
  about: [
    'Sicamous held Moose Mouse Days in the winter of 1982, and here is Moose Mouse on skis. He has a mouse’s nose, ears and tail and a full set of antlers.',
    'The whole scene is white line on dark blue, like chalk on a night sky.'
  ],
  details: [
    { part: 'Moose Mouse', label: 'Moose Mouse', words: 'He leans back and laughs as his skis run downhill, with his scarf flying behind. His name is written along it.' },
    { part: 'Moose Mouse Days', label: 'Moose Mouse Days', words: 'Tall heavy capitals bend round the top of the button.' },
    { part: 'Year', label: '1982', words: 'The year sits along the bottom in fat round numerals.' }
  ],
  links: [{ label: 'Sicamous identity', to: { view: 'gallery', logos: 'collected-municipality-sicamous' } }],
  backing: {}, backSeen: true,
  draw(k) {
    const arc = (words, at, span) => k.arcText(words, { cx: 150, cy: 150, r: 106.5, h: 33, at, span, font: 'oswald-700', fill: CREAM, stroke: CREAM, strokeWidth: 2.6 })
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), NAVY)),
      k.layer('Moose Mouse', k.p(k.traced(ID, 'art'), CREAM), k.l('M168 139Q190 132 203 123.500', CREAM, 1.500),
        k.pathText('MOOSE MOUSE', { along: 'M176.500 144.800Q198 138.500 217.500 127', h: 4.6, w: 42, font: 'arimo-700', fill: CREAM })),
      k.layer('Moose Mouse Days', arc('MOOSE', -58.5, 59), arc('MOUSE', 9, 56), arc('DAYS', 64, 40)),
      k.layer('Sicamous', k.text('SICAMOUS,', { x: 203.5, y: 215.6, h: 11, w: 86, font: 'archivo-black-400', fill: CREAM }), k.text('B.C.', { x: 206, y: 231, h: 10.5, w: 30, font: 'archivo-black-400', fill: CREAM })),
      k.layer('Year', k.arcText('1982', { cx: 150, cy: 150, r: 139, h: 34, at: 179.5, span: 44, inside: true, font: 'league-spartan-800', fill: CREAM, stroke: CREAM, strokeWidth: 1 }))
    ]
  }
}
