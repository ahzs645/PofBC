const GOLD = '#d3a24b'
const PALE = '#e2bd74'
const HAZE = '#5d7678'
const INK = '#15182a'

export default {
  id: 'prince-rupert-ferry-boat',
  title: 'Prince Rupert ferry boat', place: 'Prince Rupert',
  topic: 'transit',
  listings: ['116410011853'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [260, 300], mm: 25, sizeFrom: 'usual', ground: GOLD,
  blurb: 'A golden ferry on dark water, set like a jewel in a beaded silver shield.',
  about: [
    'Prince Rupert is a ferry town, the northern end of the run up the Inside Passage. This souvenir says so in the plainest words: FERRY BOAT.',
    'The ship is left in bare gold against a hazy grey-blue sky, and the plate it is printed on sits inside a cast silver frame with a rope of beads round its edge.'
  ],
  details: [
    { part: 'Ferry', label: 'The ferry', words: 'A tall-masted ship with two decks of cabins, a raked bow and a black waterline.' },
    { part: 'Water', label: 'The water', words: 'Dark swells with flecks of gold light on them.' },
    { part: 'Frame', label: 'The beaded frame', words: 'Small silver beads run right round the shield, like the setting of a brooch.' },
    { part: 'Name', label: 'PRINCE RUPERT B.C.', words: 'The town’s name arches across the top in black capitals.' }
  ],
  links: [{ label: 'Prince Rupert identity', to: { view: 'gallery', logos: 'collected-municipality-prince-rupert' } }, { label: 'BC Ferries identity', to: { view: 'gallery', logos: 'bc-ferries' } }],
  cut: 'M60 0H200Q207 0 209 8Q213 30 228 38Q238 44 250 45Q260 48 260 60Q262 130 238 184Q212 240 143 294Q136 300 130 300Q124 300 117 294Q48 240 22 184Q-2 130 0 60Q0 48 10 45Q22 44 32 38Q47 30 51 8Q53 0 60 0Z',
  draw(k) {
    const inner = 'M66 18H194Q198 40 212 49Q224 57 240 60Q243 126 220 178Q196 228 130 279Q64 228 40 178Q17 126 20 60Q36 57 48 49Q62 40 66 18Z'
    const words = { font: 'archivo-narrow-700', fill: INK, stroke: INK, strokeWidth: 0.6 }
    return [
      k.layer('Ground', k.p(this.cut, GOLD)),
      k.layer('Frame', k.p(this.cut, 'none', k.metal, 35), `<g stroke-dasharray="2 7.600" stroke-linecap="butt">${k.p('M63 7H197Q202 7 203 13Q207 35 224 44Q235 50 247 52Q253 54 253 62Q254 128 232 180Q206 235 137 289Q130 294 123 289Q54 235 28 180Q6 128 7 62Q7 54 13 52Q25 50 36 44Q53 35 57 13Q58 7 63 7Z', 'none', k.struck, 13)}</g>`,
        k.p(inner, 'none', k.struck, 3)),
      k.layer('Sky', k.p('M37 101Q84 81 132 81Q184 81 234 98Q230 136 212 166H61Q40 136 37 101Z', HAZE)),
      k.layer('Ferry', k.p('M53 169Q54 163 58 162L57 150L61 142H75Q76 134 80 134H89L97 126L100 125Q102 119 107 119H109L104 107L102 105L98 116Q95 120 91 118L93 112L99 107L97 99L101 97L108 101L107 103L105 104L113 119H133Q134 114 139 113L145 112L141 107L136 106L139 104L136 95L133 91L136 88L139 92L144 104H151L150 100L152 101L153 107L148 109L151 114H160L162 104L163.500 112Q169 113 170 119Q174 121 175 128H185Q188 129 187 135L192 134Q192 129 198 130Q203 131 202 135L207 134Q208 130 213 129L216 128V118L218 128L221 131Q220 138 215 144L209 163L216 166H61Z', PALE),
        k.p('M58 155H208L209 163H65V160Q59 160 58 155Z', INK), k.l('M62 143Q140 146 219 134M80 136H184M104 121H172M134 114V126H172V121M150 114V126', '#a8843f', 2), k.l('M118 127H126M116 131H126M116 136H126M137 131H139M145 131H147M153 131H155M161 131H163M169 131H171M177 132H179M116 148H118M137 148H139M144 148H146', '#a8843f', 2.4), k.c(197, 134, 2.2, INK), k.c(198, 149, 2, INK), k.l('M210 132H216', INK, 1.8)),
      k.layer('Water', k.p('M55 170L128 169Q138 166 150 168Q170 164 180 168L216 166L208 182H175Q168 205 136 205Q109 203 100 185L64 186Z', INK),
        k.l('M70 176L80 174L100 175M111 172H121M111 178H115M130 175Q146 171 162 174M169 173L184 174M197 173H204M117 184Q126 178 134 181L142 184M157 181H163M77 181H81M112 193Q118 192 124 195M133 190Q143 189 152 192', PALE, 2.6)),
      k.layer('Name', k.arcText('PRINCE RUPERT', { cx: 131, cy: 143, r: 96.500, h: 20, span: 101, at: 1, ...words }), k.text('B.', { x: 118, y: 76.500, h: 21, font: 'archivo-narrow-700', w: 26, fill: INK, stroke: INK, strokeWidth: 0.6 }), k.text('C.', { x: 154, y: 76.500, h: 21, w: 26, ...words })),
      k.layer('Ferry Boat', k.arcText('FERRY  BOAT', { cx: 133, cy: 162, r: 73, h: 18, inside: true, span: 108, ...words }))
    ]
  }
}
