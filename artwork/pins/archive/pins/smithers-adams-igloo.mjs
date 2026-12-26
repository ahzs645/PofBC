const [CREAM, GREEN, BLUE] = ['#f3e7d6', '#0f6350', '#2b2f86']

export default {
  id: 'smithers-adams-igloo',
  title: 'Adams Igloo, Smithers', place: 'Smithers', topic: 'north',
  listings: ['335583508455'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 288], mm: 25, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'Snowy peaks and dark green forest above the name of Adams Igloo.',
  about: ['Two sharp peaks make the top edge of this pin, and a broad sheet of snow slides down between them. The forest below is sprinkled with tiny gold trees.', 'Under it all, a deep blue panel carries the name Adams Igloo in plain raised capitals, with Smithers, B.C. on the line below.'],
  details: [
    { part: 'Peaks', label: 'The peaks', words: 'Cream enamel for snow, with the ridges drawn in gold.' },
    { part: 'Forest', label: 'The forest', words: 'Dozens of little gold arrowheads stand for the trees.' },
    { part: 'Name', label: 'Adams Igloo', words: 'Raised gold capitals on a deep blue panel.' }
  ],
  links: [{ label: 'Smithers identity', to: { view: 'gallery', logos: 'collected-municipality-smithers' } }, { label: 'Tourism Smithers identity', to: { view: 'gallery', logos: 'collected-tourism-smithers' } }],
  backing: { pattern: 'brushed', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['THOR', 'CANADA'], style: 'raised' }] }, backSeen: true,
  cut: 'M0 78Q2 73 10 71L30 65Q42 55 50 42Q60 32 72 18Q80 11 88 15Q96 24 105 43Q114 54 126 62L136 66Q160 73 178 72Q190 62 200 50Q212 40 222 28Q236 14 248 3Q257 -2 264 2Q276 16 288 38Q297 54 299 60L300 284Q300 288 296 288H4Q0 288 0 284Z',
  draw(k) {
    const line = (d, w = 2.600) => k.l(d, k.metal, w)
    const trees = (list) => k.l(list.map(([x, y]) => `M${x - 3.500} ${y + 6}L${x} ${y}L${x + 3.500} ${y + 6}M${x} ${y + 1}V${y + 9}`).join(''), k.metal, 2.200)
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Peaks', line('M180 73Q205 64 230 63Q252 58 264 54M46 60Q60 66 72 71', 2.200)),
      k.layer('Forest',
        k.p('M30 66L42 58Q54 60 62 66Q70 74 80 72Q86 62 94 62Q102 68 110 65Q114 57 122 59L127 68Q118 72 106 74Q98 84 84 82Q70 80 66 74Q58 80 48 82Q42 74 30 66Z', GREEN, k.metal, 2.600),
        k.p('M36 98Q48 96 58 92Q60 82 72 80Q86 82 92 90Q108 88 116 96Q124 106 121 122Q120 134 110 137Q90 142 72 138Q50 124 36 98Z', GREEN, k.metal, 2.600),
        k.p('M152 108Q158 92 179 86Q180 94 178 99Q194 88 200 80Q208 76 216 80Q218 86 210 99Q240 92 260 78Q268 70 262 60Q268 50 274 54Q282 44 288 48Q290 56 300 60V149Q270 144 240 141Q214 138 198 128Q204 118 200 113Q188 110 180 111L176 122Q160 118 152 108Z', GREEN, k.metal, 2.600),
        k.p('M0 101Q14 136 40 155Q52 162 64 162Q96 164 140 170Q200 176 240 182Q250 186 256 202L262 210H0Z', GREEN, k.metal, 2.600), line('M62 162Q86 184 108 210M0 176Q14 172 22 186Q40 192 50 204M10 150Q18 156 18 164Q34 168 40 178L60 176M212 100Q228 106 236 98Q246 92 256 98L274 90Q288 92 299 84M224 116Q240 118 246 108Q260 112 272 104Q286 106 299 100', 2.200),
        trees([[74, 92], [88, 104], [104, 100], [66, 108], [80, 120], [96, 126], [110, 114], [166, 104], [188, 96], [206, 88], [214, 112], [232, 126], [250, 126], [266, 118], [282, 112], [292, 126], [272, 72], [286, 62], [276, 132], [90, 172], [114, 172], [132, 172], [150, 176], [170, 178], [196, 178], [218, 182], [236, 184], [24, 196], [40, 184], [56, 196], [76, 190], [92, 196], [116, 194], [126, 186], [144, 194], [160, 188], [180, 196], [196, 192], [210, 196], [228, 196], [246, 194], [12, 186], [10, 126]])),
      k.layer('Snow', line('M262 210Q276 217 299 214')),
      k.layer('Panel', k.p('M0 211H262Q278 217 300 215V288H0Z', BLUE, k.metal, 3)),
      k.layer('Name', k.text('ADAMS IGLOO', { x: 152, y: 241, h: 21, w: 222, font: 'arimo-700', fill: k.metal }), k.text('SMITHERS B.C.', { x: 152, y: 274.500, h: 21, w: 233, font: 'arimo-700', fill: k.metal })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
