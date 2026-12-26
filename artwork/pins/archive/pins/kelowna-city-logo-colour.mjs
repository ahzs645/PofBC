const WHITE = '#f3f5f9'
const SITE = 'public/identity-recovered/municipalities/kelowna/urban-forest-2024-colour.svg'

export default {
  id: 'kelowna-city-logo-colour',
  title: 'City of Kelowna, the many-coloured ring', place: 'Kelowna', topic: 'towns',
  listings: ['296872238142'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 239], mm: 22, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'Kelowna’s ring of triangles lifts one corner of the pin into an arch.',
  about: [
    'The city’s logo is printed here in full colour under a clear dome. The gold edge rises round the ring, so the badge has the outline of the logo itself.',
    'The ring runs from crimson and orange at the top to lake blue and leaf green at the bottom.'
  ],
  details: [
    { part: 'Ring', label: 'The ring', words: 'Three rounds of triangles overlap like cut glass. The warm colours sit above and the cool ones below.' },
    { part: 'Name', label: 'City of Kelowna', words: 'Two lines in one rounded typeface, the first light and the second bold.' }
  ],
  uses: [SITE],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backing: { pattern: 'brushed' }, backSeen: true,
  cut: 'M0 82H101Q109 82 111 72.200A96 96 0 0 1 300 96V239H0Z',
  draw(k) {
    const s = 2.11, sy = 2.02
    const part = ([x, y, w, h]) => k.reuse(SITE, { crop: [x, y, w, h], x: 15 + (x - 459) * s, y: 20 + (y - 678.600) * sy, w: w * s, h: h * sy })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Ring', part([515.500, 678.600, 67.500, 67.500])),
      k.layer('Name', part([459, 726, 51, 19.500]), part([469, 748, 116, 23.500])),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9))
    ]
  }
}
