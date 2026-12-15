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
  disc,
  inset,
  leaf,
  flag,
  lottery,
  ferries,
  g,
  ink,
  gold,
  white,
  navy,
  red,
  yellow
} from './drawing.mjs'
const brass = '#a47830',
  patch = 'Patch',
  pin = 'Enamel',
  plastic = 'Plastic',
  milk = '#fffae7'
// The larger listing photograph resolves three overlapping thunderbirds.
const anniversaryBird = (x, y, k) =>
  move(
    x,
    y,
    [-1, 1]
      .map((direction) =>
        move(
          0,
          0,
          p('M5 19Q15 12 11 0C30 2 36 21 28 41L10 37Z', '#394630', gold, 2) +
            l('M15 3Q25 13 20 36M14 13L22 8M15 19L27 16M16 27L30 26M15 32L30 34', gold, 1.5),
          direction,
          1
        )
      )
      .join('') +
      p('M-9 16L-4 10L-5 6H-11L-6 3H4L7 6L6 11L11 15L14 28L9 37L-8 37L-14 28Z', gold) +
      p('M-6 6L-2 5V7H-6Z', '#394630') +
      l('M-5 36Q-22 49 -6 49M4 36Q20 49 5 49M-4 36V52M3 36V52', gold, 2.6) +
      p('M-9 23H9L7 30H-7ZM-8 36H8L5 40H-5Z', '#394630') +
      l('M0 25V30', gold, 1.5),
    k
  )
add(
  'centennial',
  'Matsqui Centennial',
  'District of Matsqui',
  patch,
  95,
  [8, 27, 269, 102, 74, -1],
  [210, 148, rect(210, 148, 23), '#293026'],
  p(rect(190, 128, 15, 10, 10), '#d3933a') +
    p(rect(149, 73, 1, 30, 39), '#394630') +
    t(29, 14, 146, 23, 'MATSQUI', '#791e28', 'slab', -0.04) +
    t(24, 113, 161, 20, 'CENTENNIAL', '#791e28', 'slab', -0.05) +
    anniversaryBird(65, 45, 0.96) +
    anniversaryBird(141, 45, 0.96) +
    anniversaryBird(103, 45, 1.04) +
    t(31, 97, 27, 11, '1892', gold, 'serif') +
    t(148, 97, 27, 11, '1992', gold, 'serif'),
  'Three overlapping birds fill the rectangular green panel. The larger seller photograph resolves the gold corner dates 1892 and 1992.',
  { family: 'Matsqui arms', study: true, sources: ['p0', 'p1'], era: '1892–1992' }
)
add(
  'courtenay',
  'Courtenay Fire Dept.',
  'Courtenay Fire Department',
  patch,
  99,
  [8, 145, 273, 100, 51],
  [200, 100, rect(200, 100, 24), navy],
  p(rect(189, 89, 19, 5.5, 5.5), '#f2dfb3') +
    t(44, 9, 110, 14, 'COURTENAY', navy) +
    t(42, 78, 114, 14, 'FIRE    DEPT.', navy) +
    layer(
      'Tools',
      l(
        'M69 74L112 29M106 30L111 27L115 32L112 37M112 70L77 31L72 34L69 31L75 24L82 30L79 33L116 69L111 76L107 72Z',
        red,
        1.35
      )
    ) +
    layer(
      'Helmet',
      p('M75 51C76 32 98 30 101 53Q111 57 114 65C100 65 84 54 69 54Q69 51 75 51Z', '#f2dfb3', red, 1.8) +
        l('M75 51Q94 52 101 56L101 53M82 51V41L87 39L92 42L93 53M80 37L78 51M97 53V44', red, 1.25)
    ),
  'The listing photograph resolves a red line drawing of a helmet and crossed tools on cream, inside narrow blue edging.',
  { study: true, sources: ['p13'], scale: 'Ruler estimate' }
)
const crestInk = '#261e3d',
  tan = '#b39578'
add(
  'school-34',
  'School District 34',
  'Abbotsford School District',
  patch,
  76,
  [9, 26, 149, 224, 220, 1],
  [200, 200, disc, tan],
  c(100, 100, 93, '#bba58f') +
    layer(
      'Open book',
      p('M48 155L50 141L55 89V73L67 62L86 66H114L135 61L146 73V90L150 155L99 170Z', crestInk) +
        [-1, 1]
          .map((k) =>
            move(
              100,
              0,
              repeat(5, (i) => l(`M${35 + i * 2.4} ${62 + i * 2.1}v18`, tan, 1.1)) +
                l(
                  'M33 89V65L13 69M4 151L34 143L6 141ZM-1 151L1 141M37 147L38 141M40 146L41 141M43 145L44 141',
                  tan,
                  1.2
                ),
              k,
              1
            )
          )
          .join('')
    ) +
    layer(
      'Torch',
      p('M82 50H118L116 65H84Z', crestInk) +
        l('M83 53H117', tan, 1.2) +
        p(
          'M98 49C72 54 78 30 99 23C90 32 90 43 98 49ZM99 49C117 34 88 23 101 9C97 21 120 23 120 36Q120 50 99 49Z',
          '#eec38a'
        )
    ) +
    layer(
      'Schoolhouse',
      p('M99 53L153 94L156 133Q157 141 150 141H49Q42 141 43 134L47 93Z', crestInk) +
        p('M99 65L142 98L144 127H55L57 97Z', tan) +
        l('M99 57L149 95L152 133Q152 137 147 137H50Q47 137 47 133L51 95ZM53 130H145', tan, 1.6)
    ) +
    layer(
      '34',
      p(
        'M69 83L101 81V90L88 98Q93 97 98 100L114 69L119 73L105 100H120V86H128V100H134V108H128V132H121V108H106C114 131 88 136 63 128L66 120C88 128 107 121 97 109C93 104 80 105 71 106V99L89 90H69Z',
        '#b71b3c'
      )
    ) +
    arc(99, 65, 95, 55, 10, 'ABBOTSFORD', milk, 'n', true, 0.02),
  'The joined red 3 and 4 share a crossbar. The torch, schoolhouse, book and curved ribbon are separate drawn parts.',
  { sources: ['p14'], scale: 'Approximate from ruler thumbnail' }
)
// Vertical sides on the moulded pins. Counter the lean of the flag master
// locally so the folds stand above the two steps in the plastic.
const plate =
  'M0 21Q0 15 6 13L46 1Q54 -1 54 7V14L98 1Q106 -1 106 7V14L151 1Q160 -1 160 8V208Q160 218 150 218H10Q0 218 0 208Z'
function uprightFlag(x, y, w, h, colors) {
  return move(x, y, g('matrix(1 0 .13 1 -14 0)', flag(0, 0, 156, 108, colors)), w / 142, h / 108)
}
const caption = (x, y, w, h) =>
  move(
    x,
    y,
    g(
      'skewX(3)',
      t(0, 0, 83, 30, 'British', navy, 'b', -0.024) + t(6, 44, 135, 30, 'Columbia', navy, 'b', -0.024)
    ),
    w / 145,
    h / 74
  )
const related = {
  family: 'Waving flag',
  sources: ['a0', 'a1'],
  link: '?view=gallery&logos=bc-parks&mark=bc-parks'
}
for (const abbr of [true, false]) {
  const primary = abbr ? [10, 149, 172, 204, 165, 209, 242, 152, 252] : [20, 83, 107, 207, 107, 190, 267, 70, 281]
  add(
    abbr ? 'bc-initials' : 'bc-full',
    abbr ? 'BC • initials' : 'British Columbia • full name',
    'Province of British Columbia',
    plastic,
    16,
    primary,
    [160, 218, plate, milk],
    abbr
      ? uprightFlag(21, 32, 117, 91, ['#141e65', '#bf1926', '#ffb71b']) +
          rot(-1, 84, 158, t(21, 128, 58, 72, 'B', navy) + t(80, 124, 68, 75, 'C', navy))
      : uprightFlag(7, 25, 146, 111, ['#141e65', '#cf182c', '#ffb71b']) + caption(5, 144, 141, 72),
    abbr
      ? 'A smaller flag leaves space for a single line of initials. The country stamp is visible on the back.'
      : 'The two-line name sits low on the main example. A second photograph shows more room below Columbia. Its moulded mark resembles the clearer stamp on the initials pin.',
    {
      ...related,
      back: abbr ? [11, 59, 86, 163, 222] : [21, 86, 133, 119, 131],
      maker: abbr
        ? 'MADE IN BC CANADA · moulded on back. Firm unknown.'
        : 'Probable B.C. origin · faint stamp. Firm unknown.',
      also: abbr ? [] : [[19, 108, 148, 181, 148, 171, 236, 103, 243]],
      scale: abbr ? 'Approximate from grid' : 'Estimated from related mould'
    }
  )
}
add(
  'bc-high',
  'British Columbia • high print',
  'Province of British Columbia',
  plastic,
  16,
  [23, 56, 99, 257, 106, 231, 362, 32, 385],
  [160, 218, plate, milk],
  uprightFlag(5, 4, 144, 110, ['#25205c', '#dc1f27', '#ffdc01']) + caption(5, 115, 144, 76),
  'A second full-name setting. The flag approaches the stepped upper edge and the caption finishes higher. This could be print registration rather than a different mould.',
  { ...related, back: [23, 64, 409, 54, 52], scale: 'Illustrative width' }
)
const stadium = layer(
  'Stadium',
  p('M3 82Q10 66 23 65Q100 45 177 65Q193 67 197 82L195 87L200 100V106H0V100L5 87Z', '#524636', brass, 1.4) +
    p('M9 82Q15 67 30 67Q100 52 170 67Q186 68 192 82Z', '#e4edf4') +
    l('M17 72Q99 56 184 72M29 67Q100 54 171 67', brass, 1.3) +
    [-1, 1]
      .map((k) =>
        move(
          100,
          0,
          repeat(8, (i) =>
            l(`M${1 + i * 10} ${68 + i * 0.32} Q${15 + i * 10} 70 ${22 + i * 9.5} 82`, '#4e4437', 2.1)
          ) +
            p(
              'M0 89H20V98H0ZM25 89H35V103H25ZM39 89H60L65 101H39ZM63 89H70L77 99H68ZM73 89H80L87 99H80ZM83 89H89L97 99H90Z',
              '#e4edf4'
            ) +
            l('M12 90V98M30 95V103M50 93V102M0 84H96M0 105H98', brass, 1.7),
          k,
          1
        )
      )
      .join('')
)
function ceremonyTitle(opening, col) {
  const s = (opening ? 'OPENING' : 'CLOSING') + ' CEREMONIES'
  return layer(
    s,
    [...s]
      .map((ch, i) => {
        if (ch === ' ') return ''
        const x = 14 + i * 10.2 + (i < 7 ? -1 : 1)
        const y = [15, 20, 14, 19, 14, 18, 13, 0, 15, 19, 14, 18, 13, 18, 14, 19, 12, 16][i]
        return rot(
          [-13, 11, -6, -4, -17, 8][i % 6],
          x,
          y + 5,
          t(x - 3.4, y, ch === 'I' ? 2.6 : 6.8, 9.5, ch, col, 'cond')
        )
      })
      .join('')
  )
}
for (const opening of [true, false]) {
  const main = opening ? navy : '#dab34d',
    letter = opening ? milk : '#79542c'
  add(
    opening ? 'games-opening' : 'games-closing',
    (opening ? 'Opening' : 'Closing') + ' Ceremonies',
    'World Police & Fire Games',
    pin,
    27,
    opening ? [14, 141, 156, 102, 67, 1] : [14, 17, 153, 103, 67, -2],
    [200, 132, rect(200, 132, 7), gold],
    p(rect(195, 127, 5, 2.5, 2.5), main) +
      stadium +
      ceremonyTitle(opening, letter) +
      t(8, 113, 184, 10, '1989 WORLD POLICE & FIRE GAMES', letter, 'cond'),
    'Shared domed stadium, probably BC Place. The two inscriptions and field colours change. Tiny base lettering is reconstructed from the pair.',
    {
      family: '1989 ceremonies',
      back: opening ? [15, 149, 154, 96, 70] : [15, 30, 161, 97, 65],
      maker: 'The last line appears to read MADE IN TAIWAN. The company name is unresolved.',
      era: 'Vancouver 1989',
      sources: ['p15', 'p26']
    }
  )
}
const ship =
  'M0 101Q1 91 10 91H18Q24 91 22 85L4 54Q2 50 7 50L39 52V44L45 39L46 33L63 28L90 27L94 23H99V14H96V11H101V4Q101 0 106 1V24L122 26L126 15L132 13L144 15V33L153 34L156 39H164V36H171V39H176L178 46L185 48L187 55L193 58L195 94Q195 97 202 97H211Q216 97 216 103V137H0Z'
const sea = '#0b1a44'
const dogwood = ferries
  .replace('fill="' + gold + '"', 'fill="' + sea + '" stroke="' + gold + '" stroke-width="8"')
  .replace('fill="' + navy + '"', 'fill="' + white + '" stroke="' + brass + '" stroke-width="9"')
  .replace('fill-rule="evenodd"', 'fill-rule="evenodd" stroke="' + sea + '" stroke-width="9"')
add(
  'ferries',
  'BC Ferries • passenger ship',
  'BC Ferries',
  pin,
  29,
  [18, 32, 186, 216, 136],
  [216, 137, ship, gold],
  layer(
    'Plinth',
    p(
      'M2 102Q2 93 11 93H20C30 93 29 76 49 85Q61 92 73 87Q80 83 89 87Q111 95 122 90Q128 88 140 91L184 90L192 89V95Q192 100 202 100H213V134H2Z',
      sea
    )
  ) +
    layer(
      'Hull',
      p('M7 53L92 57L98 51L187 60L192 66V81L94 78L37 73L20 76Z', white, brass, 1.4) +
        l('M19 70Q31 56 51 58L96 63L149 68L192 69M19 72Q29 62 41 62L110 67M21 75L120 81H189', ink, 1.8) +
        p(
          'M23 78L98 82L172 85C150 89 136 84 123 88C109 92 91 83 81 83Q68 91 50 82Q34 76 26 85Z',
          '#374353',
          brass
        ) +
        rectInk(48, 67, 8, 5)
    ) +
    layer(
      'Bridge',
      p(
        'M42 52L44 42H48V35L64 30H92L99 26L124 28L126 17L141 16L143 33L164 41H175V47L184 50L186 58L99 49L95 53Z',
        white,
        brass,
        1.2
      ) +
        p('M125 22L142 24V29L124 27Z', '#6c9ece') +
        l(
          'M103 4V27M98 13H105M49 35H93L164 43M45 41H93L165 49M96 30L170 42M70 42V52M89 30L98 43V52M164 40V54M169 37V55M175 42V56',
          brass,
          1.7
        ) +
        repeat(10, (i) => c(51 + i * 4, 38, 0.95, brass)) +
        repeat(10, (i) => c(49 + i * 4, 48, 1.2, brass)) +
        repeat(15, (i) => e(104 + i * 4, 45 + 0.49 * i, 1.1, 1.45, brass)) +
        repeat(19, (i) => e(104 + i * 4.6, 52 + 0.45 * i, 1, 1.8, ink)) +
        repeat(20, (i) => e(95 + i * 4.9, 60 + 0.29 * i, 1, 1.25, ink))
    ) +
    move(5, 103, dogwood.split('<g transform="translate(236')[0], 0.155, 0.14) +
    move(4, 99, dogwood.slice(dogwood.indexOf('<g transform="translate(236')), 0.195, 0.24),
  'The ship is newly constructed from decks, funnel, portholes and hull lines. The geometric dogwood flag and legacy wordmark use the existing Ferries drawing, recoloured and fitted to the plinth.',
  {
    sources: ['a4', 'a2'],
    link: '?view=gallery&logos=bc-ferries&mark=bcf-dogwood-lockup',
    family: 'Dogwood',
    test: 'Ferries'
  }
)
function rectInk(x, y, w, h) {
  return p(rect(w, h, 1, x, y), ink)
}
function figure(col) {
  return (
    c(28, -31, 3.65, col) +
    p('M0 0Q2 -20 15 -35L13 -26Q21 -31 24 -33C18 -26 8 -22 0 0ZM1 1Q7 -17 31 -26L23 -17L34 -18Q11 -10 1 1Z', col)
  )
}
const spirit = move(
  100,
  60,
  figure('#188336') +
    move(0, 0, figure(red), -1, 1) +
    move(1, 1, figure('#174490'), 1, -0.63) +
    move(-1, 1, figure('#ecac18'), -1, -0.63),
  1.08,
  1.28
)
add(
  'spirit',
  'Spirit of BC',
  '2010 Legacies Now',
  pin,
  21,
  [24, 38, 142, 223, 138, 238, 280, 52, 297],
  [200, 161, rect(200, 161, 3), ink],
  inset(rect(200, 161, 3), 200, 161, 4, white) +
    spirit +
    t(27, 110, 70, 32, 'Spirit', navy, 'book', -0.04) +
    t(101, 108, 27, 34, 'of', navy, 'italic', -0.05) +
    t(134, 111, 39, 24, 'BC', navy, 'book', -0.04),
  'The four differently coloured figures have been redrawn as paired brush forms. This stacked setting leaves out the program tagline.',
  { sources: ['a10', 'a11', 'a12'], scale: 'Ruler estimate' }
)
const bclc = 'British Columbia Lottery Corporation'
function company(x, y, w, h, col) {
  return move(
    x,
    y,
    ['British', 'Columbia', 'Lottery', 'Corporation']
      .map((s, i) =>
        move(0, 17 * i, g('skewX(-11)', t(2.5, 0, [55, 79, 60, 98][i], i < 2 ? 14 : 16, s, col, 'n', -0.024)))
      )
      .join(''),
    w / 100,
    h / 68
  )
}
const lotto =
  'M0 48Q36 23 50 22Q57 20 62 25L65 19L68 20L72 11L76 14L82 5L85 10L93 0L97 6L105 1L109 6L116 1L119 9L124 8L125 14L128 14L130 20Q163 2 173 5Q176 5 176 11V235Q176 246 165 246H11Q0 246 0 235Z'
add(
  'lottery',
  'Lottery Corporation • full name',
  bclc,
  pin,
  16,
  [25, 63, 187, 171, 181, 189, 347, 76, 352],
  [176, 246, lotto, gold],
  inset(lotto, 176, 246, 3, white) + lottery(1, 4, 174, 113) + company(15, 122, 151, 110, '#b39459'),
  'The BCLC symbol has red outer panels and a central sun. Its folded bands differ from the provincial flag. The four-line wording replaces the horizontal lockup.',
  {
    sources: ['a5', 'a6'],
    scale: 'Assumed inch grid on a comparable pin',
    family: 'Lottery Corporation',
    link: '?view=gallery&logos=bclc&mark=bclc-legacy',
    test: 'flag'
  }
)
const games =
  'M0 43Q23 24 42 21L44 17L52 17L54 9L63 11L68 1L75 4L82 0L87 5L95 2L98 9L104 9L107 15Q128 3 148 3H196Q200 3 200 7V153Q200 157 196 157H4Q0 157 0 153Z'
const ensign = layer(
  'Falkland Islands • white disc',
  p(rect(87, 60, 0, 100, 79), navy, gold) +
    move(
      101,
      80,
      p('M0 0H6L43 25V30H37L0 5ZM43 0H37L0 25V30H6L43 5Z', white) +
        p('M0 0L43 28V30L0 2ZM43 0V2L0 30V28Z', '#9d2426') +
        p('M17 0H26V11H43V19H26V30H17V19H0V11H17Z', white) +
        p('M19 0H24V13H43V17H24V30H19V17H0V13H19Z', '#9d2426')
    ) +
    c(166, 114, 14.5, milk) +
    p('M157 104H175V116Q175 121 166 125Q157 121 157 116Z', navy, gold, 1) +
    p(
      'M161 109L159 106H162L164 107H170Q173 107 171 110H162ZM159 117H173L170 120H163ZM163 116L166 110L167 116ZM168 111L171 116H168Z',
      milk
    ) +
    l('M157 122Q166 130 175 122M159 111H173', brass, 1.2)
)
add(
  'falklands',
  'XV Commonwealth Games • Falkland Islands',
  bclc,
  pin,
  27,
  [45, 39, 128, 236, 125, 234, 281, 50, 279],
  [200, 157, games, '#ddc379'],
  lottery(3, 5, 126, 91) +
    company(134, 16, 60, 39, navy) +
    ensign +
    layer(
      'Victoria 1994',
      p(
        'M18 129Q22 104 42 82L44 84Q26 102 18 129ZM21 128Q26 104 45 86L48 89Q29 106 21 128ZM9 102H13L20 114L19 118ZM16 102H19L22 109L21 112ZM27 115L29 128H26Z',
        '#62442c'
      )
    ) +
    t(8, 134, 52, 6, 'SPONSOR of', ink) +
    t(8, 144, 79, 7, 'XV Commonwealth Games', ink, 'cond') +
    t(100, 144, 57, 7, 'Falkland Islands', ink, 'n'),
  'The Victoria 1994 pin shows the earlier Falkland Islands ensign with its white disc. The small sheep, ship and Games emblem are simplified.',
  {
    family: 'Lottery Corporation',
    era: 'Victoria 1994',
    sources: ['a5', 'a7', 'a8'],
    link: '?view=gallery&logos=bclc&mark=bclc-legacy',
    test: 'flag'
  }
)
const food =
  'M0 68Q0 62 6 62H16L20 26Q25 18 42 12Q56 4 80 3L87 9Q107 -3 122 2L129 8L152 4Q161 3 160 13L152 62H164Q170 62 170 68V248Q170 253 165 253H5Q0 253 0 248Z'
// Two lower red panels in the flag master appear navy on both enamel examples.
function foodEmblem() {
  const master = flag(15, 5, 142, 96, [ink, red, yellow], gold)
  let band = 0
  return master.replaceAll('fill="' + red + '"', (original) => (++band <= 2 ? 'fill="' + ink + '"' : original))
}
add(
  'food',
  'Food Product of British Columbia',
  'British Columbia • food promotion',
  pin,
  16,
  [29, 31, 94, 190, 89, 200, 339, 39, 345],
  [170, 253, food, gold],
  inset(food, 170, 253, 3, milk) +
    l('M20 68H5V248H165V68H150', '#ae3e1c', 2.5) +
    foodEmblem() +
    rot(-7, 80, 105, t(19, 98, 124, 19, 'Food Product of', ink, 'slab', -0.05)) +
    t(31, 126, 110, 30, 'British', ink, 'slab', -0.015) +
    t(10, 160, 149, 29, 'Columbia', ink, 'slab', -0.015) +
    layer(
      'Three red dots',
      e(73.2, 129.6, 3.55, 4.3, '#bd451f') +
        e(98.6, 129.6, 3.55, 4.3, '#bd451f') +
        e(135.2, 163.6, 3.55, 4.3, '#bd451f')
    ) +
    move(70, 194, p(leaf, '#c92b0c'), 0.29, 0.24) +
    t(35, 224, 99, 16, 'CANADA', ink, 'heavy', 0.055),
  'Two listings repeat the same external frame, maple leaf, wording and flag. Their measurements support a single reconstruction. The enamel has dark side bands and red dots above each lowercase i.',
  {
    ...related,
    also: [[26, 74, 91, 218, 97, 219, 323, 72, 318]],
    sources: ['a0', 'a16'],
    scale: 'Ruler estimate'
  }
)
