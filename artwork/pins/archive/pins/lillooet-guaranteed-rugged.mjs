import { traced } from '../../../../scripts/pins/archive/kit.mjs'

const MAROON = '#7d1a18'
const RED = '#e8333a'
const ID = 'lillooet-guaranteed-rugged'
const SITE = 'public/identity-collected/reconstructions/municipal-lillooet-website-logo.svg'

export default {
  id: ID,
  title: 'Lillooet, Guaranteed Rugged', place: 'Lillooet', topic: 'towns',
  listings: ['267705754280'],
  kind: 'enamel', enamel: 'printed', metal: 'gold', size: [300, 123], mm: 28, sizeFrom: 'usual', ground: MAROON,
  cut: traced(ID, 'cut'),
  blurb: 'A torn red plate with a promise that suits the canyon country round the town.',
  about: ['“Guaranteed Rugged” is Lillooet’s slogan, and the pin plays along. Its edges are nibbled and uneven, like a ticket that has spent a season in a pocket.', 'The name keeps the lower case i of the district’s logo among its capitals.'],
  details: [
    { part: 'Lillooet', label: 'LiLLOOET', words: 'Heavy red capitals fill the plate, with one small dotted i near the start.' },
    { part: 'Slogan', label: 'Guaranteed Rugged', words: 'The slogan is spaced wide between two bright red bars.' }
  ],
  uses: [SITE],
  links: [{ label: 'Lillooet identity', to: { view: 'gallery', logos: 'collected-municipality-lillooet' } }],
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, MAROON)),
      k.layer('Bars', k.p(k.rect(259, 6.500, 0, 18, 12.500), RED), k.p(k.rect(263, 6, 0, 17, 71), RED), k.p(k.rect(263, 6, 0, 19, 99.500), RED)),
      k.layer('Lillooet', k.reuse(SITE, { crop: [0, 38.400, 240, 32.500], x: 17, y: 25, w: 260, h: 41, outline: [RED, 1.600], all: RED, drop: ['#243746'] })),
      k.layer('Slogan', k.text('GUARANTEED RUGGED', { x: 150, y: 95, h: 12.500, w: 264, track: 0.2, font: 'nunito-900', fill: RED }))
    ]
  }
}
