const BLUE = '#1a5390'
const WHITE = '#e9efdc'
const RED = '#c8261c'

export default {
  id: 'kelowna-scott-tournament-of-hearts-1989',
  title: 'The Scott Tournament of Hearts, Kelowna 1989',
  place: 'Kelowna',
  topic: 'games',
  listings: ['820386997663'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: BLUE, when: '1989',
  blurb: 'Four red hearts, points together, for the women’s national curling championship.',
  about: [
    'The Scott Tournament of Hearts decides the best women’s curling team in Canada, and in 1989 it was played in Kelowna.',
    'Its emblem is four hearts turned in to the centre, so together they look like a lucky clover.'
  ],
  details: [
    { part: 'Hearts', label: 'The hearts', words: 'Four fat red hearts leave a clean white cross between them.' },
    { part: 'Tournament', label: 'The tournament’s name', words: 'It runs nearly three quarters of the way round in serif capitals.' },
    { part: 'Kelowna 1989', label: 'Kelowna 1989', words: 'The host and year fill what is left of the ring, turned to read from the foot.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backing: { pattern: 'hammered', fitting: 'bare-post' }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const g = k.metal
    const heart = 'M0 0Q-1.500 3 -5 3.500L-54 9C-74 11 -90 -3 -88 -21C-86 -36 -68 -44 -52 -38C-56 -58 -44 -78 -24 -78C-6 -78 3 -66 2.500 -52Z'
    const word = { cx: 150, cy: 150, font: 'libre-baskerville-700', fill: g, stroke: g, strokeWidth: 1.2 }
    return [
      k.layer('Ground', k.p(this.cut, BLUE)),
      k.layer('Field', k.c(150, 150, 116, WHITE, g, 5)),
      k.layer('Hearts', [[141.500, 133, 0], [164, 137, 90], [160, 160, 180], [137, 155, 270]].map(([x, y, turn]) => k.p(k.shift(heart, { x, y, turn }), RED, g, 4.400)).join('')),
      k.layer('Tournament',
        k.arcText('THE SCOTT', { ...word, r: 123.5, h: 21, span: 74, at: -43 }), k.arcText('TOURNAMENT', { ...word, r: 123.5, h: 21, span: 82, at: 40 }), k.arcText('OF', { ...word, r: 123.5, h: 21, span: 14, at: 93 }), k.arcText('HEARTS', { ...word, r: 123.5, h: 21, span: 62, at: 136 })),
      k.layer('Kelowna 1989', k.arcText('KELOWNA', { ...word, r: 142, h: 17, span: 47, at: 242, inside: true }), k.arcText('1989', { ...word, r: 142, h: 17, span: 25, at: 200, inside: true }), [[270.500], [177]].map(([a]) => k.c(150 + 134 * Math.sin(a * Math.PI / 180), 150 - 134 * Math.cos(a * Math.PI / 180), 3.400, g)).join('')),
      k.layer('Rim', k.p(this.cut, 'none', g, 8))
    ]
  }
}
