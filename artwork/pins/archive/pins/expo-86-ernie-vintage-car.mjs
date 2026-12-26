import { WORDMARK, wordmark } from './expo-86-tall-ship.mjs'

const BLUE = '#3f68d2'
const RED = '#a81519'
const BLACK = '#15151a'
const WHITE = '#f4f5f8'
const YELLOW = '#e0c02c'
const ID = 'expo-86-ernie-vintage-car'

export default {
  id: ID,
  title: 'Expo Ernie’s vintage car', place: 'Vancouver', topic: 'expo-pne',
  listings: ['325664548463'],
  kind: 'enamel', enamel: 'hard', metal: 'silver', size: [300, 215], mm: 28, sizeFrom: 'ruler', ground: BLUE, when: '1986',
  cut: 'M0 212V153Q1 150.500 5 150.500H15Q4 137 1 116Q0 98 5 86Q10 78 18 74L18.500 64Q20 57 26 56L60 54L90 50L113 44.500V33L109 20Q107 10 112 4Q118 0 125 4L130 9Q138 7 138.500 18Q148 9 158 4Q170 -1 184 4Q196 12 197 34Q206 38 206 45L204 50Q230 57 251 67Q255 71 253 81Q260 86 260 94Q259 102 255 107V123Q262 123 266 129Q268 138 264 144L267 151L280 151Q287 149 289 157L286 166Q299 176 300 192Q298 212 278 214Q266 214 255 204Q245 215 235 214.500Q215 212 212 194H203Q196 212 172 215Q150 213 139 195L113 200L112 209Q110 215 98 214Q90 214 86 210L73 199L62 210Q58 214.500 48 214.500H4Q0 214.500 0 212Z',
  blurb: 'The robot mascot waves from the driver’s seat of a red old-time car.',
  about: [
    'Expo 86 was a world’s fair about transportation, so Expo Ernie turned up on pins in all kinds of vehicles. Here he drives a brass-era motor car with yellow headlamps and wire wheels.',
    'The car rolls along on top of the fair’s name, with little puffs of dust between its tires.'
  ],
  details: [
    { part: 'Expo Ernie', label: 'Expo Ernie', words: 'One glove is on the wheel and the other is in the air. Rows of lights glitter in his black visor.' },
    { part: 'Car', label: 'The car', words: 'Red bodywork, a yellow running board and four big wheels fill the pin from edge to edge.' },
    { part: 'Expo 86', label: 'Expo 86', words: 'The blue wordmark is the road he drives on.' }
  ],
  uses: [WORDMARK],
  links: [{ label: 'Expo 86', to: { view: 'events', event: 'expo-86' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch', text: [{ lines: ['T.M. 1986', 'WORLD', 'EXPOSITION'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const wheel = (x, y, rx, ry, hx = x, hy = y, a = rx - 7.500, b = ry - 7.500) => [
      k.e(x, y, rx, ry, BLACK, k.metal, 2.6), k.e(hx, hy, a, b, WHITE, k.metal, 2.6), k.e(hx, hy, a - 1.3, b - 1.3, 'none', k.struck, 0.6),
      k.repeat(12, (i) => { const r = i * Math.PI / 6; return k.l(`M${hx} ${hy}L${(hx + a * Math.sin(r)).toFixed(1)} ${(hy - b * Math.cos(r)).toFixed(1)}`, k.metal, 2.8) }),
      k.e(hx, hy, a * 0.36, b * 0.34, k.metal, k.struck, 0.8)]
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Dust', k.p('M53 144Q56 139 62 141Q70 138 75 143Q74 149 66 149Q56 151 53 144Z', WHITE), k.p('M160 146Q168 137 187 139V148Q172 151 160 146Z', WHITE), k.p('M231 146Q238 137 248 140L262 142Q258 150 244 150Q234 150 231 146Z', WHITE)),
      k.layer('Car',
        k.p('M126 116H168Q172 122 164 132Q157 148 146 148Q130 147 126 128Z', BLACK, k.metal, 2.4), k.p('M131 119H160Q157 136 146 138Q134 136 131 119Z', WHITE, k.metal, 2.4), k.l('M146 119V137M138 119L140 135M154 119L152 135', k.metal, 2.4),
        t('red', RED), wheel(32, 113, 31, 36.500, 36, 112, 24, 28),
        k.p('M19 65Q21 58 27 57.500L62 56L88 53Q96 58 97 74L78 79Q66 84 62 100V130L44 121V84L20 75Z', k.metal),
        k.l('M47 82V120M52 80V122M57 79V122M62 78V104M44 88H66M44 95H66M44 102H64', k.struck, 1),
        k.l('M12 111H60M12 117H60', k.struck, 2),
        k.p('M89 58Q99 60 104 78M94 55Q106 58 110 76', 'none', k.metal, 3), k.l('M116 74H128V92H116ZM119 79H125M119 86H125M110 97H138', k.struck, 1.2),
        t('yellow', YELLOW), k.p('M126 110.500H175V115H126Z', YELLOW),
        wheel(95.500, 114, 28.500, 36.500, 97.500, 114, 20.500, 29), wheel(205, 114, 28.500, 36, 209, 114, 20.500, 29),
        k.l('M236 92Q246 82 256 88M239 99Q247 90 257 95M242 116H254M242 122H254', k.struck, 1.2), k.c(260, 134, 3.600, WHITE)),
      k.layer('Expo Ernie',
        k.p('M127 46Q140 46 146 52L186 56Q191 66 188 82Q180 95 163 95Q150 94 143 78Q138 60 127 46Z', WHITE, k.struck, 1.1),
        k.c(168.500, 28, 25.500, WHITE, k.struck, 1.1), k.p('M191 34Q203 37 203 45Q202 51 194 51L187 47Z', k.metal), k.l('M195 39L191 48M199 41L196 49', k.struck, 1),
        k.c(161, 29, 20.300, BLACK, k.metal, 2.8),
        k.l('M147 22L156 13', k.metal, 3), k.e(174.500, 23, 2.200, 3, k.metal),
        k.repeat(3, (row) => k.repeat(7, (i) => k.c(147.500 + i * 4.300 + row * 1.200, 34 + row * 4.300 + i * 0.300, 1.300, k.metal))),
        k.p('M111 10Q113 4 119 4Q124 4 126.500 10Q135 7 136 14L133 27Q125 29.500 116.500 27Z', WHITE, k.struck, 1.1), k.p('M115 28.500Q125 31 135 28L138 40Q126 46 115 43Z', k.metal), k.l('M117 33Q126 36 136 32M117 38Q126 41 137 37', k.struck, 1),
        k.l('M137 47Q130 40 132 30', k.metal, 2.4),
        k.e(147.500, 61, 8, 8.800, WHITE, k.struck, 1.1), k.l('M147.500 58V64', k.struck, 1.6),
        k.l('M160 57Q172 66 166 80Q160 88 152 87M166 58Q176 68 169 82M173 58Q182 72 173 86M188 62Q180 60 175 64', k.struck, 1.1)),
      k.layer('Expo 86', wordmark(k, { x: 3, y: 153, w: 294, h: 59, fill: BLUE, line: 3, wells: 'E' })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5.5))
    ]
  }
}
