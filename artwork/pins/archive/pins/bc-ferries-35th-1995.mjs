const DARK = '#2a2723'

export default {
  id: 'bc-ferries-35th-1995',
  title: 'BC Ferries, 35 years', place: 'British Columbia',
  topic: 'transit', when: '1995',
  listings: ['137382110718'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [300, 222], mm: 24, sizeFrom: 'usual', ground: DARK,
  blurb: 'A great brass 35 with a ribbon threaded through it, from 1960 to 1995.',
  about: [
    'For its thirty-fifth birthday BC Ferries chose the look of an old medal, all aged brass with darkness in the hollows.',
    'A ribbon marked 1960 comes in from the left, slips behind the tall curling figures and flies out on the right as 1995.'
  ],
  details: [
    { part: 'Figures', label: 'The 35', words: 'The two figures stand at different heights and overlap like links of a chain.' },
    { part: 'Ribbon', label: '1960 to 1995', words: 'The years sit at either end of a ribbon that breaks out of the circle.' },
    { part: 'Name', label: 'BC FERRIES', words: 'Widely spaced raised capitals follow the curve over the top.' }
  ],
  links: [{ label: 'BC Ferries identity', to: { view: 'gallery', logos: 'bc-ferries' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M42 75A111 111 0 0 1 256.800 95L262 92L268 84Q273 80 279 86L297 116Q301 123 298 129Q284 152 246.100 161A111 111 0 0 1 37.850 131Q22 130 16 138Q12 142 5 139Q0 136 0 130V92Q1 84 10 80Q24 76 42 75Z',
  draw(k) {
    const three = 'M87 72Q95 53 114 53Q138 54 138 74Q137 87 129 93Q144 100 144 118Q142 153 111 155Q84 155 72 138L76 135Q92 148 110 147Q126 143 126 122Q125 107 108 106L101 108L98 104L112 92Q122 88 122 76Q121 62 108 62Q96 63 90 73Z'
    const five = 'M157 72L194 75Q201 74 203 69L206 71L202 90L162 92L158 112.500Q166 112 180 113Q204 116 206 142Q204 176 165 178Q140 178 122 154L126 151Q140 166 160 166Q182 164 183 146Q182 128 162 128L146 130L151 100Z'
    const year = { font: 'oswald-400', fill: DARK, stroke: DARK, strokeWidth: 1 }
    const grain = k.repeat(5, (j) => k.repeat(24, (i) => {
      const [x, y] = [68 + i * 7 + (j % 2) * 3.500, 180 + j * 6]
      return Math.hypot(x - 147, y - 111) < 98 ? k.c(x, y, 1.2, k.metal) : ''
    }))
    return [
      k.layer('Ground', k.p(this.cut, DARK)),
      k.layer('Rim', k.c(147, 111, 106.500, 'none', k.metal, 9), grain),
      k.layer('Circle', k.c(145, 110, 66, 'none', k.metal, 3)),
      k.layer('Name', k.arcText('BC FERRIES', { cx: 147, cy: 111, r: 77, h: 17.500, at: 15, span: 136, track: 0.5, font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 0.8 })),
      k.layer('Ribbon',
        k.p('M2 90Q6 82 20 80Q46 77 72 82Q95 85 125 100V141L108 138Q80 124 52 122Q27 123 16 137Q10 141 4 136Q2 134 2 130Z', k.metal, DARK, 2), k.l('M10 84V135', k.struck, 2),
        k.p('M200 128Q234 119 255 104L269 86Q275 82 280 88L296 117Q299 123 296 129Q276 154 240 162L190 170L200 150Z', k.metal, DARK, 2),
        k.text('1960', { x: 55, y: 118, h: 29, w: 66, turn: 2, ...year }), k.text('1995', { x: 254, y: 147, h: 29, w: 66, turn: -27, ...year })),
      k.layer('Figures', k.p(three, DARK, DARK, 5), k.p(three, k.metal), k.p(five, DARK, DARK, 5), k.p(five, k.metal))
    ]
  }
}
