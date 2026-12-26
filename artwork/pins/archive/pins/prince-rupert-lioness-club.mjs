import { lionsBadge } from './mcbride-lions-grizzly.mjs'

const [GREEN, ORANGE, LOG, FISH, WHITE] = ['#1f5a22', '#c94c17', '#431412', '#0e2b27', '#f1ece2']

export default {
  id: 'prince-rupert-lioness-club',
  title: 'Prince Rupert Lioness Club', place: 'Prince Rupert', topic: 'north',
  listings: ['187861779097'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [228, 292], mm: 33, sizeFrom: 'ruler', ground: FISH,
  blurb: 'In a rainy town, even the fish carries an umbrella.',
  about: ['A smiling dark fish stands on its tail in front of a log, holding up a big orange umbrella with one fin. It is Prince Rupert’s weather told as a joke.', 'The club’s name is on a green scroll above. A tiny Lioness emblem, two curly Ls with a blue disc between them, is cut into the log.'],
  details: [
    { part: 'Fish', label: 'The fish', words: 'Its tail fans out below the log, and one fin wraps the umbrella’s handle.' },
    { part: 'Umbrella', label: 'The umbrella', words: 'Bright orange panels between fine silver ribs.' },
    { part: 'Scroll', label: 'The scroll', words: 'Prince Rupert Lioness Club, B.C. Canada, on a sheet curled at both ends.' },
    { part: 'Log', label: 'The log', words: 'The cut end shows its growth rings.' }
  ],
  links: [{ label: 'Prince Rupert identity', to: { view: 'gallery', logos: 'collected-municipality-prince-rupert' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin', text: [{ lines: ['MADE IN TAIWAN', 'REPUBLIC OF CHINA'], x: 0, y: -0.26, style: 'sunk' }] }, backSeen: true,
  cut: 'M30 44Q30 34 40 29Q48 25 58 24L143 18V8Q144 1 160 0H178Q193 1 194 8V56Q193 64 184 70L176 74Q196 92 206 122Q212 136 215 152L212 155Q190 157 173 171Q163 161 157 164L156 184L206 187Q226 192 228 214Q227 256 202 270L143 265V283Q140 292 130 291L101 272L70 285Q54 287 53 274L56 260L9 256Q1 242 0 222Q1 196 20 181L74 183L86 176L92 162L90 150L81 149Q66 125 46 117Q46 110 56 98Q38 97 31 90Z',
  draw(k) {
    const m = k.metal
    const shape = (d, fill, w = 2.800) => k.p(d, fill, m, w)
    const line = (d, w = 2) => k.l(d, m, w)
    const word = { font: 'jost-500', fill: m, turn: -3 }
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Scroll', shape('M32 44Q33 32 58 26L145 20V8Q147 3 168 2Q191 3 192 8V56Q190 68 170 70L76 76V88Q68 97 50 96Q36 95 33 88Z', GREEN), line('M75 76V42Q72 34 58 35Q42 36 41 44Q44 52 58 51Q66 50 65 46Q62 42 54 45Q46 45 48 41M145 10Q150 18 168 18Q188 17 191 9M151 9Q154 13 166 13Q182 12 182 8Q178 5 170 6Q160 8 164 11'),
        k.text('PRINCE RUPERT', { ...word, x: 131, y: 35, h: 9, w: 96 }), k.text('LIONESS CLUB', { ...word, x: 131, y: 52, h: 9, w: 86 }), k.text('B.C. CANADA', { ...word, x: 132, y: 68, h: 9, w: 70 })),
      k.layer('Umbrella', shape('M50 114Q62 92 84 82Q106 74 128 74Q168 74 190 106Q206 130 212 151Q190 154 172 168Q158 155 134 146Q104 142 82 146Q68 124 50 114Z', ORANGE), line('M50 114Q78 100 101 113Q134 100 162 125Q192 122 212 151M101 113Q106 96 120 83M162 125Q160 102 150 84M82 146Q88 130 95 122M170 139Q175 154 172 168M113 135L127 111M120 134L134 112')),
      k.layer('Log', shape('M20 184H206Q222 192 226 214Q224 254 200 267L10 254Q2 240 2 222Q4 198 20 184Z', LOG), k.rot(8, 201, 228, k.e(201, 227, 25, 39, ORANGE, m, 2.600) + [18, 12, 6].map((r) => k.e(202, 226, r, r * 1.650, 'none', m, 1.800)).join('')),
        line('M62 206L87 211M56 215L86 221M53 229L80 231M27 239L68 241M42 247L57 249M163 204H178M138 217H172M130 233Q150 231 170 236M145 252L172 256', 1.800),
        line('M29 197Q30 188 38 190Q38 196 31 200Q36 200 42 189M14 226Q18 219 26 222Q28 226 20 226Q32 224 38 227Q44 228 47 223', 2), lionsBadge(k, 30, 211, 7.500, '#24409c')),
      k.layer('Handle', k.l('M100 164L87 190Q86 200 78 200Q70 200 70 189', m, 9), k.l('M100 164L87 190Q86 200 78 200Q70 200 70 189', ORANGE, 5)),
      k.layer('Fish', shape('M92 153Q98 134 120 133Q141 127 152 137Q158 146 156 166V184Q152 204 130 209Q116 214 115 224Q120 240 132 252L141 264V283Q138 290 130 288L102 269L70 282Q57 284 56 274Q60 255 80 240Q94 226 97 204Q95 194 89 184L97 169Q102 161 93 159L104 157Z', FISH),
        k.c(115, 146.500, 4.600, WHITE, m, 1.800), k.c(115, 146.500, 1.500, FISH), line('M134 146Q134 160 122 166Q108 172 97 168M127 154Q124 161 113 160M124 162Q118 166 111 165M130 133Q148 138 155 147', 1.800),
        line('M88 183Q112 186 136 180M91 187Q110 192 130 184M95 191Q114 196 134 183M100 194Q120 200 138 181M108 197Q124 200 139 187', 1.800), line('M62 279L84 247M75 277L92 247M88 273L98 250M102 269L104 250M114 276L108 249M126 284L116 250', 1.800)),
      k.layer('Rim', k.p(this.cut, 'none', m, 4.500))
    ]
  }
}
