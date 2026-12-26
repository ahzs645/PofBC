const WHITE = '#eceae6'
const GREEN = '#17533c'
const RED = '#8f2a1c'

export default {
  id: 'chemainus-festival-of-murals',
  title: 'Chemainus Festival of Murals',
  place: 'Chemainus',
  topic: 'festivals',
  listings: ['336924753170'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 225], mm: 25, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'A painter’s palette for the town that painted its walls.',
  about: ['Chemainus, on Vancouver Island, is known for the big murals on its buildings. The Festival of Murals pin takes the right shape for it: an artist’s palette, thumb hole and all.', 'A brush lies clean across the middle, from the pointed end of its handle to a tip still wet with red.'],
  details: [
    { part: 'Festival of Murals', label: 'Festival of Murals', words: 'The letters climb with the brush, and the F and the M end in big curling strokes.' },
    { part: 'Brush', label: 'The brush', words: 'A green handle, a plain ferrule and a loaded tip that follows the edge of the palette.' },
    { part: 'Chemainus', label: 'Chemainus', words: 'The town’s name fills the tongue of the palette at the top left.' },
    { part: 'Canada', label: 'Canada', words: 'The country is named along the bottom.' }
  ],
  links: [{ label: 'North Cowichan identity', to: { view: 'gallery', logos: 'collected-municipality-north-cowichan' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M18 21L102 24C124 13 156 0 194 0C228 0 260 13 282 33C294 45 300 60 300 73C299 84 293 91 286 97L270 120C262 131 260 142 270 145C278 148 291 146 291 158C290 174 275 189 258 197C236 211 200 225 160 225C112 224 76 207 52 183L36 164L27 162Q19 160 19 156Q20 151 29 150C26 128 29 108 39 87Q47 71 46 66L20 63C5 61 0 52 0 42C0 30 6 21 18 21Z',
  openings: ['M252 119C257 126 252 138 244 143C236 148 229 144 229 136C229 126 235 115 243 113C247 112 250 115 252 119Z'],
  draw(k) {
    const set = (rows, h) => rows.map(([a, x, y, w, tall = h]) => k.text(a, { x, y, h: tall, w, font: 'besley-700', fill: k.metal, stroke: k.metal, strokeWidth: 1.2 }))
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Brush',
        k.p('M21 157L64 141L240 90V103L70 151Z', GREEN, k.metal, 3), k.p('M240 90L264 82L268 94L240 103Z', WHITE, k.metal, 3),
        k.p('M265 83Q271 75 281 74Q290 66 291 50Q299 62 298 76Q296 86 286 93Q276 95 269 92Q272 86 265 83Z', RED, k.metal, 3), k.l('M60 139Q70 131 70 137Q62 144 72 150Q66 153 60 147', k.metal, 3)),
      k.layer('Festival of Murals',
        k.l('M121 76Q117 87 107 86Q88 87 79 95Q71 105 79 106M100 88Q97 112 89 132', k.metal, 7), k.l('M96 108H105', k.metal, 6), k.l('M84 133H95', k.metal, 5),
        set([['e', 116, 118, 19], ['s', 134, 115, 16], ['t', 150, 112, 14], ['i', 162, 104, 10], ['v', 177, 98, 18], ['a', 196, 94, 20], ['l', 214, 89, 12, 47]], 36),
        k.c(92, 150, 6, 'none', k.metal, 4.5), k.l('M112 138Q105 141 103 150Q100 167 89 166', k.metal, 4.5), k.l('M97 149H109', k.metal, 3.5),
        k.l('M121 134Q123 152 115 170Q104 187 93 181Q91 175 97 174', k.metal, 6.5), k.l('M122 134L131 152L146 131L135 162', k.metal, 6.5), k.l('M130 162H140', k.metal, 4),
        set([['u', 153, 160, 19], ['r', 168, 154, 13], ['a', 185, 149, 18], ['l', 201, 144, 11, 36], ['s', 215, 139, 15]], 30)),
      k.layer('Chemainus', k.text('C', { x: 24.5, y: 52, h: 20, w: 21, font: 'besley-700', fill: k.metal, stroke: k.metal, strokeWidth: 1.2 }), k.text('HEMAINUS', { x: 120, y: 56, h: 19.5, w: 166, turn: 1.5, font: 'besley-700', fill: k.metal, stroke: k.metal, strokeWidth: 1.2 })),
      k.layer('Canada', k.text('CANADA', { x: 190, y: 192.5, h: 20.5, w: 124, font: 'besley-700', fill: k.metal, stroke: k.metal, strokeWidth: 1.2 })),
      k.layer('Rim', k.p(this.openings[0], 'none', k.metal, 7), k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
