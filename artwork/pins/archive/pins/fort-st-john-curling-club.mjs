const [RING, BLACK, WHITE] = ['#5a1620', '#17201f', '#f0f0ee']
const at = (deg, r) => [150 + r * Math.sin(deg * Math.PI / 180), 150 - r * Math.cos(deg * Math.PI / 180)].map((v) => +v.toFixed(1)).join(' ')
const BUMPS = Array.from({ length: 25 }, (_, i) => -120 + i * 10)
// A wreath of 25 leaves, closed at the foot by the ribbon's ends, two brooms and a curling stone.
const CUT = `M${at(-125, 142)}` + BUMPS.map((a) => `Q${at(a, 158)} ${at(a + 5, 142)}`).join('') + 'L262 251L227 275L205 266L214 290L180 299.500L174 290Q150 297 128 290L121 300L87 289L98 266L66 275L35 251Z'

export default {
  id: 'fort-st-john-curling-club',
  title: 'Fort St. John Curling Club',
  place: 'Fort St. John',
  topic: 'north',
  listings: ['366902986559'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'ruler', ground: RING,
  blurb: 'An oil derrick stands among the brooms in a gold wreath, for the oil patch’s curlers.',
  about: ['Fort St. John billed itself as the gas and oil capital of B.C., and its curling club wore the title on the ice.', 'A drilling derrick rises through the middle between the letters B and C, with curling brooms leaning at its feet. A stone and two broom heads are modelled in bare metal under the ribbon.'],
  details: [
    { part: 'Derrick', label: 'Derrick and brooms', words: 'Fine gold bracing on black, with three brooms propped beside it.' },
    { part: 'Ring', label: 'The oil and gas capital', words: 'The ring reads Fort St. John, Gas and Oil Capital of B.C.' },
    { part: 'Ribbon', label: 'Curling Club', words: 'Dark letters on a white ribbon that wraps over the ring.' },
    { part: 'Stone', label: 'The curling stone', words: 'It sits at the bottom of the wreath between two corn brooms.' }
  ],
  links: [{ label: 'Fort St. John identity', to: { view: 'gallery', logos: 'collected-municipality-fort-st-john' } }],
  backing: { pattern: 'stippled', fitting: 'bar-pin' }, backSeen: true,
  cut: CUT,
  draw(k) {
    const type = { cx: 150, cy: 147, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.9, h: 13 }
    const braces = Array.from({ length: 11 }, (_, i) => { const [y, a] = [60 + i * 13, 9 + i * 1.150]; const b = a + 1.150; return `M${149 - a} ${y}L149 ${y + 13}L${149 + a} ${y}M${149 - b} ${y + 13}L149 ${y}L${149 + b} ${y + 13}` }).join('')
    return [
      k.layer('Ground', k.p(CUT, k.metal)),
      k.layer('Wreath', BUMPS.map((a) => k.l(`M${at(a - 3, 127)}Q${at(a - 4, 140)} ${at(a, 146)}Q${at(a + 4, 140)} ${at(a + 3, 127)}M${at(a, 128)}L${at(a, 140)}`, k.struck, 1.900)).join('')),
      k.layer('Ring', k.c(150, 147, 122, RING, k.metal, 4), k.c(150, 147, 97, BLACK, k.metal, 4),
        k.arcText('FORT ST. JOHN', { ...type, r: 103, at: -2, span: 78 }), k.arcText('GAS AND OIL', { ...type, r: 116, at: 265, inside: true, span: 68 }), k.arcText('CAPITAL OF B.C.', { ...type, r: 116, at: 90, inside: true, span: 84 })),
      k.layer('Letters', k.p('M83 86H102L107 91V101L103 106L108 111V122L103 128H83ZM91 93V103H99V93ZM91 110V121H99V110Z', k.metal), k.p('M184 88H202Q207 88 207 93V103H200V95H191V121H200V113H207V123Q207 128 202 128H184Q182 128 182 125V91Q182 88 184 88Z', k.metal)),
      k.layer('Derrick', k.l('M140 47L128 204M158 47L170 204M149 47V204M139 47H159M139 53H159', k.metal, 3), k.l(braces, k.metal, 1.900), k.l('M119 84L123 204M131 86L126 204M118 84H132', k.metal, 3), k.l('M65 135L119 204M231 140L172 204', k.metal, 4.500)),
      k.layer('Stone', k.p('M65 274Q102 239 149 237Q196 239 227 274L214 291L180 300H121L87 290Z', k.metal), k.p('M70 276Q104 244 149 242Q196 244 224 276L206 268L200 262Q150 246 98 264Z', k.struck), k.l('M108 262L90 288M114 262L98 292M119 264L106 295M122 270L114 297M192 262L210 288M186 262L202 292M181 264L194 295M178 270L186 297', k.struck, 1.800), k.e(150, 276, 29, 15, k.metal, k.struck, 2.400), k.l('M121 274Q150 282 179 274M138 262Q138 254 150 254Q164 254 164 260', k.struck, 2.200)),
      k.layer('Ribbon', k.p('M37 251Q88 209 150 208Q212 209 260 251L227 273Q196 238 149 236Q102 238 65 273Z', WHITE, k.metal, 3.200), k.pathText('CURLING CLUB', { along: 'M67 260Q148 204 231 260', h: 19.500, w: 180, font: 'arimo-700', fill: BLACK })),
      k.layer('Rim', k.p(CUT, 'none', k.metal, 4))
    ]
  }
}
