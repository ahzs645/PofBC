const ID = 'trail-silver-city'
const TEAL = '#0e5a50'
const GREEN = '#46a62c'

export default {
  id: ID,
  title: 'Trail, Silver City of Canada', place: 'Trail', topic: 'towns',
  listings: ['900093260102'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 290], mm: 19, sizeFrom: 'ruler', ground: TEAL,
  blurb: 'The smelter on the hill in silver, with one stack taller than the pin.',
  about: [
    'Trail grew up around its smelter, and the town’s nickname is the Silver City. The pin takes that literally: every roof, wall and chimney is bare silver metal against green enamel hills.',
    'The left smokestack is tall enough to poke out through the top edge.'
  ],
  details: [
    { part: 'Smelter', label: 'The smelter', words: 'Ribbed roofs step across the slope, with rows of windows in the long building on the right.' },
    { part: 'Stacks', label: 'The two stacks', words: 'One rises beside the trees at the left and the other stands behind the long roof.' },
    { part: 'Trees', label: 'The trees', words: 'Dark evergreens frame the buildings and run in a jagged line below them.' },
    { part: 'Name', label: 'Silver City of Canada', words: 'The town’s name and its nickname are raised in silver letters.' }
  ],
  links: [{ label: 'Trail identity', to: { view: 'gallery', logos: 'collected-municipality-trail' } }],
  backing: { pattern: 'dotted', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M29 41V21Q29 13 37 13Q45 13 45 21V35L108 26L145 27C158 19 166 12 180 10C194 7 204 13 208 18C222 15 234 9 245 4Q258 -3 268 3C280 9 291 13 296 19Q299 22 299.500 32V276Q299 289 285 290H18Q3 289 1 274L0 64Q1 46 16 42Z',
  draw(k) {
    const M = k.metal
    const D = k.struck
    const line = [M, 2.300]
    const wall = (d) => k.p(d, M, D, 1.300)
    const thin = (d) => k.l(d, D, 1.500)
    const slots = (n, x0, x1, y0, y1, lean = 0) => thin(k.repeat(n, (i) => { const x = x0 + (x1 - x0) * i / (n - 1); return `M${x.toFixed(1)} ${y0}L${(x + lean).toFixed(1)} ${y1}` }))
    const letters = { font: 'arimo-400', fill: M, stroke: M }
    return [
      k.layer('Ground', k.p(this.cut, TEAL)),
      k.layer('Hills', k.p('M4 88V58Q6 46 20 44L45 32L108 22L144 24C158 16 166 9 180 7C194 4 204 10 208 15C222 12 234 6 245 1Q258 -4 270 1L300 18V89L288 92L271 58L262 63L252 34L243 70H236V118H30L18 91L12 95Z', GREEN, ...line),
        k.p('M42 118Q55 117 64 132Q84 152 98 164H296L292 184L283 178L272 186L262 180L250 190L240 182L228 178L217 194L206 182L196 188L190 180L176 196L170 188L164 200L154 184L144 200L135 184L127 200L117 176L107 192L97 178L92 168L81 168L74 146L64 152L54 130L48 140Z', GREEN, ...line)),
      k.layer('Trees', k.p('M236 92V74L243 71L253 33L264 66L271 58L286 92L296 86V166H284V132L268 96Z', TEAL, ...line), k.l('M253 48V72M271 72V90', M, 2),
        k.p('M4 88L9 86L13 98L20 91L27 104V128L36 126L42 140L52 130L60 150L73 146L82 168L92 168L96 178H40L22 160L4 144Z', TEAL, ...line), k.l('M9 100V118M20 106V130M14 126L20 144L30 138L36 154L46 144L52 164M64 158L56 180L88 187M30 146L26 160M46 158L40 170', M, 2)),
      k.layer('Smelter',
        wall('M48 86H83L87 113H44Z'), slots(7, 52, 80, 89, 100), thin('M46 101H85M45 107H86'),
        wall('M62 113H96V160L82 150L64 130Z'), thin('M64 131H93M78 131V146'), k.p('M66 117H72V127H66ZM80 117H88V127H80Z', D),
        wall('M96 110H138V168H112L96 158Z'), k.p('M100 114H127V141H100Z', D), slots(5, 131, 131.100, 112, 140), thin('M104 146H134M116 156H134M116 156V167'),
        wall('M146 80L150 71H167L174 87H146Z'), thin('M150 76H168M148 81H171'),
        wall('M104 84H176L164 110H90Z'), slots(9, 108, 158, 87, 107, -9),
        wall('M185 110V90Q192 85 198 90V110Z'), wall('M166 97H200V126H166Z'), slots(6, 171, 196, 100, 122),
        wall('M138 112L154 90L170 112V160H138Z'), k.p('M144 118H149V126H144ZM158 118H163V126H158ZM144 134H149V142H144ZM158 134H163V142H158ZM144 150H149V157H144ZM158 150H163V157H158Z', D),
        wall('M170 112L197 136V168L170 158Z'), slots(5, 175, 193, 126, 156),
        wall('M200 94H264L272 111H196Z'), slots(14, 204, 265, 97, 108), wall('M184 111H273L283 130H198Z'), slots(15, 200, 274, 114, 127, 4),
        wall('M196 131H283V168H196Z'), [0, 1, 2, 3, 4].map((i) => k.p(`M${200.5 + i * 16.6} 136h12.500v11h-12.500ZM${200.5 + i * 16.6} 152h12.500v11h-12.500Z`, D)), k.l(k.repeat(5, (i) => `M${206.700 + i * 16.6} 136V163`), M, 1.600)),
      k.layer('Stacks', k.p('M29 130V21Q29 13 37 13Q45 13 45 21L44 126L36 134Z', M, D, 1.300), k.p('M225 94V29Q225 23 230 23Q236 23 236 29V94Z', M, D, 1.300)),
      k.layer('Front trees', k.p('M98 190L107 180L112 197L117 180L128 201L136 185L143 201L153 187L161 201L169 190L175 201L190 183L197 196L206 184L214 200L228 181L238 194L248 184L256 199L265 184L275 194L284 180L297 196', TEAL, 'none'), k.l('M126 200L136 184M144 200L154 186M162 200L170 190M176 200L190 182M198 195L206 184M216 200L228 180M240 192L250 182M252 199L266 184M276 190L286 180M284 196L295 190', M, 3)),
      k.layer('Name', k.text('TRAIL,', { x: 103, y: 241, h: 33, w: 141, strokeWidth: 2, ...letters }), k.text('B.C.', { x: 230, y: 241, h: 33, w: 85, strokeWidth: 2, ...letters }), k.text('SILVER CITY OF CANADA', { x: 151, y: 271, h: 17, w: 266, strokeWidth: 1.300, ...letters })),
      k.layer('Rim', k.p(this.cut, 'none', M, 6))
    ]
  }
}
