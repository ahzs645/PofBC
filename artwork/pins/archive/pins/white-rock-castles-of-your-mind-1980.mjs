const GOLD = '#e0a63a'
const INK = '#2b2633'
const ID = 'white-rock-castles-of-your-mind-1980'

export default {
  id: ID,
  title: 'Castles of Your Mind',
  place: 'White Rock',
  topic: 'festivals',
  listings: ['195177639732'],
  kind: 'round',
  size: [300, 300], mm: 51, sizeFrom: 'ruler', ground: GOLD, when: 'August 10, 1980',
  blurb: 'A sandcastle grows out of a pair of eyes on a sand-gold button.',
  about: [
    'White Rock is known for its sandcastles, and this button puts one inside somebody’s head. The battlements are the eyebrows, the towers rise from the forehead and a pennant flies off the top.',
    'It is drawn in black pen on sand gold for a single day at the beach, August 10, 1980.'
  ],
  details: [
    { part: 'Face', label: 'Eyes and castle', words: 'Two wide eyes look out from under the walls. One is far bigger than the other, and dots of the pen stand in for sand.' },
    { part: 'Title', label: 'Castles of Your Mind', words: 'Swelling, flared capitals curve over the top inside a black ring.' },
    { part: 'Place and date', label: 'White Rock, August 10, 1980', words: 'The date and place follow the curve of the chin.' }
  ],
  links: [{ label: 'White Rock identity', to: { view: 'gallery', logos: 'collected-municipality-white-rock' } }],
  backSeen: true,
  draw(k) {
    const t = (name) => k.p(k.traced(ID, name), INK, INK, 0.300)
    return [
      k.layer('Ground', k.p(k.rect(300, 300), GOLD)),
      k.layer('Ring', k.c(149, 150, 129, 'none', INK, 4)),
      k.layer('Face', t('face')),
      k.layer('Title', t('title')),
      k.layer('Place and date', t('words'))
    ]
  }
}
