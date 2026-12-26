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
      k.layer('Bars', k.p(k.rect(267, 6, 0, 11, 11), RED), k.p(k.rect(269, 5.500, 0, 9, 70), RED), k.p(k.rect(271, 5.500, 0, 11, 99.500), RED)),
      k.layer('Lillooet', k.reuse(SITE, { crop: [0, 38.400, 240, 32.500], x: 9, y: 22.500, w: 270, h: 43, all: RED, drop: ['#243746'] })),
      k.layer('Slogan', k.text('GUARANTEED RUGGED', { x: 146, y: 94.500, h: 13, w: 270, track: 0.2, font: 'nunito-900', fill: RED }))
    ]
  }
}
