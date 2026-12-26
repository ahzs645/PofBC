const WHITE = '#f2f5f1'
const GREEN = '#2c6a3f'
const NAVY = '#15166b'

export default {
  id: 'bc-dogwood-blue-ribbon',
  title: 'Dogwood on a blue ribbon', place: 'British Columbia', topic: 'public',
  listings: ['298422548380'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 249], mm: 26, sizeFrom: 'ruler', ground: '#d6aa51', maker: 'Kelbert Trophies Ltd, Vancouver',
  blurb: 'One big Pacific dogwood, polished smooth, above a navy British Columbia ribbon.',
  about: [
    'The Pacific dogwood has been the flower of British Columbia since 1956. This pin gives a single blossom nearly all the space, with a plain gold disc for its middle.',
    'It was made in Vancouver in hard enamel, which is ground flat, so that the gold lines and the white petals finish level with each other.'
  ],
  details: [
    { part: 'Flower', label: 'The dogwood', words: 'White petals crowd together round a large gold centre, each with a few short veins.' },
    { part: 'Leaves', label: 'The leaves', words: 'Pointed green leaves show behind the flower, top and bottom.' },
    { part: 'Ribbon', label: 'British Columbia', words: 'The ribbon curves under the flower and folds back at both ends.' }
  ],
  links: [],
  backing: { pattern: 'pebbled', fitting: 'bar-pin', text: [{ lines: ['KELBERT', 'TROPHIES LTD', 'VANCOUVER'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M172 1Q178 -1 180 4Q184 13 198 13Q224 2 248 10Q264 20 287 18Q292 18 291 22L284 39L296 40Q300 41 299.500 46Q297 68 283 81Q276 88 269 92Q271 108 268 118Q282 132 293 152Q299 166 300 171Q299 175 294 175L276 173L275 180L291 188Q295 191 291 194L272 204L276 214Q276 218 272 220Q214 248 146 249Q76 249 22 226Q18 223 20 219L26 211L3 201Q-1.500 199 0.500 195L13 186L14 170Q15 165 20 166L38 172Q36 164 35 158Q37 136 37 118Q33 100 34.500 88Q35 82 31 77Q30 72 35 70Q44 68 49 61Q56 42 73 31Q90 25 102 30Q110 12 127 4.500Q150 3 172 1Z',
  draw(k) {
    const M = k.metal
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Leaves', k.p('M196 16Q224 6 246 14Q262 24 288 22L279 42Q266 52 250 68Q236 56 218 60Q221 40 196 16Z', GREEN, M, 4), k.p('M282 43L296 44Q294 66 280 78Q273 86 266 89Q258 76 250 69Q266 52 282 43Z', GREEN, M, 4), k.p('M266 118Q280 132 290 153Q296 164 297 171Q282 171 268 166L264 164Q240 171 206 178V142Q230 146 248 138Q262 130 266 118Z', GREEN, M, 4),
        k.l('M222 43Q236 38 250 27M237 35L258 33M234 38L255 43M254 71L282 53M264 64L266 53M268 63L286 65M247 140L268 164M254 147L272 151M250 143L248 157', M, 3.200)),
      k.layer('Shadow', k.l('M62 183L68 195M72 186L78 199M83 188L89 202M94 189L99 204M105 189L110 206M116 189L121 207M128 191L133 208M140 191L145 208M212 184L204 201M204 186L196 204M194 190L186 206M182 197L176 208M222 181L214 198', k.struck, 1.600)),
      k.layer('Flower', k.p('M176 3Q180 14 196 16Q214 28 218 44Q221 52 218 60Q236 56 248 70Q262 82 266 96Q264 124 248 138Q230 146 204 140Q206 160 202 176Q196 188 186 193Q172 198 163 204Q155 188 144 186Q126 194 112 183Q80 192 62 180Q44 172 38 158Q40 140 41 120Q36 96 38 88Q38 80 34 74Q46 72 53 63Q59 44 74 35Q90 29 104 34Q110 14 128 8Q152 7 176 3Z', WHITE, M, 4.200),
        k.l('M104 34Q102 54 115 70M218 60Q200 68 188 82L174 90M204 140Q196 130 183 126M112 183Q124 172 125 146M41 113Q58 116 78 113M134 37Q134 52 138 62M164 25Q153 44 150 62M188 38Q174 48 166 64M77 56Q82 66 92 72M61 70Q74 76 89 82M60 90Q70 95 85 94M229 79Q210 82 200 91M238 94Q214 96 194 103M239 112Q224 110 214 116M86 130Q70 132 62 145M98 136Q94 158 78 165M137 147V171M149 144Q149 160 154 169', M, 3.600), k.c(140, 104, 30, M)),
      k.layer('Ribbon', k.p('M18 170L57 182L60 188L36 190L27 208L3 198L16 188ZM268 166L272 181L291 191L269 203L258 189L238 189L230 184Z', NAVY, M, 3.200), k.p('M36 188Q90 211 146 211Q208 210 260 188L272 216Q214 244 146 246Q76 246 24 222Z', NAVY, M, 4),
        k.pathText('BRITISH COLUMBIA', { along: 'M33 219.500Q90 238.500 146 238.500Q208 238 263 213', h: 21, w: 226, font: 'archivo-narrow-400', fill: M, stroke: M, strokeWidth: 1.300 })),
      k.layer('Rim', k.p(this.cut, 'none', M, 5))
    ]
  }
}
