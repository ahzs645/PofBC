const ID = 'fort-nelson-alaska-highway-museum'
const [FIELD, INK, RED, CREAM, NAVY] = ['#b0853a', '#1b2738', '#c8202f', '#f0ead8', '#232f5c']

export default {
  id: ID,
  title: 'Fort Nelson Heritage Museum, Mile 300',
  place: 'Fort Nelson',
  topic: 'north',
  listings: ['167122767142'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 237], mm: 25, sizeFrom: 'ruler', ground: FIELD,
  blurb: 'Two flags, two ribbons and the highway system’s badge, all from Mile 300.',
  about: ['Fort Nelson stands at Mile 300 of the Alaska Highway, and its Heritage Museum looks after the story of the road.', 'The pin puts the badge of the Northwest Highway System, NWHS, in the middle. The flags of Canada and the United States hang on either side, since the road was a job for both countries.'],
  details: [
    { part: 'Shield', label: 'The NWHS badge', words: 'Crossed rifles, three maple leaves and a crown, for the Northwest Highway System.' },
    { part: 'Flags', label: 'Two flags', words: 'Canada on the left and the United States on the right.' },
    { part: 'Alaska Highway', label: 'Alaska Highway', words: 'The top ribbon arches over everything, its ends folded underneath.' },
    { part: 'Fort Nelson', label: 'Fort Nelson, B.C.', words: 'A second ribbon hangs below to hold the town’s name.' }
  ],
  links: [
    { label: 'Fort Nelson Heritage Museum identity', to: { view: 'gallery', logos: 'collected-fort-nelson-heritage-museum' } },
    { label: 'Alaska Highway tourism identity', to: { view: 'gallery', logos: 'collected-alaska-highway' } },
    { label: 'Tourism Northern Rockies identity', to: { view: 'gallery', logos: 'collected-tourism-northern-rockies' } }
  ],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M34 40L40 30C53.3 23.2 66.7 16.5 80 12C93.3 7.5 108.3 5 120 3C131.7 1 139.2 0 150 0C160.8 0 172.5 0.7 185 3C197.5 5.3 211.8 9.3 225 14C238.2 18.7 251.1 24.8 264 31L258 45L264 53L262 60L247 65L247 77L297 75L299 82C298.7 95.2 298.3 108.3 298 120C297.7 131.7 297.3 141.8 297 152L290 160L288 170L287 190L300 192L287 217L263 208C250.1 212.9 237.2 217.8 225 222C212.8 226.2 202.5 230.5 190 233C177.5 235.5 163.3 237.2 150 237C136.7 236.8 123.3 234.7 110 232C96.7 229.3 81 224.8 70 221C59.2 217.2 51.6 213.1 44 209L23 220L0 190L17 188L16 170L6 167L5 80L49 77L51 68L34 62L34 53L43 48L34 40Z',
  draw(k) {
    const raised = (name) => k.p(k.traced(ID, name), k.metal, k.struck, 2.600)
    const leaf = (x, y, s, turn = 0) => k.rot(turn, x, y, k.move(x - 50 * s, y - 50 * s, k.p(k.leaf, INK), s))
    const black = { font: 'archivo-narrow-700', fill: INK, stroke: INK, strokeWidth: 0.8 }
    const plate = (words, x, y, w, h) => k.text(words, { x, y, h, w, font: 'archivo-narrow-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.8 })
    const rifle = (a, b) => k.l(`M${a} 87L${b} 127`, INK, 3.600) + k.l(`M${a + (b - a) * 0.8} ${87 + 32}L${b} 127`, INK, 6.500)
    return [
      k.layer('Ground', k.p(this.cut, FIELD)),
      k.layer('Alaska Highway', raised('topfolds'), raised('top'), k.pathText('ALASKA', { ...black, along: 'M52 51Q90 32 132 26.500', h: 16.500, fit: true }), k.pathText('HIGHWAY', { ...black, along: 'M143 25.500Q200 26 246 47', h: 16.500, fit: true })),
      k.layer('Fort Nelson', raised('bottomfolds'), raised('bottom'), k.pathText('FORT NELSON,', { ...black, along: 'M44 194.500Q115 225 203 218', h: 17.500, fit: true }), k.pathText('B.C.', { ...black, along: 'M212 214.500Q234 208 254 197', h: 17.500, fit: true })),
      k.layer('Flags', k.p(k.rect(77, 49, 1, 7, 79), k.metal, k.struck, 2.600), k.p(k.rect(68, 40, 0, 12, 83), CREAM), k.p(k.rect(17, 40, 0, 12, 83) + k.rect(16, 40, 0, 64, 83), RED), k.move(30.500, 86.500, k.p(k.leaf, RED), 0.310),
        k.p(k.rect(80, 49, 1, 216, 78), k.metal, k.struck, 2.600), k.p(k.traced(ID, 'usa'), CREAM), k.repeat(7, (i) => k.p(k.rect(72, 3.200, 0, 220, 81 + i * 6.450), RED)), k.p(k.traced(ID, 'canton'), NAVY), k.repeat(12, (i) => k.p(k.star(224.500 + (i % 4) * 6.400, 85 + Math.floor(i / 4) * 6.500, 2.700), CREAM))),
      k.layer('Plates', k.p(k.rect(77, 19, 1, 7, 130) + k.rect(70, 16, 1, 9, 150) + k.rect(77, 20, 1, 217, 130), k.struck), plate('HERITAGE', 45, 145.500, 71, 12), plate('MUSEUM', 44, 163, 62, 11), plate('MILE 300', 255.500, 146, 69, 12)),
      k.layer('Shield', k.p(k.traced(ID, 'shield'), k.metal, k.struck, 5), k.p(k.traced(ID, 'crown'), INK), k.l('M145 76H157', k.metal, 1.200),
        rifle(115, 187), rifle(187, 115), k.l('M151 99V126M133 108Q143 112 151 109Q159 112 169 108', INK, 2.200), leaf(151, 93.500, 0.190), leaf(127, 107, 0.180, -14), leaf(175, 107, 0.180, 14),
        k.text('NWHS', { x: 151, y: 150, h: 17.500, w: 81, font: 'arimo-700', fill: INK })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
