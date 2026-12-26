import { pinwheel } from './pne-1982-more-than-a-fair.mjs'

const WHITE = '#f4f2ee'
const ORANGE = '#f0a41c'
const BLUE = '#26337e'
const RED = '#dd3f3a'
const PALE = '#f7d9d0'
const ID = 'pne-1980-fun-for-all'

export default {
  id: ID,
  title: 'PNE ’80, Fun for All', place: 'Vancouver', topic: 'expo-pne',
  listings: ['134820146216', '277763545107'], lot: true,
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: WHITE, when: '1980',
  blurb: 'A lightning-bolt slogan bursts out of its rings on the 1980 fair’s button.',
  about: [
    'The Pacific National Exhibition ran from August 16 to September 1 in 1980, and its button promised “Fun for All”.',
    'The slogan is drawn like a sign over a midway ride. Its F stretches down into a lightning bolt and the last L pushes right through the edge of the orange.'
  ],
  details: [
    { part: 'Slogan', label: 'Fun for All', words: 'Red script letters with a pale edge stand on a deep blue shadow, underlined by a long bolt.' },
    { part: 'PNE 80', label: 'PNE ’80 and the pinwheel', words: 'The fair’s pinwheel spins beside its initials, cut from the same red and set on the same blue shadow.' },
    { part: 'Dates', label: 'August 16 to September 1', words: 'Dates and city run between two sets of fine blue rings.' }
  ],
  links: [], backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const rings = (...at) => at.map(([r, w]) => k.c(150, 150, r, 'none', BLUE, w)).join('')
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), WHITE)),
      k.layer('Rings', k.c(150, 150, 126, ORANGE), rings([131.700, 1.300], [129, 1], [126.700, 0.900]), k.c(146.8, 148, 86.6, 'none', WHITE, 6), [[89, 0.9], [86.6, 1], [84.1, 1]].map(([r, w]) => k.c(146.8, 148, r, 'none', BLUE, w))),
      k.layer('Dates', t('dates', BLUE)),
      k.layer('PNE 80', t('mark-blue', BLUE), t('mark-pale', PALE), k.p(pinwheel(k, { x: 110.300, y: 96.700, r: 29, gap: 0.03 }), RED), k.text('PNE’80', { x: 172.300, y: 118.300, h: 19.300, w: 88, font: 'arimo-700', fill: RED })),
      k.layer('Slogan', t('slogan-blue', BLUE), t('slogan-pale', PALE), t('slogan-red', RED))
    ]
  }
}
