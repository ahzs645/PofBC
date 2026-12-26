const SAND = '#a87f33'
const DEEP = '#7d5721'

export default {
  id: 'victoria-summer-games-2000',
  title: 'BC Summer Games, Victoria 2000',
  place: 'Victoria',
  topic: 'games',
  listings: ['137816289923'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 237], mm: 25, sizeFrom: 'ruler', ground: SAND, when: '2000', maker: 'Action Awards',
  blurb: 'Two cheering figures throw up their arms to make the V of Victoria.',
  about: [
    'Victoria hosted the BC Summer Games in 2000. The pin is all gold: bright letters and figures stand on a sandy oval, and there is no colour at all.',
    'Look at the first letter of the city’s name. It is a small crowd with its arms in the air.'
  ],
  details: [
    { part: 'Figures', label: 'The V', words: 'Raised arms lean out to both sides and break through the edge of the oval.' },
    { part: 'Pennants', label: 'The pennants', words: 'Three triangular flags stream away from the top of the t.' },
    { part: '2000', label: '2000', words: 'The three zeros are linked like a chain, and the 2 hooks into the first.' },
    { part: 'Band', label: 'BC Summer Games', words: 'The name is stamped into a bright band that wraps the bottom of the pin.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }
  ],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['ACTION AWARDS', '(250)479-2242'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M1 1.3Q4.1 -1.7 8.1 2.3L30.4 23.6C28.4 14.5 33.4 10.4 40.5 10.4C47.6 10.4 51.7 16.5 49.6 24.6L54.7 23.6L70.9 1.3Q76 -1.7 79 2.3L78 8.4L85.1 12.5L92.2 12.5L91.2 18.5C108.4 11.4 133.7 9.4 159.1 11.4C214.8 15.5 270.5 44.9 286.7 85.4C296.9 105.7 299.9 129 290.8 146.3C292.8 157.4 300.9 163.5 299.9 175.7C294.8 202 250.3 228.4 199.6 235.5C138.8 242.6 57.8 224.3 19.3 198C7.1 188.8 1 181.7 4.1 173.6C7.1 165.5 15.2 161.5 13.2 151.3C-1 129 -3 105.7 5.1 85.4C10.1 70.2 17.2 60.1 27.4 51C26.3 39.8 23.3 29.7 17.2 23.6L1 7.4Q-1 3.3 1 1.3Z',
  draw(k) {
    const g = k.metal
    const part = (d) => k.p(d, g, DEEP, 1.200)
    const pen = (d, width = 4) => k.l(d, DEEP, width + 1.800) + k.l(d, g, width)
    const word = { fill: g, stroke: DEEP, strokeWidth: 1.300, font: 'league-spartan-800', align: 'left' }
    const zeros = [[126, 137, 25.500, 30], [176, 137, 25, 29.500], [227, 136.500, 25, 29.500]]
    return [
      k.layer('Ground', k.p(this.cut, SAND)),
      k.layer('Band', k.p('M16 150C32 177 88 194 146 194C205 194 270 178 290 145L302 160V240H0V160Z', g), k.l('M16 150C32 177 88 194 146 194C205 194 270 178 290 145', DEEP, 2),
        k.pathText('BC SUMMER GAMES', { along: 'M18.500 182C60 212 110 223 160 222.500C215 221 265 205 293 172', h: 15.500, fit: true, font: 'jost-500', fill: DEEP, stroke: DEEP, strokeWidth: 0.500 })),
      k.layer('Oval', k.l('M94 20C110 14 135 12 160 14C215 18 266 46 283 86C305 145 220 194 146 194C60 194 -10 140 8 87C13 72 20 62 30 53', g, 4), k.l('M94 24C112 17 135 15.500 160 17.500C213 21 262 48 279 87C300 141 217 190.500 146 190.500C64 190.500 -5 138 12 88C17 74 24 65 32 57', DEEP, 1)),
      k.layer('Figures',
        part('M4 2Q7 -1 11 3L36 29L44 34L66 58L60 62L47 50L42 68L31 66L33 42L20 25L3 7Q2 4 4 2Z'), k.c(43, 19, 7.500, g, DEEP, 1.200),
        part('M49 33L72 3Q77 -1 81 3L79 9L62 34L54 40Z'), part('M46 50L52 55L64 60V82H45Z'),
        part('M64 58L69 53L78 66L84 54L91 58V96H65V80Z'), part('M62 36L88 13Q93 11 94 15L92 21L77 36L83 47Q80 54 73 53Q66 50 68 42Z'), k.c(77.500, 46, 6.500, g, DEEP, 1.200),
        part('M88 57L99 32Q104 25 110 25Q115 27 113 34L98 58Q92 62 88 57Z'), k.l('M74 60L78 71L82 60', DEEP, 1.300)),
      k.layer('Pennants', pen('M126 16L175 28L152 30L128 38Q132 26 126 16Z', 2.800), pen('M154 24L207 36L178 42L157 49Q162 38 154 24Z', 2.800), pen('M172 31L224 46L176 59Q181 46 172 31Z', 2.800)),
      k.layer('Victoria', k.text('ic', { x: 100.500, y: 96.500, h: 41, w: 34, ...word }), pen('M139 43V84Q140 93 151 92.500', 7), pen('M133 65H150', 5), k.text('oria', { x: 149, y: 96.500, h: 41, w: 91, ...word })),
      k.layer('2000',
        ...zeros.map(([x, y, rx, ry]) => k.e(x, y, rx, ry, 'none', DEEP, 11.500)), pen('M66 110Q82 107 91 113Q99 122 88 134L68 144L118 144', 8), ...zeros.map(([x, y, rx, ry]) => k.e(x, y, rx, ry, 'none', g, 9.500)), k.l('M100 144H115', g, 8)),
      k.layer('Rim', k.p(this.cut, 'none', g, 4))
    ]
  }
}
