const ID = 'chetwynd-economic-development'
const [TAN, NIGHT, FOREST, MAROON, SKIN, BLACK] = ['#8d7846', '#262a3a', '#17381f', '#7d2025', '#a8683c', '#17140f']

export default {
  id: ID,
  title: 'Chetwynd Economic Development Commission',
  place: 'Chetwynd',
  topic: 'north',
  listings: ['116410013074'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 180], mm: 28, sizeFrom: 'usual', ground: TAN,
  blurb: 'Chetwynd’s bearded lumberjack leans out of the picture with an axe on high.',
  about: ['The Economic Development Commission sent the town’s lumberjack out to do its talking.', 'He leans on the banner with one hand and swings an axe with the other. Behind him a road runs through dark woods and hills under a wide evening sky.'],
  details: [
    { part: 'Lumberjack', label: 'The lumberjack', words: 'Maroon shirt, rolled sleeves and a big beard, all drawn in bright gold line.' },
    { part: 'Valley', label: 'The valley', words: 'A road bends between two stands of trees and heads for the hills.' },
    { part: 'Name', label: 'Chetwynd, B.C.', words: 'The name follows the curve of the sky.' },
    { part: 'Banner', label: 'The banner', words: 'The Commission’s name is shortened to fit: Econ. Develop. Commission.' }
  ],
  links: [
    { label: 'Chetwynd identity', to: { view: 'gallery', logos: 'collected-municipality-chetwynd' } },
    { label: 'Chetwynd’s Little Giant pin', to: { view: 'pins', pin: 'chetwynd-little-giant' } }
  ],
  cut: 'M0 62L2 57L40 38C42.8 35.1 45.7 32.2 49 30C52.3 27.8 55.5 26.7 60 25C64.5 23.3 70.2 21.7 76 20L74 5L80 1L95 0C94.2 6.2 93.5 12.3 94 18C94.5 23.7 96.2 28.8 98 34L104 44C110.9 43.9 117.8 43.8 122 45C125.6 46 127.3 48.5 129 51C134 49.8 139 48.5 145 48C151 47.5 158.3 47.2 165 48C171.7 48.8 178.3 50.5 185 53C191.7 55.5 198.5 58.8 205 63C211.5 67.2 218.3 72.7 224 78C229.7 83.3 234.7 88.8 239 95C243.3 101.2 247 108.5 250 115C253 121.5 255 127.8 257 134L281 138L300 148L288 158L299 167C291.5 169.6 284 172.2 278 174C272.1 175.8 267.5 176.9 263 178L255 171C236.2 171 217.5 171 200 172C182.5 173 166.7 175.7 150 177C133.3 178.3 114.7 180.5 100 180C85.3 179.5 73.7 176.8 62 174L45 170L40 160L52 155L45 142L66 141C69.7 132.1 73.3 123.2 74 115C74.7 106.8 72.3 98.3 70 92C67.7 85.7 63.8 81.3 60 77C58.3 69.9 56.7 62.8 54 58C51.3 53.2 47.7 50.6 44 48L4 70L0 62Z',
  draw(k) {
    const part = (name, colour, ...line) => k.p(k.traced(ID, name), colour, ...line)
    const words = { font: 'nunito-700', fill: k.metal, stroke: k.metal, strokeWidth: 1.300 }
    return [
      k.layer('Ground', k.p(this.cut, TAN)),
      k.layer('Valley', part('sky', NIGHT, k.metal, 5), part('sky', NIGHT), part('fieldl', FOREST), part('fieldr', FOREST), part('road', TAN, k.metal, 2.600), part('sun', MAROON), k.l(k.traced(ID, 'hills'), k.metal, 2.600), k.l(k.traced(ID, 'trees'), k.metal, 2.600)),
      k.layer('Name', k.pathText('Chetwynd, B.C.', { ...words, along: 'M133 67.500Q164 59 188 68Q222 82 241 127', h: 13.500, fit: true })),
      k.layer('Banner', k.p('M46 143L68 142Q150 152 256 134L280 139L299 149L287 158L298 167L262 177L254 170Q150 184 62 173L42 169L41 161L53 155Z', TAN, k.metal, 2.600), k.l('M66 143V172M264 150L258 171M287 158L275 156', k.metal, 2.400),
        k.pathText('Econ. Develop. Commission', { ...words, along: 'M72 168Q150 172 260 158', h: 13, fit: true })),
      k.layer('Lumberjack', k.p('M0 63L72 25L74 5L94 0L98 34L104 44L98 52L95 76L90 80L77 62L55 50L46 46L4 69Z', k.metal), part('axe', BLACK), part('arm', SKIN, k.metal, 2.600), k.l('M52 38Q58 40 58 45M58 34Q64 36 64 41', k.metal, 2),
        part('shirt', MAROON, k.metal, 3), k.l(k.traced(ID, 'collar'), k.metal, 2.600), part('hand', SKIN, k.metal, 2.600), k.l('M103 146L107 151M107 143L111 148', k.metal, 2),
        part('face', SKIN, k.metal, 2.600), k.l(k.traced(ID, 'beard'), k.metal, 2), part('hair', BLACK, k.metal, 1.600)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
