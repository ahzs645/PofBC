const ID = 'vancouver-gastown-steam-clock'
const BLUE = '#1470e2'
const WHITE = '#f7f0dd'

export default {
  id: ID,
  title: 'Gastown Steam Clock', place: 'Vancouver', topic: 'towns',
  listings: ['195292777409'],
  kind: 'round', size: [300, 300], mm: 51, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'Vancouver’s whistling street clock in white on bright blue.',
  about: [
    'The Gastown Steam Clock stands on a corner in Vancouver’s oldest neighbourhood, where visitors wait for it to whistle the time.',
    'This souvenir button draws the clock from its spire to the grille at its foot. The name swells across the middle as if seen through a lens, and the city runs down the side one letter at a time.'
  ],
  details: [
    { part: 'Clock', label: 'The clock', words: 'Four small finials and a spire crown the clock faces, with arches, panels and a louvred base below.' },
    { part: 'Sign', label: 'Gastown Steam Clock', words: 'Three lines of slab letters bulge across the tower like a shop sign.' },
    { part: 'City', label: 'Vancouver B.C.', words: 'Heavy capitals are stacked from top to bottom, with B.C. hung beside them.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: { fitting: 'safety-pin' }, backSeen: true,
  draw(k) {
    const show = (name) => k.p(k.traced(ID, name), WHITE)
    return [
      k.layer('Ground', k.p(k.rect(330, 330, 0, -15, -15), BLUE)),
      k.layer('Clock', show('tower top'), show('tower foot'), k.c(133.200, 249.300, 3.300, 'none', WHITE, 0.7), k.text('R', { x: 133.300, y: 251, h: 3.400, font: 'arimo-700', fill: WHITE })),
      k.layer('Sign', show('sign')),
      k.layer('City', show('city'))
    ]
  }
}
