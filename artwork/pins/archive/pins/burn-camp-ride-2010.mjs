const BLUE = '#2b3f94'
const RED = '#bf2f33'
const YELLOW = '#e6cf1e'
const BLACK = '#17171b'

// Drawn 236 wide and 279.5 high, then brought up to size.
const SCALE = 300 / 279.5
const CUT = 'M89 241Q55 230 40 191Q30 178 21 158Q16 148 18 139L20 135Q14 122 14 108Q14 101 18 101L20 100Q18 85 21 72Q23 65 28 64L31 60Q29 48 38 39Q42 35 46 37Q50 41 57 43Q56 34 62 25Q66 19 69 25Q70 32 76 31Q80 24 82 13Q84 8 87 13Q91 14 93 6Q95 1 98 5Q99 20 104 26Q107 14 112 10L116 1Q118 -1 120 2Q123 9 128 12Q130 4 133 6Q136 12 138 24L143 27Q147 20 148 13Q151 8 154 13L158 8Q161 5 164 10Q168 8 170 13L175 28Q179 29 181 25Q184 23 186 29Q188 36 188 42Q195 42 199 40Q203 32 208 36Q217 45 217 60Q223 62 226 71Q229 85 228 99Q231 104 230 114Q229 127 224 137Q227 145 222 157Q215 173 203 186Q188 230 151 241V247H232Q236 247 236 251V275.500Q236 279.500 232 279.500H4Q0 279.500 0 275.500V251Q0 247 4 247H89Z'
const FLAMES = 'M71 94L69 86Q63 75 63 66Q63 57 69.500 46Q70 56 68 64Q67 74 72 78Q78 79 80 72Q82 64 78 54Q73 45 75.500 36Q80 26 84 13Q87 22 84 32Q80 43 83 50Q87 55 92 50Q96 42 94 31Q91 20 95.500 6Q97 18 99.500 27Q101 38 96 50Q90 60 91.500 70Q94 77 101 76Q107 71 107 61Q103 46 103.500 34Q104 27 107.500 21Q107 36 111 48Q113 62 107 73Q104 79 104 85Q85 87 71 94Z'
  + 'M120 82L124 70Q121 61 117 52Q113 43 118 33Q123 26 123.500 18Q126 28 123 36Q119 45 122 51Q127 56 131 51Q136 42 133 32Q129 20 132.500 8Q135 20 138 30Q141 42 135 54Q131 63 133 74L135 82Z'
  + 'M149 84Q151 75 150 66Q150 58 146 49Q142 39 146 30Q150 22 151.500 13Q154 24 150 33Q146 43 150 50Q155 55 160 50Q165 42 162 32Q157 22 160 9Q162 20 166 30Q169 42 163 53Q155 62 153 70Q154 78 160 79Q167 79 168 70Q167 60 170 52L173 43Q172 54 177 63Q179 73 175 84L176 94Q163 87 149 84Z'
  + 'M118 4Q112 11 110.500 20Q111 26 113 29Q118 20 119.500 12Q119 7 118 4ZM66 26Q60 34 59.500 41L61 47Q67 38 67.500 31ZM167 14Q165 22 171 35Q175 28 172 21ZM183 31Q185 38 180 48Q178 40 183 31Z'

export default {
  id: 'burn-camp-ride-2010',
  title: 'Burn Camp Ride 2010',
  place: 'British Columbia',
  topic: 'public',
  listings: ['158344736547'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [253.3, 300], mm: 30, sizeFrom: 'usual', ground: BLUE, when: '2010',
  blurb: 'Silver wings and yellow flames for a ride by B.C.’s fire fighters.',
  about: ['The British Columbia Professional Fire Fighters’ Burn Fund rode out for its burn camp in 2010, and this winged badge marks the trip.', 'The fund has been at work since 1978. Its fire fighters’ cross sits in the middle, with flames leaping out of the top.'],
  details: [
    { part: 'Wings', label: 'Wings', words: 'Feathers of bare silver spread from both sides, like the badge on a motorcycle.' },
    { part: 'Flames', label: 'Flames', words: 'Forked yellow flames rise well past the wing tips and give the pin its ragged top edge.' },
    { part: 'Badge', label: 'The Burn Fund badge', words: 'The fund’s full name circles a fire fighters’ cross, with “Since 1978” at the foot and the words Burn Fund on red in the centre.' },
    { part: 'Ride', label: 'Burn Camp Ride 2010', words: 'A separate bar hangs below on a short neck, lettered in tall black capitals.' }
  ],
  links: [],
  backing: { pattern: 'smooth', fitting: 'two-clutches' }, backSeen: true,
  cut: CUT.replace(/-?\d+(\.\d+)?/g, (n) => +(n * SCALE).toFixed(2)),
  draw(k) {
    const layer = (name, ...parts) => k.layer(name, k.move(0, 0, parts.flat(Infinity).join(''), SCALE))
    const [cx, cy] = [120.500, 159]
    const feathers = 'M47 40Q43 58 50 76Q56 90 64 98M33 60Q31 76 40 94Q47 106 55 111M23 72Q21 90 31 106Q38 116 46 122M19 103Q21 116 32 124Q38 128 43 130M22 138Q28 144 38 147M24 156Q30 161 37 162M57 45Q53 62 59 76Q63 86 69 92'
    const mirror = k.shift(feathers, { sx: -1, x: 243.500 })
    const arm = 'M-11 -38.500L-31 -50Q-24 -47.500 -17 -51Q-8 -56.500 0 -56.500Q8 -56.500 17 -51Q24 -47.500 31 -50L11 -38.500Q0 -43 -11 -38.500Z'
    const round = (words, more) => k.arcText(words, { cx, cy, fill: k.metal, stroke: k.metal, strokeWidth: 0.5, font: 'arimo-700', ...more })
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      layer('Wings', k.l(feathers + mirror, k.struck, 2.300)),
      layer('Flames', k.p(FLAMES, YELLOW, k.struck, 2.800), k.p(FLAMES, YELLOW)),
      layer('Badge',
        k.c(cx, cy, 82, k.metal, k.struck, 1.800), k.c(cx, cy, 78.500, BLUE), k.c(cx, cy, 61.500, k.metal),
        round('British Columbia Professional Fire Fighters’ Burn Fund', { r: 65.700, h: 9.600, at: 1, span: 286 }),
        round('1978', { r: 75.500, h: 10.500, at: 180, inside: true, track: 0.1 }),
        [0, 90, 180, 270].map((turn) => k.p(k.shift(arm, { turn, x: cx, y: cy }), BLACK, BLACK, 5)),
        k.c(cx, cy, 36.500, RED, k.metal, 3.400),
        k.text('BURN', { x: cx, y: 156, h: 12.500, w: 58, font: 'arimo-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.6 }), k.text('FUND', { x: cx, y: 175, h: 12.500, w: 58, font: 'arimo-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.6 }),
        k.text('Since', { x: cx, y: 209, h: 9.500, w: 31, font: 'arimo-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.4 }),
        // The helmet, the hydrant, and the crossed axe and pike pole.
        k.p(`M${cx - 15} 118Q${cx} 114 ${cx + 15} 118L${cx + 11} 114.500Q${cx + 10} 107 ${cx} 106.500Q${cx - 10} 107 ${cx - 11} 114.500Z`, k.metal), k.l(`M${cx} 107V114M${cx - 5} 108L${cx - 6} 114M${cx + 5} 108L${cx + 6} 114`, BLACK, 1.200),
        k.p('M70 170V158H67.500V153H70V150Q70 146 74 145Q78 146 78 150V153H80.500V158H78V170H80V173H68V170Z', k.metal),
        k.l('M160 150L174 168M174 150L160 168', k.metal, 2.400), k.p('M170 148L177 147L176 154Q172 153 170 148Z', k.metal)),
      layer('Ride', k.text('BURN CAMP RIDE 2010', { x: 118, y: 275.500, h: 24, w: 226, font: 'anton-400', fill: BLACK, track: 0.06 }))
    ]
  }
}
