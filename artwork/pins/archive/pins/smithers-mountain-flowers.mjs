const [NAVY, CREAM, WHITE, GREEN, GREY] = ['#1c2288', '#f2eb9d', '#f6f6f4', '#2f6b49', '#83888d']
/** The height of the name's top and foot at each x, for letters squeezed under an arch. */
const curve = (points) => (x) => { const i = Math.max(0, Math.min(points.length - 2, points.findIndex(([at]) => at > x) - 1)); const [[a, b], [c, d]] = [points[i], points[i + 1]]; const u = (x - a) / (c - a); return b + (d - b) * (u * u * (3 - 2 * u) * 0.4 + u * 0.6) }
const TOP = curve([[30, 84], [44, 70], [66, 52], [96, 38], [130, 33], [164, 38], [194, 54], [216, 78], [232, 98]])
const FOOT = curve([[30, 101], [62, 101], [84, 97], [105, 82], [130, 75], [155, 80], [176, 95], [196, 106], [232, 107]])

const ID = 'smithers-mountain-flowers'

export default {
  id: ID,
  title: 'Smithers mountain and flowers', place: 'Smithers', topic: 'north',
  listings: ['147695656050'],
  kind: 'enamel', enamel: 'hard', metal: 'silver',
  size: [260, 300], mm: 17, sizeFrom: 'ruler', ground: NAVY,
  blurb: 'An alphorn player stands on a cream and blue mountain, with white flowers at the foot.',
  about: ['Everything Smithers likes about itself is on this small oval. There is the snowy mountain, the alphorn player and a bank of white blossoms below.', 'The sky is bare hammered silver, and the name swells into an arch over the player’s head.'],
  details: [
    { part: 'Name', label: 'Smithers', words: 'Bulging blue letters fill an arch, tallest in the middle.' },
    { part: 'Player', label: 'The alphorn player', words: 'A silver figure rests the bell of the long horn on the slope.' },
    { part: 'Mountain', label: 'The mountain', words: 'Cream snow runs down in ragged streaks into deep blue forest.' },
    { part: 'Flowers', label: 'The flowers', words: 'White four-petalled blossoms with small green leaves.' }
  ],
  links: [{ label: 'Smithers identity', to: { view: 'gallery', logos: 'collected-municipality-smithers' } }, { label: 'Smithers alphorn player', to: { view: 'pins', pin: 'smithers-alphorn' } }],
  backing: { pattern: 'hammered', fitting: 'butterfly-clutch', text: [{ lines: ['TAIWAN'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M0 150C0 56 48 0 130 0C212 0 260 56 260 150C260 244 212 300 130 300C48 300 0 244 0 150Z',
  draw(k) {
    const inner = k.shift(this.cut, { scale: 0.872, about: [130, 150] })
    const warp = (markup) => markup.replace(/ d="([^"]+)"/, (_, d) => ` d="${d.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g, (__, x, y) => { const [top, foot] = [TOP(+x), FOOT(+x)]; return `${(+x).toFixed(1)} ${(foot - (1 - +y) * (foot - top)).toFixed(1)}` })}"`)
    const letters = warp(k.text('SMITHERS', { x: 131, y: 1, h: 1, w: 196, font: 'caprasimo-400', fill: NAVY }))
    const grain = k.repeat(330, (i) => { const [x, y] = [24 + (i * i * 3.7 + i * 53.3) % 212, 102 + (i * 41.9) % 178]; return y > 212 && y < 226 ? '' : `M${x.toFixed(1)} ${y.toFixed(1)}h.01` })
    const leaf = (x, y, turn, s = 1) => k.rot(turn, x, y, k.p(`M${x - 13 * s} ${y}Q${x} ${y - 10 * s} ${x + 13 * s} ${y}Q${x} ${y + 9 * s} ${x - 13 * s} ${y}Z`, GREEN, k.metal, 2.200))
    return [
      k.layer('Ground', k.p(this.cut, k.metal), k.l(grain, k.struck, 1.700)),
      k.layer('Name', letters, k.text('BRITISH', { x: 55, y: 118.500, h: 10.500, w: 60, font: 'arimo-700', fill: k.struck }), k.text('COLUMBIA', { x: 199, y: 123, h: 10.500, w: 70, font: 'arimo-700', fill: k.struck })),
      k.layer('Mountain',
        k.p('M4 140L20 131Q26 130 27 138L30 150L34 160L40 168L42 178L47 184L52 192L60 194L68 204L82 207L98 203L104 209L122 202L150 198L172 184L186 172L208 199L216 186L224 176L230 162L240 152L256 146V222H4Z', NAVY, k.metal, 2.600),
        k.l('M28 144L25 147M31 154L27 158M34 163L28 168M39 173L31 180M44 183L36 189M227 170L232 174M221 181L227 187M233 160L238 165M214 191L219 197M118 206Q130 200 142 206Q152 212 160 206M126 214Q138 209 150 215', k.metal, 2.200),
        k.p('M41 165Q60 158 76 154Q92 151 102 160Q110 169 122 170L177 165L182 172L160 184L155 196L128 201L104 203L78 203L62 199L56 184L46 178Z', k.metal), k.l('M41 165Q60 158 76 154Q92 151 102 160Q110 169 122 170L177 165', k.struck, 1.600),
        k.p('M43 167Q62 161 78 157Q92 155 100 162L109 171L120 176L117 183L110 180L106 188L98 184L90 190L84 181L76 187L68 181L58 183L50 178Z', CREAM), k.p('M60 187L68 185L78 193L88 192L98 188L104 192L100 198L84 199L70 197ZM126 176L140 172L158 171L177 168L179 172L166 178L160 182L154 192L144 190L138 184L130 186L124 182ZM108 190L120 188L128 192L116 198Z', CREAM),
        k.l('M52 169L60 172M66 164L74 162M92 165L96 174L104 180M80 176L74 184M136 174L144 182M150 172L154 180M128 180L136 182M146 186L152 188M166 172L164 177M62 176L70 177', k.struck, 2), k.p(k.traced(ID, 'cream'), CREAM)),
      k.layer('Player', k.p('M126 88Q131 81 137 86L139 99L144 109Q142 122 141 132L139 146L138 170H121Q124 156 122 142L120 130Q119 112 122 102L126 97Z', k.metal, k.struck, 2.200), k.l('M127 97H136M122 116L133 110L142 112M121 129H140M129 131L127 166M134 131L133 166M125 105L128 111', k.struck, 1.800), k.p('M142 126L148 135L143 137Z', CREAM, k.struck, 1.200), k.l('M140 104L174 160', k.struck, 6.500), k.l('M140 104L174 160', k.metal, 3), k.p('M170 164Q172 155 181 154Q188 158 183 167Q176 171 170 164Z', CREAM, k.struck, 2.400)),
      k.layer('Flowers', k.p('M10 222H250V300H10Z', k.metal), k.l(grain.replace(/M[\d.]+ ([\d.]+)h\.01/g, (dot, y) => +y > 228 ? dot : ''), k.struck, 1.700), k.l('M12 222H248', k.struck, 1.600),
        ...[[68, 238, -8], [84, 235, 24, 0.7], [113, 236, 50, 0.7], [174, 239, -14, 0.9], [161, 261, -36, 0.8], [106, 280, 20, 0.7]].map((at) => leaf(...at)),
        k.p(k.traced(ID, 'white'), k.struck, k.struck, 4), k.p(k.traced(ID, 'white'), WHITE), [[96, 252], [126, 256], [165, 272]].map(([x, y]) => k.e(x, y, 3.400, 1.800, k.struck)).join('')),
      k.layer('Ring', k.p(this.cut, 'none', NAVY, 27), k.p(inner, 'none', k.metal, 3)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
