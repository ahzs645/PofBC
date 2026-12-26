const WHITE = '#f7f8f8'
const SKY = '#8fe6a2'
const GREEN = '#1f6a2c'
const PURPLE = '#5a2f9c'
const BLACK = '#17171a'

export default {
  id: 'nanaimo-bastion-disc',
  title: 'City of Nanaimo and its Bastion',
  place: 'Nanaimo',
  topic: 'towns',
  listings: ['147580128031'], lot: true,
  kind: 'enamel', enamel: 'hard', metal: 'copper',
  size: [300, 300], mm: 19, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'Nanaimo’s old wooden tower, with purple hills and a flag that flies over the frame.',
  about: [
    'The Bastion has watched over Nanaimo’s harbour since the 1850s. This pin gives the timber tower a black shingle roof, white walls and an unusually green sky.',
    'Its red flag is too tall for the picture and flies out into the white ring.'
  ],
  details: [
    { part: 'Bastion', label: 'The Bastion', words: 'The upper floor juts out over the lower walls, with a small square window on each face.' },
    { part: 'Landscape', label: 'Hills and sky', words: 'Purple hills stand between deep green trees and a pale green sky.' },
    { part: 'City of Nanaimo', label: 'City of Nanaimo', words: 'The city’s name follows the lower left of the ring in black.' }
  ],
  links: [
    { label: 'Nanaimo identity', to: { view: 'gallery', logos: 'collected-municipality-nanaimo' } },
    { label: 'Nanaimo flag', to: { view: 'flags', flag: 'commons-flag-of-nanaimo-canada' } }
  ],
  backing: { pattern: 'smooth', metal: 'gold' }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const g = k.metal
    const at = (d, fill, width = 3) => k.p(d, fill, g, width)
    const window = (x, y, w, h) => at(k.rect(w, h, 0, x, y), BLACK, 3.500)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Landscape', `<clipPath id="view"><path d="${k.ellipse(150, 153, 112)}"/></clipPath><g clip-path="url(#view)">`,
        k.p(k.rect(240, 240, 0, 30, 30), SKY),
        at('M30 134Q50 130 66 129Q84 122 96 130L110 140V172H30ZM186 142Q200 138 214 141Q232 144 246 140L270 142V178H186Z', PURPLE),
        at('M30 162Q38 152 44 154Q50 172 58 162Q62 148 70 152Q74 172 80 160Q84 144 90 150Q94 166 100 152L112 164V240H30ZM186 158L196 170Q202 154 208 158Q212 172 218 158Q224 152 230 170Q236 154 242 166Q248 176 254 168L270 170V250H186Z', GREEN),
        k.p('M80 238Q110 230 190 246L210 252V280H80Z', BLACK), '</g>', k.c(150, 153, 112, 'none', g, 5)),
      k.layer('Bastion',
        at('M108 128H192L186 142V208L196 246Q186 252 176 242Q168 254 158 244Q142 238 130 248Q118 244 100 240L110 208V142Z', WHITE),
        k.l('M132 128L136 142V208L128 244M166 128L162 142V208L170 244M108 142H136M162 142H190M110 208H188M134 222H166M132 232H168M116 184H128M170 184H182M112 218H124M108 230H120M176 216H188M178 228H190', g, 2.800),
        window(140, 132, 18, 30), window(140, 170, 18, 36), window(117, 146, 11, 18), window(171, 148, 11, 18),
        at('M104 98H200V128H104Z', WHITE), k.l('M128 98V128M176 98V128M110 102H122M144 102H160M182 102H194', g, 3),
        window(110, 109, 12, 11), window(143, 109, 17, 12), window(182, 109, 12, 12),
        at('M84 100L148 46H162L220 110L200 98Q150 92 104 98Z', BLACK), k.l('M148 46L128 94M162 46L182 96M146 64H162M136 76H122M144 76H160M168 72H176M112 86H126M142 86H158M164 80H178M184 90H194', g, 2.800),
        k.l('M156 48V10', g, 4), at('M157 14Q166 10 170 18Q178 24 184 22L186 42Q174 44 168 38Q162 32 157 36Z', '#d2232b', 2.600)),
      k.layer('City of Nanaimo', k.arcText('CITY OF NANAIMO', { cx: 150, cy: 150, r: 137, h: 18, inside: true, span: 110, at: 185, font: 'jost-500', fill: BLACK, stroke: BLACK, strokeWidth: 0.9 })),
      k.layer('Rim', k.p(this.cut, 'none', g, 8))
    ]
  }
}
