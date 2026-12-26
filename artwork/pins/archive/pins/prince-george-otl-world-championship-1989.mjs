import { shift } from '../../../../scripts/pins/archive/kit.mjs'
const ID = 'prince-george-otl-world-championship-1989'
const [RED, GREEN, CREAM] = ['#9c1a1c', '#0f4a33', '#d2cbb0']

export default {
  id: ID,
  title: '14th O.T.L. World Championship, 1989',
  place: 'Prince George',
  topic: 'games',
  listings: ['257672803458'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 223], mm: 32, sizeFrom: 'usual', ground: '#d6aa51', when: '1989',
  blurb: 'The whole world drawn as a softball, with a championship written across it.',
  about: ['Prince George called itself host to the world in 1989, for the 14th O.T.L. World Championship.', 'Softball players would read O.T.L. as Over the Line, the game for teams of three. The pin itself gives only the letters, but the stitched ball behind them points the same way.'],
  details: [
    { part: 'Ball', label: 'The ball', words: 'Rows of stitches cross North and South America, so the globe is a softball too.' },
    { part: 'Script', label: 'World Championship', words: 'Red team-jersey script, with a sweeping tail that carries the name of the city.' },
    { part: 'Date', label: '1989', words: 'Big red numerals stand on top of the globe and make the pin’s square shoulder.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'stippled', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M85 6Q150 -4 204 0Q222 8 220 26Q218 42 206 53Q224 70 231 91L240 88Q246 76 254 72Q260 74 266 90L276 98Q296 100 300 116Q300 132 290 138Q274 144 270 148L264 157L227 148Q222 164 212 173V192H232Q238 193 238 199V223H96Q78 214 78 194Q79 182 86 176L42 188L18 168Q10 150 8 138L0 118L26 101Q38 102 46 105L72 88Q78 70 90 60L85 50Z',
  draw(k) {
    const m = k.metal
    // "World" is drawn; the rest of the script is traced.
    const words = k.traced(ID, 'words') + 'M10 121L21 111.500Q27 109.500 31 112.500L24 124L31 116L33 131L35 107L41 108L37 135L36.500 157H33L28 145L23 154L20 151L17 128L19 124Q14 122.500 11 128ZM40 150Q38 138 41 121Q43 118 46 118L50 123L51 113Q55 107 58.500 108L59 120Q57 126 60 132L61 121Q62 108 67 98Q70 94 73 98Q74 108 71 122L73 130L75 117Q77 110 83 110.500L88 90Q90 88 92.500 95L89 122L92 124Q92 133 82 132.500L77 134Q74 141 67 141L63 139Q60 145 54 144Q52 142 54 131Q49 134 49 146Q45 152 41 152ZM43 141.500H45.500V134H43.500ZM66 120H69V112H67ZM78 127L81 126.500L82 117H80.500Z'
    const nine = 'M125 6C137 6 144 13 144 22C144 33 138 40 129 41H120Q118 38 121 35L128 30C117 31 112 25 112 18.500C112 11 117 6 125 6ZM126.500 16.500A4 3.300 0 1 0 126.500 23.100A4 3.300 0 1 0 126.500 16.500Z'
    const big = (...d) => k.p(d.join(''), RED, k.struck, 2)
    // Stitches: a seam and a pair of barbs at each point along it.
    const stitch = (points) => k.l(points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('') + points.slice(1, -1).map(([x, y]) => `M${x - 5} ${y - 3.5}L${x} ${y + 1.5}L${x + 5} ${y - 4.5}`).join(''), m, 2.600)
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Ball',
        k.p('M94 68Q108 66 112 74L116 86Q100 90 78 110Q74 86 94 68ZM183 72Q196 74 203 61Q218 76 222 96L180 96ZM90 162Q124 148 160 144L168 162L170 178H138V192L130 190Q120 172 92 170ZM200 144H221Q216 158 206 166H196Z', CREAM, k.struck, 1.2),
        k.p('M98 65L104 56L124 46L142 42L170 43Q190 48 198 57L200 64L195 74L186 68L181 88L170 98H122L113 72Z', GREEN),
        k.p('M160 144H198L200 153L188 172L184 186L168 188L170 162Z', GREEN),
        k.p('M121 76L131 53L146 50L160 49L167 60L169 72L166 76Z', m), k.l('M146 50L151 43M167 60L176 66L181 60M114 87L150 86L157 95M121 76H168L178 70', m, 2.400),
        stitch([[106, 54], [111, 66], [119, 80], [124, 92], [128, 100]]), stitch([[199, 50], [191, 58], [182, 74], [177, 88], [173, 100]]), stitch([[122, 148], [115, 158], [104, 168], [98, 174]]), stitch([[182, 143], [187, 152], [196, 162], [203, 172]]),
        k.text('14', { x: 149, y: 74, h: 21, w: 31, font: 'archivo-narrow-700', fill: CREAM, stroke: k.struck, strokeWidth: 1.4 }), k.text('TH', { x: 175, y: 59, h: 8.5, w: 15, font: 'graduate-400', fill: m, stroke: m, strokeWidth: 1.2 })),
      k.layer('Date', big('M97 9L109 10V51L99 50Z', nine, 'M159 4C168 4 173 9 172.500 16Q172 20 169 22Q174 26 173.500 32C173 38 167 42 159.500 42C151 42 146 38 146 31.500Q146 26 151 22.500Q147 20 147 15.500C147 9 151 4 159 4ZM160 11.500A4 3 0 1 0 160 17.500A4 3 0 1 0 160 11.500ZM160 27.500A4 3 0 1 0 160 33.500A4 3 0 1 0 160 27.500Z', shift(nine, { x: 65, y: 0.5, sx: 1, sy: 1.08 }))),
      k.layer('Script', k.p('M31 162Q80 145 124 134Q168 122 212 127Q240 131 260 139L276 128L262 149Q220 142 180 142Q130 146 90 160Q70 168 43 179Z', RED, m, 4), k.p(words, m, m, 3.500), k.p(words, RED),
        k.pathText('PRINCE GEORGE B.C.', { along: 'M44 174Q118 140 203 137.500', h: 9.500, w: 160, font: 'graduate-400', fill: m, stroke: m, strokeWidth: 1.1 })),
      k.layer('O.T.L.', big('M109 174A23.500 22.500 0 1 0 109 219A23.500 22.500 0 1 0 109 174ZM109 190.500A5.500 5.500 0 1 1 109 201.500A5.500 5.500 0 1 1 109 190.500Z', 'M138 173L178 171V183H166V217L152 218V184H138Z', 'M189 170H202V202H220V213H191Z', k.ellipse(137, 214.500, 4), k.ellipse(176, 212.500, 4), k.ellipse(230, 210, 4.500))),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
