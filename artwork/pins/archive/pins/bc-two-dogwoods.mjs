const CREAM = '#f5efcd'
const GREEN = '#17513c'
const YOLK = '#e8a81a'

const LEAVES = ['M6 62Q20 36 47 28Q42 50 48 70Q40 76 22 74Q10 70 6 62Z', 'M163 5Q190 8 210 22Q208 32 198 42Q184 41 173 52L166 82L152 56L153 22Q160 14 163 5Z',
  'M243 11Q264 18 280 42Q287 60 282 80L262 60L246 56Q246 36 236 24Z', 'M262 100Q266 79 290 75Q300 82 298 96Q290 108 274 106Q264 104 262 100Z',
  'M136 114Q154 114 168 100L181 128L216 124Q214 142 200 150Q178 158 168 156Q144 152 124 141Q134 128 136 114Z']
const VEINS = 'M7 62Q26 60 44 49M164 8Q176 28 198 41M247 16Q262 36 270 60M264 101Q278 96 292 82M150 119Q164 136 168 154M178 130Q176 146 169 155M184 146Q194 138 206 136'
const RIBBON = 'M4 122Q22 120 38 109Q90 157 150 160Q214 162 255 129Q268 141 282 146Q236 193 154 193Q58 192 4 122Z'
const TAILS = ['M7 86L21 94L28 86L42 101Q74 140 108 150Q140 158 178 156Q220 154 250 128L262 104L293 113Q288 130 274 142L255 129Q214 162 150 160Q90 157 38 109Q26 117 14 119Q7 104 7 86Z']
const PETALS = ['M60 21Q80 17 97 23Q105 40 101 59Q95 64 87 69Q70 62 47 71Q42 50 47 37Q52 26 60 21Z', 'M97 23Q106 14 120 14Q132 21 152 21Q154 42 152 56Q130 54 118 72Q111 62 101 59Q105 40 97 23Z',
  'M119 80Q124 60 146 58Q162 58 173 85Q162 109 142 113Q124 109 117 93Q120 87 119 80Z', 'M93 97Q104 101 117 94Q121 111 137 115Q133 140 105 153Q77 135 74 117Q86 111 93 97Z',
  'M47 71Q68 62 87 69Q83 82 92 97Q84 115 66 119Q48 115 39 99Q44 84 47 71Z',
  'M203 40Q214 24 230 21Q247 40 246 56Q240 64 234 69Q222 64 207 64Q197 52 203 40Z', 'M169 54Q176 43 192 41Q201 48 207 65Q203 72 205 86Q196 91 180 87Q169 72 169 54Z',
  'M169 100Q172 91 180 87Q195 92 205 88Q210 97 219 97Q219 116 208 124Q195 129 180 128Q178 112 169 100Z', 'M219 97Q228 96 236 91Q244 101 263 98Q264 118 246 134Q226 134 214 122Q220 112 219 97Z',
  'M235 68Q248 55 262 55Q275 68 276 80Q268 97 252 100Q240 98 235 90Q234 78 235 68Z']
/** Every shape that reaches the pin's edge. */
export const SHAPES = [...LEAVES, RIBBON, ...TAILS, ...PETALS]

export default {
  id: 'bc-two-dogwoods',
  title: 'British Columbia dogwoods',
  place: 'British Columbia',
  topic: 'public',
  listings: ['147667126957'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [301.2, 194.8], mm: 25, sizeFrom: 'usual', ground: CREAM,
  blurb: 'A pair of dogwood blossoms sits on a curling British Columbia ribbon.',
  about: [
    'The Pacific dogwood is the flower of British Columbia, and this souvenir pin gives you two of them. Creamy petals overlap round golden middles, with green leaves pushing out on every side.',
    'There is no frame. The petals, the leaf tips and the ribbon make the edge of the pin themselves.'
  ],
  details: [
    { part: 'Flowers', label: 'The two dogwoods', words: 'Each blossom has five broad petals, round at the left and a little more pointed at the right.' },
    { part: 'Leaves', label: 'The leaves', words: 'Deep green tips fill the gaps, each with a gold vein.' },
    { part: 'Ribbon', label: 'British Columbia', words: 'The ribbon is the same cream as the flowers, with its letters drawn in thin gold.' }
  ],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'smooth' },
  cut: 'M145.8 194.8C85.4 192.3 38.3 169.5 3.0 125.5C0.1 121.9 -0.3 121.0 0.3 119.3C0.5 118.6 1.6 117.6 2.3 117.3C2.6 117.2 7.2 116.3 7.7 116.3C7.7 116.3 7.9 116.2 8.1 116.0C8.7 115.5 8.6 115.0 7.8 112.7C4.9 104.9 3.0 94.3 3.0 86.1C3.0 82.7 4.1 81.2 6.6 81.2C7.7 81.2 8.0 81.4 13.8 84.7C19.1 87.7 19.6 87.9 20.5 87.1C20.7 86.9 21.8 85.7 22.9 84.4C25.3 81.7 25.9 81.3 27.3 81.2C28.8 81.1 29.3 81.4 31.7 84.0C36.0 88.4 36.4 88.8 36.9 88.8C37.7 88.8 37.9 88.3 40.1 80.4C41.5 75.4 41.5 75.3 38.1 75.8C30.8 77.0 22.4 76.7 17.9 74.9C11.5 72.4 6.8 68.9 3.8 64.4C1.5 61.0 1.6 60.1 4.3 55.5C13.6 40.0 26.4 29.5 42.7 24.1C45.7 23.1 46.7 23.0 48.1 23.4C49.2 23.8 49.5 23.7 51.3 21.8C52.8 20.2 55.1 18.3 56.7 17.2C57.9 16.4 58.9 16.1 61.6 15.6C72.1 13.8 82.7 14.2 92.0 16.5C95.6 17.4 95.5 17.4 97.8 15.8C103.6 11.5 110.6 9.2 117.9 9.1L120.2 9.1L122.9 10.4C130.2 13.9 137.6 15.6 147.6 15.9C151.0 16.1 151.6 16.0 152.4 15.0C154.3 12.8 157.0 8.0 158.4 4.4C160.3 -0.4 160.8 -0.5 169.7 1.0C184.7 3.5 198.4 8.8 209.9 16.5C212.2 18.1 213.0 19.2 213.0 20.9C213.0 22.2 213.5 22.3 215.4 21.1C220.1 18.4 226.4 16.2 229.3 16.2C230.5 16.2 231.0 16.4 232.6 17.6C233.0 17.8 233.3 18.0 233.4 18.0C233.8 18.0 234.8 16.5 236.9 12.5C240.5 5.9 241.1 5.4 244.8 6.6C257.9 11.1 271.7 22.5 281.3 36.9C285.2 42.7 287.6 54.9 287.0 65.8C286.7 70.4 286.6 70.1 289.1 70.2L290.8 70.2L292.0 71.1C298.6 75.6 302.2 84.2 301.2 93.2C300.9 95.4 300.8 95.8 299.8 97.2C298.0 99.9 294.8 102.9 291.7 104.8C288.8 106.5 288.9 106.8 292.3 107.8C296.0 108.9 296.5 110.4 295.1 114.9C292.5 122.8 288.2 130.2 282.2 136.8C279.6 139.8 279.6 139.8 281.9 140.9C284.6 142.2 285.5 144.0 284.5 146.1C283.6 148.0 273.8 156.7 266.3 162.3C235.8 185.1 192.6 196.8 145.8 194.8Z',
  draw(k) {
    const M = k.metal
    const at = (name, ...parts) => k.layer(name, k.move(-0.5, -1.5, parts.join('')))
    return [
      k.layer('Ground', k.p(this.cut, M)),
      at('Leaves', k.p(LEAVES.join(''), GREEN, M, 3), k.l(VEINS, M, 2)),
      at('Ribbon', k.p(TAILS.join(''), CREAM, M, 3), k.p(RIBBON, CREAM, M, 3.2),
        k.pathText('BRITISH COLUMBIA', { along: 'M21 140Q75 186 152 186.500Q224 186 271 149', h: 20.500, w: 266, font: 'jost-500', fill: M, stroke: M, strokeWidth: 0.6 })),
      at('Flowers', PETALS.map((d) => k.p(d, CREAM, M, 3.2)).join(''), k.c(102, 80, 17, YOLK, M, 3.2), k.c(220, 81, 13.500, YOLK, M, 3.2)),
      k.layer('Rim', k.p(this.cut, 'none', M, 5))
    ]
  }
}
