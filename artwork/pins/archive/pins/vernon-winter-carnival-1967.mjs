const WHITE = '#e9ecf2'
const BLUE = '#16337f'
const RED = '#b0202f'
const ID = 'vernon-winter-carnival-1967'

export default {
  id: ID,
  title: 'Vernon Winter Carnival 1967',
  place: 'Vernon',
  topic: 'festivals',
  listings: ['296872238161'],
  kind: 'brooch',
  size: [300, 300], mm: 36, sizeFrom: 'ruler', ground: WHITE, when: '1967',
  blurb: 'A big white snowflake in a wedge of midwinter blue.',
  about: [
    'Vernon’s Winter Carnival badge for 1967 hangs one fat snowflake in a wedge of deep blue sky. “Vernon” and “Winter” run down the two sides of the wedge and meet at the point.',
    'Then “Carnival” breaks the calm in jumpy red letters that look cut out with scissors.'
  ],
  details: [
    { part: 'Snowflake', label: 'The snowflake', words: 'Six thick arms with stubby branches, so bold that it reads from across the street.' },
    { part: 'Carnival', label: 'Carnival', words: 'Every red letter has its own height and its own slant.' },
    { part: 'Vernon Winter', label: 'Vernon Winter', words: 'Wide, square capitals follow the edges of the blue wedge.' },
    { part: 'Year', label: '1967', words: 'The year sits at the foot, between two blue stars.' }
  ],
  links: [{ label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } }],
  backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const word = { font: 'michroma-400', fill: BLUE, stroke: BLUE, strokeWidth: 1.900, h: 13 }
    const arm = 'M-8.500 0V-58Q-7 -63.500 0 -64.500Q7 -63.500 8.500 -58V0Z'
    const flake = Array.from({ length: 6 }, (_, i) => k.shift(arm, { x: 146.500, y: 84, turn: 60 * i })).join('')
    const twigs = Array.from({ length: 6 }, (_, i) => k.shift('M-21 -50L0 -35.500L21 -50', { x: 146.500, y: 84, turn: 60 * i })).join('')
    return [
      k.layer('Ground', k.p(k.rect(300, 300), WHITE)),
      k.layer('Sky', k.p('M28.200 86A138.500 138.500 0 0 1 271.800 86L145.500 173Z', BLUE), k.c(150, 150, 138.500, 'none', BLUE, 2.600)),
      k.layer('Snowflake', k.p(flake, WHITE), k.l(twigs, WHITE, 9.500)),
      k.layer('Vernon Winter',
        k.text('VERNON', { x: 74.500, y: 154.500, w: 124, turn: 36.800, ...word }),
        k.text('WINTER', { x: 218, y: 156, w: 126, turn: -34.600, ...word })),
      k.layer('Stars', k.p(k.star(36.500, 163.500, 14, 5.600) + k.star(262.500, 163.500, 14, 5.600), BLUE)),
      k.layer('Carnival', k.p(k.traced(ID, 'carnival'), RED)),
      k.layer('Year', k.text('1967', { ...word, x: 144, y: 274, h: 17, w: 81 }))
    ]
  }
}
