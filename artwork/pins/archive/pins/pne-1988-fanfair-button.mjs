import { pinwheel } from './pne-1982-more-than-a-fair.mjs'

const VIOLET = '#4442ae'
const WHITE = '#f6f6fb'
const PINK = '#f0727f'
const INK = '#1f1b26'
const SILVER = '#cfcab6'
const ID = 'pne-1988-fanfair-button'

// The pinwheels blown out of the horns: middle, size and a little turn each.
const SWARM = [
  [153, 145, 7, 5], [163, 139, 5, -10], [158, 157, 5, 12], [174, 149, 8.500, 0], [183, 128, 9, 14], [200, 121, 9.500, 6], [198, 143, 9, -4], [219, 111, 9, 10],
  [218, 134, 13, 4], [240, 102, 11, -6], [243, 131, 12, 9], [228, 153, 9, 3], [254, 153, 13.500, 0], [268, 88, 13, 12], [271, 134, 12.500, 6], [294, 145, 15, 8],
  [289, 112, 23, 2], [284, 74, 12, -8], [211, 174, 8.500, 4], [234, 173, 13.500, 6], [196, 186, 8.500, -2], [177, 196, 9, 10], [221, 195, 13.500, 5], [244, 193, 9.500, 0],
  [277, 188, 24, -8], [159, 205, 5.500, 8], [150, 213, 8, 2], [167, 213, 5.500, -6], [184, 213, 9, 12], [202, 205, 9.500, 4], [158, 231, 8.500, 0], [174, 230, 9, 6],
  [199, 225, 9, 10], [221, 222, 9.500, 3], [246, 217, 14, 5], [268, 222, 8.500, -4], [291, 170, 10, 6]
]

export default {
  id: ID,
  title: 'PNE Fanfair ’88, horns and pinwheels', place: 'Vancouver', topic: 'expo-pne',
  listings: ['375652818331'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'ruler', ground: VIOLET, when: '1988',
  blurb: 'Two silver horns blow a storm of pink pinwheels across the button.',
  about: [
    'For its 1988 Fanfair, the Pacific National Exhibition put the fanfare in the picture. Two long horns point into the crowd and out comes the fair’s own pinwheel, dozens of times over.',
    'The fair ran from August 20 to September 5.'
  ],
  details: [
    { part: 'Pinwheels', label: 'A blast of pinwheels', words: 'They start as specks at the mouths of the horns and grow as they fly towards the rim.' },
    { part: 'Horns', label: 'The horns', words: 'Two flared trumpets are cut in black and silver like a woodblock print.' },
    { part: 'Fanfair', label: 'PNE Fanfair ’88', words: 'The brushed letters are the same ones used on the fair’s enamel pin that year.' }
  ],
  links: [], backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), VIOLET)),
      k.layer('Pinwheels', k.p(SWARM.map(([x, y, r, turn]) => pinwheel(k, { x, y, r, turn, gap: 0.07, sharp: true })).join(''), PINK)),
      k.layer('Horns', t('horns-ink', INK), t('horns', SILVER)),
      k.layer('Fanfair', k.p(pinwheel(k, { x: 107, y: 44, r: 18.500, gap: 0, sharp: true }), PINK, INK, 0.7), t('words', WHITE))
    ]
  }
}
