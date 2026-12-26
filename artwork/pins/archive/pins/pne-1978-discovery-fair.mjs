const YELLOW = '#e2dc62'
const WHITE = '#f3efe8'
const INK = '#17162a'
const NAVY = '#141a48'
const RED = '#d9242f'
const ID = 'pne-1978-discovery-fair'

export default {
  id: ID,
  title: 'PNE ’78, Discovery Fair', place: 'Vancouver', topic: 'expo-pne',
  listings: ['134820148743'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: YELLOW, when: '1978',
  blurb: 'A clown and a sailor share a tall ship in a salute to Captain Cook.',
  about: [
    'In 1978 the Pacific National Exhibition saluted Captain Cook, two hundred years after his ships reached this coast. The fair called itself the Discovery Fair and ran from August 19 to September 4.',
    'The ship has a clown at the bow and a sailor at the stern, scanning the horizon under one hand. Neither seems to be steering.'
  ],
  details: [
    { part: 'Clown and sailor', label: 'Clown and sailor', words: 'The clown waves in a striped cone hat with a pompom. The sailor shades his eyes and smiles at the view.' },
    { part: 'Discovery Fair', label: '‘Discovery’ Fair PNE ’78', words: 'The name swings over the ship in red letters with soft, swelling serifs.' },
    { part: 'Sea', label: 'The sea', words: 'Navy waves curl under the hull, each with a white line along its back.' },
    { part: 'Salute', label: 'A salute to Captain Cook', words: 'Three small lines give the theme and the dates.' }
  ],
  links: [], backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const line = (words, x, y, w) => k.text(words, { x, y, w, h: 8.400, align: 'left', font: 'questrial-400', fill: INK, stroke: INK, strokeWidth: 0.35 })
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), YELLOW), k.c(150, 150, 139.500, WHITE)),
      k.layer('Ring', k.c(150, 150, 134.600, 'none', INK, 1)),
      k.layer('Sea', t('sea', NAVY)),
      k.layer('Clown and sailor', t('red', RED), t('lines', INK)),
      k.layer('Discovery Fair', t('name', RED)),
      k.layer('Salute', line('A SALUTE TO', 106.5, 73, 76), line('CAPTAIN COOK', 88, 84, 87), line('AUG 19–SEPT 4', 84, 95, 87))
    ]
  }
}
