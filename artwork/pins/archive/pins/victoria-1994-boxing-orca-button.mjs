const RED = '#c8252b'
const CREAM = '#eeece4'
const BLUE = '#2c4d9c'
const INK = '#1a191c'

/** The buttons of Klee Wyck at sport share a red edge, a blue ring and one block of words. */
export const ring = (k, { cream, red, blue, r, line }) => [
  k.layer('Ground', k.p(k.rect(300, 300), red)),
  k.layer('Ring', k.c(150, 150, r, cream), k.c(150, 150, r - line * 1.700, cream, blue, line))
]

export default {
  id: 'victoria-1994-boxing-orca-button',
  title: 'Klee Wyck the boxer, Victoria 94 Canada',
  place: 'Victoria',
  topic: 'games',
  listings: ['236899905639'],
  kind: 'round',
  size: [300, 300], mm: 63, sizeFrom: 'ruler', ground: RED, when: '1994',
  blurb: 'The Games’ killer whale throws a punch in white gloves.',
  about: [
    'Klee Wyck, a killer whale, was the mascot of the 1994 Commonwealth Games in Victoria. Here it is a boxer, up on its tail with one glove out and one tucked under its chin.',
    'The dates below, August 18 to 28, are written with a single month name for each language and the days shared between them.'
  ],
  details: [
    { part: 'Klee Wyck', label: 'Klee Wyck', words: 'It wears a medal with the Games ribbon on it, and it is grinning in the middle of the fight.' },
    { part: 'Words', label: 'Two languages, one date', words: '“August 18-28 Août” reads properly in English from the left and in French from the right.' },
    { part: 'Ring', label: 'Red, white and blue', words: 'The edge repeats the colours of the ribbon round the mascot’s neck.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backSeen: true,
  draw(k) {
    const at = (name) => k.traced('victoria-1994-boxing-orca-button', name)
    const small = { font: 'arimo-400', h: 7.300, fill: '#333236' }
    return [
      ...ring(k, { cream: CREAM, red: RED, blue: BLUE, r: 141, line: 3.600 }),
      k.layer('Klee Wyck',
        k.p('M163 58.500L177 56C181 60 184 64 184 69L180 72.500L172 70Q165 65 163 58.500Z', '#ee9ea2'),
        k.p(Array.from({ length: 24 }, (_, i) => [166 + (i % 6) * 3.200 + (i / 6 | 0) * 1.600, 59 + (i / 6 | 0) * 3.200 + (i % 6) * 0.800]).filter(([x, y]) => x < 182.500 && x > 162 + (y - 57) * 0.500 && y < 70.500).map(([x, y]) => k.ellipse(x, y, 0.750)).join(''), RED),
        k.p(at('ink'), INK), k.l('M161 119.500C161 132 154 144 147 155Q143 161 143 165.500', INK, 0.800),
        k.l('M158.500 119.200C168 119 173 111 172 103C171 97 167 92.500 162 91', INK, 1), k.c(218.800, 55, 1.800, CREAM),
        k.p('M126.500 55.500L130.700 52.500Q136 65 146.700 73.500L144.800 78Q132 68 126.500 55.500Z', RED), k.p('M132.500 48L136.700 45Q140 58 148 68.500L145 72.500Q135 61 132.500 48Z', '#3a4c9c')),
      k.layer('Words',
        ...[['Victoria 94', 110.500, 97.500], ['Canada', 204.500, 67]].map(([words, x, w]) => k.text(words, { x, y: 232, h: 17.800, w, font: 'archivo-narrow-700', fill: INK, stroke: INK, strokeWidth: 1.300 })),
        k.text('XV Commonwealth Games', { x: 149.500, y: 245.200, w: 113, ...small }), k.text('XV Jeux du Commonwealth', { x: 149.500, y: 255.500, w: 114.500, ...small }),
        k.text('AUGUST 18-28 AOÛT 1994', { x: 150, y: 267, w: 115.500, ...small, fill: RED }),
        k.text('TM', { x: 164.500, y: 232, w: 5, ...small, h: 3 }), k.text('TM', { x: 210.500, y: 249, w: 5, ...small, h: 3 }), k.text('TM', { x: 93.500, y: 205, w: 7, ...small, h: 3.600 }),
        k.c(185.800, 187.800, 2.300, 'none', '#333236', 0.500), k.text('C', { x: 185.800, y: 189.200, h: 2.800, font: 'arimo-400', fill: '#333236' }))
    ]
  }
}
