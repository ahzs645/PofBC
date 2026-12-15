import { add, p, l, e, c, move, rot, layer, t, arc, rect, disc, flag, white, navy } from './drawing.mjs'
const cream = '#fff3da',
  ivory = '#fffbee',
  sun = '#ffc01b',
  ruby = '#c62820',
  forest = '#126438',
  sky = '#1460a1',
  dark = '#3f2535'
const org = 'Tourism British Columbia',
  button = 'Button'
export const round = (base) => [200, 200, disc, base]
// Two word shapes. Letter ends follow a single ellipse in each. The
// upper edge of SUPER's smile sags, whereas SPECIAL's is flat.
function smile(col, special) {
  const shapes = special
    ? [
        'M0 0H30V13H15V17H30V62Q13 48 8 29H15V25H6Q1 16 0 0Z',
        'M32 0H50L55 27L59 0H78V80L63 78V65L59 77L50 75L47 62V74Q38 70 32 65Z',
        'M81 0H97V78Q89 80 81 80Z',
        'M100 0H113V51L126 46V66Q116 73 100 77Z',
        'M129 0H161L160 12H145V16H159L155 26H145V30H153Q146 48 129 63Z'
      ]
    : [
        'M28 68Q40 79 54 88L53.5 94H40.5L40 97.5H53.5L51.5 137Q37 125 32 110H39V106H30Q25 90 28 68Z',
        'M56 90Q64 94 76 97L79.5 109L83 99Q91 100 100.5 100L100 155.5L86.5 155L87.5 137L82 154L72.5 151L67.5 126L66 147L54 139Z',
        'M102 100Q111 100 118.5 98V153Q110 155.5 102 155.5Z',
        'M120 98L135 93L135.5 122H147L147.5 138Q135 147 120 152Z',
        'M148 87Q164 78 173 68Q175 80 174 94H161L161.5 98H173L170 106H161.5V110H168.5Q162 125 149.5 136Z'
      ]
  const word = shapes.map((d) => p(d, col)).join('')
  return layer('SMILE', special ? move(21, 91, word, 1.02, 1.04) : word)
}
// Single-stroke lettering. Several bowls stop just short of the stem.
const letteringPaths = {
  B: [9, 'M0 12V0H5C10 0 10 6 5 6H3H6C11 6 11 12 6 12H3'],
  r: [5, 'M0 12V9Q0 4 5 4'],
  i: [1, 'M0 4V12M0 0V.3'],
  t: [5, 'M2 12V0M0 4H5'],
  s: [6, 'M6 6C6 3 0 3 0 6S6 7 6 10S0 13 0 10'],
  h: [7, 'M0 12V0M0 6C2 3 7 3 7 8V12'],
  a: [8, 'M8 12V8C8 2 0 3 0 8Q0 12 5 12'],
  C: [9, 'M9 0H6C-2 0 -2 12 6 12H9'],
  o: [8, 'M4 4C-1.5 4 -1.5 12 4 12S9.5 4 4 4Z'],
  l: [0, 'M0 0V12'],
  u: [8, 'M0 4V8C0 14 8 13 8 8V4M8 8V12'],
  m: [14, 'M0 12V8C0 3 7 3 7 8V12M7 8C7 3 14 3 14 8V12'],
  b: [8, 'M0 0V8C0 14 8 13 8 8Q8 4 3 4'],
  f: [6, 'M0 12V5Q0 0 6 0M0 5H5'],
  y: [8, 'M0 4V8C0 14 8 13 8 8V4V12Q8 17 3 17'],
  '!': [0, 'M0 0V8M0 12V12.3'],
  S: [8, 'M8 3C8 -1 0 -1 0 3S8 5 8 9S0 13 0 9'],
  P: [9, 'M0 12V0H5C10 0 10 7 5 7H3'],
  E: [9, 'M9 0H6C-2 0 -2 12 6 12H9M0 6H8'],
  I: [0, 'M0 0V12'],
  A: [10, 'M0 12V5C0 -2 10 -2 10 5V12M3 7H10'],
  L: [8, 'M0 0V12H8'],
  ' ': [3, '']
}
function rounded(s, col, x, y, w, h, bend = false) {
  const glyphs = Array.from(s, (ch) => letteringPaths[ch])
  const advance = glyphs.reduce((n, [a]) => n + a + 4, -4)
  let cursor = 0
  const letters = glyphs
    .map(([a, d]) => {
      const left = cursor
      cursor += a + 4
      if (!d) return ''
      const path = l(d, col, 2.45)
      if (!bend) return move(left, 0, path)
      const angle = w * ((left + a / 2) / advance - 0.5)
      return rot(angle, x, y, move(x, y - 80, move(-a / 2, 0, path), (74 * w * Math.PI) / 180 / advance, h / 12))
    })
    .join('')
  return layer(s, bend ? letters : move(x, y, letters, w / advance, h / (s.includes('y') ? 17 : 12)))
}
// Monoline display alphabet for the word SUPER.
const superWord = (col) =>
  layer(
    'SUPER',
    move(
      41,
      52,
      l(
        'M12 4C11 -1 3 0 3 5C3 12 13 8 13 16C13 23 0 23 0 15M20 1L19 12C18 24 37 24 37 12L38 1M44 21L45 1H57C65 1 65 12 57 12H51M81 1C66 1 66 21 81 21M70 11H81M88 21V1H101C110 1 110 12 101 12H95L108 21',
        col,
        4.8
      ),
      1.097,
      1.16
    )
  )
for (const [id, label, col, bg, front, back, also, mm] of [
  [
    'super-green',
    'green on cream',
    '#25633c',
    cream,
    [54, 102, 181.5, 275, 266, 0.5],
    [36, 37, 105, 187, 180],
    [[35, 25, 197, 218, 210, 1]],
    57
  ],
  ['super-reverse', 'cream on green', cream, '#207739', [54, 483, 193, 243, 231, 0], null, [], 57],
  ['super-blue', 'blue on cream', sky, cream, [53, 71, 167, 107, 102, 3], null, [], 57],
  ['special-red', 'white on red', ivory, '#d93321', [39, 58, 114, 156, 155], [40, 100, 164, 93, 91], [], 57.15],
  ['special-blue', 'white on blue', cream, '#185691', [52, 62, 125, 127, 117, 1], null, [], 57]
]) {
  const special = id.startsWith('special'),
    word = special ? 'Special' : 'Super'
  const lettering = special
    ? rounded('British', col, 68, 17, 72, 17) +
      rounded('Columbia', col, 53, 42, 102, 17) +
      rounded('has a SPECIAL', col, 38, 68, 135, 14) +
      rounded('for you', col, 71, 178, 69, 17)
    : rounded('British Columbia', col, 100, 90, 99, 10.5, true) +
      rounded('has a', col, 80, 34.5, 40, 9) +
      superWord(col) +
      rounded('for you!', col, 63, 160, 69, 19)
  const impression = lettering + smile(col, special)
  // The blue impression sits high and slightly left of the cream example.
  const position =
    id === 'super-blue'
      ? move(-2, -1.5, impression)
      : id === 'super-reverse'
        ? move(0, 1.6, impression)
        : move(0, id === 'special-blue' ? -9 : 0, impression)
  add(
    id,
    word + ' Smile • ' + label,
    org,
    button,
    mm,
    front,
    round(bg),
    position,
    special
      ? 'The flat top and straight side cuts of SMILE recur in both colours. The red listing supplies a nominal diameter.'
      : 'The first line curves over SUPER. The smile has a scooped upper edge. All three colourways share the same five custom letter shapes.',
    {
      family: 'Smile',
      era: special ? '1977 campaign' : '1978 campaign',
      sources: special ? ['t13', 't6'] : ['t6', 't7', 't8'],
      back,
      also,
      scale: id === 'special-red' ? 'Seller size' : id === 'super-green' ? undefined : 'Assumed inch grid'
    }
  )
}
// The cleaner Good Time example shows a coloured iris, two cheek ticks,
// a loop under the nose and small hooked flares. The side points continue
// around the turned rim. Keep this drawing common to all three issues.
const rays =
  'M54 404Q77 377 99 367Q93 367 86 374Q85 364 96 362Q85 353 71 362Q74 353 82 353Q71 348 65 351Q59 345 48 339Q62 339 67 341Q65 335 51 334Q57 328 68 330C55 328 46 325 48 313Q52 320 60 317Q70 315 78 319Q75 313 63 311Q54 308 57 293C66 297 81 291 89 299Q89 294 79 289C72 285 68 272 79 272C74 283 91 277 98 288C83 283 73 256 94 248C85 263 109 255 114 270C112 262 104 252 117 243C113 249 119 256 125 258C114 247 119 223 135 223C123 238 150 236 150 248Q154 238 143 232Q152 228 158 236Q159 229 163 224Q166 219 162 217C174 212 187 222 181 238C192 236 192 222 185 219Q197 219 199 231Q199 225 208 220Q215 215 205 216C208 208 227 211 223 225Q215 239 222 241Q220 236 225 233Q229 228 225 224Q233 226 230 238C236 233 244 224 233 218Q247 217 250 237Q257 233 262 237Q253 238 255 251Q257 243 274 239Q282 237 277 231C290 234 295 246 282 261Q288 254 293 253Q297 251 293 247C306 254 294 261 291 270C298 265 312 273 317 258Q329 272 311 289Q321 282 324 284Q323 292 312 298Q322 292 336 307Q343 314 351 312Q348 326 329 327Q340 334 350 327Q347 342 329 339Q337 343 341 349Q327 344 316 352Q326 349 328 357Q304 353 302 367Q307 361 317 367Q315 376 298 377Q308 379 308 382Q296 392 330 399V440H54Z'
const curls =
  'M48 313Q55 320 61 316Q72 314 80 320Q71 317 64 320Q54 322 48 313ZM79 272C73 284 93 276 99 291Q95 287 85 286Q72 283 79 272ZM94 248Q88 256 98 258C111 258 118 262 114 273Q113 264 97 265Q85 263 83 257Q86 251 94 248ZM117 243Q112 253 127 258Q117 260 111 253ZM135 223C124 237 152 235 150 248Q150 252 146 253Q149 245 138 243Q124 239 125 230ZM154 233Q160 235 160 230Q156 240 161 246Q154 247 154 233ZM162 217C176 210 189 229 180 239L176 242Q181 225 162 217ZM185 219Q198 219 200 233L198 239Q195 240 193 239Q197 229 185 219ZM205 216C212 207 230 219 220 233Q218 242 226 244Q210 243 215 230Q222 215 205 216ZM225 224Q236 229 230 238L231 244Q222 241 227 234Q230 230 225 224ZM233 218C246 219 253 235 246 243Q243 249 247 252Q237 250 241 240Q247 226 233 218ZM262 237Q251 237 256 254Q247 250 251 240ZM277 231Q291 235 287 253Q277 263 281 271C272 263 288 246 277 231ZM293 247Q303 255 294 265L289 274Q285 268 292 262Q299 253 293 247ZM317 258Q332 269 316 287Q320 286 325 284Q321 293 313 295L307 297Q302 300 304 305C299 300 303 294 310 284Q323 269 317 258ZM351 312Q349 326 330 328Q319 329 316 335Q313 327 327 324Q345 323 351 312ZM350 327C341 343 324 325 319 343Q324 339 334 341Q348 343 350 327Z'
const eye = (x, y, r) =>
  c(x, y, r, '#103f41') + c(x + 0.8, y + 0.6, r * 0.71, '#162c2c') + e(x + 2.3, y - 3.4, 1.25, 1.7, white)
const face = layer(
  'Sun rays and face',
  p(rays, sun, ruby, 1.25) +
    p(curls, ruby) +
    layer(
      'Brows',
      p(
        'M160 259Q163 265 169 260C179 251 191 262 185 267C180 270 181 257 172 262Q162 270 160 259ZM204 269C197 262 207 257 217 263Q223 267 226 261Q226 271 217 267Q207 262 206 269Z',
        ruby
      )
    ) +
    layer(
      'Eyes',
      p(
        'M131 281C141 273 148 275 162 272C180 269 188 273 187 282C185 290 168 291 162 283C154 274 137 274 133 287Z',
        ruby
      ) +
        p(
          'M203 267C208 273 213 270 221 276C228 281 241 274 253 285Q256 290 250 294C249 279 233 277 222 284L211 291C200 285 194 279 203 267Z',
          ruby
        ) +
        p('M160 279Q173 271 184 281Q176 292 166 284ZM201 279Q211 272 219 282L210 288Z', sun) +
        p('M159 277Q173 271 179 275Q169 273 159 277Z', sun) +
        eye(174.6, 282, 5.4) +
        eye(210.5, 282.8, 6.2)
    ) +
    layer(
      'Nose, cheeks and chin',
      p(
        'M128 305Q139 309 146 291Q160 314 180 296Q189 287 188 295C177 299 178 308 190 305C198 302 201 310 208 305Q215 300 206 288L214 288Q216 297 216 304Q231 308 234 294Q240 305 250 302Q246 309 237 304Q228 310 215 306C207 319 199 307 194 307Q182 309 178 304Q159 315 146 301Q137 311 128 305Z',
        ruby
      ) +
        p(
          'M146 300C171 326 218 326 236 302C222 329 168 329 146 300ZM196 328L211 324Q207 330 196 328ZM122 300Q123 305 126 306Q121 306 122 300ZM118 302Q119 306 120 307Q117 307 118 302ZM255 294Q258 298 252 302ZM259 297Q259 302 255 302Z',
          ruby
        )
    )
)
// The thin white gaps between bands survive in the clearer examples.
function waves(blue, red) {
  const band = 'M-8 10C55 -12 55 12 98 9L270 9C329 19 342 -11 408 9'
  return layer('Wave bands', [blue, red, blue].map((col, i) => move(0, i * 32, l(band, col, 30.5))).join(''))
}
// Irregular block capitals. Neighbouring letters touch in HAVE, GOOD and TIME.
const capitals = {
  H: 'M0.5 1H7.8V9H13V0H21.5L21 23H13V15H8V23H0Z',
  A: 'M0 21L13 -1L26 21L19 24L17 20H9L7 24ZM13 10L11.7 13H14Z',
  V: 'M0 3L9 0L13.5 10L19 -1L27 2L13.5 25Z',
  E: 'M0 0H17V6.5H8V8H15V15H8V16.5H17V23H0Z',
  F: 'M0 0H17V6.5H8V9H15V15H8V24H0Z',
  N: 'M0 24V-2L16 9V0H25V26L9 15V24Z',
  U: 'M0 0H9V13C9 19 16 19 16 13V0H25V12C25 30 0 30 0 12Z',
  G: 'M20 2L19 8C9 3 4 17 12 17V12H20V22C9 28 0 22 0 12C0 2 10 -3 20 2Z',
  O: 'M0 12C0 28 24 28 24 12S0 -4 0 12ZM8 12C8 7 16 7 16 12S8 17 8 12Z',
  D: 'M0 0H10C27 0 27 24 10 24H0ZM8 7V17C15 17 15 7 8 7Z',
  M: 'M0 22L9 -1L16 10L23 -1L33 22L26 25L22 17L16 25L11 17L8 25Z',
  T: 'M0 0H19V7H14L14 23H6V7H0Z',
  I: 'M0 0H9V23H0Z'
}
function headline(s, x, y, offsets, sx, sy) {
  const body = Array.from(s.replaceAll(' ', ''), (ch, i) =>
    move(offsets[i], ch === 'E' && s.startsWith('H') ? -0.2 : 0, p(capitals[ch], ruby))
  ).join('')
  return layer(s, move(x, y, body, sx, sy))
}
// Match the small blue inscription to the headline's pointed A, N and M.
const smallCaps = {
  ...capitals,
  B: 'M0 0H9C19 0 20 8 15 11C22 14 19 23 11 23H0ZM7 5V9C11 9 11 5 7 5ZM7 14V18C12 18 12 14 7 14Z',
  R: 'M0 0H10C20 0 22 10 16 14L20 19L14 24L8 16V23H0ZM8 6V11C13 11 13 6 8 6Z',
  S: 'M16 5Q10 7 12 10Q19 20 5 25L1 18Q7 16 5 14Q-2 5 12 -1Z',
  C: 'M21 3L18 9C6 3 5 21 18 15L21 21C9 29 0 21 0 12C0 3 9 -4 21 3Z',
  L: 'M0 0H8V16H15V23H0Z'
}
const blueCaption = 'IN BRITISH COLUMBIA'
function inscription(col) {
  const starts = [47, 56, 87, 103, 120, 129, 146, 154.5, 169, 198, 216, 236.5, 250, 269, 295, 311.5, 320]
  return layer(
    blueCaption,
    Array.from(blueCaption.replaceAll(' ', ''), (ch, i) => {
      const x = starts[i],
        y = 180 + (x - 193) ** 2 / 1090,
        angle = (x - 193) / 9.5
      return rot(angle, x, y + 9, move(x, y, p(smallCaps[ch], col), 0.788, 0.85))
    }).join('')
  )
}
// The Danish lower case has turned serifs, a nearly vertical stress and an
// open, rising e. Positions are measured independently on the four lines.
const danishInk = '#12557a'
const danishGlyphs = {
  M: 'M0 0H13L20 16L27 0H39V2Q36 2 36 5V28L39 30V33H26V31L28 29V9L19 29H17L8 9V29L11 31V33H0V31L3 29V4L0 2Z',
  D: 'M0 1Q35 -5 35 16Q35 34 13 34H0V32L2 30V4L0 3ZM11 4V30C29 33 32 1 11 4Z',
  B: 'M0 0H17C30 0 32 11 23 16C35 20 31 35 19 35H0V33L2 31V4L0 2ZM10 4V15C24 15 24 1 10 4ZM10 19V31C26 34 26 15 10 19Z',
  C: 'M31 11H29C24 -1 8 2 8 18C8 35 22 35 31 26L33 28C26 42 0 38 0 18Q0 -4 29 1Q32 1 31 11Z',
  o: 'M0 12C0 -4 25 -4 25 12S0 28 0 12ZM8 12C8 24 17 24 17 12S8 0 8 12Z',
  r: 'M0 2Q8 -2 9 4C14 -4 22 3 16 6C9 4 10 9 10 19L13 21V23H0V21L2 19V6L0 4Z',
  e: 'M8 15Q11 24 22 17L23 19C16 28 0 25 0 12C0 -2 24 -4 24 7Q24 14 8 15ZM8 11C20 10 16 -3 10 5Q8 7 8 11Z',
  m: 'M0 2Q8 -2 9 3Q16 -2 24 3C31 -2 40 0 40 9V20L42 22V24H30V22L32 20V10C32 2 25 2 25 10V20L27 22V24H15V22L17 20V10C17 2 10 2 10 10V20L12 22V24H0V22L2 20V5L0 4Z',
  i: 'M0 2Q7 -1 10 1V19L12 21V23H0V21L2 19V5L0 4ZM1 -6C1 -11 10 -11 10 -6S1 -1 1 -6Z',
  t: 'M0 1Q6 1 7 -7Q11 -9 11 -6V1H17V4H11V17Q11 21 17 19V23Q3 26 3 19V4H0Z',
  s: 'M20 7H18C14 -2 3 6 12 8C27 9 24 25 9 24Q0 24 0 17H2C6 26 20 18 10 16C-5 15 -2 -1 13 0Q22 0 20 7Z',
  k: 'M0 -10Q9 -14 10 -12V10L18 3L16 2V0H27V2L19 9L28 21V23H16V21L17 20L12 13L10 15V19L12 21V23H0V21L2 19V-8L0 -9Z',
  l: 'M0 -10Q9 -14 10 -12V19L13 21V23H0V21L2 19V-8L0 -9Z',
  u: 'M0 0H10V15C10 22 17 20 17 14V4L15 2V0H25V19L27 21V23H18L17 21C10 26 2 24 2 16V4L0 2Z',
  b: 'M0 -10Q9 -14 10 -12V2C32 -6 35 24 15 24Q2 24 2 16V-8L0 -9ZM10 5V16C10 25 20 22 20 12Q20 1 10 5Z',
  a: 'M1 3Q6 -1 15 0Q23 0 23 8V19L26 21V23H17L16 21C-1 32 -9 9 15 8Q14 0 4 7ZM15 11C6 12 7 24 15 19Z'
}
function danishLine(s, y, coords) {
  return layer(
    s,
    Array.from(s.replaceAll(' ', ''), (ch, i) => {
      const offset = ch === ch.toLowerCase() ? 11 : 0
      return move(coords[i], y + offset, p(danishGlyphs[ch], danishInk))
    }).join('')
  )
}
const danishCaption =
  danishLine('Mor', 20, [160, 204, 233]) +
  danishLine('Dem i', 64, [130, 169, 197, 261]) +
  danishLine('Britisk', 111, [124, 158, 178, 194, 214, 231, 255]) +
  danishLine('Columbia', 158, [89, 126, 155, 172, 203, 250, 283, 299])
for (const [id, title, front, year, sources] of [
  ['fun', 'Have Fun', [30, 54, 151, 208, 209, 3.3], 1980, ['t11', 't12']],
  ['good-time', 'Have a Good Time', [50, 10, 183, 253, 252, 2], 1979, ['t10']],
  ['mor-dem', 'Mor Dem i Britisk Columbia', [51, 36, 233, 197, 199, 6.5], null, ['t10', 't11']]
]) {
  const danish = id === 'mor-dem',
    fun = id === 'fun'
  const caption = danish
    ? move(-2, 3.5, danishCaption)
    : fun
      ? headline('HAVE', 121, 39.5, [0, 19, 38, 62], 2.17, 2.06) +
        headline('FUN', 133, 97, [0, 18, 46], 2, 2.07) +
        move(6, -15, inscription('#103b81'), 1.01, 0.99)
      : headline('HAVE A', 104, 63, [0, 20, 39, 62, 91], 1.57, 1.57) +
        headline('GOOD TIME', 61, 113, [0, 17, 39, 59, 91, 110, 118, 145], 1.66, 1.59) +
        move(5, -18, inscription('#144f82'), 1, 1)
  const motif = danish
    ? move(0, 247, waves('#12618c', '#bf382b'), 1, 1.05) + move(3, -17, face, 1.02, 1.03)
    : fun
      ? move(0, 240, waves('#14488b', '#bd2b31'), 1, 1.06) + move(-5, -30, face, 1.057, 1.06)
      : move(0, 239, waves('#175f9c', '#c3302a'), 1, 1.06) + move(-4.5, -27, face, 1.04, 1.03)
  add(
    id,
    danish ? title : title + ' in British Columbia',
    org,
    button,
    fun ? 54 : danish ? 57 : 52,
    front,
    round(fun ? '#f5f7f4' : '#fff6df'),
    move(0, 0, motif + caption, 0.5),
    danish
      ? 'The four lines of Danish lettering end just above the tallest ray. The smiling sun and bands link it to the English designs. The precise campaign year is uncertain.'
      : 'The eyes, curled rays and wave bands share a master. The headlines have distinct widths and arrangements.',
    {
      family: 'Sunshine',
      sources,
      era: year ? year + ' campaign' : null,
      back: fun ? [31, 86, 165, 136, 131] : null,
      scale: danish ? 'Ruler estimate' : fun ? 'Coin estimate' : 'Estimated from a matching example'
    }
  )
}
// The heart, folded leaves and captions have different colour breaks and
// proportions. Coordinates in each drawing follow its lettering grid.
const fallGradient = (stops) =>
  '<defs><linearGradient id="fall" x1="0" y1="0" x2="0" y2="1">' +
  stops.map(([at, color]) => `<stop offset="${at}" stop-color="${color}"/>`).join('') +
  '</linearGradient></defs>'
const tourism = 'TOURISM BRITISH COLUMBIA'
const love =
  'M198 59C174 25 125 25 106 57C90 83 102 127 140 165L86 133Q83 132 83 135L80 169L36 164L61 210L37 226L118 276L104 313L192 309L189 367L206 367L202 309L294 318L280 280L369 230L343 211L372 165L320 169L317 132L254 166C289 134 313 83 293 54C274 25 222 23 198 59Z'
// Short wedge serifs, a sloping top on l and the low doubled loop of g.
const loveA =
  'M2 8Q10 0 22 0Q37 0 37 13V35Q37 41 43 39V42Q34 48 26 45L23 41Q17 47 9 46Q-1 45 0 34Q0 24 23 19V12Q23 4 15 5Q9 5 10 15H2ZM23 24Q13 26 13 34Q13 42 23 37Z'
const loveN =
  'M0 4L17 0V7Q22 0 31 1Q43 1 43 15V34Q43 38 49 38V41H25V38Q30 38 30 34V14Q30 5 22 7L17 11V34Q17 38 22 38V41H0V38Q5 38 5 34V9L0 8Z'
const loveI = 'M0 4L18 0V35Q18 39 24 39V42H0V39Q5 39 5 35V9L0 8Z'
const loveL = 'M0 7L19 0V59Q19 63 26 63V66H0V63Q6 63 6 59V12L0 10Z'
const loveTitle =
  layer(
    'Fall',
    p(
      'M132 87L179 86V101H176Q175 92 165 92H159Q155 92 155 96V113H160Q171 113 171 104H174V127H171Q171 118 161 118H155V138Q155 146 163 146V150H134V147Q140 146 140 139V98Q140 90 132 90Z',
      white
    ) +
      move(173, 109, p(loveA, white), 1, 0.9) +
      move(210, 83, p(loveL, white)) +
      move(231, 83, p(loveL, white))
  ) +
  layer(
    'in love',
    c(92, 158, 6.6, white) +
      move(82, 170, p(loveI, white), 1, 0.95) +
      move(103, 170, p(loveN, white), 1.04, 0.98) +
      move(163, 151, p(loveL, white), 1, 0.9) +
      p(
        'M185 191C185 163 233 164 233 191C233 219 185 219 185 191ZM199 188C199 211 219 215 219 194C219 171 199 166 199 188Z',
        white
      ) +
      p(
        'M230 173H256V176Q249 177 252 182L259 196L266 182Q268 176 261 176V173H279V176Q275 176 272 182L256 212H251L236 182Q234 177 230 176Z',
        white
      ) +
      p(
        'M287 190Q289 212 313 203V207C300 219 271 213 271 193C271 165 313 163 314 190ZM287 186H300C300 172 287 171 287 186Z',
        white
      )
  ) +
  layer(
    'again',
    move(103, 225, p(loveA, white), 0.93, 0.94) +
      p(
        'M173 227L189 223V231H178C185 243 175 253 159 252Q150 252 150 255Q150 257 157 257H170C191 257 188 284 160 285C141 286 135 277 147 270Q136 265 148 250C130 237 148 219 173 227ZM155 240C155 254 168 252 168 241C168 226 155 226 155 240ZM151 271C144 280 169 284 172 277Q175 271 166 271Z',
        white
      ) +
      move(182, 226, p(loveA, white), 1, 0.94) +
      c(233, 216, 6.6, white) +
      move(222, 228, p(loveI, white)) +
      move(245, 227, p(loveN, white), 1.08, 1.05)
  )
add(
  'fall-love',
  'Fall in love again',
  org,
  button,
  57,
  [37, 56, 171, 168, 171, -3],
  round(dark),
  fallGradient([
    [0, '#ce3752'],
    [0.42, '#d54a4d'],
    [0.54, '#e6a74a'],
    [0.64, '#ebcd58'],
    [0.78, '#3f9c65'],
    [1, '#17926d']
  ]) +
    move(0, 0, p(love, 'url(#fall)'), 0.5) +
    move(1.5, 0, loveTitle, 0.487, 0.496) +
    arc(98, 100, 91.1, 100, 6.6, tourism, white, 'n', true, 0.115),
  'A single heart crowns the maple leaf. Three close-set lines follow the heart and the angular lobes below. The lower loop of the g reaches into the green band.',
  {
    family: 'Autumn',
    era: '1981 campaign',
    sources: ['t5'],
    scale: 'Ruler estimate',
    back: [38, 51, 184, 121, 120]
  }
)
// The left leaf sits in front. A small folded triangle lies behind each
// shoulder, and a dark printed shadow follows both stems.
const friendsOutline =
  'M349 373L356 342Q357 337 363 342L384 360L412 343L391 269Q389 261 397 265L438 282L465 231Q469 223 474 231L502 283L544 264Q553 261 550 271L532 341L548 354L584 336L569 269Q567 261 576 265L616 282L643 231Q647 223 651 231L680 283L721 264Q729 261 727 270L709 342L735 358L755 341Q760 337 762 344L767 372H816Q823 372 821 379L805 438L830 451Q835 456 827 459L723 497Q717 499 720 506L738 538L658 529L662 604H632L638 529L558 541L484 529L490 605H458L465 529L384 540L403 506Q405 500 399 497L289 458Q283 455 290 451L311 438L295 378Q293 373 298 373Z'
const folds =
  'M412 343L427 396L378 447L377 396L357 385L384 360M532 341L519 397L572 513L558 541M548 354L598 393L584 336M709 342L694 397L738 444L740 395L761 385L735 358'
const friendsInk = '#321d28'
const friendsPaper = '#fff0ce'
const friendsLeaf = layer(
  'Overlapping maple leaves',
  move(10, 15, p(friendsOutline, '#29362d', '#29362d', 10)) +
    p(friendsOutline, 'url(#fall)', friendsInk, 10) +
    l(folds, friendsInk, 9)
)
// A continuous brush line crosses each long f. The crossbars flow into the
// next letter and the final s curls back below the d.
const script = layer(
  'Fall friends',
  l(
    'M265 722C327 708 372 668 378 639C382 619 355 629 324 679C289 734 271 820 304 812C331 806 334 741 321 721' +
      'M387 690C373 685 337 726 346 749C355 771 383 726 391 687C378 727 378 755 402 744C421 735 448 673 449 644C450 613 410 647 407 711C404 756 432 757 459 717C481 686 501 630 489 634C466 632 432 716 459 733Q468 740 484 725' +
      'M503 693C554 677 596 611 583 601C563 585 508 683 508 744C506 793 531 793 542 778C556 757 545 718 537 696Q575 674 595 640L589 654L606 659C588 692 576 730 614 709' +
      'M635 652C617 678 602 724 631 716C664 708 688 648 667 654C647 660 630 719 661 716Q689 712 710 663L676 721C693 689 716 662 730 669C744 673 688 727 734 726' +
      'M783 679C765 672 728 711 733 726C744 757 807 679 828 624C842 587 818 600 790 661C768 708 763 740 792 723Q817 706 840 670C829 685 838 717 824 740C803 779 762 777 768 754C776 721 847 727 875 737',
    friendsPaper,
    15
  ) + e(649, 625, 9, 10.5, friendsPaper)
)
add(
  'fall-friends',
  'Fall Friends',
  org,
  button,
  51,
  [47, 36, 89, 209, 200, -1],
  round('#366932'),
  fallGradient([
    [0, '#dc2d2d'],
    [0.37, '#e03425'],
    [0.53, '#f8c846'],
    [0.61, '#f3d341'],
    [0.69, '#74a742'],
    [0.78, '#418e39'],
    [1, '#306032']
  ]) +
    move(-36.2, -36.5, friendsLeaf, 0.24, 0.226) +
    move(-38, -42.5, script, 0.249, 0.241) +
    arc(103, 99, 79, 95, 9.8, tourism, friendsPaper, 'cond', true, 0.008) +
    rot(-31, 103, 99, arc(103, 99, 89.2, 19, 2.6, 'PRINTED IN CANADA', friendsPaper, 'b', true, 0.015)),
  'Folded points and a dark offset shadow join the two maple leaves. A second example resolves the looping script and the tiny PRINTED IN CANADA line below COLUMBIA.',
  {
    family: 'Autumn',
    era: '1982 promotion',
    sources: ['t9'],
    back: [48, 49, 138, 171, 153],
    detail: [49, 56, 146, 202, 119],
    scale: 'Ruler estimate'
  }
)
add(
  'parks',
  'Love BC Parks',
  'BC Parks',
  button,
  57,
  [41, 39, 226, 170, 170, -6.3],
  round('#fff3cf'),
  layer(
    'LOVE',
    p('M22.4 46.1L32.5 34L29.1 56.9L45.6 52.4L52.3 59.2L18.2 68.9Z', forest) +
      p(
        'M69.7 20.5C81.1 1.9 107.5 10.9 107.4 36.8Q107.2 54.8 89.8 68.3C68.2 72.9 42.1 54.9 42 36C42 23.5 55.4 13.9 69.7 20.5Z',
        '#c42110'
      ) +
      p(
        'M101.7 6.4L111.4 7.5L122 40.1L129.6 12.3L137.8 16.3L126.7 51.5H117.8ZM140 17.2L155.5 25.7L147.4 25.1V30.3L162.2 31V36.1L147.4 35.6V45.3L174.9 46.2L178.1 51.7L139.9 50.8Z',
        forest
      )
  ) +
    // The lower bowl almost touches the C. The B starts below the crown of the C.
    layer(
      'BC',
      p(
        'M22.6 78.7H44.4C51.2 78.7 55.4 83.3 55.4 89.9C55.4 94.1 53 96.9 49.5 98C54.5 99.1 57.1 103.3 57.1 109.4C57.1 116.8 52.4 121.8 44.5 121.8H22.6ZM31.6 85.6V95.4H41.5C48.4 95.4 48.4 85.6 41.9 85.6ZM31.6 102.2V114.2H42.4C50 114.2 50.2 102.2 42.6 102.2Z',
        navy
      ) +
        p(
          'M97.1 90H88.3C87.3 85.4 83.8 82.9 78.9 82.9C71.4 82.9 66.8 88.7 66.8 98.2C66.8 108.7 71.2 114.2 78.5 114.2C84.2 114.2 87.8 111 88.6 105.7H97.8C96.6 115.7 88.9 122.1 78 122.1C65.7 122.1 57.8 113.3 57.8 98.2C57.8 84.1 66 75.4 78.9 75.4C89.1 75.4 95.8 80.8 97.1 90Z',
          navy
        )
    ) +
    flag(98.2, 58.5, 78.6, 62.6) +
    layer(
      'PARKS',
      p(
        'M23.4 127.5H38.5C53.1 127.5 53.2 150.6 38 150.6H30.7V158.6L23.7 148.6ZM30.7 132.9V145H37.4C45 145 45 132.9 37.3 132.9Z',
        forest
      ) +
        p(
          'M42.2 169.1L55.8 127.3H65.1L85.2 188.4L75 185.7L68.4 163H52.8L49.5 174.3ZM55 156.1H66L60.6 136.2Z',
          forest
        ) +
        p(
          'M79.5 127H101.9C117.5 127 119.4 147.1 107.2 150.5C115.7 152.1 114.4 162 117.6 187.7L108.6 189.1L105.5 162.9Q104.7 154.1 99.3 154.1H89L88.3 189.5L86.5 188.9L80 168ZM89 134V147H100C108 147 108 134 100 134Z',
          forest
        ) +
        p(
          'M117.2 127H126.5L126.7 141.4L139.7 126.8H147.3L135.6 141.4L157.3 172.1L151.1 175.2L130.4 146.9L127.3 149.7L128.3 184.8L119.1 187Z',
          forest
        ) +
        p(
          'M176.7 136.4H169.8C169.3 133 167.2 131.3 163.6 131.3C154.8 131.3 152.7 139.1 164.5 140.8C171.6 141.9 176.6 144.7 178 149.7L168.4 162.4C158.8 166.8 148.7 161.4 148.1 152.6H155.3C156.1 157.2 159.5 159 163.7 158.7C172.1 158.2 173 149.8 162.6 148.2C153.1 146.7 148.3 143.4 148.3 136.6C148.3 123.2 175.8 120.7 176.7 136.4Z',
          forest
        )
    ),
  'The B starts lower than the C and its lower bowl almost touches the curve. Both are hand-drawn. PARKS has a level top and legs of different lengths around the rim.',
  {
    family: 'Waving flag',
    back: [42, 30, 155, 185, 179],
    sources: ['a14', 'a0'],
    link: '?view=gallery&logos=bc-parks&mark=bc-parks',
    scale: 'Ruler estimate'
  }
)
// The square uses close-fitted small caps, with a heavier hairline than Nimbus.
const stanley = (top) =>
  top
    .map(([x, y, w, h, s]) =>
      t(x, y, w, h, s, white, 'serif', -0.052).replaceAll(
        '<path ',
        '<path stroke="' + white + '" stroke-width="22" '
      )
    )
    .join('')
add(
  'stanley',
  'Leaf Your Mark on Stanley Park',
  'Stanley Park • Vancouver',
  button,
  56,
  [60, 198, 764, 936, 750, 958, 1535, 164, 1501],
  [200, 200, rect(200, 200, 3), '#005327'],
  stanley([
    [65, 25, 20, 35, 'L'],
    [85, 33, 48, 28, 'EAF'],
    [12, 63, 26, 35, 'Y'],
    [32, 71, 60, 28, 'OUR'],
    [97, 64, 32, 35, 'M'],
    [124, 72, 59, 28, 'ARK'],
    [12, 101, 26, 36, 'O'],
    [38, 109, 20, 28, 'N'],
    [65, 102, 18, 35, 'S'],
    [82, 110, 102, 28, 'TANLEY'],
    [37, 140, 23, 35, 'P'],
    [54, 148, 64, 28, 'ARK.']
  ]) +
    p(
      'M127 160L122 157L121 159L127 162Q123 170 131 173L132 174L133 174Q138 178 145 176L144 175L151 175L150 174Q157 174 158 171L162 171L161 169L167 166L166 165L171 162L170 161Q173 160 174 156L170 158L170 157L167 157L166 156L162 155L162 154L158 153L158 152L154 151L154 150L149 149L150 148L141 147L142 145Q123 145 127 160Z',
      '#f2b914'
    ),
  'The square body and folded green rim are visible in the front and thumbnail. Six full-height initials anchor the small capitals. The horizontal crease is surface wear.',
  { sources: ['a15'], scale: 'Ruler estimate', back: [60, 750, 1753, 216, 219], family: 'Parks and gardens' }
)
