const BLACK = '#1f1a18'
const RED = '#cf2c20'
const SUN = '#eda91d'
const BLUE = '#2450a8'
const BROWN = '#4a2620'
const WHITE = '#f0efec'

export default {
  id: 'lytton-rafting-capital',
  title: 'Lytton, Rafting Capital of Canada', place: 'Lytton', topic: 'towns',
  listings: ['198356420698'],
  kind: 'enamel', enamel: 'printed', metal: 'gold', size: [300, 243], mm: 27, sizeFrom: 'ruler', ground: BLACK,
  cut: 'M94 4Q97 -2 101 3L119 42Q123 51 129 47L147 24Q151 20 153 26L155 44Q157 51 163 46L170 38Q174 35 178 39Q180 42 184 38L189 33Q193 29 196 35L201 50Q204 56 209 50L217 37Q221 32 224 39L234 72Q237 84 233 97Q249 110 251 126Q252 140 242 155Q242 160 247 162Q276 168 288 184Q297 199 300 224Q299 230 292 228Q264 218 238 220Q212 224 176 236Q138 244 96 243Q58 241 33 233Q27 229 24 212Q20 194 13 180Q12 174 18 171Q32 163 27 156L4 145Q-1 141 5 138L35 125Q40 122 36 116L1 74Q-1 68 7 69L50 82Q58 83 57 76L51 44Q52 38 57 40L77 54Q84 58 86 48Z',
  blurb: 'A loaded raft leaps out of a blazing sun and rides the town’s own name.',
  about: ['Lytton stands where the Thompson River meets the Fraser. The pin puts a big inflatable raft on that water, bow in the air, with its crew in blue.', 'The wave under the raft is a white ribbon that carries the name. Below it runs the claim: “Rafting Capital of Canada”.'],
  details: [
    { part: 'Sun', label: 'The sun', words: 'Red points burst out behind the raft, and the edge of the pin follows them round.' },
    { part: 'Raft', label: 'The raft', words: 'Five paddlers lean into the climb as the dark bow rears up at the right.' },
    { part: 'Lytton', label: 'Lytton, BC', words: 'The letters bend over the crest of the wave, with BC in the blue water underneath.' },
    { part: 'Ribbon', label: 'Rafting Capital of Canada', words: 'The claim follows a white ribbon that rolls like a river.' }
  ],
  links: [{ label: 'Lytton identity', to: { view: 'gallery', logos: 'collected-municipality-lytton' } }],
  backing: { pattern: 'lettered', repeat: 'TAIWAN' }, backSeen: true,
  draw(k) {
    const at = (d, fill, w = 1.800) => k.p(d, fill, BLACK, w)
    const rower = (x, y, s) => k.move(x, y, at('M-5 -14Q-5 -21 1 -21Q7 -20 6 -13Q5 -10 7 -8L12 3L5 10L-4 12L-6 -4Q-7 -9 -4 -11Z', BLUE, 1.800), s, s)
    const lytton = { along: 'M96 200Q124 186 152 171Q180 151 202 143Q220 139 240 150', h: 25, w: 142, slant: 8, font: 'archivo-black-400' }
    const bc = { x: 184, y: 191, h: 20, w: 46, turn: -14, slant: 8, font: 'archivo-black-400' }
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Sun',
        k.p('M36 197L52 182L20 177L47 157L17 143L47 124L11 81L64 95L60 57L86 72L98 14L121 62L143 40L148 69L168 54V90L120 160L70 200Z', RED),
        k.c(118, 139, 63, SUN, BLACK, 1.600)),
      k.layer('Raft',
        at('M213 50L222 38Q230 58 229 74Q228 92 214 108H204L214 84Z', BROWN, 1.400), at('M198 65H210V83H198Z', BLUE), at('M196 85H209L202 110H188Z', BLUE),
        rower(148, 101, 0.850), rower(134, 113, 0.900), rower(119, 125, 0.900), rower(103, 140, 1), rower(90, 145, 1.150),
        at('M75 172Q73 162 84 157L112 137L160 92Q174 81 178 64L190 37Q198 52 195 74L191 96L182 116L130 150L84 186Q75 182 75 172Z', BROWN), k.l('M176 72Q172 86 160 99L88 160M190 44Q190 78 180 110', BLACK, 1.400)),
      k.layer('Wave', at('M96 208Q130 196 150 176Q174 156 206 147Q204 164 220 167Q252 168 276 184Q240 184 205 194Q150 210 96 208Z', BLUE)),
      k.layer('Lytton',
        at('M36 199Q76 190 102 170Q150 126 190 111Q226 99 240 122Q244 136 233 149L226 156Q214 141 194 151Q160 161 130 188Q110 204 90 209Q60 208 36 199Z', WHITE),
        k.pathText('LYTTON', { ...lytton, fill: BLACK, stroke: BLACK, strokeWidth: 3.600 }), k.pathText('LYTTON', { ...lytton, fill: RED }),
        k.text('BC', { ...bc, fill: BLACK, stroke: BLACK, strokeWidth: 3.400 }), k.text('BC', { ...bc, fill: RED })),
      k.layer('Ribbon',
        at('M24 197Q80 214 150 206Q205 191 240 184L281 187Q286 202 288 220Q245 209 200 222Q140 238 80 235Q45 233 33 229Q28 212 24 197Z', WHITE),
        k.pathText('Rafting Capital of Canada', { along: 'M35 218Q75 229 118 228Q160 224 205 211Q240 203 279 207', h: 14.500, w: 238, font: 'jost-400', fill: BLACK, stroke: BLACK, strokeWidth: 0.500 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 4.500))
    ]
  }
}
