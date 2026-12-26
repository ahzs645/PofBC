const LILAC = '#c9b8e6'
const WINE = '#a4204d'
const ID = 'okanagan-dramafest-1990'

export default {
  id: ID,
  title: 'Okanagan Dramafest 1990',
  place: 'Okanagan', topic: 'festivals',
  listings: ['296872243411'],
  kind: 'round', size: [300, 300], mm: 55, sizeFrom: 'ruler', ground: LILAC, when: '1990',
  blurb: 'A drama festival badge with arms, legs and a face of its own.',
  about: [
    'The Okanagan Dramafest ran from February 20 to 24, 1990, and its emblem has stepped out to take a bow. The round festival seal has grown gloved hands, big shoes and a pair of anxious eyes.',
    'Inside the seal are the two masks of the theatre, one weeping and one laughing.'
  ],
  details: [
    { part: 'Figure', label: 'The performer', words: 'White gloves held wide and soft shoes turned out: it is the pose of someone waiting for applause.' },
    { part: 'Masks', label: 'Tragedy and comedy', words: 'The masks overlap, tied with ribbons that curl out over the ring.' },
    { part: 'Seal', label: 'The festival seal', words: 'The name runs over the top and the dates along the bottom.' }
  ],
  links: [], backing: {}, backSeen: true,
  draw(k) {
    const [cx, cy] = [151.7, 157.5]
    const type = { cx, cy, font: 'tinos-700', fill: WINE, stroke: WINE, strokeWidth: 0.35 }
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), LILAC)),
      k.layer('Figure', k.p(k.traced(ID, 'figure'), WINE), k.l('M264 158Q270 172 272.500 181Q272 192 264.500 203', WINE, 1.300)),
      k.layer('Seal', k.c(cx, cy, 69.9, LILAC, WINE, 1.900), k.c(cx, cy, 54, 'none', WINE, 1.600),
        k.arcText('OKANAGAN', { ...type, r: 57.6, h: 9, at: -51, span: 83 }), k.arcText('DRAMAFEST', { ...type, r: 57.6, h: 9, at: 48, span: 88 }),
        k.arcText('FEB. 20 - 24 ’90', { ...type, r: 65.8, h: 9, at: 180, span: 106, inside: true })),
      k.layer('Masks', k.p(k.traced(ID, 'masks'), WINE))
    ]
  }
}
