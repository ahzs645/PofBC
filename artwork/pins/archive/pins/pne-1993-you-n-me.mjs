import { pinwheel } from './pne-1982-more-than-a-fair.mjs'

const RED = '#f23a2c'
const INK = '#141213'
const WHITE = '#f6f3ee'
const ID = 'pne-1993-you-n-me'

export default {
  id: ID,
  title: 'The PNE is you ’n’ me', place: 'Vancouver', topic: 'expo-pne',
  listings: ['227655062424'],
  kind: 'square', size: [206, 300], mm: 45, sizeFrom: 'usual', ground: WHITE, when: '1993',
  blurb: 'Everything at the fair scratched in white on black, from the coaster to the prize cow.',
  about: [
    'The 1993 Pacific National Exhibition ran from August 21 to September 6 with a friendly slogan: “The PNE is you ’n’ me”.',
    'The black panel is crowded with quick white drawings. Look for the roller coaster, a galloping horse, a cow with a first-prize ribbon, an ice cream cone, playing cards and a pair of ostriches.'
  ],
  details: [
    { part: 'Fair drawings', label: 'The whole fair', words: 'Rides, animals, food and faces are packed in like scratches on a blackboard, with squiggles filling every gap.' },
    { part: 'Slogan', label: 'The slogan', words: 'It starts along the top in three kinds of type, then turns the corner and runs down the side.' },
    { part: 'PNE', label: 'Pacific National Exhibition', words: 'The fair’s full name and red pinwheel sit on a white band.' }
  ],
  links: [], backSeen: true,
  cut: 'M26 0H180Q206 0 206 26V274Q206 300 180 300H26Q0 300 0 274V26Q0 0 26 0Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    return [
      k.layer('Ground', k.p(k.rect(216, 262, 0, -5, -8), RED), k.p(k.rect(216, 60, 0, -5, 253), WHITE)),
      k.layer('Fair drawings', k.p(k.rect(161, 202, 0, -5, 51), INK), t('art', WHITE)),
      k.layer('Slogan', k.text('The', { x: 9, y: 38, h: 19.500, w: 44, align: 'left', font: 'tinos-400', fill: INK }), k.l('M9 42.300H52', INK, 1.100), t('pne', INK), k.text('is', { x: 171, y: 44, h: 22, w: 23, align: 'left', font: 'tinos-400i', fill: INK }), t('you-n-me', WHITE)),
      k.layer('PNE', k.p(pinwheel(k, { x: 26, y: 265, r: 9.600, gap: 0.05 }), RED), k.text('Pacific National Exhibition', { x: 108.500, y: 274.500, h: 9.200, w: 152, font: 'arimo-700', track: -0.04, fill: INK, stroke: INK, strokeWidth: 0.3 }),
        k.text('VANCOUVER, B.C., CANADA', { x: 102, y: 284, h: 4.600, w: 166, track: 1.1, font: 'jost-500', fill: INK }))
    ]
  }
}
