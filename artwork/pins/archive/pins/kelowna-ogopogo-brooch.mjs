// The body's middle line from the throat to the tail, with half its width at each point.
const SPINE = [[50, 42, 12], [44, 58, 11], [40, 74, 11], [44, 90, 12], [56, 101, 12], [72, 105, 10], [88, 101, 11], [102, 91, 13], [114, 78, 16], [126, 64, 20], [142, 52, 20], [160, 50, 20], [178, 56, 18], [194, 66, 16], [210, 77, 14], [226, 84, 11], [240, 83, 10], [252, 75, 8], [260, 66, 5]]

export default {
  id: 'kelowna-ogopogo-brooch',
  title: 'Ogopogo of Okanagan Lake', place: 'Kelowna', topic: 'towns',
  listings: ['168921716243'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 115], mm: 57, sizeFrom: 'usual', ground: '#c3c8cc',
  blurb: 'The lake monster as a scaly silver brooch, horns, humps and tail fin.',
  about: [
    'Ogopogo is the serpent said to live in Okanagan Lake, and Kelowna has put its portrait on souvenirs for generations.',
    'The whole pin is the creature. It dips and rises like a swell, with scales from neck to tail and the town’s name on its back.'
  ],
  details: [
    { part: 'Head', label: 'The head', words: 'A long horse-like muzzle, a bead for an eye and two round-tipped horns.' },
    { part: 'Scales', label: 'The scales', words: 'Rows of overlapping scales follow every bend of the body.' },
    { part: 'Name', label: 'Kelowna, B.C.', words: 'Raised letters stand on the hump, below a crest of small spines.' },
    { part: 'Tail', label: 'The tail', words: 'It ends in a ribbed fin split in two like a whale’s.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M0.500 48L8 43L20 24Q27 14 36 12L34 10.500A5.500 5.500 0 1 1 39.500 7L41 12Q47 11 52 12.500L51 9.500A5.500 5.500 0 1 1 58 8L56 15C64 18 69 24 69 32C68 40 62 46 58 56C54 66 50 72 52 80C56 90 66 94 76 94C86 93 92 86 100 76C106 66 109 60 112 52L113 43L118 46L120 35L126 39L130 29L135 34L140 26L145 31.500L150 23.500L155 30.500L160 23.500L165 31L170 25.500L174 33L181 28L183 35L190 32L191 40L198 38L198 46L206 43L206 52C212 58 220 68 228 72C238 75 250 72 253 62C256 52 252 40 257 37C262 33 268 36 270 44C274 54 284 58 292 66C298 72 302 80 298 83C290 86 280 76 270 75C262 74 258 82 250 90C240 98 224 96 212 90C198 82 186 74 166 73C150 72 140 82 126 92C110 106 96 115 74 115C50 114 32 104 28 90C25 76 30 64 30 55L12 65Z',
  draw(k) {
    const at = SPINE.slice(1).map((p, i) => ({ d: Math.hypot(p[0] - SPINE[i][0], p[1] - SPINE[i][1]) }))
    const scales = []
    let row = 0
    for (let i = 1; i < SPINE.length; i++) {
      const [a, b] = [SPINE[i - 1], SPINE[i]]
      const n = Math.round(at[i - 1].d / 5.500)
      const [ux, uy] = [(b[0] - a[0]) / at[i - 1].d, (b[1] - a[1]) / at[i - 1].d]
      for (let j = 0; j < n; j++, row++) {
        const u = j / n
        const [x, y, half] = [0, 1, 2].map((m) => a[m] + (b[m] - a[m]) * u)
        for (let v = -half + (row % 2 ? 2 : 5); v <= half - 1.500; v += 6) {
          const [px, py] = [x - uy * v, y + ux * v]
          if (px > 113 && px < 203 && py > 30 && py < 72) continue
          const q = (s, t) => `${(px + ux * s - uy * t).toFixed(1)} ${(py + uy * s + ux * t).toFixed(1)}`
          scales.push(`M${q(-1.500, -2.800)}Q${q(4, 0)} ${q(-1.500, 2.800)}`)
        }
      }
    }
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Scales', k.l(scales.join(''), k.struck, 1.300)),
      k.layer('Head', k.p('M2 48L9 43L21 25Q28 15 38 14H52C62 18 66 24 66 32C62 42 54 46 44 47L30 54L13 63Z', k.metal),
        k.l('M12 56C16 50 22 54 30 50M5 49L10 47M44 47C52 44 58 40 62 34M22 27Q24 23 28 25', k.struck, 2), k.c(33, 28, 3.500, 'none', k.struck, 1.800), k.c(33, 28, 1.200, k.struck)),
      k.layer('Crest', k.l('M114 50C122 40 136 33 158 32.500C176 34 192 42 204 53M120 41L123 44M130 34L133 38M140 30L143 34M150 27L153 32M160 27L163 32M170 29L172 34M180 31L182 37M189 36L190 42M197 42L198 47', k.struck, 1.800)),
      k.layer('Name', k.p('M116 64C116 48 132 37 158 36C182 37 196 46 201 57C194 65 180 61 178 71C166 71 154 70 143 73C141 65 126 68 116 64Z', k.struck),
        k.pathText('KELOWNA', { along: 'M124 59Q152 46 192 51', h: 9.500, w: 63, font: 'nunito-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.6 }),
        k.text('B.C.', { x: 160, y: 67.500, h: 9.500, w: 28, font: 'nunito-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.6 })),
      k.layer('Tail', k.l('M257 66C262 56 258 48 260 40M260 68C268 58 264 50 266 44M263 69C272 62 272 58 274 54M264 71C274 66 280 64 286 66M266 73C278 70 286 74 294 80M266 73C276 72 282 76 288 80', k.struck, 1.700)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 2.600))
    ]
  }
}
