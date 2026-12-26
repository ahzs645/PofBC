const RED = '#a92a2a'
const NAVY = '#16205f'
const PURPLE = '#43207a'
const INK = '#17161a'

export default {
  id: 'victoria-1994-memorial-arena',
  title: 'Memorial Arena, official venue of the 1994 Games',
  place: 'Victoria',
  topic: 'games',
  listings: ['296872249427'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 270], mm: 27, sizeFrom: 'ruler', ground: '#d6aa51', when: '1994', maker: 'Spectrum',
  blurb: 'A gymnast does a handstand over the name of Victoria’s Memorial Arena.',
  about: [
    'The Memorial Arena was an official venue of the XV Commonwealth Games in Victoria, and gymnastics is the sport on its pin.',
    'It is laid out like a poster: the Games along the top, the building along the bottom and two pictures between them.'
  ],
  details: [
    { part: 'Gymnast', label: 'The handstand', words: 'A gold figure balances head down on a block, with two streamers blowing past in the corner.' },
    { part: 'Games mark', label: 'Official venue', words: 'The V ribbon is left bare in gold, cut out of a square of blue and red. “Venue” is in quick brush writing.' },
    { part: 'Arena', label: 'City of Victoria Memorial Arena', words: 'Slim raised capitals cross a deep blue panel.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch', text: [{ lines: ['TM VCGS', 'SPECTRUM', '(604)682-6151'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M18 0H282Q300 0 300 18V252Q300 270 282 270H18Q0 270 0 252V18Q0 0 18 0Z',
  draw(k) {
    const g = k.metal
    const line = (d, width = 2.200) => k.l(d, g, width)
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('XV Commonwealth Games', k.p('M20 6H280Q294 6 294 20V40H6V20Q6 6 20 6Z', RED), k.text('XV Commonwealth Games', { x: 152, y: 32, h: 13, w: 261, font: 'archivo-narrow-400', fill: g, stroke: g, strokeWidth: 0.700 })),
      k.layer('Games mark',
        k.p('M25 45H100C86 60 77 77 69 100C64 113 61 125 61 137H25Z', NAVY),
        k.p('M27 76H41L64 103L59 113ZM51 76H63L70 89L64.500 97.500Z', g),
        k.p('M64.500 137C67 113 84 76 115 48.500V57C92 77 75 107 68.500 137Z', RED), k.p('M74 137C80 113 95 89 115 73V137Z', RED),
        line('M77.500 137C77 131 79 125 81.500 121C84 126 84 132 82 137', 1.800),
        k.text('OFFICIAL', { x: 68.500, y: 151, h: 10.500, w: 88, font: 'libre-franklin-800', fill: INK, stroke: INK, strokeWidth: 0.600 }),
        k.text('Venue', { x: 67, y: 171, h: 18, w: 68, font: 'kaushan-script-400', fill: INK, stroke: INK, strokeWidth: 0.800, turn: -4 })),
      k.layer('Gymnast',
        k.p(k.rect(145, 136, 9, 133.500, 43.500), INK), k.p(k.rect(135, 125, 5, 138.500, 49), PURPLE, g, 2.400),
        k.p('M140 73C148 67 150 58 160 57C167 57 169 62 174 58V63C168 67 164 63 159 65C152 67 149 74 140 77ZM140 88C147 85 149 74 158 72C166 71 168 76 174 72V78C167 81 164 77 158 79C151 82 149 89 140 93Z', g),
        k.p('M200 57L205.500 58C208 70 208 80 209 88C210 78 211 68 213 57L219 58C219 72 218 84 216.500 95C214 105 215 113 216 119C221 125 226 130 227 137V152H223.500L219 134Q218 130 214 130H202Q198 130 197 134L193.500 152H189.500V137C190 130 195 125 199 119C201 112 201 104 199.500 95C199 82 199 70 200 57Z', g),
        k.c(208, 141.500, 6.500, g), line('M170 174V157.500Q170 154.500 173 154.500H194V158M223 158V154.500H242Q245 154.500 245 157.500V174')),
      k.layer('Arena', k.p('M6 182H294V250Q294 264 280 264H20Q6 264 6 250Z', NAVY),
        k.text('CITY OF VICTORIA', { x: 150, y: 217.500, h: 18, w: 262, font: 'arimo-400', fill: g, stroke: g, strokeWidth: 0.900 }), k.text('MEMORIAL ARENA', { x: 150, y: 250, h: 18, w: 268, font: 'arimo-400', fill: g, stroke: g, strokeWidth: 0.900 })),
      k.layer('Rim', k.p(this.cut, 'none', g, 9))
    ]
  }
}
