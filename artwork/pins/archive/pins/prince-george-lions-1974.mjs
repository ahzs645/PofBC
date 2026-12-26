const [RED, BLACK, GREEN, SKIN, YELLOW, BLUE, WHITE] = ['#a81c1c', '#17140f', '#1f5231', '#e5c0aa', '#efda62', '#34429c', '#f4f0e4']

// The Lions Clubs emblem as the city's clubs wore it, a lion looking each way from a round L.
// Drawn round 0, 0, about 88 wide and 80 tall.
export function lionsEmblem (k, { ground = BLUE, words = true } = {}) {
  const both = (d) => d + k.shift(d, { sx: -1 })
  const small = { cx: 0, cy: 0, font: 'arimo-700', fill: k.struck }
  return [
    k.p('M-19 -35Q0 -45 19 -35Q28 -32 31 -23L34 -14L44 3L36 13Q36 26 21 33Q0 43 -21 33Q-36 26 -36 13L-44 3L-34 -14L-31 -23Q-28 -32 -19 -35Z', k.metal, k.struck, 1.400),
    k.c(0, 0, 22.500, ground, k.struck, 1.600),
    k.p('M-9.500 -15.500H5V-11.500H0.500V10H8.500V3.500H12.500V15.500H-9.500V11.500H-5.500V-11.500H-9.500Z', k.metal),
    k.l(both('M-26 -22Q-31 -14 -27 -8M-33 -10Q-35 -3 -30 0M-40 3L-32 4M-34 9Q-28 8 -27 14M-31 18Q-26 18 -25 23M-37 -4L-32 -5'), k.struck, 1.500),
    words ? k.arcText('LIONS', { ...small, r: 27.500, h: 8.500, span: 74 }) + k.arcText('INTERNATIONAL', { ...small, r: 33.500, h: 6.500, inside: true, span: 96 }) : ''
  ].join('')
}

export default {
  id: 'prince-george-lions-1974',
  title: 'Mr. PG for the Lions, 1974',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['187862680766'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [207, 297], mm: 21, sizeFrom: 'ruler', ground: RED, when: '1974',
  blurb: 'Mr. PG in a red box coat holds the Lions emblem up like a prize.',
  about: ['Lions Clubs around the world make pins to trade, and Prince George’s club had a mascot ready made. In 1974 Mr. PG posed for them with his axe at his side, one foot on a stump and the Lions emblem in his raised hand.', 'He looks younger than usual here, with a yellow hard hat, round eyes and a very wide grin.'],
  details: [
    { part: 'Mr. PG', label: 'Mr. PG', words: 'His body is a real box, with a front, a side and a top, and the P and G are drawn in gold outline.' },
    { part: 'Emblem', label: 'The Lions emblem', words: 'Two lions look out from either side of a blue disc with a gold L.' },
    { part: 'Stump', label: 'Stump and axe', words: 'A green stump and a black axe, the tools of a timber town.' },
    { part: 'Name', label: 'Prince George, B.C., ’74', words: 'A black bar along the foot holds the city and the year.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'stippled', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M0 265H52L36 259Q34 242 41 230L52 231L58 191L47 185Q46 171 56 167L26 137Q21 129 27 123L57 97L64 90Q46 78 41 62Q38 52 45 46Q52 20 74 19Q96 21 112 36L119 22Q124 18 127 13Q136 2 153 0Q172 0 181 10Q186 16 189 24L207 42L195 54Q190 70 170 76L163 76L145 99L120 112L121 166H136Q148 168 149 184L140 226H151L161 244L162 265H188V297H0Z',
  draw(k) {
    const m = k.metal
    const at = (d) => k.shift(d, { x: -6, y: -2 })
    const skin = (d) => k.p(at(d), SKIN, m, 2.600)
    const letter = (word, y) => k.text(word, { x: 100, y, h: 30, w: 16, font: 'archivo-narrow-400', fill: RED, stroke: m, strokeWidth: 6.500 }) + k.text(word, { x: 100, y, h: 30, w: 16, font: 'archivo-narrow-400', fill: RED, stroke: RED, strokeWidth: 1.200 })
    return [
      k.layer('Ground', k.p(this.cut, m), k.p(at('M62 100V170L72 180V262H104L110 246L128 230L143 182H126V104L152 74L124 60L112 88Z'), k.struck), k.l(at('M100 192V250M108 190V246M116 188V238M124 186V230M132 186V224M118 70L128 98M124 66L136 90M130 66L142 84M136 68L146 80M56 135L62 150'), m, 1.800)),
      k.layer('Stump', k.p(at('M107 245L103 266H168V254Q130 258 107 245Z'), GREEN, m, 2.600), k.p(at('M107 246Q112 233 131 232L146 240L168 249V256Q128 260 107 246Z'), BLACK, m, 2.600), k.p(at('M42 238L51 234L62 262L52 263Q42 256 42 238Z'), BLACK, m, 2.600), k.l(at('M70 186L58 262'), m, 8), k.l(at('M70 186L58 262'), BLACK, 3.600)),
      k.layer('Mr. PG',
        skin('M76 188H89L83 264L72 261Z'), skin('M89 188L99 186L87 262H83Z'), skin('M126 170H142Q152 171 154 182H126Z'), skin('M143 183L154 184L145 231L134 238Z'), skin('M131 241L146 229H156L165 246L147 243L141 251Z'),
        skin('M66 98L77 113L42 136L31 133Q30 126 36 122Z'), skin('M32 136L42 136L76 172L66 177Z'), skin('M55 183Q55 171 68 171L76 176L73 186L62 188Z'), skin('M114 96L139 88L154 70L163 76L148 98L125 106Z'), k.l(at('M36 128L70 106M37 137L70 173M121 101L143 93L158 74'), m, 1.600),
        k.p(at('M64 97L87 104L88 190L63 171L64 122L74 113Z'), RED, m, 2.800), k.p(at('M87 104L124 97L125 180L88 190Z'), RED, m, 2.800), k.p(at('M64 96L76 91H112L124 96L87 104Z'), RED, m, 2.800), skin('M88 88H101V97H88Z'), letter('P', 140), letter('G', 175),
        k.p(at('M55 48Q86 34 117 38Q122 60 113 78Q101 92 78 90Q58 80 54 66Q47 62 49 55Q51 50 55 53Z'), SKIN, m, 2.800), k.c(113, 57, 4.500, SKIN, m, 2.400),
        k.p(at('M56 49Q63 22 80 21Q101 23 118 38Q85 35 56 49Z'), YELLOW, m, 2.800),
        k.c(80, 53, 7.500, WHITE, m, 2.200), k.c(101, 52, 6.800, WHITE, m, 2.200), k.e(80, 55, 4, 3.200, BLACK), k.e(101, 54, 3.600, 3, BLACK), k.l(at('M80 46Q85 42 91 45M102 44Q107 41 112 45M74 72L79 69'), m, 2.200),
        k.p(at('M78 71Q95 74 111 69Q107 83 92 83Q82 81 78 71Z'), BLACK, m, 2.400)),
      k.layer('Emblem', k.move(156, 38, lionsEmblem(k), 1.020, 0.960)),
      k.layer('Name', k.p('M3.500 268H184.500V293.500H3.500Z', BLACK, m, 3), k.text('PRINCE GEORGE B.C.-74', { x: 94, y: 288.500, h: 16, w: 170, font: 'archivo-narrow-400', fill: m, stroke: m, strokeWidth: 0.700 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 5))
    ]
  }
}
