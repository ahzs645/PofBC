const [BLUE, WHITE] = ['#3f66b4', '#e4e4e1']
const CUT = 'M150 0A150 150 0 1 1 150 300A150 150 0 1 1 150 0Z'

export default {
  id: 'mcbride-between-the-ranges',
  title: 'McBride, Between the Ranges', place: 'McBride', topic: 'north',
  listings: ['366734410379'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: BLUE,
  blurb: 'A mountain skyline, a river, and a rifle crossed with a fishing rod.',
  about: ['McBride lies in the Robson Valley with mountains on both sides, so “Between the Ranges” is simply where it is.', 'Under the name, a rifle and a fishing rod cross like the tools on a coat of arms. They tell you what brought many visitors.'],
  details: [
    { part: 'Skyline', label: 'The ranges', words: 'A jagged silver ridge divides blue sky from white snow.' },
    { part: 'Rifle and rod', label: 'The rifle and the rod', words: 'Hunting and fishing, crossed below the river.' },
    { part: 'Motto', label: 'Between the Ranges', words: 'The motto curves two thirds of the way round, with three studs above it.' }
  ],
  links: [{ label: 'McBride identity', to: { view: 'gallery', logos: 'collected-municipality-mcbride' } }, { label: 'Visit the Robson Valley identity', to: { view: 'gallery', logos: 'collected-robson-valley-tourism' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: CUT,
  draw(k) {
    const line = (d, w = 5) => k.p(d, 'none', k.struck, w + 1.800) + k.p(d, 'none', k.metal, w)
    const word = { font: 'nunito-900', fill: k.metal, stroke: k.metal, strokeWidth: 2 }
    const ridge = 'L62 97L75 93L85 96L98 88L112 97L128 80L143 84L157 92L178 82L192 90L207 96L225 98L243 105'
    return [
      k.layer('Ground', k.p(CUT, BLUE)),
      k.layer('Studs', k.c(68, 56, 7, k.metal), k.c(153, 26, 7, k.metal), k.c(237, 59, 7, k.metal)),
      k.layer('Skyline', k.c(150.500, 150, 103, WHITE), k.p('M62 97' + ridge + 'A103 103 0 0 0 62 97Z', BLUE), line('M52 102' + ridge, 6),
        line('M85 96Q87 103 80 102M112 97Q115 103 109 104M137 84Q134 88 139 92M157 92Q164 95 161 99L152 95M180 84Q176 90 182 92M205 95Q211 101 204 104M225 98Q230 104 226 107', 3.500)),
      k.layer('River', line('M49 158Q57 151 66 154L82 153L98 156L113 153L128 153L144 158L160 156L176 153L191 157L208 154L226 156L240 155L254 158', 5), line('M66 155Q72 161 66 164M84 156Q88 163 82 164M104 157Q99 160 104 165M121 156Q125 162 119 164M140 158Q135 162 141 165M172 156Q177 162 170 165M196 157Q201 163 194 165M226 157Q231 163 225 166', 3)),
      k.layer('Rifle and rod', line('M97 182Q126 183 152 197L206 223M186 214Q178 221 187 228Q195 228 195 219', 5.500), k.p('M100 220Q110 217 137 207L146 199L172 190L199 177.500Q205 178 203 185L176 199L154 208L153 214L143 213L139 217L109 232Q102 228 100 220Z', k.metal, k.struck, 1)),
      k.layer('Name', [{ stroke: k.struck, strokeWidth: 4 }, {}].map((edge) => k.text('M', { ...word, x: 68, y: 141, h: 22, w: 21, ...edge }) + k.text('c', { ...word, x: 86, y: 141, h: 15, ...edge }) + k.text('BRIDE, B.C.', { ...word, x: 167, y: 141, h: 22, w: 137, ...edge }))),
      k.layer('Motto', [['BETWEEN', 242.500, 90], ['THE', 171.500, 31], ['RANGES', 111, 66]].map(([text, at, span]) => k.arcText(text, { ...word, cx: 150, cy: 150, r: 137, h: 25, at, span, inside: true }))),
      k.layer('Ring', k.c(150.500, 150, 103, 'none', k.metal, 7)),
      k.layer('Rim', k.p(CUT, 'none', k.metal, 13))
    ]
  }
}
