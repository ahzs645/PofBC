const ID = 'revelstoke-enchanted-forest'
const CREAM = '#f3eedc'
const INK = { yellow: '#ecd832', sky: '#2f86c0', green: '#2f7046', orange: '#cb4a12', navy: '#1b3478' }

export default {
  id: ID,
  title: 'The Enchanted Forest', place: 'Revelstoke', topic: 'towns',
  listings: ['298535394443'],
  kind: 'round', size: [300, 300], mm: 76, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'A pumpkin house, a wishing well and a castle from the woods west of Revelstoke.',
  about: [
    'The Enchanted Forest stands among the big trees on the highway west of Revelstoke, with storybook houses and figures along its paths.',
    'Its button packs in as much of the place as it can: a fairy, a castle, a wishing well, a cabin in the woods, a house made from a pumpkin and a turtle setting off across the bottom.'
  ],
  details: [
    { part: 'Pumpkin', label: 'Pumpkin house and well', words: 'The pumpkin has a door, windows and a leafy roof. The wishing well next to it carries its own yellow sign.' },
    { part: 'Castle', label: 'The castle', words: 'A white castle with a pointed blue and yellow tower, tucked behind an old split tree trunk.' },
    { part: 'Fairy', label: 'The fairy', words: 'A fairy in a blue dress spreads orange and yellow butterfly wings over the name.' },
    { part: 'Turtle', label: 'The turtle', words: 'A turtle walks along the foot of the button, where a few stepping stones lead the way.' }
  ],
  links: [{ label: 'Revelstoke identity', to: { view: 'gallery', logos: 'collected-municipality-revelstoke' } }],
  backing: { fitting: 'spring-wire' }, backSeen: true,
  draw(k) {
    const part = (name, ...inks) => k.layer(name, inks.map((ink) => k.p(k.traced(ID, `${name} ${ink}`), INK[ink])))
    return [
      k.layer('Ground', k.p(k.rect(330, 330, 0, -15, -15), CREAM)),
      part('Trees', 'yellow', 'sky', 'green', 'orange', 'navy'),
      part('Castle', 'yellow', 'sky', 'green', 'orange', 'navy'),
      part('Pumpkin', 'yellow', 'sky', 'orange', 'green', 'navy'),
      part('Turtle', 'yellow', 'green', 'orange', 'navy'),
      part('Fairy', 'yellow', 'orange', 'sky', 'navy'),
      part('Name', 'navy')
    ]
  }
}
