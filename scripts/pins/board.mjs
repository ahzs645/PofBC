import widths from './relative-widths.json' with { type: 'json' }
import {
  add,
  p,
  l,
  e,
  c,
  move,
  rot,
  repeat,
  t,
  arc,
  rect,
  inset,
  layer,
  leaf,
  tree,
  white,
  red
} from './drawing.mjs'
import { matsqui, provincial, vancouver } from './civic.mjs'

// Frame 13. The pin centres follow a receding plane. At the right edge the
// ruled boxes lean about 3 px over a badge height, comparable to its taper.
// Interpolate the directions of their sides from the four display corners.
function onBoard(x, y, w, h) {
  const u = (x + w / 2 - 24) / 222
  const v = (y + h / 2 - 218) / 183
  const lean = (h / 2) * ((1 - u) * (-12 / 183) + u * (31 / 175))
  const slope = (w / 2) * ((1 - v) * (-2 / 222) + v * (-10 / 265))
  return [13, x - lean, y - slope, x + w - lean, y + slope, x + w + lean, y + h + slope, x + lean, y + h - slope]
}

// The upper boxes in the listing are foreshortened relative to the lower row.
// Use their local width-to-height ratio as a guide to the rise of each pin.
// Reflections in the metal are excluded from the colour choices.
const black = '#11131b',
  brass = '#d3ac63',
  light = '#e9cb8d',
  silver = '#d6c9ab',
  bronze = '#9f713b',
  pine = '#21643c',
  sea = '#367c90',
  ruby = '#ae2027'
const pair = (s) => s + move(100, 0, s, -1, 1)
const title = (text, y, radius, span, size, colour = brass, face = 'plain') =>
  arc(50, y + radius, radius, span, size, text, colour, face, false, 0.07)
const police = (y, w, h, col = brass) => t(50 - w / 2, y, w, h, 'POLICE', col, 'plain', 0.065)
const scroll = (w, y, rise, h, text = '', fill = brass, col = black) =>
  move(
    50 - w / 2,
    y,
    p(
      `M0 2L4 -2L9 0Q${w / 2} ${2 * rise} ${w - 9} 0L${w - 4} -2L${w} 2L${w - 1} ${h - 2}L${w - 7} ${h}Q${w / 2} ${h + 2 * rise} 7 ${h}L1 ${h - 2}Z`,
      fill,
      bronze,
      0.7
    ) +
      l(`M7 1L5 ${h - 1}M${w - 7} 1L${w - 5} ${h - 1}`, col, 0.9) +
      (text ? arc(w / 2, rise + h / 2 - w * 0.66, w * 0.66, 55, h * 0.59, text, col, 'cond', true) : '')
  )
const brickCrown =
  p(
    'M35 8L33 2L30 2V-2L35 -4V0L40 -1V-5L46 -6V-2H54V-6L60 -5V-1L65 0V-4L70 -2V2H67L65 8Q50 4 35 8Z',
    brass,
    bronze,
    0.7
  ) + l('M34 3Q50 -2 66 3M39 2V6M46 0V6M54 0V6M61 2V6', black, 0.9)

// Port Moody's green banks, blue inlet, mural crown, trees and supporters
// follow the matching enamel composition. The ship is reduced to sails.
const hooved =
  p(
    'M17 3L12 0L15 6Q13 11 19 13L17 24L10 31L13 34L18 29L16 38L20 41L24 31L30 37L34 36L28 28L25 21L34 24L35 21L27 16L35 11L34 8L26 12L22 9L28 9L30 6L23 4L20 0Z',
    silver,
    bronze,
    0.7
  ) +
  c(22, 6, 0.9, black) +
  p('M16 10L24 11L23 14L16 13Z', ruby) +
  c(21, 17, 2.8, black, brass, 1) +
  c(21, 17, 1, brass)
const moody =
  title('PORT MOODY', 10, 87, 38, 6.6, silver, 'cond') +
  police(82, 46, 10, silver) +
  layer(
    'Banks and inlet',
    pair(p('M17 69Q16 57 27 60Q29 54 40 62L50 66V76L25 77Q17 77 17 69Z', pine, silver, 1)) +
      p('M31 78L50 62L69 78Z', sea, silver, 0.8) +
      repeat(2, (i) => move(0, i * 3, l('M42 72Q44 70 46 72T50 72T54 72T58 72', silver, 0.8)))
  ) +
  layer(
    'Supporters',
    move(
      0,
      21,
      pair(hooved) +
        l('M17 5L13 1L11 -3M13 1L14 -3M17 3L18 -2M18 2L21 0M81 27Q93 31 87 18Q83 11 89 9', silver, 1.7)
    )
  ) +
  layer(
    'City shield',
    move(0, 25, brickCrown) +
      p('M35 34H65V47Q65 61 50 67Q35 61 35 47Z', silver, bronze, 0.8) +
      [41, 50, 59].map((x) => tree(x, 35, 10, pine)).join('') +
      p('M35 46H65V51H35Z', black) +
      repeat(6, (i) => l(`M${37 + i * 4.8} 46V49`, silver, 1.4)) +
      p('M41 59H59L55 62H45ZM43 58L47 53V58ZM48 58L52 52V58ZM53 58L56 54V58Z', sea)
  )

const mats =
  title('POLICE', 10, 65, 46, 8.2) +
  move(24, 18, matsqui('enamel'), 0.29, 0.296) +
  arc(50, 4, 83, 23, 5.4, 'MATSQUI', brass, 'plain', true, 0.055)

const westminster =
  title('NEW WESTMINSTER', 10, 87, 54, 6.1) +
  title('POLICE', 22, 84, 48, 13) +
  layer(
    'Bird, cross and red supporters',
    pair(l('M30 46Q35 47 40 42L46 37L50 36M30 49L39 52L43 50', brass, 2.2)) +
      p('M41 55L46 51L47 46L42 44Q44 40 49 40Q54 40 56 47L60 55Z', bronze, brass, 1.5) +
      c(48, 43, 0.9, black) +
      pair(
        p(
          'M38 56Q33 52 33 56L35 60L31 65Q28 58 25 60Q23 63 26 65Q26 62 28 63L28 70L30 73L28 79L35 76L37 71L40 75L42 73L38 68L41 66L41 61L38 62L37 59L40 58Z',
          ruby,
          brass,
          1
        )
      ) +
      p('M40 54H60V71L50 83L40 71Z', brass) +
      l('M50 55V81M40 65H60', pine, 3.2) +
      pair(p('M42 57L46 58V61H42ZM43 73L46 69L47 76Z', bronze)) +
      pair(l('M30 80Q39 75 44 82L50 86L45 87', brass, 1.6))
  )

const foliage =
  p(
    'M46 2Q40 -1 37 2L34 -2Q30 -1 31 6Q25 4 27 12Q21 14 26 20L27 16Q34 24 30 30L36 27L39 30L40 21L36 16Q44 18 43 12L39 10Z',
    pine,
    brass,
    1
  ) + l('M30 11L35 8L40 10M28 15Q34 12 37 19M37 25L40 20', brass, 1.4)
const helmet =
  p('M41 4L42 0L56 -1L59 5L55 10L59 14H41L45 10L41 7L49 5Z', brass, bronze, 0.8) +
  l('M42 4L53 2M46 6L51 6L53 11', black, 1.2)
const lion =
  p(
    'M42 3L45 2L47 0L51 1L53 0L53 3L55 5L54 8L56 9L55 12L57 14L55 17L58 18L57 20H52L50 15L48 16L47 20H41L42 18L44 17L45 13L41 14L39 12L36 13L37 10L43 10L46 8L42 7L41 5L46 5L45 4H42Z',
    brass
  ) +
  l('M55 14Q63 16 60 10Q57 5 63 6Q65 7 64 9M47 10L42 9L40 6L38 7', brass, 1.7) +
  c(48, 3, 0.8, black) +
  l('M51 4L50 7L47 8M49 13L51 12', bronze, 0.8)
const nelson =
  layer(
    'Lion and mantling',
    move(9, 3, lion, 0.8) + move(33, 5, p(leaf, ruby, brass, 5), 0.1) + move(0, 24, pair(foliage) + helmet)
  ) +
  layer(
    'Crown and fish',
    p('M37 39H63V55Q62 63 50 67Q38 63 37 55Z', pine, brass, 1.8) +
      p('M40 46L45 48L50 42L55 48L60 46L57 52H43Z', brass) +
      p('M38 53H62L60 60H40Z', light) +
      p('M43 56Q48 53 53 56L57 54V59L53 57Q47 60 43 56Z', ruby) +
      scroll(34, 64, 4.5, 6, 'FORGE AHEAD', ruby, light)
  ) +
  arc(50, 40, 43, 93, 7.9, 'NELSON CITY', brass, 'plain', true) +
  police(88, 40, 8.5)

const westVan =
  title('WEST VANCOUVER', 10, 46, 123, 6.6) +
  layer(
    'Three birds and chevron',
    p('M36 26H64V36Q64 45 50 49Q36 45 36 36Z', light, brass, 1) +
      p('M37 37L50 30L63 37L62 41L50 35L38 41Z', '#243d6c') +
      repeat(3, (i) => move(40 + i * 8, 28, p('M-3 -1L0 0L3 -2L2 2H-2Z', '#243d6c'))) +
      p('M42 43L50 38L58 43L50 42Z', ruby) +
      move(44, 16, p(leaf, brass), 0.12) +
      scroll(33, 44, 5, 3.5)
  ) +
  t(36, 54, 28, 5.9, 'POLICE', brass, 'cond', 0.07)

const delta =
  layer(
    'Crown',
    p('M39 27Q28 9 42 13L50 16L58 13Q72 9 61 27Z', ruby, brass, 1.3) +
      l('M50 6V23M47 9H53M35 16L39 24L43 19L50 25L57 19L61 24L65 16M39 26H61', brass, 2.2) +
      repeat(5, (i) => c(40 + i * 5, 24, 1.4, brass))
  ) +
  layer(
    'Maple wreath',
    pair(repeat(5, (i) => rot(-22 + i * 19, 50, 55, move(10, 48, rot(-56, 50, 50, p(leaf, brass)), 0.13))))
  ) +
  layer(
    'Delta roundel',
    c(50, 52, 25.5, brass) +
      title('DELTA', 33, 20, 113, 8.4, black, 'cond') +
      l('M48 51L41 62H59L52 51M48 48H52', black, 2.9) +
      c(50, 57, 1.7, black) +
      p(
        'M16 80L17 73L22 72L23 69Q50 59 77 69L78 72L83 73L84 80L73 85L68 81Q50 75 32 81L27 85Z',
        brass,
        bronze,
        1
      ) +
      l('M22 73L25 81L29 80M78 73L75 81L71 80', black, 1.4) +
      title('POLICE', 71, 56, 50, 9.3, black, 'cond')
  )

const van =
  title('VANCOUVER', 13, 83, 57, 10, silver) +
  l('M21 78Q14 60 13 36Q50 20 87 36Q86 60 79 78', silver, 1.5) +
  move(-5.86, 0, vancouver().replaceAll(white, silver), 0.57, 0.53) +
  layer(
    'POLICE',
    [85, 91, 96, 96, 91, 85]
      .map((y, i) =>
        t([28, 36, 44, 51, 55, 64][i], y, [6, 6, 5, 1.7, 6, 5.5][i], 12, 'POLICE'[i], silver, 'plain')
      )
      .join('')
  )

// On the flat BC plate the Union Flag reaches almost to mid-height.
// Fit the two parts separately, keeping the wave count and crown intact.
const provincialBand = (key, y, height, from, to) => {
  const scale = height / (to - from)
  const motif = provincial(2, y - from * scale, 96, 100 * scale)
    .replaceAll('#ffc627', '#e4a534')
    .replaceAll('#13255c', '#182345')
  return (
    `<defs><clipPath id="board-bc-${key}">` +
    p(rect(96, height, 0, 2, y), white) +
    `</clipPath></defs><g clip-path="url(#board-bc-${key})">` +
    motif +
    '</g>'
  )
}
const bc = provincialBand('upper', 2.5, 26, 0, 36) + provincialBand('lower', 28.5, 29, 36, 100)
const canada =
  p(rect(96, 52, 0.7, 2, 2), red) +
  p(rect(46, 52, 0, 27, 2), '#f5e3b8', brass, 0.9) +
  move(30, 7, p(leaf, red, bronze, 1.8), 0.4)

const angel =
  p('M29 37C16 22 13 38 16 43Q9 51 14 62Q15 54 21 50Q14 61 17 69L24 59L25 47Z', brass, bronze, 0.9) +
  p('M26 42Q21 47 23 53L19 79L15 83H34L31 57L32 49L38 53L39 49L34 45L33 40Z', light, bronze, 1) +
  e(28, 37, 5.5, 6.7, light, bronze, 1) +
  l('M28 31Q21 36 29 41M23 55H31M26 60L23 78M29 60L30 79M18 41L19 36', bronze, 1.1)
const victoria =
  title('VICTORIA', 13, 94, 48, 11, brass, 'cond') +
  layer(
    'Winged supporters',
    pair(angel) + pair(l('M35 45L36 78M33 61L36 64L39 60M33 68L36 71L39 67', brass, 1.6))
  ) +
  layer(
    'Lion and crowned triangle',
    move(11, 26, lion, 0.78) +
      l('M41 23L48 25L59 21L57 25L53 25L51 27', brass, 1.8) +
      p('M35 43H65V62Q65 77 50 83Q35 77 35 62Z', '#1f263f', brass, 1.2) +
      p('M35 43H65L50 74Z', ruby, brass, 1) +
      p('M44 52L47 54L50 50L53 54L56 52L54 57H46Z', light) +
      l('M47 60H53', light, 1.2)
  ) +
  scroll(72, 81, 7, 10, 'SEMPER LIBER', black, light) +
  arc(50, 52, 59, 62, 14, 'POLICE', brass, 'cond', true, 0.05)

const saanich =
  title('SAANICH', 12, 73, 66, 10, light) +
  layer(
    'Crest and foliage',
    move(50, 18, p('M-6 13Q-9 4 -4 1L0 6L3 0L8 5L6 11L0 15Z', light) + l('M-4 7L-1 11L3 6M-6 15H6', bronze, 1)) +
      move(13, 31, pair(foliage) + helmet, 0.74, 0.73)
  ) +
  layer(
    'Green shield and supporters',
    p('M35 45H65V58Q63 66 50 70Q37 66 35 58Z', pine, light, 1) +
      l('M36 52H64M37 57Q40 55 43 57T49 57T55 57T61 57M43 64L51 59L55 65L52 49', light, 1.3) +
      move(14, 36, pair(hooved.replaceAll(silver, light)), 0.72, 0.9) +
      l('M26 41L22 34M25 39L26 36M75 61Q83 73 79 57M29 74Q41 73 60 67L70 74M71 74Q51 73 36 67L29 74', light, 1.1)
  ) +
  police(79, 44, 10, light)
const eagle =
  p(
    'M48 1L42 1L47 -2Q54 -4 54 4L60 3L68 0L66 7L62 5L64 11L58 8L60 15L54 10L55 17L50 21L45 17L46 10L40 15L42 8L36 11L38 5L34 7L32 0L40 3L47 4Z',
    black,
    bronze,
    0.8
  ) + l('M37 3L45 6L48 11M63 3L55 6L52 11', bronze, 0.8)
const esquimalt =
  title('ESQUIMALT', 14, 66, 70, 9, light, 'cond') +
  layer(
    'Crest and mantling',
    move(11, 34, (pair(foliage) + helmet).replaceAll(pine, '#24416b'), 0.78, 0.86) +
      p('M39 31L43 34L45 30L50 34L55 30L58 34L61 31L58 38H42Z', brass) +
      l('M38 32L56 24L59 21M54 26L61 27', light, 1.6)
  ) +
  layer(
    'Eagle and scroll',
    p('M37 47H63V63Q62 72 50 76Q38 72 37 63Z', brass, bronze, 1) +
      p('M38 48H62V55H38Z', ruby) +
      c(43, 51.5, 1.7, light) +
      c(57, 51.5, 1.7, light) +
      c(50, 51.5, 2.6, sea) +
      l('M38 56Q42 54 46 56T54 56T62 56M39 59Q43 57 47 59T54 59T61 59', silver, 1.6) +
      move(20, 59, eagle, 0.6, 0.66) +
      scroll(34, 71, 6, 4)
  ) +
  arc(50, 40, 52, 56, 10, 'POLICE', light, 'plain', true)

const central =
  title('CENTRAL SAANICH', 10, 86, 55, 6.6, light, 'cond') +
  title('POLICE', 24, 83, 51, 12.6, light, 'b') +
  layer(
    'District shield',
    p('M29 38H71V58Q71 77 50 87Q29 77 29 58Z', brass, bronze, 1) +
      pair(
        l('M31 39Q48 56 41 77', black, 1.6) +
          repeat(3, (i) => move(i, 43 + i * 8, p('M30 0L34 1L36 4L31 3Z', sea))) +
          l('M35 51Q39 56 36 65L39 68', sea, 1.5)
      ) +
      move(23, 41, eagle, 0.54, 0.54) +
      repeat(6, (i) => rot(i * 60, 50, 63, e(50, 60.7, 1.1, 1.9, ruby))) +
      c(50, 63, 1, light) +
      p('M45 76L46 72L50 73L51 69L54 73L56 78L52 82L50 78L47 80Z', '#e89227', bronze, 0.9)
  ) +
  scroll(58, 82, 9, 9, 'LAND OF PLENTY')

const oak =
  title('OAK BAY', 13, 81, 57, 10.5, brass, 'b') +
  layer(
    'Red mural crown',
    move(0, 27, brickCrown.replaceAll(brass, ruby).replaceAll(black, brass)) + l('M34 32Q50 28 66 32', brass, 1)
  ) +
  layer(
    'Shield and motto',
    p('M33 34H67V54Q66 68 50 75Q34 68 33 54Z', '#266255', brass, 1.3) +
      p('M34 35H66V47H34Z', light) +
      move(35, 36, p(leaf, ruby), 0.094) +
      move(55.5, 36, p(leaf, ruby), 0.094) +
      c(50, 41, 3, 'none', pine, 1.5) +
      move(16, 46, lion, 0.68, 0.86) +
      p('M47 57Q60 59 53 67L48 70L49 66L44 65Q55 64 47 57Z', brass) +
      pair(l('M33 51Q15 47 31 39L26 40M31 49L23 55', brass, 2)) +
      p('M20 57L27 52Q31 71 50 76Q69 71 73 52L80 57Q75 78 50 84Q25 78 20 57Z', brass, bronze, 0.8) +
      arc(50, 51, 28.5, 121, 3.9, 'SUB QUERCU FELICITAS', black, 'cond', true)
  ) +
  police(88, 47, 11)

// Flat bases vary in width and corner radius, even on adjacent titles.
const fan = (height, shoulder, left, bend) => [
  height,
  `M0 ${shoulder}C0 ${shoulder * 0.36} 29 0 50 0S100 ${shoulder * 0.36} 100 ${shoulder}L${100 - left + bend} ${height - bend}Q${100 - left + bend * 0.65} ${height} ${100 - left} ${height}H${left}Q${left - bend * 0.65} ${height} ${left - bend} ${height - bend}Z`
]
const board = [
  [
    1,
    'Port Moody',
    [46.5, 234, 18, 16.5],
    fan(101, 18, 20, 5),
    silver,
    moody,
    'p16',
    'A separate pin supplies the tree shield and supporters above the patches of green and blue visible here.'
  ],
  [
    2,
    'Matsqui',
    [100.5, 232.5, 19.5, 16.5],
    fan(95, 18, 33, 6),
    brass,
    mats,
    'p0',
    'The existing Matsqui arms are adapted to the green and gold centre. A separate enamel example supports the lettering order. A common issue remains unproven.'
  ],
  [
    3,
    'New Westminster',
    [155, 232, 19, 16.5],
    fan(95, 17, 33, 6),
    brass,
    westminster,
    'p17',
    'A similar pin resolves the bird above the green cross, the two red supporters and both lines of lettering.'
  ],
  [
    4,
    'Nelson',
    [210.5, 230, 17.5, 16.5],
    fan(102, 20, 22, 5),
    brass,
    nelson,
    'p18',
    'The lettering and shield follow another Nelson City pin. The richer red scroll and green foliage follow the displayed colours and the related cloth title.'
  ],
  [
    5,
    'West Vancouver',
    [43, 271.5, 21, 14],
    [71, 'M0 45C3 21 24 0 50 0S97 21 100 45Q100 47 97 48L52 70Q50 72 48 70L3 48Q0 47 0 45Z'],
    brass,
    westVan,
    'p8',
    'The dark fan has a narrow gold motif. The chevron, birds and title are tentative readings based on a related patch.'
  ],
  [
    6,
    'Delta',
    [216, 263.5, 17.5, 19],
    [
      112,
      'M0 51C0 22 22 0 50 0S100 22 100 51Q100 78 90 97Q86 104 76 107Q61 112 50 112T24 107Q14 104 10 97Q0 78 0 51Z'
    ],
    brass,
    delta,
    'p7',
    'A red crown and rounded foot link this study to an enamel Delta example. Its maple wreath, central triangle and banner are inferred.'
  ],
  [
    7,
    'Vancouver',
    [44, 309, 18.5, 21.5],
    [119, 'M0 13Q0 10 4 9Q25 0 50 0Q75 0 96 9Q100 10 100 13C98 73 89 101 53 118Q50 120 47 118C11 101 2 73 0 13Z'],
    silver,
    van,
    'p9',
    'A separate metal pin supports the civic arms, inner arch and staggered lower letters. The patch drawing supplies the red centre and figures.'
  ],
  [
    8,
    'British Columbia',
    [100.5, 316, 23, 12.5],
    [60, rect(100, 60, 1)],
    brass,
    bc,
    'p6',
    'The setting sun and crown follow the provincial design. A narrow metal rim surrounds the rectangular field.'
  ],
  [
    9,
    'Canada',
    [160.5, 314, 22.5, 12],
    [56, rect(100, 56, 1.8)],
    brass,
    canada,
    'p19',
    'The national flag remains here because it forms a labelled pair with the provincial flag on this British Columbia police display.'
  ],
  [
    10,
    'Victoria',
    [221.5, 301.5, 15.5, 21],
    [
      132,
      'M0 14Q0 10 4 8Q25 0 50 0Q75 0 96 8Q100 10 100 14V81C100 106 83 126 54 131.6Q50 132.4 46 131.6C17 126 0 106 0 81Z'
    ],
    brass,
    victoria,
    'p20',
    'The angels, crowned red triangle and SEMPER LIBER scroll follow a comparable Victoria pin.'
  ],
  [
    11,
    'Saanich',
    [40.5, 352, 22.5, 22.5],
    fan(99, 20, 28, 5),
    light,
    saanich,
    'p21',
    'Two separate examples support the green district shield and animal supporters. The small crest and shield divisions remain approximate.'
  ],
  [
    12,
    'Esquimalt',
    [104, 351, 19, 21.5],
    fan(106, 20, 21, 5),
    light,
    esquimalt,
    'p22',
    'An Esquimalt shoulder patch and municipal pin suggest the eagle and crest. Glare crosses the lower-right lettering.'
  ],
  [
    13,
    'Central Saanich',
    [166.5, 348, 18.5, 22],
    fan(107, 19, 20, 5),
    light,
    central,
    'p23',
    'Two enamel examples supply details inside the pointed shield and the LAND OF PLENTY scroll. Glare obscures its left end.'
  ],
  [
    14,
    'Oak Bay',
    [226, 345, 19.5, 22],
    fan(109, 19, 21, 5),
    brass,
    oak,
    'p24',
    'The red mural crown, lower emblem and flanking scroll are visible. The related cloth title suggests the small charges and motto.'
  ]
]
for (const [pos, name, footprint, [h, path], metal, art, source, note] of board) {
  const isFlag = pos === 8 || pos === 9
  const sources = [source]
  if (pos === 2) sources.push('p1')
  if (pos === 7) sources.push('p10')
  add(
    'board-' + pos,
    '1989 • ' + name,
    name + (isFlag ? '' : ' Police'),
    'Enamel',
    // Scale the set relative to an illustrative 20 mm Matsqui and round to 0.5 mm.
    Math.round(40 * widths.ratios['board-' + pos]) / 2,
    onBoard(...footprint),
    [100, h, path, metal],
    (isFlag ? '' : inset(path, 100, h, 2.15, black)) + art,
    'Position ' +
      pos +
      ' in Municipal Police Departments of British Columbia, Canada, 1989. ' +
      note +
      ' The display date does not establish the issue date. Maker unverified.',
    { study: true, board: pos, sources, family: '1989 board', era: '1989 display' }
  )
}
