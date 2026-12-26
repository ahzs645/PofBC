const ID = 'dawson-creek-station-museum'
const [SIGN, LEAF, ROOF, RED, PINK, CREAM] = ['#17564f', '#1d9654', '#22273e', '#c62f40', '#d98a8e', '#e6e0d2']

export default {
  id: ID,
  title: 'Dawson Creek Station Museum',
  place: 'Dawson Creek',
  topic: 'north',
  listings: ['235923580346'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 178], mm: 24, sizeFrom: 'ruler', ground: SIGN,
  blurb: 'The old red railway station, trees and all, along the top of its own sign.',
  about: ['The Station Museum in Dawson Creek is in the town’s old Northern Alberta Railways station.', 'The long red building runs right across the pin, with its dark roof, its gable and a crowd of small windows. A big tree leans over one end, and the whole scene sits on the museum’s green sign.'],
  details: [
    { part: 'Station', label: 'The station', words: 'Red walls and cream windows, every pane framed in metal.' },
    { part: 'Tree', label: 'The big tree', words: 'Bare metal branches show through the leaves, and the crown makes the pin’s tallest point.' },
    { part: 'Name', label: 'Station Museum', words: 'Rounded old style letters on dark green, like a painted sign.' }
  ],
  links: [
    { label: 'Dawson Creek identity', to: { view: 'gallery', logos: 'collected-municipality-dawson-creek' } },
    { label: 'Tourism Dawson Creek identity', to: { view: 'gallery', logos: 'collected-tourism-dawson-creek' } }
  ],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 84L28 75L45 64L44 54L33 46L34 36L42 28C42.3 25.2 42.7 22.5 45 20C47.7 17.2 52.8 14.1 58 11L70 9L80 0L98 0L105 7L117 11L122 22L130 28L132 38L129 47L146 45L158 58L164 67L207 70L220 59L234 56L241 64L256 60L272 58L280 51L291 56L298 76L300 90L296 93L296 106L300 110L300 166C300.2 169 300.5 172 299 174C297.5 176 294.2 177 291 178L14 178C10 178 6 178 4 176C2 174 2 170 2 166L2 106L17 104L17 92L0 90L0 84Z',
  draw(k) {
    const part = (name, colour) => k.p(k.traced(ID, name), colour, k.metal, 2.200)
    const box = (x, y, w, h, colour) => k.p(k.rect(w, h, 0.8, x, y), colour, k.metal, 1.800)
    /** A window: cream glass crossed by metal bars. */
    const window = (x, w, y = 86.500, h = 19) => box(x, y, w, h, CREAM) + k.l(`M${x + w / 2} ${y}V${y + h}M${x} ${y + h * 0.35}H${x + w}M${x} ${y + h * 0.68}H${x + w}`, ROOF, 1.800)
    const word = (words, x, y, h, w) => k.text(words, { x, y, h, w, turn: -0.9, font: 'young-serif-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.300 })
    return [
      k.layer('Ground', k.p(this.cut, SIGN)),
      k.layer('Tree', part('tree', LEAF), k.l(k.traced(ID, 'branches'), k.metal, 1.900)),
      k.layer('Trees', part('trees', LEAF)),
      k.layer('Station', k.p('M0 85L36 80H124L158 48L164 70H275L300 90V111H232L160 118L136 116L124 120L54 121L20 113L2 111V84Z', k.metal), part('wing', ROOF), part('roof', ROOF), part('gablered', RED), k.p('M133 80V62L143 47L157 62V80Z', PINK, k.metal, 2.200), window(138, 13, 58, 15), k.l('M129 62L143 46L161 66', k.metal, 3), part('gable', ROOF), part('chimney', ROOF), part('rightroof', ROOF),
        part('end', RED), box(55, 107, 68, 11.500, RED), box(125, 86.500, 10.500, 27, RED), window(60, 10), window(73, 20), box(96, 86.500, 10, 19, RED), box(109, 86.500, 13, 19, PINK), k.l('M115.500 87V105M109 93H122M109 99H122', k.metal, 1.600),
        window(139, 8), window(149, 10), box(139, 108.500, 20, 6, RED), window(163, 11), window(177, 12), box(162, 108.500, 32, 5, CREAM), window(192, 9), window(204, 11), window(218, 11), box(207, 108, 22, 5.500, RED), box(233, 86.500, 12, 22, CREAM), box(248, 86.500, 13, 23, PINK), box(265, 86.500, 14, 22, CREAM), box(283, 89, 9, 17, RED), k.l('M4 86L38 82.500L296 88', k.metal, 3)),
      k.layer('Name', word('STATION MUSEUM', 151, 147, 17, 276), word('DAWSON CREEK, B.C.', 151, 167.500, 13, 230)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5.500))
    ]
  }
}
