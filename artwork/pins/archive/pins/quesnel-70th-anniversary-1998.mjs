const [SKY, BROWN, WHITE, GREEN, RED, BLUE] = ['#1a79c4', '#3a160a', '#eef0f8', '#1d5a26', '#a8161c', '#4b93cf']

export default {
  id: 'quesnel-70th-anniversary-1998',
  title: 'Quesnel 70th Anniversary', place: 'Quesnel', topic: 'north', year: 1998,
  listings: ['257638231351'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 247], mm: 32, sizeFrom: 'usual', ground: SKY,
  blurb: 'Goldpan City at seventy, with a waterwheel, a bundle of logs and a row of flowers.',
  about: ['For its seventieth anniversary Quesnel put its whole tourist picture on one pin. The big white gold pan at the centre leans back with a nugget in it and the words Goldpan City round its lip.', 'Around it are the rest of the town’s stories: a waterwheel, logs strapped together, forest, a snowy mountain and garden flowers. A white scroll unrolls across the front with the city’s name.'],
  details: [
    { part: 'Gold pan', label: 'The gold pan', words: 'Lines burst from a nugget at the bottom of the pan.' },
    { part: 'Waterwheel', label: 'The waterwheel', words: 'Dark spokes and paddles on bare gold.' },
    { part: 'Sky', label: '70th Anniversary, 1928-1998', words: 'Gold letters follow the curve of a blue sky.' },
    { part: 'Flowers', label: 'The flowers', words: 'Red, white, red and blue along the bottom edge.' }
  ],
  links: [{ label: 'Quesnel identity', to: { view: 'gallery', logos: 'collected-municipality-quesnel' } }, { label: 'Quesnel’s flag', to: { view: 'flags', flag: 'commons-quesnel-flag' } }, { label: 'Quesnel’s golden anniversary', to: { view: 'pins', pin: 'quesnel-golden-anniversary-1978' } }],
  backing: { pattern: 'waffle' }, backSeen: true,
  cut: 'M12 62L11 44Q12 30 22 22Q46 8 78 4Q140 -1 200 1Q228 4 244 22L264 52L286 78Q294 96 294 118L295 130Q300 134 300 142L292 164L268 206Q252 220 230 221L216 224L200 238L166 242L152 247L140 241L120 239L104 247H76L72 241L54 244L38 236L28 220L22 200L8 178L1 156L0 120V76Q2 66 12 62Z',
  draw(k) {
    const m = k.metal
    const dark = (d, w = 2.600) => k.l(d, BROWN, w)
    const tree = (x, y, s) => k.shift('M0 0L7 11L4 11L11 21L7 21L14 32H3V37H-3V32H-14L-7 21L-11 21L-4 11L-7 11Z', { x, y, scale: s })
    const flower = (x, y, r, fill) => k.repeat(12, (i) => k.rot(30 * i, x, y, k.p(`M${x} ${y - 4}Q${x - 7} ${y - r * 0.700} ${x - 3} ${y - r}H${x + 3}Q${x + 7} ${y - r * 0.700} ${x} ${y - 4}Z`, fill, m, 0.700))) + k.c(x, y, 4.500, k.struck, m, 1.600)
    return [
      k.layer('Ground', k.p(this.cut, k.struck)),
      k.layer('Sky', k.p('M15 56L16 38Q17 28 26 24Q48 10 80 6Q140 2 200 4Q226 7 240 24L260 54L283 80Q291 98 291 120L292 126L276 138L270 128Q272 112 268 98Q260 88 250 84L232 58L216 38Q200 32 192 32L142 27L116 48L100 30L93 47L72 28L62 44L56 34L46 40L42 36L36 52L28 49L22 56Z', SKY, m, 2.400),
        k.pathText('70th ANNIVERSARY', { along: 'M27 39Q48 29 68 27Q110 24 160 23Q196 21 216 29Q228 34 238 45', h: 11, font: 'rokkitt-800', fill: m, fit: true }), k.pathText('1928-1998', { along: 'M240 50Q256 66 266 82Q278 96 279 124', h: 11, font: 'rokkitt-800', fill: m, fit: true })),
      k.layer('Mountain', k.p('M116 50L133 38L142 28L170 32L192 31L214 38L231 57Q210 53 194 59Q180 62 160 61L150 52Z', BROWN, m, 1.600), k.p('M136 37L145 31H158L163 37L150 38ZM179 37L193 30L213 38L208 42L190 37ZM167 43L175 41L184 44L179 47Z', WHITE)),
      k.layer('Forest', k.p(tree(20, 50, 0.500) + tree(29, 49, 0.600) + tree(45, 35, 0.800) + tree(57, 33, 0.800) + tree(72, 28, 0.950) + tree(101, 31, 0.900), GREEN, m, 1.500), k.p('M160 74Q170 64 188 67Q178 74 164 80ZM202 67L220 65L216 69L204 69ZM228 73Q242 72 248 82Q238 80 228 73Z', GREEN),
        k.l('M224 82Q242 84 250 92M228 90Q246 92 258 102M242 104Q258 108 264 122M250 122Q260 128 264 136M244 134Q256 140 262 150M238 144Q248 150 250 156', GREEN, 4), k.p('M10 170Q18 158 32 162Q46 154 58 164Q58 172 44 176Q38 188 28 198Q22 184 12 178Z', GREEN), k.l('M14 170L30 176M22 164L34 178M40 160L36 178M54 166L38 182M20 182L32 184', m, 1.800)),
      k.layer('Waterwheel', k.e(26, 117, 20, 36, 'none', BROWN, 5.500), k.p('M22 80Q46 78 56 100Q64 124 58 150L48 150Q54 122 44 100Q36 84 22 80Z', k.struck, BROWN, 2), dark('M34 80L44 77M39 86L50 83M44 93L55 90M47 101L58 98M49 109L60 107M50 118L61 117M50 127L61 127M50 136L60 137M49 145L58 146', 4), dark('M11 74L26 117L34 154M26 117L16 86M26 117L38 92M26 117L8 104M26 117L45 117M26 117L42 138M26 117L10 134M26 117L20 150', 2.800), k.c(26, 117, 4, BROWN, m, 1.600), k.l('M4 146L20 158M10 140L22 150M4 156L14 162', m, 2.400)),
      k.layer('Lake', k.p('M158 98L200 86L214 82L206 94L192 101L184 98L180 118L176 100L168 98L164 106ZM144 140Q148 124 158 112Q160 126 152 140Q146 146 144 140Z', BLUE, m, 1.500)),
      k.layer('Logs', k.p('M221 80Q230 96 244 108Q250 118 246 128L228 156Q220 160 212 157L226 134L236 118L222 98L208 101Z', WHITE, m, 2), k.p('M218 95L234 112L230 122L222 126L176 156Q160 160 156 150Q152 142 158 138L208 104Z', k.struck, BROWN, 2.200), dark('M162 140L212 106M168 146L218 110M174 151L224 116M212 102L228 122', 2.400), [[160, 146], [168, 150], [176, 152], [184, 151]].map(([x, y]) => k.c(x, y, 5, m, BROWN, 1.800)).join('')),
      k.layer('Gold pan', k.p('M61 176Q56 140 72 104Q90 72 112 56Q134 46 148 60Q160 78 156 100Q148 132 122 158L96 172Z', WHITE, m, 3), k.l('M94 78Q64 112 64 160', BROWN, 2.600), k.p('M96 166Q92 134 112 108Q130 86 144 87Q153 92 151 108Q144 134 122 158Z', WHITE, BROWN, 2.800), dark('M99 135L106 142M97 146L103 148M106 120L111 136M115 111L117 135M138 109L126 131M145 119L128 137M137 140L128 142', 2.200), k.p('M102 156Q100 150 106 145Q104 140 112 138Q126 134 126 142Q126 150 118 152L112 160Q104 162 102 156Z', m, BROWN, 2.200),
        k.pathText('GOLDPAN CITY', { along: 'M84 165Q82 130 100 102Q120 76 148 71', h: 11, font: 'libre-baskerville-700', fill: BROWN, fit: true })),
      k.layer('Scroll', k.p('M46 199Q58 176 88 166Q112 158 146 157Q186 158 210 161Q242 158 270 148L292 134Q298 136 296 146L276 180L260 184L250 200Q236 212 210 212Q180 210 140 205Q86 194 60 195Q52 196 46 199Z', WHITE, m, 2.200), k.p('M292 133Q299 136 297 146L272 182L262 182L284 146ZM262 184L267 188L256 204Q244 216 226 219L225 215Q246 208 250 198Z', WHITE, m, 2), dark('M286 146L266 178M290 150L272 178', 2),
        k.text('QUESNEL', { x: 165, y: 182, h: 13.500, w: 152, font: 'libre-baskerville-700', slant: 22, turn: 3.500, fill: BROWN }), k.text('BRITISH COLUMBIA - CANADA', { x: 148, y: 198, h: 7, w: 168, font: 'jost-700', slant: 14, turn: 6.500, fill: BROWN })),
      k.layer('Flowers', k.p('M144 218L152 210L158 220L160 236L150 244L143 238ZM198 218L208 222L200 226Z', GREEN), k.p('M30 204L44 202L52 204L88 198L70 212L62 218L68 236L54 238L40 232L32 218Z', RED), k.l('M32 214L62 212M34 224L62 214M42 232L62 218M56 236L64 220M52 203L60 210', m, 1.600), flower(134, 222, 17, RED), flower(169, 222, 18, BLUE),
        k.p('M100 218Q88 216 88 208Q92 202 98 206Q100 200 108 203Q112 208 108 216Q114 202 124 206Q130 212 116 217Q128 218 128 228Q124 236 114 234L108 227Q114 240 102 244Q92 242 90 238L100 227Q92 236 80 233Q74 224 78 217Q88 214 100 218Z', WHITE, m, 1.800), dark('M96 206L101 214M109 206L108 216M122 208L112 217M124 226L110 222M103 240L102 228M80 225L96 223', 2), k.c(104, 222, 4.200, m, BROWN, 1.800)),
      k.layer('Rim', k.p(this.cut, 'none', m, 4))
    ]
  }
}
