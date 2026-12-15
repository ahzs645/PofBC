import {
  add,
  p,
  l,
  e,
  c,
  move,
  rot,
  layer,
  repeat,
  t,
  arc,
  rect,
  tree,
  leaf,
  flag,
  ink,
  gold,
  white,
  red,
  yellow,
  blue
} from './drawing.mjs'
import { scrollType, panType } from './quesnel.mjs'
import { round } from './tourism.mjs'
const dark = '#222027',
  milk = '#fff5db',
  pine = '#194534',
  sky = '#5c9abd',
  ocean = '#173b62',
  brown = '#68321d',
  cream = '#fff9e7',
  button = 'Button'
const GL = 'The Gold Leaf Imprinters · Vernon, B.C.'
const lakeBlue = '#333d69'
const chestnut = '#511b11'

// The two printings share three uprights and a pair of open counters. Their
// leading and trailing strokes differ. Coordinates follow the printed faces.
function monogram(swept) {
  const d = swept
    ? 'M41 49C42 38 58 34 64 43C71 37 81 36 86 43C96 35 110 36 110 47V89C110 96 116 100 125 103C114 107 102 104 96 97C88 106 77 106 72 98C63 107 49.5 106 49.5 97V50C49.5 45 45 46 41 49Z' +
      'M64 50V91C64 97 72.7 94 72.7 89V50C72.7 44.5 64 44.5 64 50ZM86.5 50V91C86.5 97 95.7 94 95.7 88V50C95.7 44.5 86.5 44.5 86.5 50Z'
    : 'M70 54C78 51 90 51 95.5 60.5C103 52 112 52 117.5 59.5C124 52 136.5 51 136.5 61V102C136.5 107.5 141 108 145.5 104C145 114 131 119 123.5 111C117 115.8 109 116.5 104 110.8C96 116.5 82.3 117.5 82.3 106V73C82.3 62.5 79 59 70 56.5Q68 55.5 70 54Z' +
      'M96.3 68V103C96.3 108 103.4 108 103.4 103V68C103.4 63 96.3 63 96.3 68ZM116.9 68V103C116.9 108 123.6 108 123.6 103V68C123.6 63 116.9 63 116.9 68Z'
  return layer('Mackenzie monogram', '<g fill-rule="evenodd">' + p(d, swept ? chestnut : lakeBlue) + '</g>')
}

// Separate silhouettes. The lake tree has four distinct notches below its
// leader, a high cut at the lower left, and an uneven foot. The narrower
// tree on the cream piece ends in a small triangular foot.
const lakePine = layer(
  'Williston Lake conifer',
  p(
    'M70.4 62.7L73.8 70.9L72.8 70.3L75.9 79.1L73 77.9L78 89.2L75.1 88.2L80.3 99.6L75.7 98.5L81.2 109.1L72.5 107.8L73 112.4L76.4 112.1L80.4 114.8L79.8 116.6L59 117.3L60.3 115.3L67.3 113.7L68.7 111.3L69 105L60 108.2L64.6 98L61.5 98.6L66.9 87.3L63.2 88L67.2 78.5L65.3 79L68.9 70.6L67.9 71.1Z',
    '#203b29'
  )
)
const creamPine = layer(
  'Cream Mackenzie conifer',
  p(
    'M152.8 46L155.5 55.8L154.3 55.1L156.8 62.6L154.9 61.7L158.7 71.7L156.1 70.8L159.7 80.7L157 79.7L160.4 93.7L153.8 92.3L154.2 98.6L159.9 101.8H144.7L150.7 98.6L151.2 89.1L143.8 93.2L147.3 81.2L144.8 82.3L149.1 71.4L146.4 72.3L150.2 62L148.7 62.6L151 55.4L150.2 56Z',
    '#063c31'
  )
)

// Deliberately narrow sign lettering. The letter centres on the bottom
// ring have different spacing from those in the straight lines.
const lakeCaps = {
  A: 'M0 15L2.6 0L5.2 15M1 10.6H4.2',
  B: 'M0 15V0H2.4Q5 0 5 2.5V5Q5 7.5 2.4 7.5H0H2.4Q5 7.5 5 10V12.5Q5 15 2.4 15Z',
  C: 'M5 4V2.4C5 -1 0 -1 0 2.4V12.6C0 16 5 16 5 12.6V11',
  E: 'M5 0H0V15H5M0 7.3H4',
  H: 'M0 0V15M0 7.2H5M5 0V15',
  I: 'M2.5 0V15',
  K: 'M0 0V15M5 0L0 8M1.8 5.5L5.5 15',
  L: 'M0 0V15H5',
  M: 'M-0.6 15V0L2.6 11L5.8 0V15',
  N: 'M0 15V0L5 15V0',
  O: 'M5 2.4C5 -1 0 -1 0 2.4V12.6C0 16 5 16 5 12.6Z',
  R: 'M0 15V0H2.5Q5 0 5 2.5V5Q5 7.5 2.5 7.5H0H2.5Q5 7.5 5 10V15',
  S: 'M5 3V2.4C5 -1 0 -1 0 2.4V4C0 6.7 5 8.3 5 11V12.6C5 16 0 16 0 12.6V11.8',
  T: 'M-0.4 0H5.4M2.5 0V15',
  U: 'M0 0V12.5C0 16 5 16 5 12.5V0',
  W: 'M-2.2 0L0.2 15L2.5 0L4.8 15L7.2 0'
}
function lakeLine(text, centres, y) {
  return layer(
    text,
    centres
      .map((x, i) => {
        if (x == null) return ''
        const letter = l(lakeCaps[text[i]], y ? '#292929' : lakeBlue, 1.55)
        return y
          ? move(x, y, move(-2.5, 0, letter), 0.77, 0.75)
          : rot(x, 101.6, 98.8, move(99.1, 167.6, letter, 1, 1.02))
      })
      .join('')
  )
}
add(
  'williston',
  'Mackenzie • On Williston Lake',
  'District of Mackenzie',
  'Brooch',
  44,
  [61, 282, 663.5, 489, 483, -5],
  round('#fffef8'),
  c(100.8, 98.8, 92.5, '#dfdfdf', lakeBlue, 4.25) +
    c(101.7, 98.7, 65, '#f7c826', lakeBlue, 3.3) +
    arc(101.6, 99, 78.8, 120, 16.1, 'MACKENZIE', lakeBlue, 'n', false, 0.095) +
    lakeLine('BRITISH COLUMBIA', [
      52.5,
      45.2,
      40.2,
      34.1,
      28.8,
      22,
      14.7,
      null,
      -2.7,
      -10.1,
      -17.6,
      -25.4,
      -33.6,
      -41.8,
      -47.4,
      -53.7
    ]) +
    lakePine +
    monogram(false) +
    rot(
      -1.5,
      102,
      130,
      lakeLine(
        'ON WILLISTON',
        [65.7, 73, null, 88.7, 96.1, 101.7, 108.4, 114.2, 119.8, 125.8, 132.1, 138.9],
        124.3
      ) + lakeLine('LAKE', [93.2, 100.2, 106, 112.5], 142.2)
    ),
  'A broad conifer stands just clear of the blue monogram. The back supplies the clearest Vernon imprint, including 2603–41st Street. The stamp credits the printer. The hardware supplier is unknown.',
  {
    family: 'Mackenzie',
    maker: GL,
    back: [62, 330, 910, 666, 670, -3],
    sources: ['t2'],
    scale: 'Ruler estimate',
    imprint: 62
  }
)
add(
  'mackenzie',
  'Mackenzie, B.C. • cream',
  'District of Mackenzie',
  'Brooch',
  45,
  [27, 42.3, 125.5, 146.4, 146.4, -1],
  round('#ffeacd'),
  c(100, 100.6, 93.4, 'none', chestnut, 3) +
    monogram(true) +
    creamPine +
    layer(
      'Mackenzie',
      p(
        'M24 145L24.5 143L27 142L33 128L31.4 127.7L32 125.6H39.7L39 127.6L38 128L40.5 137L47.4 128L46 127.6L46.5 125.6H54L53.6 127.7L51.6 128L52.1 142.2L54.6 142.8L54.1 145H45.3L45.7 142.8L47.1 142.2L47.3 132L37.5 145L34 133L30.3 142.2L32.1 142.9L31.8 145Z',
        chestnut
      ) + t(55, 125.5, 121, 19.5, 'ackenzie', chestnut, 'boldit', 0.018)
    ) +
    t(84, 156, 32, 12.4, 'B.C.', chestnut, 'slab', -0.045) +
    p(
      'M67 178C76 169 89 181 99 174C92 183 77 174 67 178ZM99 174C109 181 122 169 131 178C121 174 106 183 99 174Z',
      chestnut
    ),
  'The slender tree stands to the right of a brown monogram with a sweeping foot. The inverted back stamp fits the Williston imprint with a local contrast correlation of 0.893. The attribution is inferred.',
  {
    family: 'Mackenzie',
    maker: 'Probable • ' + GL,
    back: [28, 50, 235, 155, 151],
    sources: ['t2'],
    scale: 'Ruler estimate',
    imprint: 28
  }
)
function blossom(x, y, s, petal = white, pen = ocean, count = 5, tilt = 0) {
  const bract =
    p('M-2 3Q-12 1 -15 -14Q-14 -25 -4 -30Q0 -27 5 -31Q17 -22 12 -12Q9 0 -2 3Z', petal, pen, 0.95) +
    l('M-2 -5Q-8 -9 -6 -20M2 -6Q7 -17 3 -24', pen, 0.55)
  return move(
    x,
    y,
    repeat(count, (i) => rot(tilt + (360 * i) / count, 0, 0, bract)) +
      c(0, 0, 7, gold, pen, 1) +
      repeat(8, (i) => rot(i * 45, 0, 0, c(0, -5, 1.3, pen))) +
      c(0, 0, 2, pine),
    s
  )
}
function leaves(layout, col = pine) {
  const blade =
    p('M0 0Q-16 -19 0 -42Q17 -18 0 0Z', col, ocean, 0.8) + l('M0 0V-36M0 -9L-5 -21M0 -13L6 -23', '#819238', 1.7)
  return layout.map(([x, y, angle, s]) => move(x, y, rot(angle, 0, 0, blade), s)).join('')
}
// The two outer flower heads each have four broad white bracts. The centre
// head has a narrow fifth bract tucked behind the one on the right.
const dogBlue = '#235183'
const dogGreen = '#124732'
function dogwood(x, y, petals) {
  const bract =
    p('M-2 1C-22 -4 -19 -22 -8 -33Q-4 -36 0 -40C2 -37 14 -34 16 -22C18 -10 8 -2 -2 1Z', cream, dogBlue, 0.57) +
    p('M-0.3 -39C4 -36 14 -33 15.6 -22Q18 -8 4 -3Q15 -17 -0.3 -39Z', '#b6cad1') +
    p('M-10 -15Q-5 -9 -4 -9L-5 -14L-1 -6L1 -20L2 -8L5 -12L4 -8Q7 -11 10 -17Q8 -7 4 -4L0 0L-6 -4Z', dogBlue) +
    l('M5 -6Q14 -17 11 -25M-3 -5Q-9 -12 -10 -19', dogBlue, 0.44)
  return move(
    x,
    y,
    petals.map(([angle, w, h]) => rot(angle, 0, 0, move(0, 0, bract, w, h))).join('') +
      c(0, 0, 9.2, dogGreen, dogBlue, 1.2) +
      repeat(11, (i) => rot((i * 360) / 11, 0, 0, e(0, -7.55, 1.72, 2.04, '#ccad32', dogGreen, 0.63))) +
      repeat(6, (i) => rot(i * 60, 0, 0, e(0, -3.86, 1.92, 2.17, '#e2bc38', dogGreen, 0.8))) +
      c(0, 0, 2.24, '#ddb42e', dogGreen, 0.88)
  )
}
function dogLeaf(x, y, angle, size) {
  return move(
    x,
    y,
    rot(
      angle,
      0,
      0,
      p(
        'M0 0C-8 -2 -12 -12 -10 -21L-8 -20Q-10 -27 -5 -30Q0 -36 0 -40L4 -32Q9 -30 8 -23L10 -24Q12 -11 0 0Z',
        dogGreen,
        ocean,
        0.6
      ) +
        p(
          'M0 -1L0 -35L2 -24L6 -26L2 -20L2 -14L8 -18L1 -10L1 -6L8 -11Z M-1 -7L-8 -17L-3 -13L-6 -25L-1 -16Z',
          '#799031'
        )
    ),
    size
  )
}
const dogStem = layer(
  'Dogwood foliage',
  l(
    'M104 157Q116 138 111 126C105 113 84 109 48 72M110 136L114 76M112 126L169 91L188 72M44 75L23 102',
    dogGreen,
    3.2
  ) +
    [
      [40, 81, -134, 0.92],
      [40, 85, 164, 0.75],
      [90, 71, -32, 0.9],
      [102, 115, -74, 1.27],
      [108, 120, -19, 0.68],
      [114, 69, -6, 0.77],
      [113, 114, 21, 0.6],
      [169, 92, -12, 0.76],
      [169, 92, 36, 0.84],
      [169, 92, 139, 0.91]
    ]
      .map((args) => dogLeaf(...args))
      .join('')
)
add(
  'beautiful',
  'Beautiful British Columbia',
  'British Columbia • floral emblem',
  button,
  57.15,
  [46, 64.4, 121.1, 147, 146.8, 2],
  round(cream),
  dogStem +
    layer(
      'Pacific dogwoods',
      dogwood(146, 128, [
        [-47, 1, 0.94],
        [40, 1.02, 0.98],
        [139, 1, 0.98],
        [-123, 0.93, 1.04]
      ]) +
        dogwood(44, 73, [
          [-14, 0.96, 0.97],
          [88, 0.98, 1.08],
          [-114, 0.94, 0.97],
          [-176, 0.9, 0.95]
        ]) +
        dogwood(114, 76, [
          [35, 0.77, 0.65],
          [93, 0.71, 1.04],
          [-35, 0.99, 1.09],
          [-130, 0.96, 1.01],
          [129, 1.07, 1.21]
        ])
    ) +
    rot(16, 100, 100, arc(100, 100, 76.7, 82, 24.7, 'Beautiful', dogGreen, 'boldit', false, -0.025)) +
    layer(
      'British',
      t(23, 132, 64, 20, 'Britis', dogBlue, 'boldit', -0.03) +
        p(
          'M85 152L89 135C84 133 83 134 83 139H81C80 132 83 130 90 132C94 126 103 131 99 135C97 137 94 137 93 137L92 141C96 137 102 139 101 143L99 152C98 156 94 157 91 155L91 153C94 154 94 153 95 150L96 144C97 141 92 142 91 146L90 152ZM94 135Q98 135 97 132Q95 131 94 135Z',
          dogBlue
        )
    ) +
    t(47, 158, 106, 22, 'Columbia', dogGreen, 'boldit', -0.025),
  'Three dogwoods overlap along a forked stem. Blue veins run into clusters of small yellow flowers. The printed design differs from the geometric dogwood on the Ferries pin.',
  { family: 'Dogwood', sources: ['a2'], scale: 'Seller size' }
)
// The hinge in frame 43 sits beyond the stock. The matching copy on a
// cutting mat and the reverse in frame 44 confirm the shallow left inset.
const quesnel =
  'M0 70C0 61 3 53 4 42C5 33 8 29 16 22C19 18 26 20 31 17Q35 15 36 11Q37 8 43 9Q46 4 52 6Q57 1 62 5Q70 12 73 8Q80 1 87 6C94 11 93 16 104 7Q111 0 116 0C125 0 131 5 142 3C154 0 167 3 174 10C185 18 186 30 197 39Q211 49 214 73C214 88 235 71 235 90C235 102 220 127 204 143C195 153 185 156 175 157C168 157 163 167 152 170Q134 172 126 177C119 182 110 169 101 173Q92 179 84 181L61 181Q55 174 48 174Q36 174 31 166L20 147L8 124Q0 113 2 102Q5 91 2 83Q0 75 0 70Z'
const hills =
  p(
    'M6 43L22 29L37 33L51 25L87 21C105 21 102 14 110 8C116 2 119 11 131 9C145 7 144 11 156 8L163 11L173 12L181 21L188 34L195 40Q207 48 207 69Q206 87 220 87L173 144L155 163L141 165L121 172L100 157L87 173L63 173L52 157L27 143L9 119L7 98Z',
    '#22251d',
    '#242321',
    1.5
  ) +
  p(
    'M81 26C107 15 97 18 109 8C115 2 118 11 130 9L138 10L147 6L158 10L163 11L172 12L178 18L182 27L167 25L153 29L142 30L136 33L126 31L115 36Z',
    '#5094bd',
    dark,
    1.1
  ) +
  p(
    'M102 16L110 7L115 5L128 11L119 12L112 10L114 12L109 12L110 14ZM137 11L146 6L157 9L164 12L157 12L160 15L149 14L146 10L145 13ZM122 15L131 14L139 17L143 17L138 20Z',
    cream,
    dark,
    0.7
  ) +
  p(
    'M119 47L129 35L147 34L143 39L136 39L127 46ZM150 35L154 31L166 31L168 34L161 36ZM122 57L127 50L159 41L172 36L181 35L168 41L142 50Z',
    '#628e36'
  ) +
  p('M120 59L169 43L151 66L120 81Z', '#4d90b7', dark, 1.3) +
  p('M146 55L153 52L156 53L151 54Z', yellow, dark, 0.6) +
  p(
    'M169 42L183 36L192 45L196 51L201 53Q207 59 206 71Q206 83 214 90L188 99L171 104L191 79Z',
    '#659444',
    dark,
    1.2
  ) +
  l(
    'M174 43Q185 42 192 46M173 46Q187 45 197 51M177 49Q201 52 205 61M183 53Q198 54 205 67M186 58Q197 59 206 73M191 65Q198 66 207 79M191 70Q199 70 209 87M190 75L206 92M186 81L202 96M182 88L196 99M178 94L189 102',
    dark,
    1.2
  ) +
  p('M168 44C181 60 204 62 177 105L157 106L154 70Z', '#f1bc30', dark, 1.5) +
  p('M120 77L120 58L129 70L129 57L139 73L141 60L147 66L149 57L156 65L129 95Z', '#1f271f')
const timber = '#b87339'
const wheel = layer(
  'Waterwheel',
  rot(
    -10,
    26,
    75,
    e(26, 75, 25, 36, timber, dark, 1.8) +
      repeat(13, (i) => {
        const y = 44 + 5 * i
        const x = 26 + 24 * Math.sqrt(1 - ((75 - y) / 36) ** 2)
        return l(`M${x - 15} ${y}H${x}`, dark, 1.05)
      }) +
      e(22, 75, 18, 35, '#ca8546', dark, 1.3) +
      e(21, 75, 15.2, 32.7, '#27221b', dark, 1.1) +
      move(
        21,
        75,
        repeat(10, (i) => rot(i * 36, 0, 0, l('M0 0V-32', timber, 3.6))),
        0.47,
        1
      ) +
      p('M11 113L18 113L25 73L21 32H16L19 75Z', timber, dark, 1.3) +
      p('M16 73H27V81H16Z', '#bb7941', dark, 1.2) +
      c(21, 77, 3, timber, dark, 1.2)
  ) +
    l('M11 39L55 34M51 36L56 57', dark, 6) +
    l('M11 39L55 34M51 36L56 57', timber, 3.8) +
    repeat(5, (i) => l(`M${34 + i * 4} ${35 - i * 0.4}l2 3`, brown, 0.7))
)
const goldPan = layer(
  'Gold pan',
  // Both copies have a fuller outer arc here. Keep the gold border
  // outside the caps of PAN, with the inside of the pan fixed.
  p(
    'M52 122C44.2 103 47.5 80.2 60 57.1C72.5 34 90.8 21.6 106 22.8C139 25 114 79 95 104Z',
    '#f3cc39',
    dark,
    2
  ) +
    p(
      'M56 111C51.8 99 53 80 64.3 59.5C66.56 55.4 68.1 52.9 69.9 50.4C80.7 35.4 92 23.7 106 23.8Q120 24 120 51L115 47Q111 29 109 39L108 46C91 52 71 79 71 105Q66 110 56 111Z',
      white
    ) +
    p('M74 108C78 58 124 34 119 57Q114 81 92 105Z', cream, brown, 0.95) +
    l('M76 92L82 97M78 87L85 93M84 77L88 88M91 71L92 87M108 66L96 86M112 75L100 88M108 89L100 92', brown, 0.6) +
    p('M78 104L84 97L84 93L89 89L98 88L100 95L94 97L86 105L81 106Z', yellow, brown, 1.1) +
    l('M81 103L84 102M86 98L90 92L93 93M94 90H96M92 96H94', brown, 1.1) +
    panType
)
const logs = layer(
  'Logs',
  repeat(4, (i) => {
    const x = 123 + i * 6,
      y = 96 + i * 2
    return rot(
      -38 - i * 3,
      x,
      y,
      p(rect(58, 9.4, 2, x, y - 4.7), '#8e572e', dark, 1.2) +
        l(`M${x + 4} ${y - 2}h48m-36 5h30m-8 -6v7`, brown, 0.94) +
        c(x, y, 4.5, timber, dark, 1.2) +
        c(x, y, 2.3, 'none', brown, 0.59)
    )
  }) + p('M162 64L164 60L168 61L172 68L177 68L177 74L173 77L170 72L166 68Z', '#d86129', brown, 1.1)
)
const ribbon = layer(
  'Scroll',
  p('M151 145Q198 150 214 108L225 85Q230 78 231 86Q208 160 165 151Z', yellow, dark, 1.46) +
    l('M208 125Q212 120 217 125M217 120L228 93M225 89Q228 88 229 91M196 138Q200 133 203 137', dark, 1.6) +
    p(
      'M37 139C45 121 70 105 92 104C146 102 182 116 224 84C205 114 206 146 172 147C109 145 53 127 37 139Z',
      white,
      dark,
      1.74
    ) +
    scrollType
)
add(
  'quesnel',
  'Quesnel • Goldpan City',
  'City of Quesnel',
  'Brooch',
  47,
  [43, 45, 110, 224, 172, -1],
  [235, 181, quesnel, cream],
  hills +
    repeat(6, (i) =>
      move(
        [19, 27, 38, 48, 60, 79][i],
        [24, 21, 12, 10, 6, 8][i],
        p(
          'M0 0L-2 7L-5 11L-2 10L-9 16L-5 16L-11 23L-7 22L-12 29L-4 28L0 33L12 28L6 24L12 25L4 18L10 19L4 12L8 13L3 7L5 8Z',
          '#648c34',
          dark,
          1.1
        ) + l('M-5 19L0 15L7 16M-8 25L0 22L9 23', dark, 1.1),
        1,
        [0.52, 0.61, 0.92, 1.04, 1.23, 0.93][i]
      )
    ) +
    move(4.3, 0, wheel, 0.94, 1) +
    logs +
    leaves(
      [
        [47, 103, -85, 0.87],
        [46, 102, -114, 0.9],
        [46, 103, -135, 0.92],
        [43, 107, -156, 0.88],
        [66, 146, -144, 0.72],
        [120, 137, 177, 0.8],
        [141, 132, 142, 0.82]
      ],
      '#4d762e'
    ) +
    goldPan +
    blossom(51, 150, 0.65, '#d6581b', dark, 8) +
    blossom(82, 154, 0.65, white, dark) +
    blossom(110, 153, 0.46, '#d1510c', dark, 7) +
    blossom(135, 154, 0.43, '#3193b1', dark, 9) +
    ribbon,
  'GOLDPAN CITY follows the rim in eleven individually drawn capitals. The O meets the foot of the L. The P, A and N meet before a wide space. The Q tail curls out of the bowl and the letters grow taller along the scroll. The hinge extends beyond the printed stock.',
  {
    maker: GL,
    imprint: 44,
    sources: ['t3'],
    back: [44, 24, 110, 217, 171],
    family: 'Gold Leaf Imprinters',
    scale: 'Assumed inch grid'
  }
)
const fish = '#7ba05d'
const fishInk = '#253020'
const kami = layer(
  'Kami',
  p(
    'M66 62C36 62 29 30 53 17C71 7 68 30 80 41C80 34 75 24 79 20C86 14 103 17 107 22C110 26 111 36 114 43C120 37 116 15 119 15C126 14 134 35 118 51Z',
    '#f7b32e',
    fishInk,
    1.35
  ) +
    p('M110 92Q116 105 125 105Q131 105 134 99Q122 97 115 90Z', fish, fishInk, 1.36) +
    l('M113 93Q120 102 128 104M115 92Q123 99 132 101', fishInk, 0.98) +
    p(
      'M96 128C80 119 59 108 59 82Q59 58 81 51Q104 39 131 59Q118 73 88 64C106 72 117 83 138 61C140 76 128 84 116 90Q100 98 104 119C109 137 140 128 150 148C137 155 119 150 112 165C106 157 117 141 96 128Z',
      fish,
      fishInk,
      1.43
    ) +
    l(
      'M73 65C65 85 85 94 104 83M91 90Q81 103 79.6 113Q98 119 96.4 93M84 111L92 96M89 113L95 98M114 161L114 136M116 137L120 156M119 138L127 154M123 138L133 153M128 139L141 151M135 140L146 148',
      fishInk,
      1.16
    ) +
    rot(32, 90.6, 52.6, e(90.6, 52.6, 10.9, 7.6, white, ink, 1.5)) +
    c(88.3, 52, 3.95, dark) +
    [
      [67, 79],
      [64, 81],
      [69, 85],
      [64, 87],
      [68, 90],
      [73, 91],
      [77, 92],
      [65, 93],
      [69, 95],
      [76, 97],
      [71, 99],
      [67, 101],
      [74, 102],
      [78, 103],
      [71, 106],
      [75, 108]
    ]
      .map(([x, y]) => rot(-30, x, y, e(x, y, 1.08, 1.67, fishInk)))
      .join('') +
    p('M81 127Q96 134 106 120C106 113 113 116 109 121Q101 136 83 133Z', white, dark, 1.58) +
    p('M79 124C74 129 69 132 71 138C73 143 85 140 90 146L98 151L97 145L84 127Z', white, dark, 1.65) +
    p('M81 126C69 116 53 126 59 131L64 135Q69 129 77 132Q72 141 85 142Q89 138 88 134Z', dark) +
    p('M81 126C81 130 69 134 74 140C81 144 90 131 81 126Z', white, dark, 1.45)
)
add(
  'kami',
  '“Kami” • Kamloops',
  'Kamloops',
  button,
  57,
  [32, 112.6, 157.8, 306.1, 182.6, 299, 353.3, 105.5, 328.5],
  round('#758a40'),
  kami +
    t(117, 115, 44, 9, '“KAMI”', white, 'b', 0.035) +
    arc(106, 98, 76, 99, 13.2, 'KAMLOOPS, B.C.', dark, 'b', true, 0.035),
  'The Kamloops mascot wears a yellow cowboy hat above a spotted body and a forked tail. Both photographs cut into the rim, so the outline is restored as a circle. Accounts differ about the original artist.',
  {
    sources: ['t0'],
    era: 'Mascot introduced 1967',
    also: [[33, -11.4, -4.7, 185.8, 15, 167.9, 175.8, -29.3, 156.1]]
  }
)
const rainbow = repeat(4, (i) =>
  p(
    `M${43 + i * 8} 105a${51 - i * 8} ${51 - i * 8} 0 1 1 ${102 - i * 16} 0Z`,
    ['#b74527', '#de7530', '#ffbc23', sky][i]
  )
)
const orca =
  p(
    'M42 151Q36 131 45 122L40 106L59 113Q76 107 90 119L77 120L70 131Q63 140 51 135L46 144L54 149L47 148L41 154Z',
    dark
  ) + p('M46 137Q51 120 64 123L77 120Q71 129 67 129L69 137L58 130Q51 130 46 137Z', white)
const boat =
  p('M77 143L128 143L116 149H88Z', brown, dark) +
  l('M91 144L104 97', ink, 2) +
  p('M98 141Q111 119 104 98Q137 101 122 141Z', cream, dark, 1.6) +
  move(106, 111, p(leaf, red), 0.15) +
  l('M105 131H123', red, 6)
add(
  'all',
  'British Columbia Has It All',
  'British Columbia • travel',
  button,
  57,
  [33, 20, 171, 217, 209, -4],
  round(milk),
  rainbow +
    c(71, 64, 16, '#da6539', cream, 2) +
    p('M58 118L99 83L114 94L121 88L164 115Z', sky, ink, 1.5) +
    p('M82 99L100 84L114 95L124 88L136 99L126 98L112 104L101 95L92 100Z', white) +
    repeat(6, (i) => move(37 + i * 7, 151 + i * 7.7, l(`M0 0q7 -3 14 0${'t14 0'.repeat(8 - i)}`, sky, 2))) +
    p('M50 106L58 82L64 109L69 90L75 110L81 99L86 111Z', white, ink, 1.3) +
    repeat(9, (i) => c(31 + 7 * Math.cos(i * 0.82), 124 + i * 3, 1.7, sky)) +
    repeat(2, (i) => move(40 + i * 6, 75 - i * 14, p('M0 -3L1 -1L3 0L1 1L0 3L-1 1L-3 0L-1 -1Z', yellow, dark))) +
    orca +
    boat +
    l(
      'M143 104L158 112L152 118L161 123M136 129L169 122L177 118M141 110L161 112M146 63L139 59Q148 53 151 59Q155 47 166 55L155 60L161 64L157 65L151 61Z',
      ink,
      1.7
    ) +
    p('M141 104L157 108L160 114L152 111L150 116Z', '#c8392f', dark) +
    c(141, 104, 3, blue, ink) +
    t(68, 12, 64, 14, 'BRITISH', dark, 'heavy') +
    t(52, 29, 96, 14, 'COLUMBIA', dark, 'heavy') +
    t(58, 155, 86, 14, 'HAS IT ALL', dark, 'heavy'),
  'The skier, orca, sailboat and rainbow are visible in the second group view. Fine linework is interpretive. The slogan does not identify the printer.',
  { sources: ['t4'] }
)
function traveller(arrived) {
  const hat = p('M36 21L41 16Q41 0 53 6L56 12L64 10Q56 20 36 21Z', '#a88c6e', ink, 1.7)
  const man =
    hat +
    p('M42 21L55 15L57 21L61 24L57 26L54 34L44 30Z', '#dfab78', ink, 1.5) +
    c(53, 21, 1.3, ink) +
    p('M45 26L54 29L55 36L41 34L36 47L48 60L29 70L12 48L34 30Z', arrived ? '#bd9264' : '#818997', ink, 2) +
    p('M46 31Q56 31 52 51L62 57L68 54L73 58L68 64L48 62L38 54Z', '#a22b23', ink, 2) +
    p(
      arrived
        ? 'M14 47L26 58L41 61L37 75L45 92L36 99L21 82L14 91L7 90L17 73Q8 65 14 47Z'
        : 'M14 47L26 58L41 61L40 73L46 92L36 97L29 80L22 76L15 92L6 88L14 71Q8 61 14 47Z',
      arrived ? '#437d82' : '#266ba0',
      dark,
      2
    ) +
    p('M9 88L2 101L19 103L19 99L13 97L16 91ZM35 95L44 91L47 105L57 106L54 111L37 111Z', '#391e18', ink, 1.8) +
    l('M14 51L37 66M21 61L26 79', brown, 5) +
    l('M25 63L28 75M19 55L36 65M38 57L45 59M38 44L25 48M48 12L56 12M13 84L18 84M38 90L43 89', dark, 1.1) +
    p('M42 23L48 27L53 26L57 31L54 36L47 32L43 28Z', arrived ? '#ab8762' : brown, ink) +
    e(68, 59, 5, 4, '#d7a77f', ink) +
    l('M62 55L59 62M32 38L20 45L28 45M40 20L46 25L42 29', ink, 1.5)
  const donkey =
    p(
      'M85 49L112 34L114 25L123 30L133 22L130 32L153 40L170 60L159 90L155 110H150L151 83L140 75L133 110H128L131 75L124 77L119 108L113 106L116 72L120 53L91 60L85 57Z',
      arrived ? '#ac905b' : '#89803a',
      dark,
      2
    ) +
    p('M87 48L95 50L96 58L88 61L83 57Z', '#d69d7f', ink) +
    c(111, 41, 2, ink) +
    p('M131 35Q139 26 158 35L174 48L181 67L172 68L166 76L142 70Z', brown, ink, 2) +
    p('M162 59L179 54L184 64L171 64Z', arrived ? '#9c7342' : sky, dark, 1.4) +
    repeat(4, (i) =>
      rot(15, 132 + i * 9, 40, e(132 + i * 9, 40, 7, 8, arrived ? '#ad1926' : '#cfa32e', dark, 1.5))
    ) +
    e(158, 61, 13, 14, '#e0b748', dark, 2) +
    l(
      'M114 35Q132 40 131 67M134 75L132 97M151 77L147 97M150 59Q161 53 166 62M129 37L131 53L143 64M121 38L124 43L118 46M105 47L111 51M114 106H118M128 109H133M151 108H156',
      ink,
      1.7
    )
  return layer(
    'Prospector and pack animal',
    move(arrived ? 0 : 2, 0, man, 1.06, 1) + move(arrived ? 0 : 2, arrived ? 16 : 0, donkey, 1, arrived ? 0.86 : 1)
  )
}
for (const arrived of [true, false]) {
  const clipId = arrived ? 'gap-arrival-rim' : 'gap-rim'
  const land = arrived
    ? p('M0 58L24 35L73 91L116 83L171 28L201 56V141H0Z', pine) +
      repeat(26, (i) => tree(6 + 7.6 * i, 78 - Math.abs(i - 12) * 3.3 + (i % 3) * 3, 28, pine)) +
      p('M0 104L54 94L79 101L145 97L202 108V200H0Z', '#38653b') +
      p('M0 126Q93 110 201 104V200H0Z', '#e6aa2a') +
      l('M88 119h3M104 123h5M142 119h2M157 122h3M132 125h5', brown, 3) +
      t(95, 11, 3, 11, 'I', ink) +
      t(95, 24, 47, 11, 'MADE IT', ink, 'cond') +
      t(95, 38, 14, 10, 'TO', ink)
    : p('M26 120L69 107L81 111L88 106L101 116L123 111L153 114L175 107L172 123L89 128Z', '#acc6c7', sky, 1) +
      repeat(27, (i) =>
        move(25 + i * 5.45, 134 + Math.cos(i * 0.43) * 2, l('M0 0L-2 -4M0 0L1 -5M0 0L5 -3', pine, 1.5))
      ) +
      tree(168, 84, 33, pine) +
      tree(161, 92, 25, pine) +
      l('M23 117Q42 111 75 115T178 111M33 137Q54 130 86 134T168 132', pine, 3) +
      l('M84 85L104 80M84 85Q71 108 80 100Q86 95 84 85', dark, 1.3)
  const captions = arrived
    ? t(43, 133, 110, 16, '3 VALLEY', '#b52a19', 'heavy') +
      t(72, 154, 51, 16, 'GAP', '#b52a19', 'heavy') +
      arc(100, 100, 86, 103, 10, 'British Columbia, Canada', dark, 'slab', true, 0.005)
    : arc(100, 100, 86, 89, 12, '3 VALLEY GAP', dark, 'heavy') +
      arc(100, 99, 84, 91, 15, 'B.C., CANADA', dark, 'heavy', true, 0.06) +
      rot(-30, 100, 99, arc(100, 99, 94, 17, 2.45, 'MADE IN HONG KONG', dark, 'cond', true, 0.03))
  add(
    arrived ? 'gap-arrival' : 'gap',
    '3 Valley Gap • ' + (arrived ? 'I made it' : 'B.C., Canada'),
    'Three Valley Gap',
    button,
    arrived ? 52 : 76.2,
    arrived ? [34, 33, 189, 228, 233, 4] : [55, 14, 197, 225, 209, 3],
    round(arrived ? '#258396' : '#ebdfc6'),
    `<defs><clipPath id="${clipId}"><circle cx="100" cy="100" r="99.92"/></clipPath></defs><g clip-path="url(#${clipId})">` +
      land +
      move(arrived ? 20 : 17, arrived ? 12 : 28, traveller(arrived), 0.91, arrived ? 1.03 : 0.95) +
      '</g>' +
      captions,
    arrived
      ? 'The arrival scene has a forest backdrop, red pack and gold foreground. The uncropped listing photograph shows a measuring tape at right.'
      : 'The cream scene includes a looped lead and yellow pack. The small inscription below CANADA reads MADE IN HONG KONG. It gives the country of manufacture without naming the maker.',
    {
      family: 'Three Valley Gap',
      scale: arrived ? 'Ruler estimate' : 'Estimated from a matching example',
      back: arrived ? null : [57, 35, 101, 187, 184],
      detail: arrived ? null : [56, 52, 165, 229, 227],
      sources: ['t1']
    }
  )
}
const hillsRoad =
  e(100, 92, 73, 46, '#197156', gold, 3) +
  repeat(13, (i) => tree(40 + i * 10, 53 + Math.abs(6 - i) * 3.7, 32, pine)) +
  p('M100 65L153 133H46Z', dark) +
  l('M100 75L92 130M100 75L111 130', white, 1.3) +
  p('M41 127Q99 151 159 127L146 145Q100 159 53 145Z', yellow, ink, 2)
add(
  'coquihalla',
  'I built the Coquihalla',
  'Highway 5 • Coquihalla',
  button,
  51,
  [58, 83, 169, 119, 116, -1],
  round('#f4fbff'),
  hillsRoad +
    flag(76, 25, 44, 40) +
    arc(100, 65, 81, 51, 7, 'HIGHWAY 5', ink, 'cond', true, 0.18) +
    t(12, 84, 180, 51, 'Coquihalla', ink, 'serif', -0.045) +
    t(11, 79, 177, 50, 'Coquihalla', '#ac1c35', 'serif', -0.045) +
    arc(100, 102, 85, 115, 15, 'I built the Coquihalla', dark, 'serif', true, 0.01),
  'A highway disappearing into a forest sits below the provincial flag. The red title and lower ribbon are rebuilt from a 119-pixel view.',
  { back: [59, 70, 183, 106, 105], family: 'Waving flag', sources: ['a13', 'a0'], scale: 'Ruler estimate' }
)
