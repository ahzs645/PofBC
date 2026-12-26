const GOLD = '#c39a45'
const BLACK = '#1d1712'

export default {
  id: 'kamloops-heart-of-the-west-hat',
  title: 'Kamloops, Heart of the West', place: 'Kamloops', topic: 'towns',
  listings: ['115213462582'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 204], mm: 16, sizeFrom: 'ruler', ground: GOLD,
  blurb: 'A cowboy hat that says OK, with a heart for the O.',
  about: [
    'Kamloops is ranching country, and this small gold pin wears the hat to match.',
    'Look at the crown. The O of OK is a heart, and the crease above it makes a smile the wrong way up. The city used the same little sign on its mayor’s pin.'
  ],
  details: [
    { part: 'OK', label: 'A heart for an O', words: 'The mark works as a word, as a cattle brand and as a fond note about the town.' },
    { part: 'Band', label: 'Kamloops, B.C.', words: 'The name goes round the hat as its band.' },
    { part: 'Brim', label: 'Heart of the West', words: 'The slogan follows the curl of the brim from one side to the other.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M3 150C-2 120 0 96 14 84C24 76 40 78 48 86C55 93 57 104 62 105C68 106 72 98 74 84C78 62 86 54 94 40C100 28 96 22 104 12C112 0 126 -2 136 5C146 12 152 14 158 12C168 6 176 -1 188 1C200 4 204 14 207 26C210 44 220 48 226 66C231 82 230 100 236 107C244 112 250 103 258 96C272 84 290 88 296 108C302 130 300 160 286 178C272 198 256 204 236 204C180 203 100 198 62 194C36 190 10 180 3 150Z',
  draw(k) {
    const font = 'arimo-400'
    const ink = { font, fill: BLACK, stroke: BLACK, strokeWidth: 1.2 }
    return [
      k.layer('Ground', k.p(this.cut, GOLD)),
      k.layer('Outline', k.p(this.cut, 'none', BLACK, 14), k.p(this.cut, 'none', k.metal, 7)),
      k.layer('Crown', k.l('M118 29Q156 54 195 26M56 106C56 124 60 135 72 145C100 170 205 174 238 144C247 136 250 122 251 106M224 84C228 100 231 115 235 140', BLACK, 3)),
      k.layer('OK', k.l('M139 80C130 72 124 63 124 56C124 46 135 45 139 55C143 45 154 46 154 56C154 63 147 73 139 80ZM162 50V82M184 50L163 69M170 63L185 83', BLACK, 3.6)),
      k.layer('Band', k.l('M76 92Q150 85 226 97M63 133Q150 120 238 140', BLACK, 3),
        k.pathText('KAMLOOPS', { along: 'M78 121Q150 113 228 126', h: 19, w: 142, ...ink }),
        k.text('B.C.', { x: 150, y: 156, h: 20, w: 56, ...ink })),
      k.layer('Brim', k.pathText('HEART OF THE WEST', { along: 'M13 145C44 184 100 183 150 187C220 192 265 184 290 150', h: 12.500, w: 283, ...ink, strokeWidth: 0.9 }))
    ]
  }
}
