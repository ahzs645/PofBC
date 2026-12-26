const BROWN = '#a56f49'
const GREEN = '#1d6b49'
const CREAM = '#f3e39a'
const WHITE = '#f5efe8'
const NAVY = '#24306e'

export default {
  id: 'bc-parks-moose-and-dogwoods',
  title: 'BC Parks moose among the dogwoods',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['116058615432'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [300, 208], mm: 25, sizeFrom: 'ruler', ground: BROWN,
  blurb: 'Some days the parks’ moose just lies down in the flowers.',
  about: ['The parks’ moose is flat on its back in a meadow, hooves in the air. All round it are dogwoods, the flower of British Columbia.', 'There is no sky or grass. The ground is bare brass, and everything on it is a small patch of colour.'],
  details: [
    { part: 'Moose', label: 'The moose', words: 'Head to the left, white shirt, knees up and feet crossed over nothing at all.' },
    { part: 'Dogwoods', label: 'The dogwoods', words: 'Four-petalled cream flowers, with a stem of small white bells on the right.' },
    { part: 'Trees', label: 'The trees', words: 'Three green firs stand far behind the moose.' },
    { part: 'Name', label: 'BC Parks', words: 'Blue letters, set wide apart, follow the lower edge.' }
  ],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 104A150 104 0 0 1 300 104A150 104 0 0 1 0 104Z',
  draw(k) {
    const dark = k.struck
    const fur = (d) => k.p(d, BROWN, dark, 2.4)
    const flower = (x, y, r, turn) => k.rot(turn, x, y, [0, 90, 180, 270].map((a) => k.rot(a, x, y, k.p(k.shift('M-2 -1L-7 -9Q-8 -13 -4 -13L-1 -12L0 -10L1 -12L5 -13Q8 -12 7 -8L2 -1Z', { x, y, scale: r / 13 }), CREAM))).join('') + k.c(x, y, r * 0.2, dark))
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Trees', k.p('M139 10L160 29L159 34L170 44L168 52L157 62L152 68L150 48L143 41L145 28Z', GREEN), k.p('M163 5L176 20L174 24L183 36L186 50L176 54L168 40L158 28L163 22Z', GREEN), k.p('M184 9L200 23L198 27L209 43L190 46L184 32L187 22Z', GREEN)),
      k.layer('Moose',
        fur('M35 44Q38 38 48 41Q47 28 55 28Q60 30 59 42Q64 35 70 38Q71 46 66 52Q74 45 78 51Q78 60 73 66L70 80Q60 90 48 87Q38 82 42 66Q41 54 35 44Z'), fur('M103 7Q112 1 121 6Q124 14 134 19Q144 26 141 36Q134 46 122 50Q113 55 110 50Q114 43 113 38Q104 36 108 31Q114 26 112 21Q102 21 105 17Q112 15 110 11Z'),
        k.p('M76 88L81 71L88 83L83 89Z', WHITE), k.p('M84 96L98 94L100 103L88 107Z', WHITE), fur('M61 113Q66 90 72 72L77 90Q74 100 82 98L84 109Q72 114 61 113Z'),
        k.p('M128 113Q150 95 151 73Q162 65 167 58Q178 54 180 58Q166 75 163 100L165 121L150 124Z', WHITE, dark, 1.8), k.l('M144 111Q150 118 160 120', dark, 2.4),
        fur('M88 72Q87 56 98 51L105 56Q110 62 108 73Q104 82 94 80Z'), k.c(97, 68, 4, 'none', dark, 2), k.c(105, 63, 4, 'none', dark, 2), k.l('M95 50Q97 56 100 50M94 80Q102 76 108 79', dark, 2),
        k.g('rotate(-18 126 84)', k.e(126, 84, 25, 23, BROWN, dark, 2.6)), k.c(127, 90, 5, 'none', dark, 2.4), k.c(137, 82, 5, 'none', dark, 2.4),
        fur('M200 54L217 57L222 67L202 63Z'), fur('M203 64Q215 72 236 71L232 83L202 80Z'), fur('M196 47Q203 48 199 62Q196 95 185 110Q172 120 167 114Q162 95 172 76Q180 62 189 54Z'),
        fur('M217 40Q218 26 224 24L225 45L231 26Q238 24 236 35L226 68L215 58Z'), fur('M237 85Q242 62 252 44Q258 41 256 56L263 45Q270 42 267 50Q254 72 249 92Q240 95 236 90Z')),
      k.layer('Dogwoods', flower(31, 90, 12, 10), flower(47, 108, 13, 0), flower(96, 123, 14, 8), flower(122, 128, 10, -8), flower(53, 149, 13, 5), flower(198, 110, 12, 12), flower(219, 104, 12, 0),
        k.p('M18 102L26 108L27 104L32 118L30 128L23 130L21 117Z', GREEN), k.p('M32 139L40 135L43 147Z', GREEN), k.p('M259 126L268 126L265 137Z', GREEN), k.p('M266 96L273 95L272 104L266 101Z', GREEN),
        ...[[269, 79, 5, 7], [261, 84, 3, 5], [260, 96, 5, 4], [269, 91, 3.6, 3], [261, 105, 3, 4], [254, 114, 3.4, 8], [263, 119, 4.4, 4]].map(([x, y, a, b]) => k.e(x, y, a, b, WHITE))),
      k.layer('Name', k.pathText('BC Parks', { along: 'M66 181Q110 198 155 197Q215 192 270 149', h: 20, fit: true, font: 'arimo-700', fill: NAVY, stroke: NAVY, strokeWidth: 0.9 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
