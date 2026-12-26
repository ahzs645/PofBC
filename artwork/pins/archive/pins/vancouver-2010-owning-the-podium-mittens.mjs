const YELLOW = '#e9b91d'
const PALE = '#f3dc8a'
const WHITE = '#eef0e8'
const RED = '#c5281a'
const GREEN = '#1c6b4b'
const INK = '#1f1814'

export default {
  id: 'vancouver-2010-owning-the-podium-mittens',
  title: 'Owning the Podium, the red mittens',
  place: 'Vancouver',
  topic: 'games',
  listings: ['128262824084'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: WHITE, when: '2010',
  blurb: 'The red mittens of the 2010 Winter Games, crossed at the wrists like a heart.',
  about: [
    'Red mittens with a white maple leaf on the palm were everywhere in Vancouver in the winter of 2010. Here a pair of them makes a heart in the middle of a gold pin.',
    '“Owning the Podium” is a nod to Own the Podium, the program that set out to win more medals for Canada at its home Games.'
  ],
  details: [
    { part: 'Mittens', label: 'The mittens', words: 'One shows the leaf and the other the rings, with ribbed cuffs folded together at the bottom.' },
    { part: 'Owning the Podium', label: 'Owning the Podium', words: 'Green brush capitals bounce along the top edge.' },
    { part: 'Vancouver 2010', label: 'Vancouver 2010', words: 'Rounded black letters curve along the bottom like handwriting on a card.' }
  ],
  links: [{ label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M150 0A150 150 0 0 1 150 300A150 150 0 0 1 150 0Z',
  draw(k) {
    const ring = (x, y) => k.c(x, y, 5.300, 'none', '#f0b9ae', 1.300)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Sun', k.p('M-2 -2H302V72H-2Z', PALE), k.p('M-2 -2H302V54H-2Z', YELLOW), k.p('M-2 222H302V302H-2Z', PALE), k.p('M-2 240H302V302H-2Z', YELLOW)),
      k.layer('Mittens', k.p(k.traced(this.id, 'mittens'), RED), k.p('M171 117H202V149H171Z', RED), k.p(k.shift(k.leaf, { x: 173.500, y: 120, sx: 0.260, sy: 0.265 }), WHITE),
        k.l('M108 162Q128 172 146 194M130 178L142 158M137 184L149 164M143 191L156 171M150 196L166 178M158 192L172 176M122 172L132 152', '#93190f', 1.700),
        ring(101, 145), ring(110, 137), ring(119, 129), ring(109, 145.500), ring(118, 137.500), k.l('M94 137L110 123', '#f0b9ae', 1.300)),
      k.layer('Owning the Podium', k.arcText('OWNING THE PODIUM', { cx: 150, cy: 150, r: 108, h: 19, span: 164, at: 2, font: 'boogaloo-400', fill: GREEN, stroke: GREEN, strokeWidth: 1 })),
      k.layer('Vancouver 2010', k.arcText('Vancouver 2010', { cx: 150, cy: 150, r: 132, h: 23, span: 126, at: 179, inside: true, font: 'varela-round-400', fill: INK, stroke: INK, strokeWidth: 1.800 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 11))
    ]
  }
}
