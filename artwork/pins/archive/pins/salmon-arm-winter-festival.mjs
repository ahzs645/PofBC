const BLUE = '#8ec4e2'
const PALE = '#a9d4ea'
const BROWN = '#6a3a22'
const ID = 'salmon-arm-winter-festival'

export default {
  id: ID,
  title: 'Salmon Arm Winter Festival',
  place: 'Salmon Arm', topic: 'festivals',
  listings: ['114627930842'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: BLUE,
  blurb: 'A salmon dressed for the cold, in a drooping toque and a long scarf.',
  about: [
    'Salmon Arm’s Winter Festival put its own fish on a button and made sure it was warm. The salmon wears a toque with a bobble and a fringed scarf that hangs down past its tail.',
    'Everything is brown ink on sky blue paper, clouded like frost on a window.'
  ],
  details: [
    { part: 'Salmon', label: 'The salmon', words: 'It balances on its tail with its fins out, looking rather pleased with the outfit.' },
    { part: 'Snowflakes', label: 'Snowflakes', words: 'A small flake on each side parts the town’s name from the festival’s.' },
    { part: 'Lettering', label: 'Salmon Arm Winter Festival', words: 'The letters have small flared ends and ride round the edge in upper and lower case.' }
  ],
  links: [{ label: 'Salmon Arm identity', to: { view: 'gallery', logos: 'collected-municipality-salmon-arm' } }],
  backing: {}, backSeen: true,
  draw(k) {
    const flake = (x, y) => k.move(x, y, k.repeat(6, (i) => k.rot(60 * i, 0, 0, k.l('M0 0V-10M-4 -9.500L0 -6L4 -9.500', BROWN, 1.700))))
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), BLUE)),
      k.layer('Frost', k.p('M20 80Q60 20 130 8Q210 6 262 62Q230 48 200 52Q150 30 110 52Q60 60 20 80Z M30 150Q60 120 88 150Q96 190 70 214Q40 210 30 150ZM214 150Q250 140 268 170Q260 214 220 232Q190 226 206 196Q200 170 214 150Z', PALE)),
      k.layer('Snowflakes', flake(28, 124), flake(254.500, 123.500)),
      k.layer('Salmon', k.p(k.traced(ID, 'fish'), BROWN)),
      k.layer('Lettering', k.p(k.traced(ID, 'letters'), BROWN))
    ]
  }
}
