import { pinwheel } from './pne-1982-more-than-a-fair.mjs'

const YELLOW = '#f0c81e'
const INK = '#221c18'
const ORANGE = '#ef7f1c'
const BLUE = '#1f9fdc'
const ID = 'pne-1983-more-fair-than-ever'

export default {
  id: ID,
  title: 'PNE ’83, More Fair than Ever!', place: 'Vancouver', topic: 'expo-pne',
  listings: ['237048540747', '277763545107'], lot: true,
  kind: 'round', size: [300, 300], mm: 63, sizeFrom: 'ruler', ground: YELLOW, when: '1983',
  blurb: 'Four friends laugh under a bunch of balloons on a sunny yellow button.',
  about: [
    'After “More than a Fair” in 1982, the Pacific National Exhibition came back a year later with “More Fair than Ever!”. The 1983 fair ran from August 20 to September 5.',
    'The people are printed like a poster of the day, all strong shadows and flat bright shirts. One rides high on another’s shoulders beneath the balloons.'
  ],
  details: [
    { part: 'Friends', label: 'Four friends', words: 'Faces are left white against black hair, with blue, orange and green for the clothes.' },
    { part: 'Balloons', label: 'The balloons', words: 'Where the yellow and lime balloons overlap, the colour turns deep green.' },
    { part: 'Slogan', label: 'More Fair than Ever!', words: 'The slogan keeps the round slab letters of the year before, in orange.' }
  ],
  links: [], backSeen: true,
  draw(k) {
    const t = (name, fill, ...more) => k.p(k.traced(ID, name), fill, ...more)
    const balloon = (x, y, rx, ry, fill) => k.e(x, y, rx, ry, fill, INK, 0.8)
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), YELLOW)),
      k.layer('Balloons', balloon(199.500, 36, 30, 28, '#f58a2a'), balloon(229, 95.500, 24.500, 24.500, '#bccb2c'), balloon(229.500, 72, 25.500, 27, '#f5b820'), balloon(270, 101, 21.500, 28, BLUE), k.p('M205 86Q213 73.500 228 73.500Q244 74 253 89Q243 99 229 99Q213 98 205 86Z', '#127a2a', INK, 0.8)),
      k.layer('Friends', t('people', INK), t('brown', '#5a2c18'), t('white', '#f3eee4'), t('blue', BLUE), t('orange', ORANGE), t('green', '#12803a'), t('lime', '#bccb2c'), t('yel', YELLOW)),
      k.layer('Slogan', t('slogan', ORANGE)),
      k.layer('PNE 83', k.p(pinwheel(k, { x: 66, y: 58, r: 21, gap: 0.05 }), ORANGE), k.text('PNE’83', { x: 130.500, y: 79, h: 21.500, w: 100, font: 'arimo-700', track: -0.05, fill: INK })),
      k.layer('Dates', k.text('VANCOUVER B.C.', { x: 6.500, y: 170, h: 10.500, w: 110, align: 'left', font: 'rokkitt-500', fill: INK, stroke: INK, strokeWidth: 0.5 }), t('dates', INK))
    ]
  }
}
