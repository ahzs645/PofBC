import { ID as LOGO, braid } from './kelowna-regatta-1986.mjs'

const CREAM = '#f4ecd6'
const INK = '#1f1512'
const RED = '#e2512f'
const GOLD = '#d9b12f'
// The letters fade from green to red. Each step is one flat band, on the slope of the word.
const BANDS = [[40, '#1d5a24'], [82, '#6f9a2c'], [87, '#c9c42e'], [91, '#f4cd2c'], [100, '#f3a52c'], [106, '#ec7a2d'], [112, RED]]

export default {
  id: 'kelowna-regatta-1988',
  title: 'Kelowna Regatta 1988, in full colour',
  place: 'Kelowna', topic: 'festivals',
  listings: ['115299367678'],
  kind: 'round', size: [300, 300], mm: 44, sizeFrom: 'ruler', ground: CREAM, when: 'July 21 to 24, 1988',
  blurb: 'The captain’s cap is back, and the Regatta letters have caught the sunset.',
  about: [
    'Two years on, the Kelowna Regatta kept its swooping logo and turned on the colour. The letters go from deep green through yellow to a hot red orange, and the speed lines burn all the way round the cap.',
    'The cap itself is white now, with a gold anchor and a gold braid.'
  ],
  details: [
    { part: 'Regatta', label: 'The Regatta lettering', words: 'Green hills at the top of each letter, sunset at the bottom, and a heavy dark outline to hold it together.' },
    { part: 'Cap', label: 'The captain’s cap', words: 'A white crown and black peak, trimmed with gold.' },
    { part: 'Dates', label: 'July 21 to 24', words: 'The dates keep the same plain bold type and the same place along the bottom.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backSeen: true,
  draw(k) {
    const place = (...marks) => k.move(-1, 0, k.rot(3.5, 150, 110, marks.join('')))
    const t = (name, fill) => k.p(k.traced(LOGO, name), fill)
    const slope = (y, x) => (y - 0.075 * (x - 50)).toFixed(1)
    return [
      k.layer('Ground', k.p(k.rect(300, 300), CREAM)),
      k.layer('Regatta', place(t('ink', INK), `<clipPath id="regatta-letters"><path d="${k.traced(LOGO, 'letters')}"/></clipPath><g clip-path="url(#regatta-letters)">`
        + BANDS.map(([y, fill]) => k.p(`M20 ${slope(y, 20)}L290 ${slope(y, 290)}V170H20Z`, fill)).join('') + '</g>',
        t('ribbons', RED), t('name', '#fbf6e8'))),
      k.layer('Cap', place(t('cap', '#fbf8ee'), t('anchor', '#e6c235'), braid(k, GOLD))),
      k.layer('Dates', k.arcText('JULY 21–24, 1988', { cx: 150, cy: 150, r: 134, inside: true, at: 185, span: 123, h: 19.5, font: 'arimo-700', fill: INK }))
    ]
  }
}
