const AMBER = '#a97b22'
const NAVY = '#191d2e'
const RED = '#97222a'

export default {
  id: 'british-columbia-canada-waving-flag',
  title: 'British Columbia, Canada, waving flag', place: 'British Columbia', topic: 'public',
  listings: ['296872250372'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [266, 300], mm: 18, sizeFrom: 'ruler', ground: AMBER,
  blurb: 'The top of the pin ripples because the flag does.',
  about: [
    'Through the 1980s the province promoted itself with a waving version of its flag, a sun bursting out from between the folds. Here the flag fills the top of a small tablet, and the edge of the metal follows its wind-blown line.',
    'There is no white anywhere. Amber stands in for it, so that the flag seems to be lit by its own sun.'
  ],
  details: [
    { part: 'Flag', label: 'The waving flag', words: 'Folds of navy and red run over an amber sun, each colour inside a raised gold line.' },
    { part: 'Words', label: 'British Columbia, Canada', words: 'Three lines of thin gold capitals line up on the right.' }
  ],
  links: [{ label: 'Flag of the Province of British Columbia', to: { view: 'flags', flag: 'cha-1406-flag-2' } }],
  backing: { pattern: 'hammered', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 40Q0.500 32 9 28Q30 17 52 9.500Q72 3 85 5Q95 7 98.500 16Q100 27 103 30Q112 29 120 24Q140 9 158 1Q170 -0.500 181 0.500Q190 2 193 9Q195 17 200 19.500Q216 18 236 8L253 1.500Q262 0 262.500 9L266 290Q266 300 257 300H9Q0 300 0 291Z',
  draw(k) {
    const M = k.metal
    const cell = (d, fill) => k.p(d, fill, M, 3)
    const words = (t, y, w) => [[k.struck, 4.400], [M, 1.700]].map(([ink, strokeWidth]) => k.text(t, { x: 243, y, h: 23, w, align: 'right', font: 'questrial-400', fill: ink, stroke: ink, strokeWidth }))
    return [
      k.layer('Ground', k.p(this.cut, AMBER)),
      k.layer('Flag',
        cell('M36 20Q56 6 80 4Q98 4 99 18Q100 30 106 32L122 24L112 46Q114 60 108 71Q103 75 96 70Q94 52 82 38Q66 24 36 20Z', NAVY),
        cell('M-4 32Q30 33 52 40Q74 47 85 65Q74 56 56 50Q36 43 -4 44Z', RED), cell('M-4 54Q30 51 48 56L71 62Q40 65 -4 82Z', NAVY),
        cell('M-4 98Q30 82 60 77Q76 74 83 84Q88 92 86 103Q84 104 78 101Q60 97 -4 122Z', RED),
        cell('M168 -4H186Q191 4 192 12Q196 22 226 17Q204 34 182 54Q176 58 168 54Q163 48 168 -4Z', NAVY), cell('M122 26Q140 10 155 2L152 40L146 46L142 41L136 46L130 54L124 56L119 46Z', RED),
        cell('M248 0Q220 34 183 62L186 72Q192 78 198 73Q230 42 268 5Z', RED), cell('M270 22L226 62Q244 60 270 56Z', NAVY),
        cell('M180 96Q200 90 220 82Q240 72 270 65V91Q226 104 200 114Q190 121 182 119Q178 114 180 96Z', RED),
        cell('M-4 122Q40 101 64 100Q80 99 85 106Q86 114 84 128Q86 132 94 129Q120 114 148 96Q164 89 174 91Q182 94 180 104Q178 116 182 119Q190 121 200 114Q226 104 270 91V120Q230 126 206 140Q190 148 180 144Q174 140 174 130Q172 118 160 120Q146 126 120 142Q100 156 90 159Q80 160 78 148Q80 132 70 129Q50 130 -4 155Z', NAVY),
        cell('M-4 155Q50 130 70 129Q80 132 78 148Q80 160 90 159Q100 156 120 142Q146 126 160 120Q172 118 174 130Q174 140 180 144Q190 148 206 140Q230 126 270 120V149Q230 156 204 168Q186 178 176 176Q168 172 169 160Q166 148 156 150Q130 160 104 182Q86 190 78 188Q72 184 71 172Q70 158 60 158Q40 160 -4 188Z', NAVY),
        k.l('M112 46L119 46L124 56L136 46L143 50L152 44L158 40L167 52M97 70Q97 84 89 91L86 104M194 76Q184 84 181 96M8 28L36 20', M, 3)),
      k.layer('Words', words('BRITISH', 216, 130), words('COLUMBIA', 252, 178), words('CANADA', 288, 151)),
      k.layer('Rim', k.p(this.cut, 'none', M, 8))
    ]
  }
}
