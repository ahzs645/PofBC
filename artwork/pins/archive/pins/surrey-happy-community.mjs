const ID = 'surrey-happy-community'
const CREAM = '#efe6d0'
const BLACK = '#191613'
const GREY = '#a8a294'

export default {
  id: ID,
  title: 'Surrey, the Happy Community', place: 'Surrey', topic: 'towns',
  listings: ['335479817662'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: CREAM,
  blurb: 'A beaver in a dinner jacket tips a top hat to the visitor.',
  about: [
    'Surrey introduced itself as “The Happy Community”, and it sent a beaver to do the greeting.',
    'The beaver is dressed for the occasion in a black jacket and bow tie, with a broad smile and one paw holding out a silk top hat. The slogan curls over the top in brush script and the name rolls around the bottom in very heavy capitals.'
  ],
  details: [
    { part: 'Beaver', label: 'The beaver', words: 'Long lashes, two front teeth and a crosshatched tail, with a jacket to match the hat.' },
    { part: 'Slogan', label: 'The Happy Community', words: 'The slogan is lettered by hand and spaced out along the curve.' },
    { part: 'Surrey', label: 'Surrey, B.C.', words: 'The name takes up most of the lower half in fat black letters.' }
  ],
  links: [{ label: 'Surrey identity', to: { view: 'gallery', logos: 'collected-municipality-surrey' } }],
  backing: { fitting: 'spring-wire' }, backSeen: true, edgeText: { text: 'Made in Canada' },
  draw(k) {
    const show = (name, fill = BLACK) => k.p(k.traced(ID, name), fill)
    return [
      k.layer('Ground', k.p(k.rect(330, 330, 0, -15, -15), CREAM)),
      k.layer('Disc', k.c(145.500, 151, 67.500, GREY)),
      k.layer('Beaver', show('beaver', CREAM), show('beaver lines')),
      k.layer('Slogan', show('script')),
      k.layer('Surrey', show('surrey'))
    ]
  }
}
