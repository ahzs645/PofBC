const SKY = '#1690c9'
const GREEN = '#4fa322'
const GREY = '#b7c1bf'
const WHITE = '#f1f3f5'
const HYDRO = 'public/identity-collected/northern-bc-travel-guides/bc-hydro-for-generations-2012.svg'

const STONES = [
  'M172 16.500H179.500L180 21L177 22.500L180 24V26.500L172 26Q171 26 171 24V17.500Z',
  'M153 28H199Q201.500 29 201.500 33Q201 34.500 199 34.500H149Q149 32 153 28Z',
  'M165 36.500H183Q185 36.500 185.500 39L187.500 47Q187.500 49 185 49.500H165Q163.500 49.500 163.500 47.500Q162.500 42 165 36.500Z',
  'M168 50.500H173Q174 50.500 174 52V69Q174 70 173 70H164Q162.500 70 163 68L166.500 52Q167 50.500 168 50.500Z',
  'M177 50.500H185Q186 50.500 186.500 52L191.500 67Q191.500 69 190 69L179 69.500Q177.500 69.500 177 68L176 52Q176 50.500 177 50.500Z'
]
const SLOPES = [
  'M162 122Q175 116 192 115.500Q194 116 194.500 118L196 135.500Q190 130 184 130.500Q178 131 172 137Q167 136 164 136L159 138Q158 130 162 122ZM173 124.200A3.300 3.300 0 0 0 173 130.800A3.300 3.300 0 0 0 173 124.200Z',
  'M159 141Q163 137 167 138.500Q172 142 176 139Q182 134 186 136Q193 139 196.500 143V154.500Q185 149 174 148Q165 148 159 152Z',
  'M159 155Q166 150 174 151Q186 153 194 162Q185 164 174 164Q167 164 162 163Q159 160 159 155Z'
]
const SWEEPS = 'M173 182.500Q165.500 186 169 191.500Q171 189.500 170.500 187Q171 185 173 182.500ZM174 184Q169 192.500 176 196Q178.500 196.500 178 195Q172.500 192 174 184ZM179 191.500Q184 191.500 185 189Q185.500 187.500 184.500 187Q188 189 186 192Q183 194.500 178 193Z'

/** The Games marks as they stood small on BC Hydro's sponsor pins. `at` is [x, y, scale]. */
export const gamesMarks = (k, { stones, rings, slopes, sweeps }, colours = {}) => {
  const put = ([x, y, scale], [ox, oy], d) => k.shift(d, { scale, x: x - ox * scale, y: y - oy * scale })
  const { stone = [], slope = [], ring = WHITE, sweep = WHITE } = colours
  const [rx, ry, rs] = rings
  return [
    ...STONES.map((d, i) => k.p(put(stones, [149, 16.500], d), stone[i] ?? WHITE)),
    ...[[6, 6], [18.500, 6], [31, 6], [12.250, 11.700], [24.750, 11.700]].map(([x, y]) => k.c(rx + x * rs, ry + y * rs, 5.500 * rs, 'none', ring, 1.150 * rs)),
    ...SLOPES.map((d, i) => k.p(put(slopes, [159, 115.500], d), slope[i] ?? WHITE)),
    k.p(put(sweeps, [167, 182.500], SWEEPS), sweep)
  ].join('')
}

export default {
  id: 'bc-hydro-sprouting-bulb',
  title: 'BC Hydro’s Sprouting Light Bulb',
  place: 'British Columbia',
  topic: 'public',
  listings: ['196839967162'],
  kind: 'enamel', enamel: 'hard', metal: 'black',
  size: [242, 300], mm: 25, sizeFrom: 'usual', ground: SKY, when: '2010',
  blurb: 'A coiled light bulb takes root and grows leaves.',
  about: ['BC Hydro was a supporter of the Vancouver 2010 Winter Games, and this pin brought its own message along: saving power is a green and growing thing.', 'An energy-saving bulb leans out over the edge of the pin, and a leafy vine climbs from the top of its coil.'],
  details: [
    { part: 'Bulb', label: 'The light bulb', words: 'The coils go from white to leaf green as they reach the top. The screw base pokes out past the frame.' },
    { part: 'Vine', label: 'The vine', words: 'Curling tendrils and veined leaves climb right up to the top edge.' },
    { part: 'Hills', label: 'The hills', words: 'Rounded green hills run along the foot, each with a crest of white.' },
    { part: 'Marks', label: 'BC Hydro and the Games', words: 'The Vancouver 2010 marks are stacked down the right side, with BC Hydro’s name below the line.' }
  ],
  uses: [HYDRO], links: [],
  backing: {}, backSeen: false,
  cut: 'M17 3H48Q64 -1 80 3H230Q242 3 242 15V277Q242 290 230 290L42 294Q35 299 22 300Q8 297 4 288Q-1 280 0.500 272Q6 262 8 250V212Q5 205 5 195V15Q5 3 17 3Z',
  draw(k) {
    const cut = this.cut
    const part = (d, colour, width = 3) => k.p(d, colour, k.metal, width)
    const line = (d, width = 2.600) => k.l(d, k.metal, width)
    const stem = (d, width) => [line(d, width + 5), k.l(d, GREEN, width)]
    const stems = (list) => [0, 1].map((i) => list.map(([d, width]) => stem(d, width)[i]).join('')).join('')
    const word = { x: 176.500, h: 5.600, w: 68, font: 'libre-franklin-500', fill: WHITE }
    return [
      k.layer('Ground', k.p(cut, SKY)),
      k.layer('Hills',
        part('M46 272Q90 255 140 252Q165 253 188 258.500Q215 251 246 244V300H36Z', GREEN),
        part('M83 274Q95 258 128 253.500Q158 250 170.500 271Q154 259 128 260.500Q102 262 83 274Z', WHITE), part('M195.500 275Q204 258 246 246V253Q215 259 195.500 275Z', WHITE)),
      k.layer('Vine',
        stems([['M76 122Q83 104 86 88Q93 68 89 50Q87 34 78 22', 4.500], ['M90 56Q96 49 105 42', 3.500], ['M85 92Q82 64 66 58Q46 52 41 68Q40 74 44 78', 4], ['M87 90Q93 77 105 74', 3]]),
        k.c(50, 75, 9.500, GREEN, k.metal, 3), k.l('M44 78Q41 70 46 64', GREEN, 3.400), k.c(107, 77, 5, GREEN, k.metal, 2.600),
        part('M44 4Q55 28 68 30.500Q81 30 83.500 18Q84 6 72 2.500Q60 0 44 4Z', GREEN), line('M52 9L78 22M62 5L56 17M69 7L63 24M76 9L66 27', 2.200),
        part('M119.500 9Q95 21 93.500 34Q93 45 104 46.500Q116 46 120.500 34Q122.500 22 119.500 9Z', GREEN), line('M118 14L94 50M110 20L111 31H116M100 31L104 38H113', 2.200),
        line('M119 102Q117 113 98 123M124 111L111 117M109 118Q114 105 104 103.500Q97 105 99.500 111Q103 113.500 105.500 109M112 118Q119 118 118 124Q114 126 113 121', 2.400),
        part('M114 87Q126 93 126 99Q122 104.500 117 104.500Q109.500 98 114 87Z', GREEN, 2.600), part('M138 104.500Q136 115 128 117.500Q119.500 114 121 109Q128 104 138 104.500Z', GREEN, 2.600), line('M117 93L119 101M133 108L125 112', 1.600)),
      k.layer('Bulb',
        part('M33 190Q45 185 48.500 195Q50 204 44 213L28 209Q34 200 33 190Z', GREY), part('M29 208Q31 195 35.500 196Q42 199 40 212Z', WHITE),
        part('M61 219L69 202Q75 195 89 197Q97 200 95.500 207Q90 212.500 84 212.500L77 228Z', GREY), part('M67 222L75 206Q83 202 82.500 211L76 227Z', WHITE),
        part('M35 174Q28 179 29.500 185Q31 191 40 190L95 199Q104 196 103.500 189Q75 189 45 175Z', GREY), part('M34 175Q68 170 98 183Q105 188 101 192Q85 194 62 186.500Q46 181 34 175Z', WHITE),
        part('M44 158Q35 162 35.500 168.500Q37 174 44 174.500L107 181.500Q113 178 112.500 171Q80 175 52 158Z', GREY), part('M45 158Q80 153 108 166Q114 172 109 176.500Q95 177 80 171Q60 166 45 158Z', WHITE),
        part('M52 139Q43 143 43.500 150Q45 157 52 157.500L114 165Q120 162 119.500 155Q90 158 60 140Z', GREY), part('M58 139.500Q92 134 111 147Q121 153 118 158Q111 161 98 156Q78 149 58 139.500Z', GREEN),
        part('M58 122Q51 126 51.500 132Q52 138 58 138.500L98 138Q104 135 104 130Q80 131 58 122Z', GREY), part('M58 122Q64 118 78 119.500L104 121.500L112 117.500Q111 127 104 131.500Q80 132 58 122Z', GREEN),
        part('M20 202L80 229Q81 240 78 247Q72 262 57 266L11 247Q7 225 11 210Q14 201 20 202Z', GREY), part('M25 206L79 230Q78 246 68 252.500Q55 258 42 253.500Q26 247 22 228Q20 215 25 206Z', WHITE), line('M11 211L78 240.500', 3),
        part('M12 247L57 266L42 294Q30 301 20 299Q5 291 2 275Q8 262 12 247Z', k.metal), k.l('M10 256Q30 268 52 273M7 265Q26 277 49 280M5 274Q22 286 45 287M9 284Q22 293 38 294', '#8f9698', 1.800)),
      k.layer('Marks',
        gamesMarks(k, { stones: [149, 16.500, 1], rings: [158.500, 86.500, 1], slopes: [159, 115.500, 1], sweeps: [167, 182.500, 1] }),
        k.text('vancouver 2010', { ...word, y: 81 }), k.text('vancouver 2010', { ...word, y: 175.500 }), k.p(k.rect(88, 1.300, 0, 133, 206), WHITE),
        k.reuse(HYDRO, { crop: [22.579, 40.925, 78.019, 14.2], x: 136, y: 217, w: 83, h: 15.500, all: WHITE })),
      k.layer('Rim', k.p(cut, 'none', k.metal, 8))
    ]
  }
}
