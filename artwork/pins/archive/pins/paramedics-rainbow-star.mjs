const BLACK = '#121214'
const CORE = '#6d1a16'
const [RED, ORANGE, YELLOW, GREEN, BLUE, VIOLET] = ['#ee2015', '#fca90a', '#f3f10c', '#12ab1b', '#10209f', '#7d18a0']

// Half of each outline, from the pin's upright axis: the other half is its mirror.
const both = (half, close = 'Z') => {
  const at = ([dx, y]) => `${150 + dx} ${y}`
  return `M${[...half, ...[...half].reverse().map(([dx, y]) => [-dx, y])].map(at).join('L')}${close}`
}
const twice = (points) => [1, -1].map((side) => `M${points.map(([dx, y]) => `${150 + side * dx} ${y}`).join('L')}`).join('')

const TOP = [[41, 5], [41, 40], [69, 16.500], [128, 69], [99, 98]]
const LOW = [[105, 174], [131, 206], [74, 264], [43, 236.500], [43, 279]]

export default {
  id: 'paramedics-rainbow-star',
  title: 'BC Paramedics’ Rainbow Star',
  place: 'British Columbia',
  topic: 'public',
  listings: ['366893591826'],
  kind: 'enamel', enamel: 'hard', metal: 'silver',
  size: [300, 284], mm: 25, sizeFrom: 'usual', ground: BLACK,
  blurb: 'The paramedics’ six-armed star in all the colours of the rainbow.',
  about: ['The ambulance paramedics of British Columbia took the star they wear every day and filled it with the rainbow, red at the top and violet at the foot.', 'A staff with a snake round it has stood for healing since ancient times. This one is planted on a black maple leaf, and the snake wears soft colours of its own.'],
  details: [
    { part: 'Star', label: 'The rainbow star', words: 'Six stripes cross the star of life from red through to violet, with a second star drawn in silver just inside the edge.' },
    { part: 'Letters', label: 'AP and BC', words: 'White letters on a black bar: AP for ambulance paramedics on one side, BC on the other.' },
    { part: 'Staff', label: 'The staff and the snake', words: 'The snake climbs the staff in white and pink, and lifts a sky blue head at the top.' },
    { part: 'Maple leaf', label: 'The maple leaf', words: 'The upper half of a black maple leaf rises behind the staff, up to the red stripe.' }
  ],
  links: [],
  backing: { pattern: 'smooth', fitting: 'bare-post' }, backSeen: true,
  cut: both([[46, 0], [46, 31], [70, 10], [137, 69], [116, 91], [120, 96.500], [150, 96.500], [150, 177], [118, 177.500], [138, 206], [75, 272], [48, 247], [48, 284]]),
  draw(k) {
    const cut = this.cut
    const line = (d, width = 3.600, colour = k.metal) => k.l(d, colour, width)
    const band = (points, colour) => k.p(both(points), colour)
    const word = { y: 154, h: 34, font: 'archivo-black-400', fill: '#f2f3f5', stroke: k.metal, strokeWidth: 4 }
    const snake = (d, colour, width) => line(d, width + 5.500) + line(d, width, colour)
    return [
      k.layer('Ground', k.p(cut, k.metal)),
      k.layer('Star',
        band([[41, 5], [41, 40], [69, 16.500], [109, 52], [109, 52.100]], RED), band([[109, 52], [128, 69], [116, 81]], ORANGE), band([[116, 81], [99, 98]], YELLOW),
        band([[105, 174], [123, 196]], GREEN), band([[123, 196], [131, 206], [112.500, 224.500]], BLUE), band([[112.500, 224.500], [74, 264], [43, 236.500], [43, 279]], VIOLET),
        line('M41 52H259M34 81H266M27 196H273M37.500 224.500H262.500'),
        line(both([[32.500, 13], [32.500, 58], [70, 26.500], [118, 69], [88, 98]], '')), line(both([[90, 174], [122, 206], [74, 252], [33, 216], [33, 270]], '')),
        line(twice([[0, 13], [32.500, 13]])), line(both([[33, 270]], ''))),
      k.layer('Bar', k.p(k.rect(292, 72, 0, 4, 100.500), BLACK), k.p(k.rect(276, 61, 0, 12, 106), 'none', k.metal, 3.600)),
      k.layer('Maple leaf', k.p(both([[0, 37], [7.500, 49], [13, 54], [21, 51.500], [16.500, 82], [26, 81], [35, 69], [39, 77], [59, 77], [57, 84], [53, 97], [47, 102]]), BLACK, k.metal, 3.800), k.p(k.rect(110, 5, 0, 95, 98.700), BLACK)),
      k.layer('Letters', k.text('AP', { ...word, x: 76, w: 74 }), k.text('BC', { ...word, x: 228, w: 70 })),
      k.layer('Staff',
        snake('M143 230Q139 223 140 219Q143 214 150 212', '#eceef2', 5),
        k.p('M143 272V69Q143 62 150 62Q157 62 157 69V272Z', k.metal), k.p('M146.800 268V69.500Q146.800 65.500 150 65.500Q153.200 65.500 153.200 69.500V268Z', CORE),
        k.p('M178 98Q176 85 157 82.500Q136 81.500 127 91Q119 102 124 114Q129 125 143 134V119Q136 112 136 104.500Q138 95 146 94Q153 93 157.500 99Q164 105.500 172 104.500Q178 103 178 98Z', '#5ccdf0', k.metal, 3.400), k.c(164.500, 93, 3.600, k.metal),
        k.p('M157 125Q172 134 171 148Q169 158 154 164Q143 168 142 174Q143 182 147 190Q132 182 131 169Q132 158 148 152Q158 148 158 142Q158.500 138 157 135Z', '#f5bcb6', k.metal, 3.400),
        k.p('M157 184Q169 190 169 199Q168 210 155 214Q147 216 144 222Q143 226 146 232Q134 224 134 217Q136 209 148 206Q157 203 158 198Q158 195 157 193Z', '#eceef2', k.metal, 3),
        k.p('M157 230Q165 235 163 241Q160 247 148 248.500L130 250.500Q146 245 152 242Q157 239 157 236Z', '#eceef2', k.metal, 2.600))
    ]
  }
}
