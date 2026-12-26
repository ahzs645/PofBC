import { ring } from './victoria-1994-boxing-orca-button.mjs'

const RED = '#d5383f'
const CREAM = '#f4e9d3'
const BLUE = '#25307c'
const INK = '#1c1b1f'

export default {
  id: 'victoria-1994-cycling-orca-button',
  title: 'Klee Wyck the cyclist, Victoria 94',
  place: 'Victoria',
  topic: 'games',
  listings: ['267366295597'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: RED, when: '1994',
  blurb: 'A killer whale on a racing bike, pedalling with its tail.',
  about: [
    'Klee Wyck was the mascot of the XV Commonwealth Games in Victoria, and it tried its fins at more than one sport. On this button it is a racing cyclist, sitting up on the handlebars with its mouth wide open.',
    'It belongs with the button of the same whale boxing: the same red edge, blue ring and block of words.'
  ],
  details: [
    { part: 'Klee Wyck', label: 'Klee Wyck', words: 'Two flippers hold the drop handlebars, and the tail does the work of two feet.' },
    { part: 'Medal ribbon', label: 'The medal ribbon', words: 'Red and blue stripes hang round the whale’s neck, the colours of the Games.' },
    { part: 'Words', label: 'Victoria 94', words: 'The city and year are in heavy condensed letters, with the Games in English and French below.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backSeen: true,
  draw(k) {
    const at = (name) => k.traced('victoria-1994-cycling-orca-button', name)
    const small = { font: 'arimo-400', h: 5.400, fill: '#333236' }
    return [
      ...ring(k, { cream: CREAM, red: RED, blue: BLUE, r: 139, line: 3.800 }),
      k.layer('Klee Wyck', k.p('M109 67.500L132 64.500C134 72 131 80 124 86L112 83Z', '#fbf6ea'), k.p(at('pink'), '#e35bab'), k.p(at('ink'), INK),
        k.l('M122 230.500L144 227.500M168 225.500L195 222.500', INK, 1.100)),
      k.layer('Medal ribbon', k.p('M152.500 44L158 45.500C158 66 151 84 142 96L138.500 95C147 80 153 63 152.500 44Z', RED), k.p('M145 40L150 41.500C151 62 146 80 138.500 95L136 94C143 78 146 60 145 40Z', BLUE)),
      k.layer('Words',
        k.text('Victoria 94', { x: 148, y: 255, h: 14.500, w: 92, font: 'archivo-narrow-700', fill: INK, stroke: INK, strokeWidth: 1.200 }),
        k.text('XV Commonwealth Games', { x: 148, y: 264.500, w: 91, ...small }), k.text('XV Jeux du Commonwealth', { x: 147.500, y: 272, w: 92, ...small }),
        k.text('TM', { x: 197, y: 257, w: 4.500, ...small, h: 2.400 }), k.text('TM', { x: 106.500, y: 231.500, w: 5.500, ...small, h: 2.600 }),
        k.c(178, 218, 2.300, 'none', '#333236', 0.500), k.text('C', { x: 178, y: 219.400, h: 2.800, font: 'arimo-400', fill: '#333236' }))
    ]
  }
}
