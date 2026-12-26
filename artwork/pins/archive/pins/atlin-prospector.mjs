const ID = 'atlin-prospector'
const [RED, RUST, DARK] = ['#cf1722', '#9c3f22', '#2f1d1f']

export default {
  id: ID,
  title: 'Atlin prospector',
  place: 'Atlin',
  topic: 'north',
  listings: ['377668774633'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [261, 300], mm: 24, sizeFrom: 'usual', ground: '#d6aa51',
  blurb: 'A prospector in a red shirt squats over a pan and looks for colour.',
  about: ['Gold brought people to Atlin in the far northwest corner of the province, and the town’s pin still has one of them at work.', 'The prospector kneels with sleeves pushed up, long hair hanging under a battered hat, and swirls the pan just above the banner. The bottom of the pan is left as bare metal, so there is always some gold in it.'],
  details: [
    { part: 'Prospector', label: 'The prospector', words: 'Red shirt, rust coloured braces and a hat that has seen some weather.' },
    { part: 'Pan', label: 'The gold pan', words: 'Specks lie in the shining middle of the pan.' },
    { part: 'Banner', label: 'Atlin B.C.', words: 'The ribbon curls up at both ends like a cradle.' }
  ],
  links: [
    { label: 'Atlin Airport (Peterson Field) identity', to: { view: 'gallery', logos: 'collected-airport-cysq' } }
  ],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M80 48L70 43C67.5 40.1 65 37.2 66 34C67 30.8 72.3 28.3 76 24C79.7 19.7 83.3 12 88 8C92.7 4 98.3 0.8 104 0C109.7 -0.8 116.7 0.7 122 3C127.3 5.3 131.3 9.5 136 14C140.7 18.5 147.2 26 150 30C152 32.8 152.5 35.4 153 38L140 45L139 50C145.8 50.7 152.5 51.3 158 54C163.5 56.7 168 60 172 66C176 72 179.9 79.8 182 90C184.5 102 185.8 120 187 138C193.2 137.7 199.5 137.3 205 139C210.5 140.7 216.3 143.7 220 148C223.7 152.3 226.7 159.3 227 165C227.3 170.7 224.2 177.5 222 182C219.8 186.5 216.9 189.2 214 192C213.7 201.2 213.3 210.5 212 220C210.7 229.5 208.3 239.2 206 249C212.7 251.5 219.3 254 224 253C228.7 252 231.7 247.5 234 243C236.3 238.5 237.2 232.2 238 226L252 234L261 236L258 260L250 279L240 283C236.5 285.1 233.1 287.2 228 289C221.3 291.3 209.7 295.2 200 297C190.3 298.8 182 300.6 170 300C156.7 299.3 135 295.3 120 293C105 290.7 92.5 287.3 80 286C67.5 284.7 56.2 284.8 45 285L40 279C30.8 277.8 21.7 276.7 15 271C8.3 265.3 4.2 255.2 0 245L15 238L14 217C19.4 219.4 24.8 221.8 30 224C35.2 226.2 40.7 229.3 45 230C49.3 230.7 52.7 229.3 56 228C56.7 222.5 57.3 217 58 212C58.7 207 58 202.8 60 198C62 193.2 66 188.1 70 183L75 179C70 171.9 65 164.8 62 155C59 145.2 57.8 131.5 57 120C56.2 108.5 55.5 94.5 57 86C58.3 78.4 61.8 73.8 66 69C70.2 64.2 76.1 60.6 82 57L80 48Z',
  draw(k) {
    const part = (name, colour, ...line) => k.p(k.traced(ID, name), colour, ...line)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Prospector', part('trousers', DARK), part('shirt', RED), part('vest', RUST), part('neck', RUST), part('hat', RUST), part('dark', DARK),
        k.l('M88 186L94 194M84 192L90 200M166 184L172 180M168 190L176 186', k.struck, 1.800)),
      k.layer('Pan', k.e(130, 223, 45, 27, RUST, k.metal, 4), k.e(131, 233, 27, 17, k.metal), k.l('M106 228Q130 210 156 228', k.struck, 1.800), part('specks', k.struck)),
      k.layer('Banner', part('banner', DARK, k.metal, 5), part('banner', DARK), part('tails', DARK), k.pathText('ATLIN', { along: 'M58 276.500Q105 279.500 150 287', h: 15, fit: true, font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 1 }), k.pathText('B.C.', { along: 'M172 288Q202 285 230 274', h: 15, fit: true, font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 1 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
