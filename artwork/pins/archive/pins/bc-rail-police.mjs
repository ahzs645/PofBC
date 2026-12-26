const GREEN = '#0c3b2a'
const YELLOW = '#f0ae1c'
const WHITE = '#f3f3ee'
const SITE = 'public/identity-collected/bc-railway-company/bcr-dogwood-dark-lettering.svg'

export default {
  id: 'bc-rail-police',
  title: 'BC Rail Police', place: 'British Columbia',
  topic: 'transit',
  listings: ['820388925322'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 180], mm: 25, sizeFrom: 'usual', ground: GREEN,
  blurb: 'The railway’s own police, with a dogwood on a yellow disc between the words.',
  about: [
    'BC Rail had its own police, and this half-round badge in dark green and gold carried their name.',
    'At its heart is the dogwood on a yellow disc, the mark the line wore as the British Columbia Railway.'
  ],
  details: [
    { part: 'Dogwood', label: 'The dogwood', words: 'White petals on a yellow disc, the railway’s old emblem made small.' },
    { part: 'BC Rail', label: 'BC RAIL', words: 'The name arches over the flower in fine raised capitals.' },
    { part: 'Police', label: 'POLICE', words: 'Wide, light letters run nearly the full width of the badge.' }
  ],
  uses: [SITE],
  links: [{ label: 'BC Rail identity', to: { view: 'gallery', logos: 'collected-bc-railway-company' } }, { label: 'BC Rail Police patch', to: { view: 'patches', patch: 'BCR-police-arch' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 178V176A150 176 0 0 1 300 176V178Q300 180 298 180H2Q0 180 0 178Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, GREEN)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 11)),
      k.layer('BC Rail', k.arcText('BC RAIL', { cx: 150, cy: 153, r: 100, h: 31, at: 0, span: 117, font: 'questrial-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.2 })),
      k.layer('Dogwood', k.c(150, 91, 31.5, YELLOW, k.metal, 3.5),
        k.reuse(SITE, { crop: [11.9, 11.9, 356, 356], x: 122, y: 63, w: 56, h: 56, colours: { '#005631': k.struck, '#15251d': k.struck, '#f8bf00': YELLOW, '#ffffff': WHITE } }), k.c(150, 91, 4, k.metal)),
      k.layer('Police', k.text('POLICE', { x: 151, y: 162, h: 41, w: 246, font: 'questrial-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.2 }))
    ]
  }
}
