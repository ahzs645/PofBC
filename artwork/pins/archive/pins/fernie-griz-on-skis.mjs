const CHARCOAL = '#57504c'
const PALE = '#ead9ce'
const WHITE = '#f6f5fa'
const YELLOW = '#e6cd1b'
const LEAF = '#b5a32a'
const NAVY = '#29295c'
const STEEL = '#8b97a0'
const ID = 'fernie-griz-on-skis'

export default {
  id: ID,
  title: 'Griz on skis', place: 'Fernie',
  topic: 'towns',
  listings: ['377350886035'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 286], mm: 28, sizeFrom: 'ruler', ground: CHARCOAL,
  blurb: 'Griz grins out from under his cap with a yellow ski in each fist.',
  about: ['Griz is the wild man of Fernie Alpine Resort, and here he is all teeth, big feet and floppy cap.', 'The skis stand taller than he does. The gaps between them and his legs go right through the metal, so he looks ready to step off the gold name bar.'],
  details: [
    { part: 'Face', label: 'The grin', words: 'The cap comes down so low that the whole face is a nose and a row of white teeth.' },
    { part: 'Skis', label: 'Yellow skis', words: 'Two long skis lean out at angles and give the pin its jagged outline.' },
    { part: 'Name', label: 'Fernie Alpine Resort', words: 'Thin navy capitals on a bar of bare gold.' }
  ],
  links: [{ label: 'Fernie identity', to: { view: 'gallery', logos: 'collected-municipality-fernie' } }],
  backing: { pattern: 'stippled' }, backSeen: true,
  cut: 'M5 8Q14 -3 27 1Q32 3 30 10Q24 40 27 63L36 93L48 90Q58 88 63 95L63 66Q52 60 52 50Q48 34 60 19Q80 3 112 2Q142 2 160 12Q164 3 180 2Q194 2 203 8Q207 18 198 27L216 34L229 38L232 50L245 38L262 30Q270 32 269 42Q266 54 250 62L222 77V82L240 82Q262 90 270 114Q273 140 257 157L242 166L239 186L249 203L271 182L266 174Q272 168 279 171L291 171Q293 184 286 194L277 203L272 213Q262 216 258 212L268 225Q285 226 292 231Q297 234 297 240L300 276Q300 286 290 286H38Q28 286 27 276V232Q28 222 40 221L86 221Q70 190 60 174Q40 140 19 82Q2 40 0 26Q0 16 5 8Z',
  openings: ['M92 176L105 197L118 219H101L83 185Z', 'M142 188Q149 184 156 190Q154 197 148 196Q142 194 142 188Z', 'M200 187L223 211L201 214Z'],
  draw(k) {
    const M = k.metal
    const t = (name) => k.traced(ID, name)
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Body', k.p(t('grey'), CHARCOAL), k.p(t('pale'), PALE)),
      k.layer('Pole', k.p('M236 52L254 39Q258 33 264 35Q267 42 262 48L240 58Z', STEEL, M, 2.6), k.c(259, 42.500, 3.4, STEEL, M, 2.4)),
      k.layer('Skis', k.p(t('yellow'), YELLOW), k.p('M64 178L69 180L96 220H88Z', YELLOW), k.p('M161 20Q170 8 184 7Q196 7 201 13Q198 22 188 24Q174 27 167 25Z', LEAF), k.l('M168 20Q182 17 197 13M176 21L180 10M185 19L190 10', M, 2)),
      k.layer('Straps', k.l('M58 158Q74 166 94 160M62 164Q76 172 92 166M70 122Q80 126 78 134M68 132L76 142M182 156Q204 162 226 156M184 162Q206 170 226 164M194 174Q212 180 222 172M176 60L226 56M206 217L232 212M208 221L232 218M262 186L282 178M258 198L276 196', k.struck, 1.8)),
      k.layer('Face', k.p(t('teeth'), WHITE)),
      k.layer('Name', [['FERNIE', 76.500, 76], ['ALPINE', 163, 71], ['RESORT', 249.500, 77]].map(([word, x, w]) => k.text(word, { x, y: 254.500, h: 14, w, font: 'arimo-400', fill: NAVY, stroke: NAVY, strokeWidth: 0.5 })), k.text('B  C', { x: 78, y: 277, h: 13.500, w: 43, font: 'arimo-400', fill: NAVY, stroke: NAVY, strokeWidth: 0.5 }), k.text('CANADA', { x: 209.500, y: 277, h: 13.500, w: 129, track: 0.75, font: 'arimo-400', fill: NAVY, stroke: NAVY, strokeWidth: 0.5 })),
      k.layer('Rim', k.p([this.cut, ...this.openings].join(''), 'none', M, 5))
    ]
  }
}
