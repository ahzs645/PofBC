const [WHITE, SKY, GREEN, WHEAT] = ['#f4f3fa', '#aecbf6', '#27491d', '#eae482']
const TEETH = 72
const point = (r, i) => `${(150 + r * Math.sin(i * Math.PI / TEETH)).toFixed(1)} ${(150 - r * Math.cos(i * Math.PI / TEETH)).toFixed(1)}`
// A scalloped edge, like the milled rim of a coin.
const CUT = `M${point(150, 0)}` + Array.from({ length: TEETH }, (_, i) => `Q${point(144, 2 * i + 1)} ${point(150, 2 * i + 2)}`).join('') + 'Z'

export default {
  id: 'pouce-coupe-1932',
  title: 'Village of Pouce Coupe', place: 'Pouce Coupe', topic: 'north',
  listings: ['147704158535'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'Green hills, a rail fence and golden fields inside a scalloped gold edge.',
  about: ['The Village of Pouce Coupe looks out over farmland and folded hills, and its pin draws them in clean gold lines.', 'The year at the foot, 1932, is when the village was established. The edge is notched all the way round, like a coin.'],
  details: [
    { part: 'Scene', label: 'Hills, fence and fields', words: 'A road curls through the rail fence towards the hills, with yellow fields in front.' },
    { part: 'Name', label: 'Village of Pouce Coupe', words: 'The name wraps more than halfway round, leaving the foot for the year.' },
    { part: 'Edge', label: 'The edge', words: 'Seventy-two small scallops catch the light.' }
  ],
  links: [{ label: 'Pouce Coupe identity', to: { view: 'gallery', logos: 'collected-municipality-pouce-coupe' } }],
  backing: { pattern: 'hammered' }, backSeen: true,
  cut: CUT,
  draw(k) {
    const line = (d, w = 5) => k.l(d, k.metal, w)
    const word = { cx: 150, cy: 150, font: 'nunito-900', fill: k.metal }
    const field = (d) => k.p(d, WHEAT, k.metal, 5)
    const scene = [
      k.c(144.500, 149, 95, GREEN),
      k.p('M40 40H250V110L212 86L187 101L141 76L103 102L72 88L50 90Z', SKY), line('M60 82L72 88L103 102L141 76L187 101L212 86L236 122', 5.500),
      line('M50 134L94 107L106 110L152 127M133 120L160 105L187 118M187 101L176 111M172 137L186 118L203 107L238 131'),
      line('M134 158Q138 141 155 134Q172 129 187 117M144 158Q150 146 170 138'),
      line('M48 149L131 146M175 144L240 142'), line('M48 164.500L240 159', 6), line('M62 143V162M78 142.500V161M94 142V161M110 142V160M126 142V160M169 140V159M185 140V159M201 139V158M217 139V158M232 139V158', 4.500), line('M154 146V159', 3.500),
      field('M40 250V240L88 219Q117 202 146 202Q175 202 204 215L250 240V250Z'),
      field('M78 187A10.500 10.500 0 1 1 90 187L94 214Q86 217 80 224L70 205Z'), field('M200 187A10.500 10.500 0 1 1 212 187L217 214L196 211Z'),
      field('M137.500 201.500A14 14 0 1 1 154.500 201.500L163 246H130Z')
    ]
    return [
      k.layer('Ground', k.p(CUT, k.metal), k.c(150, 150, 130, WHITE)),
      k.layer('Scene', k.move(5.500, 1, scene.join('')), k.c(150, 150, 111, 'none', WHITE, 38), k.c(150, 150, 93, 'none', k.metal, 6)),
      k.layer('Name', [['VILLAGE', -72, 64], ['OF', -23.500, 14], ['POUCE', 18, 47], ['COUPE', 76, 48]].map(([text, at, span]) => k.arcText(text, { ...word, r: 101.500, h: 23, at, span })), k.arcText('1932', { ...word, r: 124.500, h: 23, inside: true, span: 37 })),
      k.layer('Edge', k.repeat(TEETH, (i) => k.rot((i + 0.5) * 360 / TEETH, 150, 150, k.l('M150 4V11', k.struck, 1.600)))),
      k.layer('Rim', k.p(CUT, 'none', k.metal, 6))
    ]
  }
}
