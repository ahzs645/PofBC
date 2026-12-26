const BLUE = '#1b1f8a'
const RED = '#a82a2e'
const WHITE = '#eceef0'
const BLACK = '#141216'

/** The 1989 Games crest, 272 by 300. `sport` is what stands on the shield, on pins made to one pattern. */
export function gamesCrest(k, { cut, sport }) {
  const g = k.metal
  const [cx, cy] = [134, 91]
  const on = (rx, ry, t) => [cx + rx * Math.sin(t), cy - ry * Math.cos(t)].map((v) => v.toFixed(1)).join(' ')
  // The laurel: pairs of leaves struck into a gold band, from the banner at the foot up to the one on top.
  const leaves = [1, -1].flatMap((side) => Array.from({ length: 28 }, (_, i) => {
    const t = side * (2.7 - i * 0.085)
    const next = t - side * 0.075
    return `M${on(119, 59, t)}Q${on(127, 63.5, t)} ${on(131, 66, next)}M${on(119, 59, t)}Q${on(113, 58, next)} ${on(110.5, 57.5, next)}`
  })).join('')
  const word = { font: 'jost-500', fill: g, stroke: g, strokeWidth: 1.4 }
  const mirror = (d) => k.shift(d, { sx: -1, sy: 1, about: [134, 0] })
  const curl = 'M31 153Q39 148 47 155Q52 164 49 178Q50 196 40 212Q31 228 33 246Q38 266 60 274Q90 282 112 285L133 295L132 287L112 279L78 268Q74 262 68 266L70 272Q44 264 42 244L50 236L44 230L54 218L48 214L60 200L52 198L62 186L54 180L56 162L40 158Q32 160 31 153Z'
  return [
    k.layer('Ground', k.p(cut, g)),
    k.layer('Shield', k.p('M44 158H224L216 184Q214 200 226 214Q238 236 228 254Q218 268 190 274Q152 280 134 293Q116 280 78 274Q50 268 40 254Q30 236 42 214Q54 200 52 184Z', BLUE, g, 2), k.p(curl, BLACK, g, 2.200), k.p(mirror(curl), BLACK, g, 2.200),
      k.l([1, 0].map((flip) => { const d = 'M55 182L47 206M52 204L42 226M46 226L40 244M44 250Q52 266 72 268'; return flip ? mirror(d) : d }).join(''), g, 2.400)),
    k.layer('Wreath', k.l(leaves, k.struck, 2)),
    k.layer('Globe', k.e(cx, cy, 106, 56, WHITE, g, 3.400), k.l(`M${cx} 35A84 56 0 0 0 ${cx} 147A84 56 0 0 0 ${cx} 35M28 91H240M42 63Q88 56 134 56T226 63M42 119Q88 126 134 126T226 119`, g, 2.400)),
    k.layer('Torch', k.e(cx, cy, 49, 57, BLUE, g, 3.400),
      k.p('M121 86Q119 74 127 68Q130 62 133 57Q135 64 141 68Q149 74 147 86Z', RED, g, 2.200), k.l('M128 84V76Q129 72 131 75V84M136 84V74Q138 70 140 76V84', g, 2), k.p('M121 86H147L145 98L141 100L139 120H129L127 100L123 98Z', g), k.l('M129 90V97M134 90V97M139 90V97M131 103L132 117M137 103L136 117', k.struck, 1.400),
      k.arcText('POLICE', { cx, cy: 92, r: 31, ry: 37, h: 12, span: 124, ...word }), k.arcText('FIRE', { cx, cy: 91, r: 38, ry: 46, h: 12, span: 70, at: 180, inside: true, ...word })),
    k.layer('Banners', k.p('M69 14Q134 -8 199 14L195 36Q134 18 73 36Z', RED, g, 3.400), k.p('M69 148Q134 166 199 148L195 171Q134 189 73 171Z', RED, g, 3.400),
      k.pathText('WORLD', { along: 'M78 30Q134 12 190 30', h: 15, w: 100, ...word }), k.pathText('GAMES', { along: 'M78 168Q134 185 190 168', h: 15, w: 100, ...word })),
    ...sport,
    k.layer('Rim', k.p(cut, 'none', g, 5))
  ]
}

export const CUT = 'M134 0C160 0 184 4 203 11L200 27C240 34 268 60 268 90C268 116 246 138 222 146Q240 146 240 157Q240 166 230 168Q220 184 226 202C240 218 242 240 236 254C226 274 196 278 172 282Q146 286 134 300Q122 286 96 282C72 278 42 274 32 254C26 240 28 218 42 202Q48 184 38 168Q28 166 28 157Q28 146 46 146C22 138 0 116 0 90C0 60 28 34 68 27L65 11C84 4 108 0 134 0Z'

export default {
  id: 'world-police-fire-games-1989-decathlon',
  title: 'World Police and Fire Games, Decathlon',
  place: 'Vancouver',
  topic: 'games',
  listings: ['287807184754'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [268, 300], mm: 28, sizeFrom: 'usual', ground: '#d6aa51', when: '1989', maker: 'Foggy Notions Inc.',
  blurb: 'A crest for ten events, with ten dots to count them.',
  about: [
    'Police officers and firefighters from many countries came to Vancouver to compete in 1989. Their crest joins a badge and a globe, with a flaming torch at the centre and a laurel all the way round.',
    'Each sport had its own shield. This one has a sprinter for the decathlon, and five gold dots on either side.'
  ],
  details: [
    { part: 'Globe', label: 'The globe', words: 'White seas crossed by gold lines, stretched wide behind the badge.' },
    { part: 'Torch', label: 'Police and Fire', words: 'The two services share a blue oval, with a red flame between them.' },
    { part: 'Wreath', label: 'The laurel', words: 'Rows of small leaves are struck into the bright band.' },
    { part: 'Sport', label: 'The decathlon', words: 'The runner leans into a sprint above the name of the event.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: { pattern: 'waffle', text: [{ lines: ['© FOGGY', 'NOTIONS INC.', 'A. I. USA'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: CUT,
  draw(k) {
    const g = k.metal
    const dots = (x) => [[-8, -8], [8, -8], [0, 0], [-8, 8], [8, 8]].map(([a, b]) => k.c(x + a, 219 + b, 2.500, g)).join('')
    return gamesCrest(k, { cut: this.cut, sport: [k.layer('Sport',
      k.c(144, 190, 4.800, g), k.l('M136 197L127 212', g, 9), k.l('M134 195L121 193L112 203M138 198L145 210L153 209', g, 4.600), k.l('M128 213L141 224L137 238M126 213L121 230L104 241', g, 6), k.l('M137 238L143 239', g, 4),
      dots(76), dots(190),
      k.arcText('DECATHLON', { cx: 134, cy: 132, r: 134, h: 13, span: 46, at: 180, inside: true, font: 'jost-500', fill: g, stroke: g, strokeWidth: 1.2 }))] })
  }
}
