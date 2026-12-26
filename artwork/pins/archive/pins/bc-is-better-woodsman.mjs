const CREAM = '#f7f0de'
const INK = '#17120f'
const GREEN = '#46581f'
const RED = '#b0373a'
const BROWN = '#8c3b25'
const ORANGE = '#e89a2c'
const BLUE = '#2089c9'

export default {
  id: 'bc-is-better-woodsman',
  title: 'B.C. Is Better',
  place: 'British Columbia',
  topic: 'public',
  listings: ['115298353789'],
  kind: 'round',
  size: [300, 300], mm: 50, sizeFrom: 'ruler', ground: CREAM, maker: 'Kirk Alexander',
  blurb: 'A cheerful woodsman with an axe, a big wool hat and no doubts at all.',
  about: [
    'B.C. IS BETTER, says the button, and leaves the other half of the sentence to you. The fellow making the claim has a plaid shirt, an axe over his arm and a wool hat pulled down over his eyes.',
    'Artist Kirk Alexander packed the scenery in behind him: a suspension bridge, a patch of blue water, two snowy peaks and a very large tree.'
  ],
  details: [
    { part: 'Woodsman', label: 'The woodsman', words: 'All you see of his face is a round nose and a wide smile.' },
    { part: 'Bridge', label: 'The bridge', words: 'A tall suspension bridge steps into the water on the left, with the artist’s name written up its cable.' },
    { part: 'Peaks and tree', label: 'Peaks and tree', words: 'Snowy tops poke out behind the hat, and an evergreen leans in over the axe.' },
    { part: 'Words', label: 'B.C. Is Better', words: 'Fat orange letters bounce along the bottom edge.' }
  ],
  links: [{ label: 'Super, Natural British Columbia identity', to: { view: 'gallery', logos: 'collected-destination-brand' } }],
  backSeen: true,
  draw(k) {
    const t = (name, colour) => k.p(k.traced(this.id, name), colour)
    const wires = [[27, 119, 24], [37, 112, 34], [46, 104, 42], [55, 94, 51], [64, 84, 59], [75, 70, 68], [83, 65, 78], [93, 74, 87]].map(([x, y, foot]) => `M${x} ${y}L${foot} 142`).join('')
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), CREAM)),
      k.layer('Bridge', k.l('M19 124Q52 106 80 60Q88 70 100 80M17 142H200M18 145H200' + wires, INK, 1.2),
        k.p('M60 194H119L112 213Q100 216 92 213L79 214Q74 210 78 206Q68 205 60 196Z', BLUE, INK, 1.600), k.p('M79 145H88L84.500 201Q80 207 75 201Z', CREAM), k.l('M79 145L75 201Q80 207 84.500 201L88 145M90 199Q100 196 106 200M88 207Q98 203 108 206', INK, 1.200),
        k.pathText('© Kirk Alexander', { along: 'M29 109Q58 90 75 60', h: 6, w: 58, font: 'patrick-hand-400', fill: INK })),
      k.layer('Peaks and tree',
        k.p('M172 60Q176 32 184 31Q192 34 200 62ZM196 74Q208 49 216 49Q220 52 218 66Q219 76 224 82L214 100Z', CREAM, INK, 1.600), k.l('M181 42L183 52L186 59L188 52L193 60L195 54M184 38Q188 37 187 44Q185 48 184 43M204 74Q211 70 212 62Q213 56 216 56M210 88Q212 74 217 72M212 94Q212 84 218 82', INK, 1.500),
        k.p('M239 47Q245 56 242 68L248 74L245 80L258 100L254 104L260 116L254 118L268 143L263 145L260 151L252 148L246 152L240 140L208 126Q214 118 210 114L222 106L217 100L226 92L220 82L232 74L224 70Q236 60 239 47Z', GREEN, INK, 1.500), t('straw', '#e0a93d')),
      k.layer('Woodsman',
        k.p('M93 136Q86 100 99 78Q106 66 116 61L117 57L124 57L126 51L132 51L135 47L141 48L146 45L152 47L158 45L163 48L169 48L172 53L179 53L181 58L186 60Q206 74 214 108Q214 126 198 133L150 140L106 140Z', GREEN, INK, 1.500),
        k.p('M103 130Q104 112 126 104Q150 95 172 97Q196 104 200 122Q196 140 170 146Q150 150 122 146Q102 140 103 130Z', CREAM),
        k.p('M207 127L234 138L224 170L212 158Q205 154 196 155Q194 148 207 127Z', '#8d8d89'), t('red', RED), t('brown', BROWN), t('ink', INK)),
      k.layer('Words', t('orange', ORANGE), t('inklow', INK))
    ]
  }
}
