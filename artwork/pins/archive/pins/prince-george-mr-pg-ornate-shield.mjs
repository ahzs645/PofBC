const [GOLD, BROWN, RED, YELLOW, WHITE] = ['#b8953a', '#6d2a14', '#86201a', '#efb83a', '#f3eee2']

// The frame's left half from the top middle to the bottom middle: control and end points.
const HALF = [[104, 0, 103, 6], [103, 13, 98, 19], [92, 23, 89, 22], [84, 10, 71, 11], [56, 13, 56, 29], [56, 38, 50, 41], [44, 35, 36, 37], [26, 41, 26, 54], [27, 68, 36, 75], [14, 83, 4, 105], [-1, 114, 0, 123], [2, 134, 9, 137], [0, 150, 1, 171], [2, 184, 15, 187], [21, 192, 18, 203], [11, 212, 12, 222], [16, 238, 34, 239], [42, 239, 46, 241], [38, 248, 39, 260], [42, 271, 52, 274], [50, 285, 42, 296], [72, 297, 88, 281], [94, 274, 98, 271], [104, 275, 105, 283], [107, 293, 116, 293]]
const right = HALF.map(([cx, cy], i) => [232 - cx, cy, ...(i ? [232 - HALF[i - 1][2], HALF[i - 1][3]] : [116, 0])]).reverse()
const curve = (points) => points.map((q) => `Q${q.join(' ')}`).join('')

export default {
  id: 'prince-george-mr-pg-ornate-shield',
  title: 'Mr. PG on a shield',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['296872248834'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [232, 296], mm: 17, sizeFrom: 'ruler', ground: GOLD,
  blurb: 'A curly silver frame, fit for a palace mirror, with Mr. PG and a Canadian flag inside.',
  about: ['Somebody decided Mr. PG deserved a grand frame. It is all scrolls, shells and little silver balls, and in the middle is a small gold shield with Prince George’s log man on it.', 'He stands with one hand on his hip and a Canadian flag in the other, while the city and the province run down the two sides of the shield.'],
  details: [
    { part: 'Frame', label: 'The frame', words: 'Thick cast metal, with curls at the shoulders and leaves at the foot.' },
    { part: 'Mr. PG', label: 'Mr. PG', words: 'A yellow face, a brown cap and a body of plain brown blocks.' },
    { part: 'Flag', label: 'The flag', words: 'A small Canadian flag flies from a yellow pole.' },
    { part: 'Lettering', label: 'City and province', words: 'Dark red letters follow both edges down to the point.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { fitting: 'rubber-clutch' }, backSeen: true,
  cut: `M116 0${curve(HALF)}${curve(right)}Z`,
  draw(k) {
    const both = (d) => d + k.shift(d, { sx: -1, x: 232 })
    const block = (d) => k.p(d, BROWN)
    const inset = 'M78 75H154Q158 100 193 109Q197 150 185 185Q168 238 116 272Q64 238 47 185Q35 150 39 109Q74 100 78 75Z'
    const word = { h: 12, fit: true, font: 'archivo-narrow-700', fill: RED }
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Frame',
        k.l(both('M105 13H116M107 20Q101 50 84 60M113 22Q112 44 104 60M97 26Q92 50 78 52Q62 49 63 32Q65 19 75 20Q84 23 81 32Q77 39 71 34M57 45Q55 64 44 67Q33 65 33 54Q35 44 42 46Q48 50 43 56M65 52Q61 68 48 76M72 60Q66 80 40 90M56 78Q24 88 13 112M46 88Q22 100 20 118M36 98Q27 118 27 132Q24 146 14 146Q9 158 11 164M32 108Q34 130 26 152Q24 170 32 190Q44 208 43 224M34 142Q34 170 42 192Q56 218 60 236M21 196Q36 208 32 214M52 243Q74 240 80 258Q84 274 58 290M64 250Q74 260 64 274Q56 284 50 291M88 262Q92 268 96 268'), k.struck, 2.200),
        k.p(both(k.ellipse(12, 123, 5) + k.ellipse(15, 173, 6) + k.ellipse(27, 222, 7) + k.ellipse(54, 257, 7)) + k.ellipse(116, 283, 4), 'none', k.struck, 2.200), k.p('M116 26L122 58H110Z', k.struck), k.l('M88 66H144', k.struck, 2.600)),
      k.layer('Shield', k.p(inset, k.struck, k.struck, 9), k.p(inset, GOLD, k.metal, 3)),
      k.layer('Mr. PG',
        block('M113 137H121V144H113Z'), block('M102 144H131V187H102Z'), block('M103 145L82 161L90 182L99 180L93 163L103 157Z'), block('M130 147L145 170L166 165V160L148 161L135 146Z'), block('M105 188L96 224H103L113 188Z'), block('M114 188L118 224H126L122 188Z'),
        k.p('M92 184L99 179L104 181L99 185L101 193L97 194L95 188L93 194L90 193Z', YELLOW), k.p(k.rect(14, 34, 1, 108.500, 148.500), YELLOW), k.p(k.rect(10, 13, 1, 110.500, 151), BROWN), k.p(k.rect(10, 14, 1, 110.500, 166), BROWN), k.text('P', { x: 115.500, y: 162, h: 9, w: 5.500, font: 'arimo-700', fill: YELLOW }), k.text('G', { x: 115.500, y: 177.500, h: 9, w: 6, font: 'arimo-700', fill: YELLOW }),
        k.p('M101 109Q103 96 118 95Q134 96 138 111Z', BROWN), k.c(119, 121, 15, YELLOW), k.p('M103 111Q119 101 137 111Z', BROWN), k.c(113, 117.500, 2.400, BROWN), k.c(127, 117.500, 2.400, BROWN), k.p('M118.500 119L121.500 125H117Z', BROWN), k.l('M108 114L113 111.500M125 111.500L131 114M112 129Q119 134 127 128', BROWN, 1.800)),
      k.layer('Flag', k.l('M141 116L158 156', YELLOW, 2.600), k.p('M144 115L172 112L177 127L151 132Z', WHITE), k.p('M144 115L151 114.200L157.500 130.800L151 132ZM165 112.800L172 112L177 127L171 128.200Z', RED), k.p(k.shift(k.leaf, { scale: 0.110, x: 155.500, y: 116.500, turn: -8 }), RED)),
      k.layer('Lettering', k.pathText('PRINCE GEORGE', { ...word, along: 'M50 133Q54 198 98 246' }), k.pathText('BRITISH COLUMBIA', { ...word, along: 'M124 252Q178 214 190 137' })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 4))
    ]
  }
}
