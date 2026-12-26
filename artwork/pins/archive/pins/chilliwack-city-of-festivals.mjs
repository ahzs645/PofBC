const NAVY = '#1d2963'
const SILVER = '#d5dbd9'
const SKY = '#a9bfd0'
const TEAL = '#24685f'
const BAR = '#6f7d74'
const VIOLET = '#6a63b5'

export default {
  id: 'chilliwack-city-of-festivals',
  title: 'Chilliwack, City of Festivals',
  place: 'Chilliwack',
  topic: 'festivals',
  listings: ['295117213188'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [283, 300], mm: 25, sizeFrom: 'usual', ground: SILVER,
  blurb: 'A heart, a mountain and a handful of confetti for the City of Festivals.',
  about: ['More than one Chilliwack pin wears a heart. Here it stands behind a mountain and a big city name, over the slogan “City of Festivals”.', 'The face is shiny foil that throws back the light, with confetti flying in the top of the heart.'],
  details: [
    { part: 'Heart', label: 'The heart', words: 'The dark heart shows above the mountain and again at the point below.' },
    { part: 'Mountain', label: 'The mountain', words: 'Two peaks overlap, with bright bands and rows of short violet strokes across the slope.' },
    { part: 'Name', label: 'Chilliwack', words: 'The first and last letters are tall enough to hold the province’s line between them.' },
    { part: 'Slogan', label: 'City of Festivals', words: 'The slogan is in loose handwriting along the foot.' }
  ],
  links: [{ label: 'Chilliwack identity', to: { view: 'gallery', logos: 'collected-municipality-chilliwack' } }, { label: 'Chilliwack’s green heart', to: { view: 'pins', pin: 'chilliwack-green-heart' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M147 30C160 12 184 0 208 0C250 0 282 32 282 72C282 98 272 118 264 134Q273 137 271 145L264 168L273 211Q272 217 262 218V246Q258 264 240 265H164Q158 268 156 274L143 298Q140 302 137 298L122 270Q118 266 110 266H40Q22 262 20 246V220L6 206Q0 192 0 172Q2 148 17 132C6 112 0 94 0 72C0 32 32 0 74 0C104 0 132 12 147 30Z',
  draw(k) {
    const confetti = [[206, 20, 6], [227, 29, 7], [180, 35, 4.5], [193, 39, 4], [211, 38, 4], [244, 37, 5], [174, 48, 3.5], [189, 51, 4], [217, 51, 5.5], [247, 52, 5.5], [201, 57, 4.5], [230, 57, 3.5], [213, 63, 3], [196, 70, 4], [216, 12, 3.5], [181, 20, 3]]
      .map(([x, y, r], i) => i % 4 === 1 ? k.c(x, y, r, SILVER) : k.p(k.star(x, y, r * 1.25, r * (i % 3 ? 0.7 : 0.9), i % 3 ? 4 : 3, i * 37), SILVER))
    const strokes = 'M98 79L106 82M108 83L118 86M116 78L124 81M124 74L134 79M126 84L136 88M112 88L120 92M146 85L156 87M158 88L166 90M168 91L180 96M146 92L156 96M160 98L172 103M134 101L144 107M150 108L156 116'
    const heart = 'M147 40C160 20 184 9 207 9C246 9 273 37 273 73C273 100 260 124 247 140H33C20 122 9 98 9 73C9 37 36 9 75 9C104 9 132 20 147 40Z'
    return [
      k.layer('Ground', k.p(this.cut, SILVER)),
      k.layer('Heart', k.p(heart, NAVY, k.metal, 2.5), k.p('M92 213H192L166 250L141 290L118 250Z', NAVY, k.metal, 2.5), confetti),
      k.layer('Mountain', k.p('M160 38L242 138H60L141 72Q151 62 150 38Z', SKY, k.metal, 3), k.p('M37 137L122 52L141 74L156 88L204 138H37Z', SKY), k.l('M37 137L122 52L141 74', k.metal, 3),
        k.l('M152 40Q155 62 140 73', SILVER, 5), k.l('M158 62L132 92L92 131M134 95Q152 98 147 114L132 131', SILVER, 7.5), k.l(strokes, VIOLET, 5), k.l('M37 137.500H242', k.metal, 3)),
      k.layer('Name', k.text('C', { x: 25, y: 210, h: 70, w: 36, font: 'tinos-700', fill: TEAL, stroke: k.metal, strokeWidth: 2.4 }), k.text('K', { x: 254, y: 209, h: 68, w: 30, font: 'tinos-700', fill: TEAL, stroke: k.metal, strokeWidth: 2.4 }),
        k.text('HILLIWAC', { x: 141, y: 185, h: 44, w: 198, font: 'tinos-700', fill: TEAL, stroke: k.metal, strokeWidth: 2.4 }),
        k.p(k.rect(197, 21, 6, 42, 188.5), BAR, k.metal, 2), k.text('BRITISH COLUMBIA, CANADA', { x: 141, y: 205, h: 12, w: 184, font: 'arimo-700', fill: SILVER })),
      k.layer('Slogan', k.text('City of Festivals', { x: 143, y: 243, h: 25, w: 210, font: 'yellowtail-400', fill: TEAL, stroke: SILVER, strokeWidth: 4 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
