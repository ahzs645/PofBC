import { WORDMARK, wordmark } from './expo-86-tall-ship.mjs'

const WHITE = '#f3f3f1'
const RED = '#a3242d'
const BLUE = '#2f5cba'
const ID = 'expo-86-crossed-flags'

export default {
  id: ID,
  title: 'Canada and Expo 86 crossed flags', place: 'Vancouver', topic: 'expo-pne',
  listings: ['206044858729'],
  kind: 'enamel', enamel: 'hard', metal: 'silver', size: [300, 178], mm: 27, sizeFrom: 'ruler', ground: WHITE, when: '1986',
  cut: 'M0 45L2 42.500L116 8L117.500 2Q121 -1 125.500 1L150 76L174.500 1Q179 -1 182.500 2L184 8L298 42.500L300 45L279 129L275 131.500L254 126V136Q253 161 228 161H179L182.500 175Q180 179 174 177L168 161H132L126 177Q120 179 117.500 175L121 161H72Q47 161 46 136V126L25 131.500L21 129Z',
  blurb: 'The Maple Leaf and the fair’s own flag cross above the Expo 86 name.',
  about: [
    'Crossed flag pins are a friendly way of putting two names together. This one pairs Canada with Expo 86.',
    'The flagpoles run right down over the wordmark and stick out below it, as if the pin had two legs to stand on.'
  ],
  details: [
    { part: 'Canada', label: 'The Canadian flag', words: 'A red maple leaf sits in a silver outline between two red bars.' },
    { part: 'Expo flag', label: 'The Expo flag', words: 'The other flag is white with the fair’s blue 86.' },
    { part: 'Expo 86', label: 'Expo 86', words: 'The full wordmark is lettered in blue on a white plate with rounded corners.' }
  ],
  uses: [WORDMARK],
  links: [{ label: 'Expo 86', to: { view: 'events', event: 'expo-86' } }, { label: 'Expo 86 Corporation identity', to: { view: 'gallery', logos: 'collected-expo-86-corporation' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch', boxes: [{ x: -0.18, y: 0.04, w: 0.3, h: 0.24 }], text: [{ lines: ['T.M. 1986', 'WORLD', 'EXPOSITION'], style: 'raised' }] }, backSeen: true,
  draw(k) {
    const line = [k.metal, 3]
    // The fair's 86 alone, as rings and a stroke, leaning with its flag.
    const eight = (w, fill) => [k.c(212.500, 50, 9.300, 'none', fill, w), k.c(207.500, 70, 14, 'none', fill, w), k.c(243.500, 81, 14.500, 'none', fill, w), k.l('M231.500 72.500L256 52', fill, w)]
    const pole = (d) => [k.l(d, k.struck, 6.4), k.l(d, k.metal, 5)]
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Plate', k.p('M50 121L120 107H180L250 121V136Q249 157 227 157H73Q51 157 50 136Z', WHITE), k.p('M104 105.500L145 95.500V105.500ZM196 105.500L155 95.500V105.500Z', k.struck)),
      k.layer('Expo 86', wordmark(k, { x: 62.500, y: 114.500, w: 180, h: 37.500, fill: BLUE, line: 2.6 })),
      k.layer('Canada', k.p('M4 46.500L118 11.500L147 91L28.500 126.500Z', WHITE, ...line), k.p('M4 46.500L25 40L48.500 120.500L28.500 126.500Z', RED, ...line), k.p('M101 16.500L118 11.500L147 91L126 97Z', RED, ...line),
        k.rot(-15, 73, 69, [k.move(43, 36, k.p(k.leaf, k.metal, k.metal, 9), 0.61), k.move(43, 36, k.p(k.leaf, RED), 0.61)].join(''))),
      k.layer('Expo flag', k.p('M182 11.500L296 46.500L271.500 126.500L153 91Z', WHITE, ...line), eight(16.500, k.metal), k.c(212.500, 50, 9, k.metal), k.c(207.500, 70, 13, k.metal), k.c(243.500, 81, 13, k.metal), eight(9.800, BLUE)),
      k.layer('Poles', pole('M121 4L178.500 174'), pole('M179 4L121.500 174')),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
