const SKY = '#8fb1e8'
const NAVY = '#1c2036'
const WHITE = '#f3f2f0'

export default {
  id: 'kimberley-blue-clock',
  title: 'Kimberley’s cuckoo clock', place: 'Kimberley', topic: 'towns',
  listings: ['366727610662'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [204, 300], mm: 21, sizeFrom: 'usual', ground: NAVY,
  blurb: 'The giant clock from the Platzl, timbers, balcony and all.',
  about: [
    'Kimberley dressed itself up as a Bavarian town in the 1970s, and a cuckoo clock as tall as a house became the sight to see in its main square.',
    'Here it is in pale blue and navy, with every beam and window frame drawn in gold. Up on the balcony is the door where Happy Hans comes out to yodel.'
  ],
  details: [
    { part: 'Balcony', label: 'Happy Hans’s balcony', words: 'A dark doorway opens behind a gold railing, just under the peak of the roof.' },
    { part: 'Clock', label: 'The clock', words: 'The big round face fills the middle of the wall, with short bars for the hours.' },
    { part: 'Windows', label: 'The windows', words: 'Two shuttered windows sit below, each over a carved sill.' },
    { part: 'Name', label: 'Kimberley, B.C., Canada', words: 'A white signboard in raised gold letters makes the foot of the pin.' }
  ],
  links: [
    { label: 'Kimberley identity', to: { view: 'gallery', logos: 'collected-municipality-kimberley' } },
    { label: 'Flag of the City of Kimberley', to: { view: 'flags', flag: 'cha-925-flag-2' } }
  ],
  backing: { pattern: 'woven', fitting: 'bar-pin', text: [{ lines: ['TAIWAN'], x: 0, y: -0.4, style: 'sunk' }] }, backSeen: true,
  cut: 'M102 0L197 83Q199 86 196 89L177 105V239H201Q204 239 204 242V297Q204 300 201 300H3Q0 300 0 297V242Q0 239 3 239H27V105L8 89Q5 86 7 83Z',
  draw(k) {
    const beam = (d, w = 5) => k.l(d, k.metal, w)
    const bead = (x, y) => k.e(x, y, 3.800, 4.800, 'none', k.metal, 2.500)
    const shutter = (x) => [k.p(k.rect(16, 52, 8, x - 8, 104), NAVY, k.metal, 3.500), [114, 124, 135, 146].map((y) => bead(x, y))]
    const window = (x) => [
      k.p(`M${x - 21} 176Q${x - 10} 178 ${x} 172Q${x + 10} 178 ${x + 21} 176L${x + 19} 184V212H${x - 19}V184Z`, NAVY, k.metal, 3.500),
      k.p(k.rect(25, 27, 1, x - 12.500, 182), k.metal), k.l(`M${x - 8} 193L${x - 2} 186M${x + 2} 186L${x + 8} 193M${x - 8} 203L${x - 2} 198M${x + 2} 198L${x + 8} 203`, k.struck, 2.500),
      k.p(`M${x - 22} 215H${x + 22}L${x + 25} 221L${x + 20} 222L${x + 17} 227L${x + 13} 222Q${x + 6} 220 ${x} 224Q${x - 6} 220 ${x - 13} 222L${x - 17} 227L${x - 20} 222L${x - 25} 221Z`, NAVY, k.metal, 3.500)
    ]
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Wall', k.p('M102 15L170 75V239H34V75Z', SKY, k.metal, 5)),
      k.layer('Timbers', beam('M78 37H126M34 97H170M34 165H170M66 44V97M138 44V165M62 97V165M94 165V239'), beam('M170 72V239M34 72V239', 6), k.c(102, 26, 4, 'none', k.metal, 3)),
      k.layer('Balcony', k.p(k.rect(40, 56, 0, 82, 40), NAVY, k.metal, 4),
        k.c(102, 51, 3.500, k.metal), k.p('M96 64Q96 56 102 56T108 64Z', k.metal), k.l('M87 47Q93 53 87 62M117 47Q111 53 117 62', k.metal, 2.800),
        beam('M52 73H150M52 86H150', 4), beam('M54 70V97M92 68V97M107 68V97M121 68V97M148 67V97', 4.500)),
      k.layer('Clock', k.c(98, 130, 31, NAVY, k.metal, 4),
        k.repeat(12, (i) => i % 6 ? k.l(`M${98 + 21 * Math.sin(i * Math.PI / 6)} ${130 - 21 * Math.cos(i * Math.PI / 6)}L${98 + 25.500 * Math.sin(i * Math.PI / 6)} ${130 - 25.500 * Math.cos(i * Math.PI / 6)}`, k.metal, 3.500) : ''),
        k.p(k.rect(8, 6, 1, 94, 151), k.metal), k.p(k.rect(8, 6, 1, 94, 103), k.metal),
        k.l('M98 109V139M66 134Q98 150 129 128', k.metal, 3.200), k.l('M93 131Q82 134 82 126Q83 120 90 123M103 131Q114 134 114 126Q113 120 106 123', k.metal, 2.600)),
      k.layer('Windows', shutter(48), shutter(154), window(63), window(133)),
      k.layer('Name', k.p('M3 240H201V297H3Z', WHITE, k.metal, 6),
        k.text('KIMBERLEY-B.C.', { x: 100, y: 268, h: 19, w: 176, font: 'nunito-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.9 }),
        k.text('CANADA', { x: 98, y: 291, h: 17.500, w: 100, font: 'nunito-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.9 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
