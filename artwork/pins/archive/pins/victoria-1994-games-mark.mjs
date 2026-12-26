const RED = '#a3202b'
const NAVY = '#2b3146'
const INK = '#1a1b20'

/**
 * The ribbons of the 1994 Games mark, in this pin's own units. `rise` lengthens the short arm and
 * `to` moves each path to where another pin wears the mark.
 */
export function ribbons(k, { rise = 0, to = (d) => d, navy = NAVY, red = RED, line = 2.6 } = {}) {
  const [a, b] = [0.68 * rise, 0.6 * rise]
  const at = (d, fill) => k.p(to(d), fill, k.metal, line)
  // The gold between the stripes belongs to the ribbon too.
  const gold = (d) => k.p(to(d), k.metal, k.metal, line)
  // The outer edges and square ends run into the rim, with no ground between.
  const edge = (d) => k.l(to(d), k.metal, 16)
  return [
    k.l(to(`M${66 - a} ${134 - rise}L${38 - a} ${94 - rise}H${86 - b}`), k.metal, 17) + gold(`M${38 - a} ${94 - rise}H${89 - b}L103 119L84 160Z`) + at(`M${38 - a} ${94 - rise}H${60 - a}L92 144L84 160Z`, navy) + at(`M${69 - b} ${94 - rise}H${89 - b}L103 119L95 138Z`, red),
    edge('M118 86Q150 46 190 13L229 51L200 76') + gold('M190 13L229 51C186 84 146 126 122 164C106 186 95 206 91 232L93 241C84 235 78 224 78 208C78 186 82 172 92 146C108 108 146 56 190 13Z') + at('M190 13L206 28C160 66 118 114 101 156C91 180 85 196 83 214C82 224 86 233 93 241C84 235 78 224 78 208C78 186 82 172 92 146C108 108 146 56 190 13Z', navy)
      + at('M214 35L229 51C186 84 146 126 122 164C106 186 95 206 91 232C83 218 85 196 96 178C120 132 164 78 214 35Z', red),
    gold('M104 189L101 242C119 229 125 190 117 170Z') + at('M104 189C111 205 111 226 101 242C119 229 119 205 109 184Z', navy) + at('M113 176C118 188 119 199 115 214C123 199 123 184 117 170Z', red)
  ]
}

export default {
  id: 'victoria-1994-games-mark',
  title: 'Victoria 94',
  place: 'Victoria',
  topic: 'games',
  listings: ['960092971634'], lot: true,
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [240, 298], mm: 22, sizeFrom: 'usual', ground: '#d6aa51', when: '1994',
  blurb: 'The Commonwealth Games ribbon, cut out to its own shape in gold.',
  about: [
    'Two striped ribbons cross to make a V for Victoria, the mark of the XV Commonwealth Games in 1994.',
    'This is the simplest pin of a boxed set given by the Times-Colonist, Victoria’s newspaper. The mark stands alone, cut out round its edge, on a small gold base.'
  ],
  details: [
    { part: 'Long ribbon', label: 'The long ribbon', words: 'Navy and red stripes sweep up to the right and stop in a clean square end.' },
    { part: 'Short ribbon', label: 'The short ribbon', words: 'The shorter arm passes behind and comes out again as a small loop at the foot.' },
    { part: 'Victoria 94', label: 'Victoria 94', words: 'The city and the year are in black on the polished base.' }
  ],
  links: [
    { label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M26 83Q20 83 24 89L74 160C71 185 68 208 69 226Q69 236 60 236H11Q6 236 6 241L0 290Q0 296 5 296L183 298Q188 298 188 293L191 244Q191 239 186 239H142Q130 239 128 225C126 200 131 176 129 163C158 126 194 88 238 55Q242 51 238 47L200 2Q196 -2 192 2C162 28 136 60 116 92Q109 98 105 92Q101 85 96 85Z',
  draw(k) {
    const [short, long, loop] = ribbons(k)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Short ribbon', short, loop), k.layer('Long ribbon', long),
      k.layer('Victoria 94',
        k.text('Victoria 94', { x: 97, y: 280, h: 28, w: 160, font: 'arimo-700', fill: INK, stroke: INK, strokeWidth: 0.6 }),
        k.c(123, 246, 8.4, 'none', INK, 1.8) + k.text('R', { x: 123.4, y: 250.6, h: 9.4, font: 'arimo-700', fill: INK })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
