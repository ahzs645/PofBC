const [BLUE, WOOD, PINE, RIVER, WHITE, RED, BROWN, BLACK] = ['#1f2596', '#b4541c', '#2c6b48', '#6fae9c', '#e9e9ee', '#7d1f22', '#5a2a26', '#1c1820']

export default {
  id: 'quesnel-golden-anniversary-1978',
  title: 'Quesnel Golden Anniversary', place: 'Quesnel', topic: 'north', year: 1978,
  listings: ['134463484644'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [282, 300], mm: 32, sizeFrom: 'usual', ground: WHITE,
  blurb: 'Fifty years of Quesnel: a miner’s wheel, a flume, tall trees and a big red 50.',
  about: ['Quesnel was incorporated in 1928 and marked its fiftieth year in 1978. This pin gathers the town’s story into a cluster of overlapping shapes, with no two edges alike.', 'A blue wheel holds a shovel and a pick. A timber flume runs behind it to the forest, a pine cone rests on a green slope, and a white ring wraps a bearded prospector and the number 50.'],
  details: [
    { part: 'Wheel', label: 'The wheel', words: 'Quesnel, B.C. runs round a blue rim, with wooden spokes and mining tools between them.' },
    { part: 'Flume', label: 'The flume', words: 'Timber beams in amber enamel, with the grain picked out in gold.' },
    { part: 'Pine cone', label: 'The pine cone', words: 'An open net of gold over brown.' },
    { part: 'Anniversary', label: 'The big 50', words: 'A prospector looks out from beside the red number, above the years 1928 to 1978.' }
  ],
  links: [{ label: 'Quesnel identity', to: { view: 'gallery', logos: 'collected-municipality-quesnel' } }, { label: 'Quesnel’s flag', to: { view: 'flags', flag: 'commons-quesnel-flag' } }],
  backing: { pattern: 'woven', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M82 14Q90 4 104 2Q112 2 114 8H188L200 0Q206 0 209 8L221 26L232 15Q238 14 242 24Q256 44 260 72L268 106L267 114L264 122Q284 150 282 188Q280 232 246 260L218 276Q214 287 200 288Q184 286 164 282Q160 290 144 298Q134 302 124 296Q104 280 90 262L34 208Q26 200 27 190Q12 178 3 164Q-2 154 1 144Q8 136 22 136L32 134Q22 116 22 98Q22 74 36 58Q50 42 74 32L78 20Z',
  draw(k) {
    const m = k.metal
    const shape = (d, fill, w = 2.600) => k.p(d, fill, m, w)
    const line = (d, w = 2) => k.l(d, m, w)
    const word = { font: 'rokkitt-800', fill: m, cx: 191, cy: 184 }
    // Cells of the pine cone, in rows that narrow at both ends.
    const cells = (x, y, rx, ry, turn) => k.rot(turn, x, y, k.p(k.repeat(6, (r) => k.repeat(5, (c) => {
      const u = (c - 2 + (r % 2 ? 0.5 : 0)) * 7.200, v = (r - 2.500) * 7.200
      return (u / rx) ** 2 + (v / ry) ** 2 > 0.780 ? '' : `M${x + u - 2.500} ${y + v - 1.500}L${x + u + 1} ${y + v - 2.800}L${x + u + 2.800} ${y + v + 1}L${x + u - 1} ${y + v + 2.700}Z`
    })), BROWN))
    // The bare gold has a pebbled surface: small raised dots on the sunk metal.
    const pebbles = (cx, cy, r) => k.l(k.repeat(400, (i) => { const a = i * 2.39996, d = 3.300 * Math.sqrt(i); return d > r ? '' : `M${(cx + d * Math.cos(a)).toFixed(1)} ${(cy + d * Math.sin(a)).toFixed(1)}h.1` }), m, 2.600)
    return [
      k.layer('Ground', k.p(this.cut, k.struck), pebbles(138, 48, 34)),
      k.layer('Slope', shape('M22 139Q38 138 44 148L58 160Q60 172 58 184Q62 202 78 210Q84 234 100 248L116 246Q132 266 160 274Q156 286 144 292Q134 297 126 292Q110 280 96 262L38 206Q30 200 31 192H39Q42 189 39 186H29Q16 176 6 162Q0 148 8 142Q14 139 22 139Z', RIVER), k.p('M34 200Q54 212 78 214Q86 236 100 248L116 246Q132 266 158 275Q154 286 143 291Q134 295 127 291Q111 280 97 262Z', PINE),
        line('M12 150Q28 150 40 156M10 160Q28 158 50 168M20 171Q36 168 54 178M46 184Q50 188 56 190M50 206L62 202M62 218L74 212M74 230L84 222M88 242L94 238M102 258Q114 256 122 252M110 268Q122 266 132 260M120 279Q132 276 142 268M132 287Q142 284 150 276', 1.500)),
      k.layer('Flume', shape('M106 12H190L184 23H106Z', WOOD), shape('M86 12L95 10V22L82 22Z', WOOD), shape('M97 7H104L102 31H95Z', WOOD), shape('M167 27H175L168 98H160Z', WOOD), line('M110 15.500Q130 13 150 17T186 15M108 20Q130 18 148 20T182 20M88 15.500H94M86 19H94M170 40L167 60M166 70L164 90', 1.300), line('M112 28H165L158 72M120 34L134 40L132 46L144 50L142 56L152 60', 2.200)),
      k.layer('Trees', shape('M201 6L206 16L204 20L214 32L211 34L220 42L224 32L232 20L238 28L236 34L246 44L242 50L252 62L246 66L256 78L248 82L258 94L250 98L260 112Q230 92 194 95L170 98L176 90L170 88L178 78L172 74L182 64L174 60L186 48L178 44L190 34L184 30L196 18Z', PINE), line('M178 64Q200 66 242 62M188 48Q206 54 216 48T240 52M180 78Q206 72 246 78M182 90Q200 82 214 88T252 90M196 32Q202 36 212 38M228 40L236 42M206 56L200 70M226 58L232 72M214 74L222 84', 1.400)),
      k.layer('Wheel', k.c(91, 98, 64, BLUE, m, 2.800), k.c(91, 97, 47, k.struck, m, 3), pebbles(91, 97, 45),
        k.p('M60 63L68 58L92 90L86 96Z', m), k.p('M66 104L77 118L68 128H57Q52 116 66 104Z', BLACK, m, 1.800), k.p('M72 104L77 100L82 112L78 116Z', m),
        k.p('M102 90L98 84L112 70Q108 64 114 58Q128 62 132 78Q122 84 116 78Z', m), k.p('M117 64L122 72L116 73Z', k.struck), k.p('M92 104L97 101L114 118L108 124Z', m), k.p('M122 108Q126 122 106 134Q112 126 108 120L116 117Q121 114 122 108Z', BLACK, m, 1.800),
        shape('M92 50H98L93 90H134V98H92L87 144H81L86 97H46V90H87Z', WOOD, 2.400), line('M52 94H82M96 94H128M94 56L90 84M88 104L85 138', 1.300),
        k.arcText('QUESNEL', { cx: 91, cy: 98, r: 50.500, h: 11, at: 3, span: 88, font: 'jost-700', fill: m }), k.arcText('B.C.', { cx: 91, cy: 98, r: 61.500, h: 11, at: 184, span: 40, inside: true, font: 'jost-700', fill: m })),
      k.layer('Pine cone', shape('M64 168Q74 158 86 166Q98 178 98 198Q96 210 84 210Q66 206 60 192Q58 176 64 168Z', m, 1.5), cells(79, 187, 18, 23, -14), shape('M84 212Q96 204 108 214Q120 228 114 242Q106 250 94 246Q82 234 80 220Z', m, 1.5), cells(98, 228, 17, 20, -20)),
      k.layer('Anniversary', k.c(191, 184, 86.500, WHITE, m, 3), k.arcText('GOLDEN', { ...word, r: 68, h: 13, at: 0, span: 76 }), k.arcText('ANNIVERSARY', { ...word, r: 82, h: 13, at: 178, span: 128, inside: true }),
        k.c(190, 183, 63, k.struck, m, 3.400), pebbles(190, 176, 48),
        line('M134 192Q148 186 164 186M146 186V176H153L156 160L162 156M206 150L220 158L224 170H232L236 172V184L246 192M212 142L228 152L230 168M240 194L232 188M240 196L244 204', 2.200),
        shape('M163 138.500L182 133V141L174 143.500Q170 145 170 148V152Q171 155 176 157Q179 159 179 163L176 195Q174 200 169 201L155 204.500L156.500 188L168 186.500L169.500 172L167 168L160 169.500Z', RED),
        shape('M187 142Q188 133 199 132.500Q210 133 210.500 143L206 180L199 200Q184 203 181.500 196ZM193.500 147L190 188H197.500L202 147Q198 139 193.500 147Z', RED, 2.200),
        k.p('M200 177Q214 170 228 175Q234 182 233 190Q236 196 232 200Q234 212 226 216Q212 222 204 214Q198 206 200 196Q196 190 200 177Z', m, k.struck, 1.600), k.l('M200 191Q216 188 233 192M204 199H211M218 199H226M208 206Q215 202 223 206M212 210H219M206 183L212 180M218 178L220 184M226 180L227 186', k.struck, 1.900),
        line('M156 212Q172 202 198 204M172 220Q184 216 196 218M176 225H200', 2.400), k.arcText('1928-1978', { cx: 190, cy: 183, r: 58.500, h: 10, at: 183, span: 92, inside: true, font: 'jost-700', fill: m })),
      k.layer('Rim', k.p(this.cut, 'none', m, 5))
    ]
  }
}
