import { gamesV } from './victoria-1994-volunteer.mjs'

const SKY = '#d3e6ee'
const GREEN = '#27895f'
const BLUE = '#2b90bb'
const LILAC = '#b776c8'
const INK = '#231f22'

export default {
  id: 'victoria-1994-closing-ceremony',
  title: 'Closing ceremony, XV Commonwealth Games',
  place: 'Victoria',
  topic: 'games',
  listings: ['227462383361'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 226], mm: 32, sizeFrom: 'usual', ground: '#d6aa51', when: '1994',
  blurb: 'Balloons go up over a packed grandstand on the last day of the 1994 Games.',
  about: [
    'The 1994 Commonwealth Games in Victoria ended with a closing ceremony, and this pin puts the party in enamel. Eight balloons float out of the top of the picture and give the pin its bumpy outline.',
    'Under the long gold roof every seat is taken. The crowd is a sprinkle of black dots and dashes.'
  ],
  details: [
    { part: 'Balloons', label: 'The balloons', words: 'Lilac, green, blue and plain gold, each with a little glint of light.' },
    { part: 'Grandstand', label: 'The grandstand', words: 'A roof like a paper dart covers the stands, with masts and cables behind it.' },
    { part: 'Games ribbon', label: 'The Games mark', words: 'The striped V stands beside the field, next to a white board that reads “Victoria 94”.' },
    { part: 'Closing Ceremony', label: 'Closing Ceremony', words: 'The occasion is on a blue ribbon with folded tails, below the name of the Games.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M26 58Q26 50 34 50H46Q50 50 52 46C57 36 66 32 76 32C86 32 92 36 97 39C107 41 113 45 116 49Q117 51 121 51H147Q152 51 151 46C148 34 152 23 162 18C171 14 181 15 189 18Q193 19 195 14C201 4 209 0 218 0C231 0 241 8 244 22Q245 26 249 27C259 29 266 34 270 40C283 42 292 51 291 63C290 73 284 79 277 82Q271 85 271 91V152Q271 157 274 158Q279 160 279 165V178Q279 182 284 182L291 181Q296 181 295 186L292 194L298 200Q302 204 298 209C290 217 274 212 262 216C230 225 180 226 150 226C116 226 80 224 52 217C40 213 26 222 8 217Q-1 214 0 207Q1 203 7 202L13 199L10 191Q8 184 15 183L20 183Q24 183 24 178V163Q24 158 28 157V62Q26 61 26 58Z',
  draw(k) {
    const g = k.metal
    const line = (d, width = 2.500, fill = g) => k.l(d, fill, width)
    const balloon = (x, y, r, fill, turn = 0) => k.p(k.ellipse(x, y, r), fill, g, 3) + [[-0.5, -0.55], [0.5, 0.5]].map(([a, b]) => k.p(k.shift('M-3 -2H3V2H-3Z', { x: x + a * r, y: y + b * r, turn: turn - 35 }), fill === g ? k.struck : g)).join('')
    const mark = gamesV(k, { navy: '#27336f', red: '#c8383c', gold: g, line: 2, close: true, to: (d) => k.shift(d, { x: 82.600, y: 107, sx: 0.257, sy: 0.235, turn: 1.5 }) })
    // The crowd: dots and short dashes, thrown down in rows that slip sideways.
    const crowd = (rows) => rows.map(([y, from, to, step], r) => {
      let made = ''
      for (let x = from + (r % 2) * step / 2, i = r; x < to; x += step, i++) made += i % 3 === 0 ? k.c(+x.toFixed(1), y + (i % 2), 2, INK) : k.l(k.shift('M0 -1.700V1.700', { x, y: y + (i % 2), turn: [35, -40, 0, 70, -20][i % 5] }), INK, 1.700)
      return made
    }).join('')
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Sky', k.p('M32 55H266V162H32Z', SKY)),
      k.layer('Masts',
        line('M119 91V86L122 84M130 89V84L133 82M141 87V82L144 80M152 85V79L156 77M163 83V77L166 75M179 83V76L182 74M194 88V82L197 72M211 92V79L214 73M228 97V77L232 70M247 104V72M250 160V84M256.500 160V110M192 94L264 68M194 90L264 74M206 97L250 84', 2.300),
        line('M60 94V101M77 88V98M94 82V96M198 70V84', 1.800)),
      k.layer('Grandstand',
        k.p('M51 107L174 86L256 109L146 119L114 123Z', g, g, 2),
        k.p('M146 119L256 110V126L217 148V137H122L104 163H37V150L80 131H92L106 148L114 123Z', g, g, 1),
        k.l('M53 106.500L174 86L255 108M146 119L255 109.500', INK, 2.700),
        crowd([[126.500, 143, 206, 6], [132, 134, 212, 6.200], [122.500, 178, 246, 7]]), crowd([[147, 53, 98, 6], [141, 71, 99, 6], [135.500, 82, 94, 5.500]]),
        k.l('M39 155H99M39 160H99M43 151.500V161M53 151.500V161M63 151.500V161M73 151.500V161M83 151.500V161M93 151.500V161', INK, 2.200),
        k.l('M218 138.500L256 118.500M218 146L256 126M224 135.500V142.500M232 131.500V138.500M240 127V134M248 123V130', INK, 2.200)),
      k.layer('Games ribbon', k.p('M118 138H215V162H112Z', '#eef3f4'), line('M216 137V162', 2), k.text('Victoria 94', { x: 166, y: 155.500, h: 12.500, w: 84, font: 'arimo-400', fill: g, stroke: g, strokeWidth: 0.900 }),
        k.p('M103 160L108 146L118 137L110 161Z', g), mark.short, mark.loop, mark.long),
      k.layer('Balloons', balloon(72, 50, 18, LILAC), balloon(60, 76, 20, BLUE, 10), balloon(94, 63, 22, g, 20),
        balloon(217, 21, 20.500, LILAC), balloon(177, 34, 20, GREEN), balloon(267, 57, 17.500, GREEN), balloon(242, 47, 21, g, 20), balloon(197.500, 49, 20.500, BLUE)),
      k.layer('XV Commonwealth Games', k.p('M28.500 163.500H271.500V187H28.500Z', GREEN), k.text('XV Commonwealth Games', { x: 151.500, y: 181.500, h: 13, w: 224, font: 'archivo-narrow-700', fill: g, stroke: g, strokeWidth: 0.500 })),
      k.layer('Closing Ceremony',
        k.p('M54 210C42 211 30 215 12 212Q18 207 24 204L17 194C31 195 44 191 58 189L50 194Z', BLUE), k.p('M247 208C260 205 272 208 290 205Q283 201 276 198L284 187C270 190 257 188 243 186L251 192Z', BLUE),
        k.p('M50 193C100 201 200 201 251 192L246 211C200 219 104 219 56 212Z', BLUE, g, 3),
        k.pathText('CLOSING CEREMONY', { along: 'M63 208.500C104 214 200 214 238 207.500', h: 10.500, fit: true, font: 'arimo-700', fill: g })),
      k.layer('Rim', k.p(this.cut, 'none', g, 6))
    ]
  }
}
