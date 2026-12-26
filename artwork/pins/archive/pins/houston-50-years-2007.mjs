const [RED, BLUE, GREEN, PALE, DARK, MAROON] = ['#8f1a26', '#152057', '#24563a', '#a7b7ae', '#4b685c', '#7d1420']

/** One of Houston's salmon, nose at x, y, 136 long. Drawn in enamel, or all in metal with `bare`. */
export function salmon(k, x, y, { scale = 1, turn = 0, top = true, bare = false } = {}) {
  const line = bare ? k.struck : k.metal
  const [pale, dark] = bare ? [k.metal, k.metal] : [PALE, DARK]
  const fin = (d) => k.p(d, dark, line, 2.200)
  return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale})">` + [
    top ? fin('M58 -6L73 -18Q80 -14 86 -2Z') : '',
    fin('M26 16Q28 28 35 33Q39 26 37 18Z'), fin('M62 22L74 37Q78 30 77 21Z'), fin('M90 19L104 31Q106 24 106 15Z'),
    k.p('M0 2Q12 -6 30 -8Q52 -9 72 -5Q96 0 114 7Q124 4 136 -5Q133 10 136 27Q124 20 114 16Q90 24 62 25.500Q40 26 28 21Q12 13 0 2Z', pale, line, 2.600),
    k.p('M23 -7Q50 -9 72 -5Q96 0 114 7L118 9Q70 3 26 3.500Q27 -2 23 -7Z', dark, line, 2.200),
    k.l('M18 -5Q26 4 17 14M123 4L134 3M123 12L134 17M66 -14L70 -6M73 -15L78 -4', line, 2), k.c(9, 0.500, 1.700, line),
    k.repeat(7, (i) => k.c(34 + i * 11, -2.500 + i * i * 0.12, 1.250, line)), k.repeat(7, (i) => k.c(32 + i * 11, 8 + i * 0.4, 1.250, line))
  ].join('') + '</g>'
}
const LEFT = 'M2 154L7 141L2 133L7 119L1 108L8 98L4 90L14 76L20 80L31 66L38 79L42 88L46 92L45 98L52 106L50 112L57 120L54 127L61 134L62 141L56 144L56 151L30 149Z'
const RIGHT = 'M242 141L246 133L241 128L247 116L243 110L249 97L244 92L249 81L245 76L248 62L243 58L247 44L243 35L249 22L252 12L262 22L270 31L269 40L276 52L275 62L282 75L281 88L288 100L287 112L293 126L291 142L268 139Z'

export default {
  id: 'houston-50-years-2007',
  title: 'District of Houston, 1957 to 2007',
  place: 'Houston',
  topic: 'north',
  listings: ['298333837465'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 240], mm: 29, sizeFrom: 'ruler', ground: RED,
  when: '2007',
  blurb: 'Three speckled fish run between the spruces for the district’s 50th anniversary.',
  about: ['Houston turned fifty in 2007 and dressed up its town pin for the party.', 'The oval, the trees and the motto ROOM TO GROW all come from the district’s earlier pin. The fish are now in full colour, swimming through deep blue water, and a gold ribbon announces the anniversary underneath.'],
  details: [
    { part: 'Fish', label: 'The fish', words: 'Three of them in green and grey enamel, each with two rows of gold spots.' },
    { part: 'Trees', label: 'The trees', words: 'A tall spruce on the right and a shorter pair on the left break the edge of the oval.' },
    { part: 'Ribbon', label: '50th Anniversary', words: 'Deep red letters on bare gold metal, with the ribbon’s tails folded behind.' },
    { part: 'Lettering', label: 'Room to Grow', words: 'The district’s motto sits between its two dates, 1957 and 2007.' }
  ],
  links: [{ label: 'Houston identity', to: { view: 'gallery', logos: 'collected-municipality-houston' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 154L7 141L2 133L7 119L1 108L8 98L4 90L14 76L20 80L23 63.500A131 103 0 0 1 243 35.600L243 33L249 22L252 11L262 22L270 31L269 40L276 52L275 62L282 75L281 88L288 100L287 112L293 126L291 142L288 146V153L293 153L295 165L291 178L300 187.500L298 189.500L278 191L279 213Q274 224 230 231Q180 240 120 240Q50 238 26 227L25 199L3 201.500L10 187L0 171L16 167V156Z',
  draw(k) {
    const type = { font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.300 }
    const wave = (x, y) => k.l(`M${x} ${y + 4}Q${x + 6} ${y - 2} ${x + 16} ${y + 2}Q${x + 30} ${y + 7} ${x + 42} ${y - 1}`, k.metal, 2.800)
    const tufts = (points) => k.l(points.map(([x, y]) => `M${x - 4} ${y - 2}L${x - 1.500} ${y + 2}L${x} ${y - 1}L${x + 2} ${y + 2}L${x + 4} ${y - 2}`).join(''), k.metal, 1.700)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Ring', k.e(144, 104, 128, 98, RED), k.e(144.500, 106, 98.500, 73, BLUE, k.metal, 3.200)),
      k.layer('Water', wave(80, 59), wave(74, 142), wave(100, 154), wave(150, 157), k.l('M134 143H152', k.metal, 2.200)),
      k.layer('Fish', `<clipPath id="pool">${k.e(144.500, 106, 98.500, 73, '#000000')}</clipPath><g clip-path="url(#pool)">${salmon(k, 134, 66)}</g>`, salmon(k, 54, 87), salmon(k, 92, 116, { top: false })),
      k.layer('Trees', k.p(LEFT, GREEN, k.metal, 3), k.p(RIGHT, GREEN, k.metal, 3), k.l('M20 80L19 88L25 96L21 104L28 112L24 122L31 130L27 140L30 149', k.metal, 2),
        tufts([[33, 80], [38, 96], [12, 100], [42, 112], [14, 118], [38, 128], [48, 138], [14, 136], [40, 143], [255, 28], [262, 40], [253, 54], [266, 60], [257, 76], [272, 80], [259, 96], [276, 98], [254, 114], [270, 116], [282, 122], [260, 130], [276, 134]])),
      k.layer('Ribbon', k.p('M0 171L38 162Q90 206 140 206Q210 206 250 164L288 146L300 187L278 191L280 214Q200 246 120 240Q50 238 26 227L25 199L0 202Z', k.metal),
        k.p('M55 181Q92 208 144 207Q200 206 247 172L262 168Q276 170 270 180Q215 201 146 206Q80 205 26 190Q30 180 48 178Z', k.metal), k.l('M26 198Q90 210 146 208Q215 204 277 190M57 181V198M247 172V191M26 192Q30 180 52 178M262 170Q276 172 270 182M4 172L14 168M292 156L288 160', k.struck, 2),
        k.pathText('50th ANNIVERSARY', { along: 'M51 229Q150 232 253 214', h: 20, fit: true, font: 'arimo-700', fill: MAROON, stroke: MAROON, strokeWidth: 0.6 })),
      k.layer('Lettering', k.arcText('1957 • ROOM TO GROW • 2007', { ...type, cx: 144, cy: 105, r: 105, ry: 78, h: 13, at: -5, span: 112 }), k.arcText('DISTRICT OF HOUSTON', { ...type, cx: 144, cy: 104, r: 122, ry: 92, h: 14, at: 179, inside: true, span: 108 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
