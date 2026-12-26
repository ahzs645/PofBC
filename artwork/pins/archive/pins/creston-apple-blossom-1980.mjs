const GREEN = '#1c5a47'
const WHITE = '#e9edef'
const GOLD = '#d9a62c'

/** The festival's oval, whose blossom kept its shape and changed its colours from year to year. */
export function blossomOval(k, cut, { band, petal, leaf, dates, dateWidth, line, veins }) {
  const petals = ['M124 87Q125 80 130 76Q142 72 148 62Q152 74 165 82Q156 92 157 104L140 105Q137 95 124 87Z',
    'M157 103Q157 88 166 81Q185 78 206 84L193 104Q180 103 163 114Z',
    'M163 114Q180 103 193 104Q204 114 216 132Q202 142 188 146Q178 147 173 145Q174 128 160 121Z',
    'M141 118Q130 126 131 134Q133 144 140 151L156 169Q166 155 173 146Q174 128 160 121Z',
    'M80 108Q92 98 100 94Q114 85 126 88Q138 94 141 106L142 118Q136 126 127 127Q112 129 98 124Q90 117 80 108Z']
  const leaves = ['M57 66C75 68 90 63 108 63C116 66 122 72 128 78L124 88C110 86 100 92 93 99C82 96 72 84 57 66Z',
    'M98 125Q96 135 101 142L102 153Q115 152 130 156L141 150Q130 138 133 126Q115 128 98 125Z',
    'M186 80Q196 72 212 73Q228 76 236 86L248 91L233 102Q215 100 205 104L194 102L206 84Q196 82 186 80Z',
    'M196 103Q215 107 233 102Q240 112 238 117L250 133Q235 134 225 140Q215 142 207 138L216 132Q205 118 196 103Z']
  const gold = { fill: k.metal, stroke: k.metal, strokeWidth: 0.5 }
  return [
    k.layer('Ground', k.p(cut, band)),
    k.layer('Field', k.p(k.ellipse(150, 104, 120, 79), WHITE, k.metal, 3)),
    k.layer('Blossom', leaves.map((d) => k.p(d, leaf, k.metal, 3)),
      veins ? k.l('M62 68Q90 74 116 84M78 70L84 78M92 69L96 78M106 68L108 80M88 88L96 78M104 134Q118 140 132 150M112 130L116 141M107 146L118 141M125 130L126 146M200 92Q222 86 242 91M214 77L218 87M228 81L230 88M214 97L218 89M208 112Q226 120 244 131M220 108L222 118M232 108L232 123M216 134L224 121M228 136L234 125', k.metal, 1.1) : k.l('M98 80Q106 82 110 87', k.metal, 2),
      k.c(152, 111, 13, petal), petals.map((d) => k.p(d, petal, k.metal, 3)),
      k.l('M127 106L140 109M179 98Q169 101 164 107M161 119L175 120', k.metal, 2.2),
      k.e(152, 110, 10.5, 8.5, GOLD, k.metal, 2), [[148, 98], [161, 101], [142, 103], [165, 108], [142, 117], [153, 120.5]].map(([x, y]) => k.c(x, y, 1.3, k.metal))),
    k.layer('Dates', k.text(dates, { x: 150, y: 52, h: 14, w: dateWidth, font: 'archivo-narrow-700', fill: k.metal })),
    k.layer('Creston Valley', k.arcText('CRESTON VALLEY', { cx: 150, cy: 104, r: 125, ry: 82.5, h: 15, at: 0, span: 76, font: 'archivo-narrow-700', ...gold })),
    k.layer('Festival', k.arcText(line, { cx: 150, cy: 104, r: 140, ry: 96.5, h: 13.5, at: 180, inside: true, span: 182, font: 'archivo-narrow-700', ...gold })),
    k.layer('Rim', k.p(cut, 'none', k.metal, 6))
  ]
}

export default {
  id: 'creston-apple-blossom-1980',
  title: 'Creston Valley Apple Blossom Festival, 1980',
  place: 'Creston',
  topic: 'festivals',
  listings: ['296872239691'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 208], mm: 35, sizeFrom: 'ruler', ground: GREEN, when: '1980',
  blurb: 'A mauve blossom in a green oval for the festival’s 39th year.',
  about: ['The Creston Valley is orchard country, and its spring festival is named for the blossom. This oval marked the 39th one, in 1980.', 'A single flower with veined leaves lies across a white field. The next year’s pin used the same flower in a new set of colours.'],
  details: [
    { part: 'Blossom', label: 'The blossom', words: 'Five mauve petals open round a gold centre, with fine veins drawn on every leaf.' },
    { part: 'Creston Valley', label: 'Creston Valley', words: 'The valley’s name follows the top of the green band.' },
    { part: 'Festival', label: '39th Annual Apple Blossom Festival', words: 'The long line underneath runs from one end of the oval to the other.' }
  ],
  links: [{ label: 'The 1981 anniversary pin', to: { view: 'pins', pin: 'creston-blossom-festival-1981' } }, { label: 'Creston identity', to: { view: 'gallery', logos: 'collected-municipality-creston' } }],
  backing: { pattern: 'waffle', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M0 104A150 104 0 0 1 300 104A150 104 0 0 1 0 104Z',
  draw(k) {
    return blossomOval(k, this.cut, { band: GREEN, petal: '#86629f', leaf: '#23614a', dates: '1980', dateWidth: 38, line: '39th ANNUAL APPLE BLOSSOM FESTIVAL', veins: true })
  }
}
