const SITE = 'public/identity-collected/forest-renewal-bc/forest-renewal-bc-2000-colour-source-vector.svg'

export default {
  id: 'forest-renewal-bc',
  title: 'Forest Renewal BC',
  place: 'British Columbia',
  topic: 'public',
  listings: ['116064398231'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 196], mm: 25, sizeFrom: 'ruler', ground: '#d6aa51', maker: 'Team Sales',
  blurb: 'Five bands of colour sweep up the edge of a gold plate, like a hillside.',
  about: [
    'Forest Renewal BC was the provincial agency set up to put money from the forests back into the forests. Its mark is a landscape made of five stripes.',
    'On the pin the stripes are enamel channels in a gold plate. They run flat under the word FOREST, then climb together to the corner.'
  ],
  details: [
    { part: 'Bands', label: 'The rising bands', words: 'Sunlight yellow is on top, then green for the trees, two blues for water and a dark brown for the soil.' },
    { part: 'Forest', label: 'Forest', words: 'The first word is in deep green, standing on the yellow band.' },
    { part: 'Renewal BC', label: 'Renewal BC', words: 'The rest of the name sits under the soil in black, in the same broad capitals.' }
  ],
  links: [{ label: 'BC Forest Service identity', to: { view: 'gallery', logos: 'collected-sub-bc-forest-service' } }],
  uses: [SITE],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['TEAM SALES'], style: 'raised' }] }, backSeen: true,
  cut: 'M4 0H296Q300 0 300 4V192Q300 196 296 196H4Q0 196 0 192V4Q0 0 4 0Z',
  draw(k) {
    const inks = { '#ffd90f': '#f2b033', '#70ff00': '#7ba52b', '#3dfff0': '#9cc7c9', '#0091ff': '#1b678f', '#39150c': '#4d1b14', '#000000': '#17130f', '#008726': '#0b6a3b' }
    const s = 279 / 140
    const part = (top, bottom, ...drop) => k.reuse(SITE, { crop: [237.588, top, 140, bottom - top], x: 11, y: 17 + (top - 503.568) * 1.881, w: 140 * s, h: (bottom - top) * 1.881, drop, colours: inks })
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Bands', part(503.568, 574, '#008726')),
      k.layer('Forest', part(528, 547, '#70ff00', '#3dfff0', '#0091ff', '#39150c')),
      k.layer('Renewal BC', part(574, 590.8)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
