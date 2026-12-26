import { lionsEmblem } from './prince-george-lions-1974.mjs'

const [CREAM, BLUE, RED] = ['#f5ebd3', '#17205e', '#c5281f']

export default {
  id: 'prince-george-north-nechako-lions',
  title: 'North Nechako Lions',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['145713788117'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 198], mm: 74, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'Stepped bars build a map of British Columbia, with CANADA swinging off the side on rings.',
  about: ['This is a big, clever pin from the Lions Club of North Nechako, on the north side of Prince George. Every word gets its own bar, and the bars are stepped to make the shape of British Columbia.', 'The slanted CANADA bar is a separate piece. Two gold rings hold it, so it swings when you walk.'],
  details: [
    { part: 'Bars', label: 'The bars', words: 'North, Nechako, Lions, Prince George and B.C. step down to the southeast corner, in cream and blue.' },
    { part: 'Canada', label: 'The swinging bar', words: 'It hangs where the coast would be, with a red maple leaf at the top.' },
    { part: 'Dogwood', label: 'The dogwood', words: 'A four petalled white flower sits on the blue where the bars cross.' },
    { part: 'Emblem', label: 'The Lions emblem', words: 'A small round emblem is set on top of the slanted bar.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth', fitting: 'two-clutches' }, backSeen: true, post: { x: 0.12, y: -0.02 },
  cut: 'M76 0H179Q181 0 181 2L179 33H220Q222 33 222 35L219 65H253Q255 65 255 67L252 97H283Q285 97 285 99L283 127H298Q300 127 300 129L298 154Q298 156 296 156L193 153Q196 162 189 170L221 196Q221 198 219 198L186 196Q184 196 183 194L170 176Q155 172 155 158L133 134Q126 138 121 131L113 141Q117 149 110 156L117 164Q117 167 115 167L82 171L13 107L10 108L14 97L0 79Q0 76 3 76H15L22 70L31 76L42 73L46 79Q54 80 55 73Q56 66 62 60Q66 50 76 49L78 33L72 29Q71 27 72 25L74 2Q74 0 76 0Z',
  openings: ['M82 65H143L140 93H106Q104 94 105 96L113 109L110 114Q109 120 103 126L99 135Q94 134 91 137L57 100Q62 95 61 88Q64 80 70 76L76 68Z'],
  draw(k) {
    const m = k.metal
    const bar = (d, fill = CREAM) => k.p(d, fill, m, 3)
    const word = (words, x, y, w, h = 15) => k.text(words, { x, y, h, w, align: 'left', slant: 5, font: 'jost-400', fill: m, stroke: m, strokeWidth: 0.700 })
    const link = (x, y, turn) => k.rot(turn, x, y, k.e(x, y, 16, 7.500, 'none', k.struck, 7) + k.e(x, y, 16, 7.500, 'none', m, 4.400))
    return [
      k.layer('Ground', k.p(this.cut, m), k.p('M80 29H149V32H80ZM172 63H194V66H172ZM141 92H188V95H141ZM214 92H251V95H214ZM212 124H282V127H212ZM160 121H186L184 138L176 140Z', k.struck)),
      k.layer('Bars',
        bar('M76 3H178L175.500 31H152V26H74Z'), bar('M80.500 36H219L215 62H197V58H78.500Z', BLUE), bar('M147 63H170V68H252L249.500 90H144Z'),
        bar('M107 97H189L187.500 118H157L215 194L187 193L160 158Z'), bar('M191 93H212V127L297 130L295 153L186 150Z', BLUE), bar('M214.500 100H282L280 121H212.500Z'),
        word('NORTH', 82, 22, 71), word('NECHAKO', 88, 54.500, 104, 15.500), word('LIONS', 156, 86, 64, 15.500), word('PRINCE', 122, 114.500, 60, 13.500), word('GEORGE', 215, 116, 62, 13.500), word('B.C.', 215, 146.500, 32, 13)),
      k.layer('Dogwood', k.p([[-6, -5], [6, -5], [-6, 6], [6, 6]].map(([x, y]) => k.ellipse(200 + x, 115 + y, 6.400)).join(''), CREAM, m, 2.200), k.c(200, 115.500, 2.400, m)),
      k.layer('Canada', bar('M4 79H46L113 164L83 168L16 103Z'), k.p(k.shift(k.leaf, { scale: 0.390, x: -20, y: 40, turn: -8, about: [50, 50] }), RED, m, 2.400), k.pathText('CANADA', { along: 'M40 112L79 163', h: 14, w: 56, font: 'jost-400', fill: m, stroke: m, strokeWidth: 0.800 })),
      k.layer('Rings', k.c(68, 57, 3.200, k.struck), k.c(51, 90, 3.200, k.struck), k.c(122, 122, 3.200, k.struck), k.c(104, 146, 3.200, k.struck), link(60, 74, -62), link(112.500, 134, -52)),
      k.layer('Emblem', k.move(174, 155, lionsEmblem(k, { words: false, ground: '#3a2c86' }), 0.470)),
      k.layer('Rim', k.p(this.cut, 'none', m, 4), k.p(this.openings[0], 'none', m, 4))
    ]
  }
}
