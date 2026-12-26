const [RED, GREEN, WHITE] = ['#a80f18', '#2f6a41', '#f4f0e8']

export default {
  id: 'prince-george-clca-dogwood-1983',
  title: 'CLCA Prince George, 1983',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['114869576517'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [295, 230], mm: 33, sizeFrom: 'ruler', ground: RED, when: '1983',
  blurb: 'A white dogwood sits on a red smile of a ribbon for the ladies’ curling association.',
  about: ['CLCA stands for the Canadian Ladies Curling Association, which brought its national championship to Prince George in 1983.', 'There is not a stone or a broom in sight. The pin gives visitors a dogwood instead, the flower of British Columbia, tucked into a red scroll.'],
  details: [
    { part: 'Dogwood', label: 'The dogwood', words: 'Five broad white petals with pointed tips, marked with short gold veins.' },
    { part: 'Leaves', label: 'The leaves', words: 'Two green leaves tuck in behind the flower, one of them folded over at the edge.' },
    { part: 'Scroll', label: 'The scroll', words: 'Year, association and city run round it in raised gold, and its left end curls over.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'waffle', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M113 0Q124 13 143 18Q153 22 156 30Q175 18 211 20Q216 34 226 44L233 52L250 48Q264 41 278 30Q287 29 291 45Q302 100 280 155Q255 207 200 223Q150 238 95 216Q18 186 0 105L4 99L13 97Q4 80 7 62Q9 49 22 45Q40 43 60 37Q78 31 92 34Q95 15 113 0Z',
  draw(k) {
    const m = k.metal
    const petal = (d) => k.p(d, WHITE, m, 3.200)
    const grain = (x0, y0, x1, y1, inside) => {
      const out = []
      for (let y = y0, r = 0; y < y1; y += 5, r++) for (let x = x0 + (r % 2 ? 2.500 : 0); x < x1; x += 5) if (inside(x, y)) out.push(k.ellipse(x, y, 1.300))
      return out.join('')
    }
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Grain', k.p(grain(222, 58, 248, 145, (x, y) => x < 249 - Math.max(0, y - 90) * 0.35 && x > 224 && x + 0.2 * Math.abs(y - 100) > 226) + grain(136, 158, 200, 183, (x, y) => y < 182 - Math.abs(x - 160) * 0.12 && y > 158 + Math.abs(x - 157) * 0.35), k.struck)),
      k.layer('Leaves',
        k.p('M22 49Q50 43 66 39Q80 35 92 38L97 60L58 72Q66 100 85 113L95 150V172Q64 152 52 120L50 101L18 95Q6 76 13 58Q16 51 22 49Z', GREEN, m, 3.200),
        k.p('M20 51Q44 58 57 80Q36 76 14 60Z', m), k.l('M18 58Q32 62 42 71M24 54Q38 60 48 72', k.struck, 1.500),
        k.l('M29 48Q44 58 62 68M38 45Q41 52 40 56M50 56L62 52M20 76L30 90M20 84L26 83M27 77V86M58 112L70 134M58 120L66 121M66 113V122M72 134L86 137', m, 2.800)),
      k.layer('Dogwood',
        petal('M147 93L107 108Q96 121 83 113Q64 100 58 71Q76 58 93 53L112 70Z'), petal('M147 93L154 140Q155 160 138 172Q123 181 100 179Q100 165 92 150Q85 124 105 109Z'),
        petal('M147 93L186 105Q214 104 222 134Q223 148 221 161Q205 165 190 169Q165 162 155 146L152 130Z'), petal('M147 93L153 58Q155 35 175 28Q193 21 210 23Q217 38 226 46Q237 70 226 88Q213 106 185 105Z'), petal('M147 93Q100 85 94 58Q90 22 114 4Q124 16 142 20Q158 27 153 60Z'),
        k.l('M118 25L113 37M106 41Q103 50 105 52M127 21L136 33M135 44Q138 52 139 63M116 50Q117 63 124 71M107 63Q109 74 118 81M171 49L162 63M178 43L190 38M194 56L202 52M213 58Q216 66 203 78M180 96Q196 100 209 88M80 68Q88 74 96 71M77 79L90 83M73 88Q80 95 91 96M103 95H113M105 126L110 113M116 130L123 122M99 147L104 163M124 141Q124 152 115 159M118 173L133 165M138 131L134 145M147 143L143 155M168 122L182 134M193 116L207 127M190 125L203 141M163 144Q170 157 184 158', m, 3),
        k.p(k.repeat(10, (i) => k.ellipse(147 + 17.500 * Math.sin(i * 0.6283), 93 - 17.500 * Math.cos(i * 0.6283), 5.200)) + k.ellipse(147, 93, 18), m),
        k.p(k.repeat(10, (i) => k.ellipse(147 + 16 * Math.sin(i * 0.6283), 93 - 16 * Math.cos(i * 0.6283), 2.100)) + k.repeat(6, (i) => k.ellipse(147 + 8 * Math.sin(i * 1.0472), 93 - 8 * Math.cos(i * 1.0472), 2.100)) + k.ellipse(147, 93, 2.100), k.struck)),
      k.layer('Scroll', k.p('M4 104L43 98Q51 94 56 97Q59 105 49 111Q56 146 98 174Q150 199 204 175Q254 143 254 84Q254 66 249 53L277 35Q285 34 288 50Q297 104 276 152Q250 202 198 219Q148 232 97 212Q24 182 4 104Z', RED, m, 3.200), k.l('M43 98Q42 110 49 111', m, 2.600),
        k.pathText('1983 CLCA PRINCE GEORGE B.C.', { along: 'M19 105Q28 150 62 178Q100 212 155 215Q214 212 252 167Q284 122 281 54', h: 18, fit: true, font: 'archivo-narrow-400', fill: m, stroke: m, strokeWidth: 1 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
