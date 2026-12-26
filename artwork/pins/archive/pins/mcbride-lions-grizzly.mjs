const ID = 'mcbride-lions-grizzly'
const [BROWN, FUR, RED, WHITE, NAVY] = ['#7b4a25', '#553014', '#a8161b', '#f3f0e8', '#1d2f86']

/** The Lions Clubs badge: a lion's head looking each way round a blue disc with an L. `r` is the ring's radius. */
export function lionsBadge(k, x, y, r, navy = NAVY) {
  const s = r / 28
  const head = 'M-18 -22Q-28 -17 -28 -8L-34 0L-29 5L-31 9L-26 10Q-25 17 -17 22Z'
  return k.move(x, y, [
    k.c(0, 0, 28, k.metal), k.p(head + k.shift(head, { sx: -1, sy: 1 }), k.metal),
    k.l('M-26 -4L-22 -5M-29 4H-24M-27 9L-22 7M26 -4L22 -5M29 4H24M27 9L22 7', k.struck, 1.600),
    k.arcText('LIONS', { cx: 0, cy: 0, r: 19.500, h: 6.500, span: 84, font: 'jost-700', fill: k.struck }),
    k.arcText('INTERNATIONAL', { cx: 0, cy: 0, r: 25, h: 5, inside: true, span: 104, font: 'jost-700', fill: k.struck }),
    k.c(0, 0, 17, navy, k.struck, 1.600), k.text('L', { x: 0.500, y: 9.500, h: 19, font: 'rokkitt-800', fill: k.metal })
  ].join(''), s)
}

export default {
  id: ID,
  title: 'McBride Lions grizzly', place: 'McBride', topic: 'north',
  listings: ['187833293844'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [292, 284], mm: 50, sizeFrom: 'ruler', ground: BROWN,
  blurb: 'A roaring grizzly leans on the town’s name with both front paws.',
  about: ['The Lions Club of McBride picked a proper bear. It stands square behind the sign with its mouth open and its claws hooked over the letters.', 'The Lions badge sits on its chest like a medal, and the name is built from tall white blocks that recede into the red.'],
  details: [
    { part: 'Face', label: 'The bear’s face', words: 'Gold lines draw the ruff, the wrinkled brow and a red tongue behind white teeth.' },
    { part: 'Lions badge', label: 'The Lions badge', words: 'A lion looks out each way from a blue disc with a gold L.' },
    { part: 'McBride', label: 'McBride', words: 'White block letters with the depth of a stone sign.' },
    { part: 'Paws', label: 'The paws', words: 'Two heavy paws rest on top of the B and the R.' }
  ],
  links: [{ label: 'McBride identity', to: { view: 'gallery', logos: 'collected-municipality-mcbride' } }, { label: 'McBride, Between the Ranges', to: { view: 'pins', pin: 'mcbride-between-the-ranges' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M0 163H47Q50 154 48 146Q46 130 38 112Q30 96 30 82Q29 62 37 50Q44 37 58 32Q74 29 84 27Q96 23 104 17Q116 5 132 1.500Q141 0 150 0Q168 3 176 18Q184 32 187 56Q189 80 187 104Q188 120 184 135Q183 148 186 163H292V284H0Z',
  draw(k) {
    const line = (d, w = 2.200) => k.l(d, k.metal, w)
    // Short hairs combed down his flank and legs, in rows that follow his back.
    const fur = k.repeat(6, (row) => k.repeat(6, (i) => { const [x, y] = [40 + 9.500 * i + 3 * (row % 2) + (row > 3 ? 10 : 0), 54 + 18 * row - 3 * i]; return x < 92 - (row > 4 ? 10 : 0) ? `M${x} ${y}q-2.500 5 -3 10` : '' })) + 'M98 40q-2 5 -2 10M99 60q-2 5 -2 10M106 88q-2 5 -2 10M112 98q-2 5 -2 10M104 112q-1 5 -1 10M180 70q1 5 0 11M182 90q1 5 0 11M178 104q0 5 -1 10M181 120q0 5 -1 10M125 158q0 4 1 7M173 150q0 4 1 7'
    return [
      k.layer('Ground', k.p(this.cut, RED)),
      k.layer('Bear', k.p('M50 200L46 164Q50 156 48 146Q46 130 38 112Q30 96 30 82Q29 62 37 50Q44 37 58 32Q74 29 84 27Q96 23 104 17Q116 5 132 1.500Q141 0 150 1.500Q168 5 176 18Q184 32 187 56Q189 80 187 104Q188 120 184 135Q183 148 185 162L162 166L160 150L142 151L146 164L122 172L114 155L108 138L98 130L86 143L80 165L77 184L70 179V172L48 174Z', BROWN, k.metal, 2.600),
        k.l(fur, FUR, 1.500), line('M90 82Q85 92 88 102L92 113L95 124L98 130M88 102L92 104')),
      k.layer('Face',
        line('M112 31L107 18Q106 13 116 13Q122 14 126 21M116 28L112 18Q115 15 120 19L124 24M118 21L120 25M126 22Q130 17 138 18L141 20L146 18Q152 18 155 21Q160 14 168 12Q174 14 172 21L170 29L164 33M156 23Q162 17 166 17Q170 18 167 22L163 28M160 24L163 21M127 24Q132 21 141 23Q149 21 154 23M130 26Q141 28 151 26M121 32L127 28M137 30L141 36M148 30L143 36M156 28L160 32'),
        line('M112 32L108 42L110 47L107 49L110 53L108 57M113 53L110 64M115 59L113 66L114 73M117 66L116 76L119 85M121 73L120 82L123 89M171 30L175 38L173 40L178 46L175 48L178 54L176 57L177 63L175 66L176 72L173 76L172 82M171 70L173 76M170 75V84L168 88M166 82L163 94'),
        line('M133 45Q126 51 125 61M151 44Q157 52 156 61M127 66Q128 76 138 81L140 86M155 64Q153 75 149 80L143 82L144 89M147 82L146 86'),
        k.p('M125 36Q131 31 137 36Q131 40 125 36ZM147 35Q152 30 157 35Q152 39 147 35Z', WHITE, k.metal, 1.600), k.c(131, 35.500, 1.900, FUR), k.c(152, 34.700, 1.900, FUR),
        k.p('M136 41H146Q151 44 148 49L141 51V54L139 50Q132 50 133 45Z', FUR, k.metal, 2), k.p('M136 57L149 56Q150 64 146 73L135 74Q133 66 132 60Z', WHITE), k.p('M135.500 62Q141 60 146 62Q146 69 140.500 71Q135 68 135.500 62Z', RED), line('M140.500 61V67', 1.400)),
      k.layer('Lions badge', lionsBadge(k, 145.500, 122, 29)),
      k.layer('McBride', k.p(k.traced(ID, 'letters'), k.metal, k.metal, 4.500), k.p(k.traced(ID, 'letters'), WHITE)),
      k.layer('Paws', k.p('M131 162Q140 158 145 164L151 175Q149 184 143 186L139 188L134 189L128 185Q120 182 120 173Q124 168 131 169Z', BROWN, k.metal, 2.400), k.p('M161 160L185 157Q189 166 184 174L180 181L172 182L163 180Q157 175 158 168Z', BROWN, k.metal, 2.400), line('M132 177L134 188M137 172L141 187M142 170L147 184M163 172L165 180M168 171L171 181M174 172L177 181', 1.800)),
      k.layer('British Columbia', [['BRITISH', 48, 68], ['COLUMBIA', 141, 90], ['CANADA', 237, 80]].map(([text, x, w]) => k.text(text, { x, y: 274, h: 16.500, w, font: 'jost-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.6 }))),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
