import { BADGE, badge } from './bc-parks-flag.mjs'
const PIN = 'bc-parks-75-many-happy-returns'
const INK = '#16110f'
const WHITE = '#f4f3ee'
const CREAM = '#dfcdb9'
const LOGO = '#1f2378'

export default {
  id: PIN,
  title: 'BC Parks 75th birthday, Many Happy Returns',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['298535369553'],
  kind: 'round', size: [300, 300], mm: 70, sizeFrom: 'ruler', ground: WHITE, maker: 'Creative Incentives Ltd., Burnaby',
  blurb: 'A big shy moose and a small blue bird wish the parks many happy returns.',
  about: ['This is the largest of the 75th birthday pins, a button wide enough to give the moose all the room its antlers need.', 'The letters of “Birthday” tumble down between the antlers in rainbow colours, and a small bird on the moose’s shoulder looks up at them.'],
  details: [
    { part: 'Moose', label: 'The moose', words: 'Loose brush strokes, hands behind the back, and a nose that takes up half the face.' },
    { part: 'Birthday', label: '75th birthday', words: 'Each letter runs from pink through purple and blue to green.' },
    { part: 'Bird', label: 'The bird', words: 'A small blue bird with an orange beak keeps the moose company.' },
    { part: 'Greeting', label: 'Many happy returns', words: 'The wish to B.C. Parks climbs up the right-hand edge.' }
  ],
  uses: [BADGE],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  edgeText: { text: 'Creative Incentives Ltd. Burnaby B.C. 604-299-7485', at: 180, cap: 1.05 }, backing: {}, backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(PIN, name), fill)
    // Middle, foot, height, width and lean of each letter, and where in the colours it starts.
    const letters = [['B', 65, 69, 28, 23, -3, 2], ['I', 83, 69, 28, 8, -2, 1], ['R', 99, 75.5, 28, 24, 11, 0], ['T', 123, 99, 31, 31, 0, 2], ['H', 153, 94.5, 31, 25, -13, 2], ['D', 175, 74, 28, 25, -10, 0], ['A', 197, 57.5, 29, 25, -9, 0], ['Y', 211, 53.5, 28, 25, 6, 0]]
    const colours = ['#b3235f', '#a02466', '#862571', '#68237a', '#4a217e', '#352380', '#262c82', '#1e3a82', '#1c4c74', '#1c5e5c', '#1f6e48', '#2a7a40']
    const rainbow = letters.map(([letter, x, y, h, w, turn, start], i) => {
      const id = `bday-${i}`
      const shape = k.text(letter, { x, y, h, w, font: 'archivo-narrow-700', fill: '#000000' }).replace(/ fill="[^"]*"/g, '')
      const bands = colours.slice(start)
      const tall = h / bands.length
      return `<clipPath id="${id}">${shape}</clipPath>` +
        k.rot(turn, x, y, `<g clip-path="url(#${id})">${bands.map((fill, n) => k.p(k.rect(40, tall + 1.4, 0, x - 20, y - h + n * tall - (n ? 0.4 : 1)), fill)).join('')}</g>`)
    })
    return [
      k.layer('Ground', k.p(k.rect(300, 300), WHITE)),
      k.layer('Birthday', k.text('7', { x: 122, y: 42.5, h: 33, w: 33, font: 'archivo-black-400', fill: '#b92c1c' }), k.text('5', { x: 156, y: 42.5, h: 33, w: 35, font: 'archivo-black-400', fill: '#b92c1c' }), k.text('TH', { x: 179, y: 20.5, h: 6.5, w: 14, font: 'arimo-400', fill: '#a8402f' }), ...rainbow),
      k.layer('Shirt', k.p('M100 192L130 172L132 205L150 208L160 200H204L210 210L192 220L188 240L192 283H102L112 215L90 208L82 206Z', '#e3e3e8')),
      k.layer('Bird', k.p('M68 164L86 176L86 152Q95 140 105 143L98 152L95 168L90 182Z', '#6f7bad'), t('bird', '#6f7bad'), k.p('M95 168Q100 160 112 158L116 163L108 169L98 171Z', '#d9822b')),
      k.layer('Moose',
        k.p('M33 88L46 91L46 66L58 77L72 83L95 68L82 90L92 93L111 86L98 104L112 113L135 116L105 121L84 142L62 152L45 148L40 130L42 108Z', CREAM), k.p('M175 77L198 79L193 60L216 65L222 41L230 64L249 62L247 100L252 120L235 126L200 112L168 116L190 95Z', CREAM),
        k.p('M131 128Q132 116 146 107Q160 104 168 118L168 134Q200 124 218 140Q232 160 222 184Q210 200 185 202Q160 200 152 192Q150 205 138 207Q128 204 131 170Z', '#96452a'), k.p('M145 162Q148 144 178 142Q204 146 206 168Q200 192 172 194Q148 190 145 162Z', '#b56a4c'), t('brown', '#96452a'), k.p('M147 165Q152 148 176 147Q198 150 200 167Q194 184 172 187Q150 184 147 165Z', '#b56a4c'),
        k.p('M82 222L96 213L104 225L98 240L84 234Z', '#96452a'), k.p('M192 224L206 216L214 226L206 238L194 244Z', '#96452a'),
        k.e(147, 128, 7, 11, WHITE), k.e(160, 124, 6.5, 10.5, WHITE),
        t('black', INK), k.e(188, 187, 3.4, 5, 'none', INK, 2), k.e(199, 185, 3.4, 5, 'none', INK, 2)),
      k.layer('Badge', ...badge(k, { x: 126.5, y: 222, w: 50, h: 54, ink: LOGO, paper: '#eeeef0' })),
      k.layer('Greeting', k.arcText('MANY HAPPY RETURNS TO B.C. PARKS', { cx: 148, cy: 135, r: 142, h: 9.8, at: 108.5, inside: true, span: 86, font: 'arimo-400', fill: INK }))
    ]
  }
}
