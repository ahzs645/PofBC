const RED = '#a8373c'
const YELLOW = '#e2d355'
const ROCK = '#7b7143'
const DARK = '#2c2219'
const WATER = '#1f5150'

export default {
  id: 'scenic-fraser-canyon',
  title: 'Scenic Fraser Canyon', place: 'Fraser Canyon',
  topic: 'towns',
  listings: ['366723862402'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [278, 300], mm: 28, sizeFrom: 'usual', ground: RED,
  blurb: 'Steep walls, a wedge of yellow sky and the Fraser River spilling out toward you.',
  about: ['The Fraser River has cut a deep, narrow canyon through the mountains, and this pin puts you right in the bottom of it, looking up.', 'The scene will not stay in its frame. The river pours out through the red ring at both sides, and the peaks climb above it into a second yellow sky.'],
  details: [
    { part: 'Sky', label: 'Yellow sky', words: 'The light comes down between the walls in one sharp wedge.' },
    { part: 'Canyon', label: 'Canyon walls', words: 'Olive rock and black shadow face each other across the gap.' },
    { part: 'River', label: 'The river', words: 'Gold ripples run down the dark green water as it widens and breaks through the border.' },
    { part: 'Lettering', label: 'Scenic Fraser Canyon', words: 'Raised roman capitals follow the ring, with “B.C. Canada” underneath.' }
  ],
  links: [],
  backing: { pattern: 'lettered', repeat: 'MADE IN TAIWAN' }, backSeen: true,
  cut: 'M30 5Q30 0 35 0H243Q248 0 248 5V74.700A139 139 0 1 1 30 74.700Z',
  draw(k) {
    const M = k.metal
    const clip = (id, r, s) => `<clipPath id="${id}"><path d="${k.ellipse(139, 161, r, r)}"/></clipPath><g clip-path="url(#${id})">${s}</g>`
    const set = { font: 'cinzel-700', fill: M, stroke: M, strokeWidth: 0.9 }
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Peaks', k.p('M41 10H239V90H41Z', YELLOW, M, 2), k.p('M38 66L46 48L52 40L55 22L58.500 17L61 25L68 31L75 32L79 38L88 38V80H38ZM240 70L236 54L228 38L222 31L218 18L213 28L208 33L204 40L198 42V80H240Z', ROCK, M, 2.6)),
      k.layer('Ring', k.c(139, 161, 134.500, RED, M, 4)),
      k.layer('Canyon', clip('ring', 134, k.p('M44 185L4 204L24 225L66 206ZM234 180L272 202L266 226L230 206Z', ROCK, M, 3)), k.c(139, 161, 97.500, ROCK, M, 3.4),
        clip('in', 96, k.p(k.traced('scenic-fraser-canyon', 'dark'), DARK, M, 2.2) + k.l('M66 98L76 90L84 82M80 104Q92 112 104 108L112 102M94 96L106 92L112 86M100 134L118 128L134 140M60 152Q72 158 82 154L88 168M90 176L96 170L108 174L120 164L132 168M176 108L184 96L186 84M196 104L204 92M184 150L190 144L206 140L214 148L226 134M172 168L180 172L184 160M196 172L208 176L222 164', M, 2.2))),
      k.layer('Sky', k.p('M100 71Q139 54 184 75L178 86L168 98L157 108L149 122L146 134L139 128L130 116L125 104L115 102L108 84Z', YELLOW, M, 3)),
      k.layer('River', clip('flow', 134, k.p('M20 226L62 206L62 196L80 190L100 184L114 178L126 173L141 170L144 158Q152 152 157 160L158 171L172 176L192 184L212 192L234 206L272 226L246 246L208 226Q139 292 71 229L34 248Z', WATER, M, 3)),
        k.l('M103 181Q94 188 82 192Q72 198 72 208Q70 216 63 224M112 189Q114 196 100 200Q108 208 108 214Q106 222 100 224M156 188Q150 198 158 206Q168 212 169 222M166 184Q174 196 192 200Q202 206 206 216Q216 218 228 218', M, 3)),
      k.layer('Lower ring', k.p('M71 229Q139 292 208 226L242 243Q196 295 139 295.500Q80 295 36 244Z', RED, M, 3)),
      k.layer('Lettering',
        k.arcText('SCENIC  FRASER  CANYON', { cx: 139, cy: 161, r: 107, h: 18, at: -1, span: 192, ...set }),
        k.arcText('B.C. CANADA', { cx: 139, cy: 161, r: 125, h: 17, at: 179, span: 83, inside: true, ...set })),
      k.layer('Rim', k.p(this.cut, 'none', M, 8))
    ]
  }
}
