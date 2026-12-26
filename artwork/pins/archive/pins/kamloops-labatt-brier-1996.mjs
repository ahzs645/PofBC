const RED = '#7b1c22'
const VIOLET = '#33294f'
const FISH = '#bb4f17'
const WHITE = '#efe7e4'
const GREEN = '#24593a'
const BLUE = '#26336f'
const ID = 'kamloops-labatt-brier-1996'

export default {
  id: ID,
  title: 'Labatt Brier, Kamloops ’96',
  place: 'Kamloops',
  topic: 'games',
  listings: ['265659026887'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [300, 291], mm: 28, sizeFrom: 'usual', ground: RED, when: '1996',
  blurb: 'A trout, a curling stone and two brooms for the men’s championship.',
  about: [
    'Kamloops hosted the Labatt Brier, the Canadian men’s curling championship, in 1996. The Kamloops Curling Club built its pin like a parade float, with a stone on top and straw brooms sticking out at the sides.',
    'The orange trout in the middle fits the city, which gave its name to the Kamloops trout. The championship’s own sign hangs below.'
  ],
  details: [
    { part: 'Stone', label: 'The curling stone', words: 'It rides on the crown of the oval, between the ends of two brooms.' },
    { part: 'Fish', label: 'The trout', words: 'A bright orange fish swims across ribbed violet water.' },
    { part: 'Club', label: 'Kamloops Curling Club', words: 'The club’s name follows the top of the red oval.' },
    { part: 'Brier', label: 'Labatt Brier', words: 'Green hills, two blue rivers and half a sun make the sign of the Kamloops Brier.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M145 0H161Q165 0 165 4L163 11Q182 13 187 24L189 35Q206 27 229 37Q227 46 214 51C262 62 300 88 300 118C300 146 282 170 254 186L275 210Q270 230 246 242L230 236V280Q230 291 219 291H78Q67 291 67 280V236L50 242Q28 230 21 212L46 186C18 170 0 146 0 118C0 88 38 62 86 51Q73 46 71 37Q94 27 111 35L113 24Q118 13 143 11L141 4Q141 0 145 0Z',
  draw(k) {
    const g = k.metal
    const flat = (d, fill, line = 4) => k.p(d, fill, g, line) + k.p(d, fill)
    const waves = [70, 79, 88, 97, 106, 115, 124, 133, 142, 151, 160].map((y, i) => `M24 ${y}Q33 ${y - 5} 42 ${y}${Array.from({ length: 13 }, (_, n) => `T${42 + 18 * (n + 1)} ${y + (i % 2 && n % 3 === 1 ? 2 : 0)}`).join('')}`).join('')
    const mirror = (d) => d + k.shift(d, { sx: -1, sy: 1, about: [150, 0] })
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Stone', k.l('M113 25Q150 17 187 25M112 34Q150 27 188 34M144 4H162M144 10Q152 8 160 10', k.struck, 2), k.l(mirror('M78 38Q92 31 106 38M82 43Q94 37 106 43M210 48L222 40'), k.struck, 1.600)),
      k.layer('Brooms', k.l(mirror('M48 194L28 214M52 197L34 222M57 200L42 229M61 204L50 234M64 212L58 236'), k.struck, 1.800)),
      k.layer('Oval', k.e(150, 118, 146, 71, RED, g, 4), k.p('M66 188V280Q66 288 74 288H222Q230 288 230 280V188Z', RED, g, 3), k.l('M15 128Q24 158 62 178M285 128Q276 158 238 178M24 128Q34 152 66 170M276 128Q266 152 234 170', g, 2.600)),
      k.layer('Water', `<clipPath id="pond"><path d="${k.ellipse(150, 118, 122, 54)}"/></clipPath>`, k.e(150, 118, 122, 54, VIOLET, g, 4), `<g clip-path="url(#pond)">${k.l(waves, g, 1.800)}</g>`),
      k.layer('Fish', k.p('M86 134Q98 126 106 134Q108 146 90 158Q82 148 86 134ZM186 142Q198 132 208 128L206 146Q200 154 186 142ZM140 146H164L158 158H146Z', VIOLET, g, 2.400),
        k.p('M55 112Q62 98 84 95Q112 90 142 93L160 78Q164 76 166 80L180 98Q192 104 204 100L226 84Q232 82 232 90Q228 106 234 114L246 130Q246 136 240 135L214 124Q186 146 140 146Q84 146 62 126Q56 120 62 114Z', FISH, g, 3.400),
        k.l('M142 93L180 99M86 98Q102 102 98 116Q92 132 84 122Q92 116 88 108M58 113L70 112', g, 2.600), k.c(76, 105, 4.200, WHITE, g, 1.800)),
      k.layer('Club', k.arcText('KAMLOOPS CURLING CLUB', { cx: 150, cy: 118, r: 125, ry: 57, h: 12, span: 146, font: 'oswald-400', fill: g, stroke: g, strokeWidth: 0.7 })),
      k.layer('Brier', k.p(k.rect(138, 116, 8, 80, 161), WHITE, g, 4),
        k.p('M138 183A15 15 0 0 1 167 176L160 180A9 9 0 0 0 146 184Z', '#e0a02a', g, 2),
        k.p('M81 201C98 200 108 174 128 175C136 178 138 186 148 184L140 189C128 190 130 182 124 183C108 186 104 208 82 206Z', GREEN, g, 2.200),
        k.p('M103 209C130 206 146 176 174 175C194 176 196 198 215 199C208 208 200 210 194 206C186 198 184 184 170 184C150 186 138 212 104 213Z', GREEN, g, 2.200),
        k.p('M81 212C104 220 118 202 146 201C170 202 186 216 210 208C200 222 180 222 166 216C140 204 122 218 110 226C98 230 86 222 81 212Z', BLUE, g, 2.200), k.p('M119 226C130 216 146 212 160 218C176 224 188 226 202 221C192 236 172 234 158 228C146 222 132 224 119 226Z', BLUE, g, 2.200),
        k.text('Labatt', { x: 121, y: 247, h: 11, w: 58, font: 'damion-400', fill: k.struck, stroke: k.struck, strokeWidth: 0.6 }), k.text('BRIER', { x: 179, y: 247, h: 11.500, w: 48, font: 'eb-garamond-700', fill: k.struck, stroke: k.struck, strokeWidth: 0.6 }), k.text('Kamloops ’96', { x: 147, y: 267, h: 15.500, w: 120, font: 'eb-garamond-400', fill: k.struck, stroke: k.struck, strokeWidth: 0.8 })),
      k.layer('Rim', k.p(this.cut, 'none', g, 5))
    ]
  }
}
