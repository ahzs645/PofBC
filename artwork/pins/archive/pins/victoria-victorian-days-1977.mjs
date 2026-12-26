const NAVY = '#35346a'
const CREAM = '#eef0e8'
const ID = 'victoria-victorian-days-1977'

export default {
  id: ID,
  title: 'Victorian Days 1977',
  place: 'Victoria',
  topic: 'festivals',
  listings: ['287717086456'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: NAVY, when: '1977', maker: 'P.J. Novelty, Victoria, B.C.',
  blurb: 'A top hat, curly letters and a penny-farthing, all in one piece.',
  about: [
    'For Victorian Days in 1977 the whole festival became one drawing. A top hat with a heart cut out of it sits on the V, and the s of “Days” curls down to become the handlebars of a penny-farthing.',
    'It is printed in a single pale ink on deep violet blue, and the maker signed it around the bottom edge.'
  ],
  details: [
    { part: 'Hat', label: 'The top hat', words: 'The hat leans back on the first letter and has a heart where the band would be.' },
    { part: 'Name', label: 'Victorian Days', words: 'Fat letters with curled ends, in the 1970s idea of an 1870s poster.' },
    { part: 'Bicycle', label: 'The penny-farthing', words: 'The last letter runs into the handlebars, so the name seems to be riding the bicycle.' },
    { part: 'Year', label: '1977', words: 'The year stands on its own beside the big wheel.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backSeen: true,
  draw(k) {
    const t = (name) => k.p(k.traced(ID, name), CREAM)
    return [
      k.layer('Ground', k.p(k.rect(300, 300), NAVY)),
      k.layer('Hat', t('hat')),
      k.layer('Name', t('name')),
      k.layer('Bicycle', t('cycle'), k.e(178.300, 220, 36.800, 53, 'none', CREAM, 5.200), k.e(115.500, 254.500, 17.300, 21.500, 'none', CREAM, 5.200)),
      k.layer('Year', k.text('1977', { x: 239.500, y: 164, h: 15, w: 49, font: 'libre-baskerville-700', fill: CREAM, turn: 1.5 })),
      k.layer('Maker', k.arcText('P.J. Novelty, Victoria, B.C.', { cx: 150, cy: 150, r: 146, h: 4.500, span: 42, at: 180, inside: true, font: 'arimo-700', fill: CREAM }))
    ]
  }
}
