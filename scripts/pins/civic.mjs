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
  inset,
  leaf,
  arms,
  ink,
  gold,
  white,
  navy,
  red,
  yellow,
  blue
} from './drawing.mjs'
const black = '#19191e',
  cream = '#ede9d9',
  brass = '#bc913b',
  pine = '#15673a',
  sea = '#293f81'
const patch = 'Patch',
  pin = 'Enamel',
  badge = 'Badge'
export const wedge =
  'M0 35C0 13 53 0 100 0S200 13 200 35C200 56 158 187 140 216Q131 232 111 232H89Q69 232 60 216C42 187 0 56 0 35Z'
const outline = 'M0 0H100V69Q100 112 50 122Q0 112 0 69Z'
function wheel(x, y, metal) {
  return move(
    x,
    y,
    c(0, 0, 6, 'none', metal, 2.5) +
      c(0, 0, 1.8, metal) +
      l(
        'M-6 0H6M0 -6V6M-4 -4L4 4M-4 4L4 -4M-6 -2Q-15 -11 -14 -2L-12 5M6 -2Q15 -11 14 -2L12 5M-10 -4L-9 3M10 -4L9 3',
        metal,
        2
      )
  )
}
export function matsqui(mode = 'thread') {
  const metal = mode === 'metal',
    enamel = mode === 'enamel',
    border = metal ? '#765224' : enamel ? '#7d5721' : '#1d2022',
    light = metal ? '#e6bb5c' : enamel ? gold : cream
  const wing =
    p('M18 1C39 1 56 19 54 39Q53 50 49 54L22 46L14 27Q20 16 11 6Z', metal ? '#263b50' : light, border, 2) +
    l(
      enamel
        ? 'M21 9Q46 16 42 46M22 24L22 33M30 34L30 38'
        : 'M18 5Q55 11 50 45M18 12Q46 15 43 46M19 19Q38 22 36 44M19 26Q30 28 29 43M23 2L19 27M36 7L23 29M46 15L25 34M53 26L25 38M53 41L26 42',
      metal ? light : border,
      1.9
    ) +
    p('M12 32Q28 28 20 10Q34 23 25 35L14 43Z', metal ? brass : yellow, border, 1.4) +
    p('M12 32L21 30L21 46L14 45Z', metal ? navy : enamel || metal ? gold : red)
  const bird = layer(
    'Thunderbird',
    move(90, 0, wing, -1, 1) +
      move(90, 0, wing) +
      p(
        'M73 33L84 20L82 10L78 10Q79 3 94 6L107 11L104 18L96 15L97 20L107 32L104 47L92 50L76 46Z',
        light,
        border,
        1.8
      ) +
      c(94, 10, 1.9, black) +
      p('M99 9L107 11L105 18L101 14H97Z', gold, border, 1) +
      p(
        'M71 36Q72 25 81 25H99Q109 26 109 36L107 48L98 51L108 62L73 62L82 50L73 48Z',
        metal ? navy : enamel ? brass : black,
        border,
        1.3
      ) +
      l(
        enamel
          ? 'M80 37Q90 29 99 37L97 44L91 40L85 43Z'
          : 'M75 39Q73 28 81 31Q88 31 90 41Q92 31 99 31Q107 28 105 39M78 35Q78 43 84 39M102 35Q102 43 96 39M77 46Q81 43 84 47L90 45L96 47Q99 43 103 46M81 53L83 58L86 54L88 58M99 53L97 58L94 54L92 58',
        light,
        2.2
      )
  )
  const mantling = layer(
    'Helmet and mantling',
    [-1, 1]
      .map((k) =>
        move(
          90,
          0,
          p(
            'M4 57Q36 68 64 57Q76 53 68 45Q93 52 78 72L84 67Q87 91 66 94Q84 103 82 125Q67 109 56 126L41 105L50 90L32 73L11 70Z',
            metal ? gold : k === 1 ? pine : light,
            border,
            2
          ) +
            p(
              'M77 70Q84 87 51 86L29 79Q17 76 13 66Q29 76 37 68Q47 83 77 70Z',
              metal ? brass : k === 1 ? light : pine,
              border,
              1.5
            ) +
            p(
              'M49 92C82 99 72 121 82 129L75 126Q91 140 79 157Q72 138 63 156L71 147Q54 143 59 132Q44 150 47 159Q25 130 48 119Q62 112 49 92Z',
              metal ? gold : k === 1 ? light : pine,
              border,
              2
            ) +
            p(
              'M44 161Q56 141 64 160Q78 160 81 151Q84 176 62 166L50 171Z',
              metal ? gold : k === 1 ? pine : light,
              border,
              2
            ) +
            l(
              'M76 63Q63 63 57 68M72 80Q58 88 42 78M56 84Q72 92 78 85M48 96Q67 99 77 116M55 107Q70 114 66 125Q85 126 77 145M57 139Q52 132 62 124M52 153Q61 148 67 159',
              border,
              1.6
            ),
          k,
          1
        )
      )
      .join('') +
      p('M67 62Q80 55 107 61L109 79L99 92Q102 106 117 112H63Q76 102 76 89L68 76Z', light, border, 2) +
      l(
        'M68 69H96L85 75L73 75M95 70L98 77L86 88L80 77M79 88Q82 106 95 105L101 99M92 93L102 84M72 64L77 69M81 63L86 69M90 62L94 68',
        border,
        2
      ) +
      repeat(8, (i) =>
        rot(-25, 64 + i * 7, 62, e(64 + i * 7, 62, 4.6, 3, i % 2 || metal ? light : pine, border, 1))
      ) +
      p('M71 67Q99 57 130 71Q156 82 173 105Q146 97 133 100Q103 62 71 67Z', metal ? light : pine, border, 1.7)
  )
  const kiln = layer(
    'Brick kiln',
    p('M29 104Q28 82 50 79Q70 82 71 104Q51 116 29 104Z', gold, border, 1.5) +
      repeat(
        4,
        (j) =>
          l(`M${38 - j * 3} ${85 + 6 * j}h${24 + j * 6}`, border, 1.3) +
          repeat(3, (i) => l(`M${39 + i * 10 + (j % 2) * 4} ${85 + j * 6}v5`, border, 1.1))
      )
  )
  const wave = 'M0 0Q12 -6 25 0T50 0T75 0T100 0'
  const shield = layer(
    'Winged wheels, dairy, river and kiln',
    p(outline, metal ? '#123f32' : pine, border, 2) +
      wheel(24, 18, gold) +
      wheel(76, 18, gold) +
      (enamel ? [] : [6, 43, 58, 94]).map((x) => move(x, 8, p('M0 -4Q-6 4 0 5Q6 4 0 -4Z', light))).join('') +
      p(enamel ? 'M0 40H100V61H0Z' : 'M0 33H100V68H0Z', metal ? '#9d8055' : light) +
      (enamel ? [51] : [42, 58])
        .map((y) => move(0, y, l(wave, metal ? light : enamel ? '#9198a3' : sea, 6)))
        .join('') +
      (enamel ? [] : [18, 82])
        .map((x) =>
          move(
            x,
            50,
            p('M-5 -4L5 -4Q3 9 0 7Q-4 5 -5 -4Z', enamel || metal ? gold : red) +
              l('M-5 -8L0 -5L5 -8M0 -4V-10', pine, 2)
          )
        )
        .join('') +
      (enamel
        ? ''
        : c(50, 51, 7, metal ? light : black) + p('M46 45L44 36L50 38L53 34L55 44Z', metal ? light : black)) +
      kiln +
      (metal ? [7, 17, 27, 73, 83, 93] : [])
        .map((x) => e(x, 74, 1.4, 3, light) + e(x < 50 ? x + 4 : x - 4, 84, 1.5, 3, light))
        .join('')
  )
  return (
    (metal ? move(-8, 1, bird, 1.09, 1.1) : bird) +
    (metal ? move(-4, 6, mantling, 1.04, 1.08) : move(0, -5, mantling, 1, 1.11)) +
    (metal
      ? move(42, 119, shield, 0.96, 0.75)
      : enamel
        ? move(45, 114, shield, 0.9, 0.79)
        : move(43, 114, shield, 0.94, 0.79))
  )
}
const matsOrg = 'Matsqui Police',
  matsFamily = { family: 'Matsqui arms', sources: ['matsqui', 'abbotsford'] }
const enamelEdge =
  'M0 37C1 11 59 0 100 0S199 10 200 37Q200 42 197 51L152 210Q145 232 128 232H72Q55 232 48 210L3 51Q0 42 0 37Z'
function policeWedge(face, colour, shade) {
  const small = face === 'enamel'
  return (
    inset(small ? enamelEdge : wedge, 200, 232, small ? 5 : 4, black) +
    arc(102, 138, 115, 48, small ? 19 : 22, 'POLICE', colour, 'plain', false, 0.12) +
    (small ? move(55, 40, matsqui(face), 0.54, 0.72) : move(50, 41, matsqui(face), 0.57, 0.69)) +
    arc(
      small ? 105 : 101,
      63,
      small ? 143 : 139,
      small ? 25 : 32,
      small ? 13 : 15,
      'MATSQUI',
      shade,
      'plain',
      true,
      0.09
    )
  )
}
add(
  'matsqui-enamel',
  'Matsqui • enamel shield',
  matsOrg,
  pin,
  21,
  [1, 151, 55, 791, 158, 688, 785, 68, 707],
  [200, 232, enamelEdge, gold],
  policeWedge('enamel', gold, gold),
  'The miniature reduces the helmet, wings and lettering to gold divisions. The bright streak across the river appears to be glare.',
  matsFamily
)
const cut =
  'M27 49C23 19 44 0 66 0Q73 0 77 5H83Q87 0 94 0C116 0 137 19 133 49L143 53Q156 51 152 62Q161 78 152 94Q161 105 151 113Q155 126 149 142Q156 161 151 171Q157 187 143 194L136 200L151 205Q159 207 159 216L160 240Q160 249 151 249C122 252 110 241 80 241C50 241 38 252 9 249Q0 249 0 240L1 216Q1 207 9 205L24 200L17 194Q3 187 9 171Q4 161 11 142Q5 126 9 113Q-1 105 8 94Q-1 78 8 62Q4 51 17 53Z'
const scrollEnd =
  p('M0 7Q-7 -6 11 -4L29 -3L32 8Q23 16 0 7Z', gold, '#846024', 2) +
  p('M1 2Q8 -3 25 1Q20 7 1 2Z', '#765224') +
  l('M-17 11L0 6M29 8L51 10', '#765224', 2)
add(
  'matsqui-badge',
  'Matsqui Police • scroll badge',
  matsOrg,
  badge,
  24,
  [2, 86, 94, 216, 350, 2],
  [160, 250, cut, gold],
  move(11, 1, matsqui('metal'), 0.77, 0.99) +
    move(23, 207, scrollEnd) +
    move(137, 207, scrollEnd, -1, 1) +
    p(
      'M4 219Q20 222 33 219Q80 208 127 219Q140 222 156 219V241Q141 247 122 242Q80 230 38 242Q19 247 4 241Z',
      '#a39676',
      '#765224',
      2
    ) +
    arc(80, 520, 295, 28, 14, 'MATSQUI POLICE', '#ffe097', 'cond', false, 0.02),
  'The freestanding arms and lower scroll have a different outline from the shoulder shield. Dark wing cells and green shield remain visible. The attachment is unseen.',
  matsFamily
)
add(
  'matsqui-cloth',
  'Matsqui • shoulder patch',
  matsOrg,
  patch,
  101,
  [3, 82, 24, 427, 504, -1],
  [200, 232, wedge, cream],
  policeWedge('thread', white, cream),
  'Silver edging, curved lettering and the proportions of the kiln distinguish this larger sewn rendering. The two references have different lighting and thread detail.',
  { ...matsFamily, also: [[4, 5, 246, 142, 164]], scale: 'Ruler estimate' }
)
const crest = move(
  20,
  10,
  arms.replace(/fill:(#[a-f0-9]+);/g, (_, v) => 'fill:' + (v === '#000' ? '#af8734' : '#dac362') + ';'),
  0.745,
  0.627
)
const sheriffOutline =
  'M10 0Q95 4 180 0L190 143Q192 178 167 188C138 198 118 196 99 221Q95 227 91 221C72 196 52 198 23 188Q-2 178 0 143Z'
const deputy = 'BC Sheriff Service'
add(
  'deputy',
  'Deputy Sheriff',
  deputy,
  patch,
  70,
  [5, 30, 222, 191, 225],
  [190, 224, sheriffOutline, yellow],
  inset(sheriffOutline, 190, 224, 8, '#192535') +
    layer(
      'Wapiti, bighorn and lion',
      `<defs><clipPath id="achievement"><path d="M15 24H45L47 54L71 65V101H51L47 91L42 92L45 117H33L30 107H15ZM175 33H140L133 57L119 66V101H132L142 93L144 118H155L156 105H175ZM80 8H110V41H80Z"/></clipPath></defs><g clip-path="url(#achievement)">${crest}</g>`
    ) +
    l('M57 94L55 100L68 110M133 94L135 100L122 110M42 117L42 121M146 117L146 121', '#dac362', 3) +
    crown(95, 55, 0.94) +
    p('M69 62H121V113Q121 119 95 122Q69 119 69 113Z', yellow) +
    provincial(71, 63, 48, 54) +
    p(
      'M33 127C50 131 69 110 86 122V136C65 126 48 149 35 144ZM157 127C140 131 121 110 104 122V136C125 126 142 149 155 144ZM75 133Q95 141 115 133V145Q95 151 75 145Z',
      '#ead052',
      brass,
      1.1
    ) +
    l('M38 126Q30 119 42 120Q53 124 38 128M152 126Q160 119 148 120Q137 124 152 128', '#ead052', 2.3) +
    t(60, 149, 71, 15, 'DEPUTY', yellow, 'n', 0.05) +
    arc(95, 88, 93, 89, 21, 'SHERIFF', yellow, 'n', true, 0.08),
  'The dark pointed field carries gold supporters and three blank scroll folds. Only the lion and two supporters draw from the Patcher arms. S56-O04 and S56-O05 show other fields and a full-colour achievement.',
  {
    scale: 'Ruler on a comparable patch',
    link: '?view=patches&patch=S56-O05',
    sources: ['sheriff'],
    test: 'S56-O05'
  }
)
export function union(w, h) {
  return move(
    0,
    0,
    p('M0 0H100V60H0Z', navy) +
      l('M0 0L100 60M0 60L100 0', white, 12) +
      l('M0 0L100 60M0 60L100 0', red, 4) +
      l('M50 0V60M0 30H100', white, 19) +
      l('M50 0V60M0 30H100', red, 11),
    w / 100,
    h / 60
  )
}
export function provincial(x, y, w, h) {
  return move(
    x,
    y,
    p('M0 0H100V100H0Z', white) +
      p('M1 1H99V36H1Z', navy) +
      p('M1 1H13L99 32V36H87L1 5ZM99 1V5L13 36H1V32L87 1Z', white) +
      p('M1 1L43 16V18L1 3ZM99 36L57 21V19L99 34ZM99 1H91L56 14V16ZM1 36H9L44 23V21Z', red) +
      l('M50 5V32M6 18H94', white, 11) +
      l('M50 4V33M4 18H96', red, 7) +
      p('M44 20L42 14L47 17L50 13L53 17L58 14L56 20Z', yellow) +
      repeat(4, (i) =>
        move(0, 44 + i * 14, p('M1 0Q13 -6 25 0T50 0T75 0T99 0V8Q87 14 75 8T50 8T25 8T1 8Z', navy))
      ) +
      repeat(11, (i) =>
        rot(
          i * 16 - 80,
          50,
          99,
          p(
            i % 2 ? 'M46 88Q52 79 48 68Q45 59 50 44Q49 54 54 65Q57 75 54 88Z' : 'M46 88L50 49L54 88Z',
            yellow,
            brass,
            0.9
          )
        )
      ) +
      p('M19 100A31 20 0 0 1 81 100Z', yellow, brass, 1),
    w / 100,
    h / 100
  )
}
const rectFill = (x, y, w, h, col) => p(rect(w, h, 0, x, y), col)
const delta = 'M0 75C15 25 49 0 95 0S175 25 190 75Q190 78 186 79L98 120Q95 122 92 120L4 79Q0 78 0 75Z'
add(
  'delta',
  'Delta Police • fan',
  'Delta Police',
  patch,
  115,
  [6, 16, 121, 245, 159, -1],
  [190, 121, delta, '#b79f7c'],
  inset(delta, 190, 121, 5, '#516170') +
    arc(95, 95, 78, 83, 14, 'DELTA', cream, 'n', false, 0.38) +
    p('M74 34H116L119 82H71Z', cream) +
    provincial(74, 35, 42, 46) +
    arc(95, 7, 87, 48, 11, 'POLICE', cream, 'n', true, 0.085),
  'The slightly tapered central panel shows the provincial flag design. The seller’s first-issue claim is unverified.',
  { scale: 'Ruler on a comparable patch', sources: ['delta'] }
)
const vpd =
  'M0 25Q0 18 7 16C42 6 78 0 98 0S154 6 189 16Q196 18 196 25C190 140 160 202 103 231Q98 233 93 231C36 202 6 140 0 25Z'
function crown(x, y, s = 1) {
  return move(
    x,
    y,
    p('M-15 4Q-26 -14 -12 -14Q-7 -14 0 -9Q7 -14 12 -14Q26 -14 15 4Z', red, gold, 2) +
      p('M-15 2L-18 -9L-9 -3L0 -12L9 -3L18 -9L15 2Z', gold) +
      l('M-14 6H14M0 -10V-21M-4 -18H4', gold, 2.5) +
      repeat(5, (i) => c(-12 + i * 6, 2, 1.7, white)),
    s
  )
}
function flower(x, y, r, petals = 6) {
  return move(
    x,
    y,
    repeat(petals, (i) => rot((i * 360) / petals, 0, 0, e(0, -2.8, 1.6, 2.6, white))) + c(0, 0, 1.2, gold),
    r / 5
  )
}
export function vancouver() {
  const man =
    p(
      'M-4 4L-5 -4L-2 -7L4 -6L6 -3L4 0L6 1L4 2L4 5L3 6L6 9L9 18L15 18L20 14L23 17L16 23L7 23L4 19L7 32L5 40L7 61L11 63L10 65L3 64L1 47L-2 37L-5 49L-5 61L-2 65H-9L-10 63L-8 49L-9 37L-6 26L-7 18L-11 24L-11 35L-9 39L-12 40L-14 36L-15 23L-10 12Z',
      white
    ) +
    c(2, -2, 0.9, black) +
    l('M-6 10L-3 20M-5 29L5 28M-4 45L-6 55M-9 58H-4M3 58H7', black, 0.95)
  const cap =
    p(
      'M0 2L6 4L8 0L12 6L16 4Q15 12 12 13L16 19L22 17L22 12L19 14L18 5L23 7L26 4Q30 13 25 17L28 19Q26 24 21 21L17 27Q12 23 10 26L5 24L0 26Z',
      white
    ) + l('M1 8L9 6M3 12L9 9M9 20L14 23M20 12L23 11', black, 1)
  return layer(
    'Vancouver civic arms',
    move(62, 74, man) +
      move(134, 74, man, -1, 1) +
      l('M49 102L55 139M148 101L147 124', white, 1.9) +
      p('M52 130L59 130L60 138L51 136Z', white) +
      p('M144 122L150 119Q157 124 155 136L144 139Z', 'none', white, 1) +
      repeat(3, (i) => move(144, 124 + 4 * i, l('M0 0L10 -3M1 -1L9 4', white, 0.8))) +
      p('M81 90H115V122Q114 136 98 144Q82 136 81 122Z', black, white, 1.6) +
      repeat(4, (i) =>
        move(
          i === 3 ? 87 : 82,
          113 + i * 7.5,
          l(i === 3 ? 'M0 0q5 -3 11 0t11 0' : 'M0 0q4 -3 8 0t8 0t8 0t8 0', white, 1.5)
        )
      ) +
      flower(86.5, 102, 3.4) +
      flower(109.5, 102, 3.4) +
      p('M87 91H109L98 132Z', red) +
      l('M98 121V99M91 99L98 96L105 99M95 103H101M97 108H100', white, 2.7) +
      move(98, 59, cap) +
      move(98, 59, cap, -1, 1) +
      p('M89 82Q84 67 98 64Q112 67 107 80L100 83L108 90H88L95 83Z', white) +
      l('M89 74L98 71L107 74M94 80L99 76L104 80M102 72L101 76M95 72V76', black, 1.5) +
      p('M91 65L89 58H93V61H96V58H100V61H103V58H107L105 65Z', white) +
      p('M90 49Q98 47 106 49L104 57H92ZM98 43L88 46H98Z', white) +
      l('M98 41V51', white, 1.3) +
      p('M55 148Q98 143 141 148L140 155Q98 152 56 155Z', white)
  )
}
add(
  'vpd-arms',
  'Vancouver Police • civic arms',
  'Vancouver Police',
  patch,
  95,
  [7, 13, 86, 250, 307, 0.5],
  [196, 232, vpd, cream],
  inset(vpd, 196, 232, 6, '#1a1a29') +
    arc(98, 183, 154, 63, 18, 'VANCOUVER', white, 'cond') +
    l('M41 140Q28 104 26 74Q98 38 170 74Q168 104 155 140', white, 3) +
    vancouver() +
    layer(
      'POLICE',
      [...'POLICE']
        .map((ch, i) =>
          t(
            [57, 72, 89, 108, 116, 135][i],
            [162, 172, 184, 183, 172, 162][i],
            [12, 14, 13, 3, 14, 11][i],
            21,
            ch,
            white,
            'plain'
          )
        )
        .join('')
    ),
  'The two supporters and the red pile are legible. The small crest and scroll have been simplified.',
  { scale: 'Ruler on a comparable patch', sources: ['vpd'], family: 'Vancouver Police' }
)
const lion =
  p(
    'M-1 58Q2 54 0 49L7 37L3 27L2 17L0 10L4 11L3 5L7 6L9 1L17 2L18 5L23 6L21 10L16 10L18 15L13 16L15 20L23 14L25 10L29 13L20 26L15 27L21 31L25 28L28 34L21 37L13 32L12 41L19 48L19 55L24 57L24 60L15 60L14 53L8 50L7 57L10 60H-2Z',
    '#e2bb66',
    brass,
    0.9
  ) +
  l('M6 37Q-10 48 -4 23Q0 14 -6 9Q-10 15 -7 20', gold, 2.8) +
  l('M3 18L17 15', red, 3.2) +
  c(14, 5, 0.8, black) +
  l('M8 17L5 11L10 13L8 7M6 30Q10 33 9 38M5 48L10 41M3 53L6 52', brass, 1)
const rays = 'M0 0L-2.8 -24H2.8Z'
const star = 'M0 -3L1 -1H3L1 1L2 3L0 2L-2 3L-1 1L-3 -1H-1Z'
const abbShield = 'M-24 -21Q0 -25 24 -21V0Q24 19 0 25Q-24 19 -24 0Z'
const abbArms =
  layer(
    'Lions, shield and strawberry flower',
    p('M52 114Q97 101 142 114Q130 135 97 135Q64 135 52 114Z', pine, gold, 1.5) +
      p('M67 120Q97 116 127 120Q97 144 67 120Z', white) +
      l('M77 124Q83 121 90 124T104 124T118 124', blue, 2) +
      l('M51 125Q97 149 143 125', gold, 4) +
      flower(97, 115, 5) +
      flower(64, 118, 3) +
      flower(130, 118, 3) +
      move(55, 56, lion, 0.86, 0.95) +
      move(139, 56, lion, -0.86, 0.95) +
      move(
        97,
        86,
        p(abbShield, pine, gold, 1.2) +
          repeat(8, (i) =>
            rot(
              45 * i,
              0,
              0,
              move(
                0,
                0,
                p(rays, gold) + l('M0 -24V-3', blue, 1.3),
                1,
                [0.92, 1.24, 0.98, 0.94, 1, 0.94, 0.98, 1.24][i]
              )
            )
          ) +
          c(0, 0, 7.5, gold) +
          flower(0, 0, 6, 5)
      )
  ) +
  layer(
    'Thunderbird and mural coronet',
    move(
      97,
      33,
      [-1, 1]
        .map((k) =>
          move(
            0,
            0,
            p('M1 15Q14 13 9 1Q23 4 15 19L8 22L1 21Z', gold, black, 1) +
              l('M3 16L12 13L13 5M8 19L15 15', red, 1.7),
            k,
            1
          )
        )
        .join('') +
        p('M-5 20L-3 11L-5 7L1 6L7 9V13L4 12L5 20Z', gold, black, 1) +
        c(1, 9, 0.9, black)
    ) +
      p('M83 54H87V56H91V54H95V56H99V54H103V56H107V54H111L108 65H86Z', red, white, 1) +
      repeat(5, (i) => move(87 + i * 5, 60, i % 2 ? p(star, white) : move(-2, -2, p(leaf, white), 0.04)))
  )
const abbEdge = 'M0 33C0 12 43 0 70 0S140 12 140 33C140 47 125 132 117 153Q111 180 70 180T23 153C15 132 0 47 0 33Z'
add(
  'abbotsford',
  'Abbotsford Police',
  'Abbotsford Police',
  patch,
  94,
  [4, 161, 24, 284, 24, 289, 185, 178, 185],
  [140, 180, abbEdge, white],
  inset(abbEdge, 140, 180, 5, black) +
    arc(70, 89, 68, 111, 21, 'ABBOTSFORD', white, 'cond') +
    move(3, 10, abbArms, 0.75, 0.91) +
    arc(77, 68, 85, 44, 22, 'POLICE', white, 'cond', true),
  'The spoke shield and lions follow the municipal arms. The timeline image is too small to establish scroll text or crest detail.',
  { sources: ['abbotsford'], family: 'Matsqui arms', study: true }
)
const surrey =
  layer(
    'Maple wreath and dogwood',
    c(79, 76, 42, 'none', gold, 1.8) +
      [-1, 1]
        .map((k) =>
          move(
            79,
            76,
            repeat(10, (i) =>
              rot(
                32 + i * 15,
                0,
                0,
                move(-5, -48, p(leaf, '#dab982', brass, 3), 0.1) + l('M0 -45V-41', white, 0.6)
              )
            ),
            k,
            1
          )
        )
        .join('') +
      flower(79, 116, 5)
  ) +
  layer(
    'Motto, eye, checks and town centres',
    move(
      79,
      76,
      c(0, 0, 35, '#295788', gold, 0.9) +
        p('M-22 -17Q0 -27 22 -17V0C22 12 15 20 0 27C-15 20 -22 12 -22 0Z', '#164465', black, 2.2) +
        arc(0, 0, 30, 267, 4.6, 'RESPECT • INTEGRITY • HONOUR', white, 'cond', false, 0.04) +
        p('M-16 -14Q0 -20 16 -14Q0 -8 -16 -14Z', white, black, 0.5) +
        c(0, -14, 3.1, ink) +
        c(0, -14, 2, white) +
        c(0, -14, 1, ink) +
        l('M-19 -17Q-2 -26 19 -17', black, 3) +
        l('M-20 -7H20M-20 4H20', gold, 0.9) +
        repeat(3, (j) =>
          repeat(6, (i) => rectFill(-20 + i * 6.66 + (j % 2) * 3.33, -6.5 + j * 3.33, 3.33, 3.33, white))
        ) +
        repeat(6, (i) => move([0, -10, 10, -5, 5, 0][i], [9, 10, 10, 15, 15, 21][i], p(star, gold), 0.68))
    )
  ) +
  layer(
    'Royal Crown',
    crown(79, 32, 0.97) +
      p('M66 33H92V39Q79 42 66 39Z', '#c8ac82', brass, 1) +
      repeat(7, (i) => c(68 + i * 3.6, 36, 1.1, i % 2 ? black : white)) +
      l('M79 29V6M76 10H82', white, 1.4)
  )
add(
  'surrey',
  'Surrey Police Service',
  'Surrey Police Service',
  patch,
  100,
  [4, 298, 246, 144, 164],
  [
    158,
    180,
    'M0 39Q0 0 79 0Q158 0 158 39C158 49 140 133 127 158Q115 180 79 180Q43 180 31 158C18 133 0 49 0 39Z',
    '#09090c'
  ],
  surrey +
    t(37, 124, 84, 14, 'SURREY', white) +
    t(49, 141, 62, 12, 'POLICE', white) +
    rectFill(61, 157, 36, 16, red) +
    rectFill(70, 157, 18, 16, white) +
    move(72, 158, p(leaf, red), 0.14),
  'The eye, chequers, motto and six stars are interpreted at patch scale. The small crown and leaf wreath are schematic.',
  { scale: 'Ruler on a comparable patch', sources: ['surrey'], study: true }
)
const rocker = 'M0 20C76 -7 164 -7 240 20L221 88H18Z'
const cityTitle = 'M0 21Q43 0 120 0Q197 0 240 21L222 88Q120 86 18 88Z'
for (const city of [true, false]) {
  add(
    city ? 'vpd-city' : 'vpd',
    'Vancouver' + (city ? ' City' : '') + ' Police • shoulder title',
    'Vancouver Police',
    patch,
    city ? 119 : 122,
    city ? [16, 5, 125, 265, 96, -0.7] : [17, 5, 130, 266, 98, 0.25],
    [240, 88, city ? cityTitle : rocker, cream],
    p(city ? 'M8 24Q47 6 120 6Q193 6 232 24L216 82Q120 80 24 82Z' : 'M8 24C77 1 163 1 232 24L216 82H24Z', black) +
      arc(120, 350, 323, city ? 36.5 : 31, 20, city ? 'VANCOUVER CITY' : 'VANCOUVER', white, city ? 'cond' : 'b') +
      t(city ? 72 : 68, 50, city ? 94 : 104, 20, 'POLICE', white, 'b', 0.04),
    'These two black shoulder titles share a curved field. The added CITY changes the spacing and width of the upper line.',
    { family: 'Vancouver Police', sources: ['vpd'], scale: 'Ruler estimate' }
  )
}
add(
  'west-van',
  'West Vancouver Police',
  'West Vancouver Police',
  patch,
  98,
  [12, 8, 123, 258, 113, 0.7],
  [240, 106, 'M0 87C16 35 64 0 120 0S224 35 240 87Q182 80 164 106H76Q58 80 0 87Z', yellow],
  p('M10 80C25 35 67 7 120 7S215 35 230 80Q184 73 160 99H80Q56 73 10 80Z', '#183e87') +
    arc(120, 119, 98, 120, 19, 'WEST VANCOUVER', yellow, 'plain') +
    t(74, 63, 90, 26, 'POLICE', yellow, 'plain', 0.07),
  'The lower scallops and flat central tab are unique to this arch. The framed set has a central gold motif and is kept separate.',
  { sources: ['westvan'], scale: 'Ruler estimate' }
)
add(
  'prince-rupert',
  'City of Prince Rupert • Fire Department',
  'Prince Rupert Fire Department',
  patch,
  103,
  [22, 7, 124, 262, 102, 1.0],
  [240, 94, 'M0 39C74 -13 166 -13 240 39L220 94H20Z', white],
  p('M8 41C78 -6 162 -6 232 41L215 88H25Z', '#254c9c') +
    arc(120, 194, 170, 69, 17, 'CITY OF PRINCE RUPERT', white, 'plain', false, 0.015) +
    t(34, 62, 172, 16, 'FIRE  DEPARTMENT', white, 'plain', 0.04),
  'The taller crown and curved upper text distinguish this field from the Vancouver shoulder titles.',
  { sources: ['rupert'], scale: 'Ruler estimate' }
)
