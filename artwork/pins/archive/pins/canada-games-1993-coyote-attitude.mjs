const WHITE = '#eceef4'
const GREY = '#8f8c8c'
const YELLOW = '#e9bb17'
const BLUE = '#26388f'
const RED = '#b9443f'
const GREEN = '#2c8a4d'
const INK = '#17181c'
const ID = 'canada-games-1993-coyote-attitude'

export default {
  id: ID,
  title: 'We Have Coyote Attitude, Kamloops 1993',
  place: 'Kamloops',
  topic: 'games',
  listings: ['276737594116'], lot: true,
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [246, 300], mm: 25, sizeFrom: 'usual', ground: WHITE, when: '1993',
  blurb: 'Two coyotes in running shoes wave from one speech balloon.',
  about: [
    'A pair of coyotes, the mascots of the 1993 Canada Games in Kamloops, wave with their arms linked and share one very confident line.',
    'Both are dressed to compete, with race numbers that show the year over a small green mountain.'
  ],
  details: [
    { part: 'Speech balloon', label: 'We have coyote attitude', words: 'The balloon is polished metal with blue letters, and its tail points between the two heads.' },
    { part: 'Coyotes', label: 'The coyotes', words: 'One wears a long yellow T-shirt and a blue bow, the other a yellow singlet and blue shorts. Both have blue running shoes.' },
    { part: 'Kamloops 1993', label: 'Kamloops 1993', words: 'The host city and year are in raised metal along the foot.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M3 0H243Q246 0 246 3V297Q246 300 243 300H3Q0 300 0 297V3Q0 0 3 0Z',
  draw(k) {
    const g = k.metal
    const at = (d, fill, width = 2.200) => k.p(d, fill, g, width)
    const t = (name, fill, width = 2.200) => k.p(k.traced(ID, name), fill, g, width)
    const paw = (x, y, turn) => k.p([[-6, -6, 3.200], [-2, -10, 3.200], [3.500, -10, 3.200], [7.500, -5, 3.200]].map(([a, b, r]) => k.shift(k.ellipse(a, b, r, 4), { x, y, turn })).join('') + k.shift(k.ellipse(1, 1, 5.500, 4), { x, y, turn }), '#ffffff', g, 1.200)
    // Muzzle, mouth, nose and eyes, for one facing right; the other is its mirror.
    const face = (x, side) => k.move(x, 101,
      k.p('M-9 -7Q-2 -13 8 -7Q16 -2 24 3Q22 10 12 9Q10 16 0 14Q-9 8 -9 -7Z', '#ffffff', g, 1.600) + k.p('M-4 0Q0 6 8 8Q4 13 -1 11Q-5 6 -4 0Z', RED, g, 1)
      + k.p(k.ellipse(24, 5, 3.600, 3.200), INK) + k.p(k.ellipse(-1, -12, 2.500, 3.400) + k.ellipse(9, -11, 2.500, 3.400), '#ffffff', g, 1) + k.c(0, -11.500, 1.500, INK) + k.c(9.500, -10.500, 1.500, INK), side, 1)
    const bib = (x, y, w, h) => k.p(k.rect(w, h, 0, x, y), '#ffffff', g, 1.800) + k.text('1993', { x: x + w / 2, y: y + 12, h: 7.200, w: w - 5, font: 'arimo-700', fill: INK }) +
      k.p(`M${x + 3} ${y + h - 5}V${y + h - 13}L${x + 6} ${y + h - 10}L${x + w / 2 - 1} ${y + h - 15}L${x + w / 2 + 3} ${y + h - 10}L${x + w - 3} ${y + h - 14}V${y + h - 5}Z`, GREEN)
    const shoe = (x, turn) =>
      at(k.shift('M-9 -10Q-12 0 -13 8Q-10 17 0 17Q11 16 11 7Q10 -2 8 -10Z', { x, y: 245, turn }), '#ffffff', 1.800) + at(k.shift('M-9 -10Q-10 -2 -8 4Q-4 -1 0 5Q5 -1 8 4Q9 -3 8 -10Z', { x, y: 245, turn }), BLUE, 1.400)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Speech balloon', k.p('M20 20H226V58H128L125 86L112 58H20Z', '#9a7c3c'), k.text('WE HAVE COYOTE ATTITUDE', { x: 123, y: 45, h: 13, w: 186, font: 'boogaloo-400', fill: BLUE, stroke: BLUE, strokeWidth: 0.6, slant: 8 })),
      k.layer('Coyotes',
        t('grey', GREY, 3.400), t('yellow', YELLOW), t('blue', BLUE),
        k.p('M20 131L33 133L32 145L25 143ZM216 134L226 131L223 144L216 144Z', INK),
        at('M66 118Q92 142 101 118', 'none', 5), k.l('M66 118Q92 142 101 118', BLUE, 2.800), at('M153 122V140M185 122Q188 132 184 140', 'none', 5), k.l('M153 122V140M185 122Q188 132 184 140', BLUE, 2.800),
        bib(72, 139, 25, 33), bib(161, 139, 18, 28),
        paw(34, 82, -12), paw(218, 82, 12), k.l('M118 164L132 172M118 172L130 180M120 180L128 186', g, 1.600),
        face(86, 1), face(166, -1), k.p('M79 77L86 80L79 84ZM97 77L90 80L97 84Z', BLUE, g, 1), k.c(88, 80.500, 2, BLUE),
        shoe(66, 6), shoe(98, -4), shoe(192, -4), at('M134 232L157 230Q160 242 146 246Q130 256 117 251Q112 242 128 238Z', '#ffffff', 1.800), at('M134 232L157 230Q158 238 148 240Q138 246 126 241Z', BLUE, 1.400),
        [[57, 229], [90, 226], [138, 224], [183, 226]].map(([x, y]) => k.p(k.rect(16, 8, 3, x, y), YELLOW, g, 1.600)).join('')),
      k.layer('Kamloops 1993', k.text('KAMLOOPS 1993', { x: 123, y: 287, h: 18, w: 212, font: 'arimo-700', fill: g, stroke: g, strokeWidth: 0.6 }), k.text('TM', { x: 224, y: 256, h: 6.500, w: 13, font: 'arimo-700', fill: g })),
      k.layer('Rim', k.p(this.cut, 'none', g, 16))
    ]
  }
}
