const NAVY = '#100f63'
const WHITE = '#f3ece4'
const RED = '#8f2219'
const ID = 'pne-1988-fanfair-enamel'

export default {
  id: ID,
  title: 'PNE Fanfair ’88', place: 'Vancouver', topic: 'expo-pne',
  listings: ['296872243418'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 152], mm: 29, sizeFrom: 'ruler', ground: NAVY, when: '1988', maker: 'Aalco',
  blurb: 'Brush-stroke letters race across a navy cloud with a pinwheel on top.',
  about: [
    'The Pacific National Exhibition called itself Fanfair in 1988, a fair with a fanfare. The word is painted in quick slanted strokes that lean on each other.',
    'The pin’s edge follows the lettering all the way round, bulging out for the 88 and stepping down for “Vancouver, B.C.”.'
  ],
  details: [
    { part: 'Fanfair', label: 'Fanfair ’88', words: 'White strokes stand on a thick gold shadow, with gold inside the loops of the 88.' },
    { part: 'Pinwheel', label: 'The pinwheel', words: 'The fair’s red pinwheel breaks out of the top edge beside the initials.' },
    { part: 'Vancouver', label: 'Vancouver, B.C.', words: 'The city is written in a loose raised script.' }
  ],
  links: [], backing: { pattern: 'pebbled', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['AALCO.'], style: 'raised' }] }, backSeen: true,
  cut: 'M0 131L15 77L14 72L18 62Q19 51 29 46L46 37L80 27L101 23.500Q106 23 106.500 28L107 40L121 33L116 18L122 16L129 19L130 5L144 0H147L149 10L160 13L166 23.500L199 27.500L201 33H219L232 29.500L252 32.500L270 30Q288 31 295 43Q301 56 297.500 66Q301 82 290 97Q274 119 240 122L236 135Q232 146 222 147L47 152Q39 152 38 137L5 136Q0 136 0 131Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Vancouver', t('navy', NAVY)),
      k.layer('Fanfair', t('white', WHITE)),
      k.layer('Pinwheel', t('red', RED)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
