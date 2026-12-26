const [RED, NAVY] = ['#a5121d', '#121a2c']

export default {
  id: 'prince-george-ladies-curling-championship-1983',
  title: 'Canadian Ladies Curling Championship, 1983',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['167878686336'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [248, 300], mm: 25, sizeFrom: 'usual', ground: RED, when: '1983',
  blurb: 'Two brooms cross on a red heart for the national championship in Prince George.',
  about: ['The best women’s curling teams in Canada came to Prince George in 1983, and the pin puts the whole event on a heart.', 'Two old corn brooms cross behind a curling stone. Their handles poke out at the top and their brushes make corners at the bottom, so the heart never quite closes.'],
  details: [
    { part: 'Brooms', label: 'Crossed brooms', words: 'Long gold handles and ribbed corn brushes, each tied with a dark blue band.' },
    { part: 'Stone', label: 'The stone', words: 'It rests in the notch of the heart, handle up.' },
    { part: 'Championship', label: 'The title', words: 'The four words climb up one side of the heart and down the other.' },
    { part: 'Prince George', label: 'The host city', words: 'Gold letters on a blue band that follows the point of the heart.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'waffle', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M125 37Q112 18 85 12.500Q60 10 44 20L31 1Q26 -4 20 4L34 26Q12 42 4 75Q-7 115 17 152L38 183L28 187L9 209L35 236L42 234Q76 276 125 300Q174 276 211 234L218 236L242 209L223 187L212 183L233 152Q255 115 245 75Q238 42 214 26L228 4Q222 -4 217 1L204 20Q188 10 163 12.500Q137 18 125 37Z',
  draw(k) {
    const m = k.metal
    const both = (d) => d + k.shift(d, { sx: -1, x: 249 })
    const word = { font: 'archivo-narrow-400', fill: m, stroke: m, strokeWidth: 1 }
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Heart', k.p('M125 42Q112 24 85 18Q55 16 38 29Q16 46 9 76Q1 112 22 150L62 208Q90 246 125 260Q159 246 187 208L227 150Q248 112 240 76Q233 46 211 29Q194 16 164 18Q138 24 125 42Z', RED), k.p('M58 212Q88 250 125 265Q161 250 191 212L208 231Q172 272 125 295Q77 272 41 231Z', NAVY, m, 3)),
      k.layer('Brooms',
        k.l('M60 48L184 175M189 48L65 175', m, 9), k.p(both('M81 170Q77 162 66 165L49 180L65 199Q78 194 81 170Z'), m, m, 2), k.p(both('M48 181L66 201L58 210L38 187Z'), NAVY, m, 2.600), k.p(both('M37 189L57 211L35 234L11 209Z'), m, m, 2),
        k.l(both('M73 169L69 188M67 170L64 190M61 173L59 187M55 178L55 184M35 195L18 211M39 200L22 215M43 204L26 220M47 209L30 225M51 213L34 229'), k.struck, 1.400)),
      k.layer('Year', k.text('1983', { x: 127, y: 130, h: 30, w: 86, font: 'jost-500', fill: RED, stroke: RED, strokeWidth: 8 }), k.text('1983', { x: 127, y: 130, h: 30, w: 86, font: 'jost-500', fill: m, stroke: m, strokeWidth: 0.4 })),
      k.layer('Stone', k.p('M112 54Q110 42 120 42H134V48H121V54Z', m), k.e(124.5, 67, 28, 17, m), k.p('M99 60Q124 72 150 60Q152 63 151 67Q124 80 98 67Q97 63 99 60Z', RED)),
      k.layer('Championship',
        k.pathText('CANADIAN', { ...word, along: 'M51 164Q20 118 31 68', h: 15, fit: true }), k.pathText('LADIES', { ...word, along: 'M36 60Q56 43 80 42Q93 42 104 48', h: 16, fit: true }),
        k.pathText('CURLING', { ...word, along: 'M144 51Q158 41 178 41Q200 43 214 55', h: 16, fit: true }), k.pathText('CHAMPIONSHIP', { ...word, along: 'M214 60Q228 95 217 126Q210 150 199 167', h: 15, fit: true })),
      k.layer('Prince George', k.pathText('PRINCE', { ...word, along: 'M51 232Q76 264 112 282', h: 14, fit: true }), k.pathText('GEORGE', { ...word, along: 'M135 283Q176 264 203 236', h: 14, fit: true })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
