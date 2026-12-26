const BLACK = '#1b1c20'
const hex = (i) => { const a = i * Math.PI / 3; const [x, y] = [130 + 110 * Math.sin(a), 150 - 110 * Math.cos(a)]; return Array.from({ length: 6 }, (_, j) => [x + 40 * Math.sin(j * Math.PI / 3), y - 40 * Math.cos(j * Math.PI / 3)].map((v) => +v.toFixed(1))).concat([[+x.toFixed(1), +y.toFixed(1)]]) }

export default {
  id: 'kitimat-snowflake',
  title: 'Kitimat’s snowflake',
  place: 'Kitimat',
  topic: 'north',
  listings: ['336877322272'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [260, 300], mm: 16, sizeFrom: 'usual', ground: BLACK,
  blurb: 'The town’s snowflake as a small silver jewel, cut like six gemstones.',
  about: ['Kitimat uses a snowflake as its emblem, and this pin turns it into something close to a brooch.', 'Six silver hexagons are cut into facets that catch the light, and a black star fills the space between them. The town’s name runs straight across the middle.'],
  details: [
    { part: 'Hexagons', label: 'The facets', words: 'Each hexagon rises to a point, with six cut lines running out to its corners.' },
    { part: 'Star', label: 'The star', words: 'Black enamel in a silver frame joins the six arms together.' },
    { part: 'Name', label: 'Kitimat', words: 'Raised silver capitals on a black bar.' }
  ],
  links: [
    { label: 'Kitimat identity', to: { view: 'gallery', logos: 'collected-municipality-kitimat' } },
    { label: 'Kitimat Museum & Archives identity', to: { view: 'gallery', logos: 'collected-kitimat-museum-archives' } }
  ],
  backing: { fitting: 'butterfly-clutch' },
  cut: 'M130 0L164.600 20V44L180 54L191 74L225.300 55L259.900 75V115L226 135L231 150L226 165L259.900 185V225L225.300 245L191 226L180 246L164.600 256V280L130 300L95.400 280V256L80 246L69 226L34.700 245L0.100 225V185L34 165L29 150L34 135L0.100 115V75L34.700 55L69 74L80 54L95.400 44V20Z',
  draw(k) {
    const cell = (sx, sy) => k.p(k.polygon([130 + sx * 4, 150 + sy * 35], [130 + sx * 4, 150 + sy * 57], [130 + sx * 44, 150 + sy * 82], [130 + sx * 41, 150 + sy * 35]), BLACK)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Hexagons', k.repeat(6, (i) => { const [middle, ...corners] = hex(i).reverse(); return k.p(k.polygon(...corners), k.metal, k.struck, 2.600) + k.l(corners.map((c) => `M${middle.join(' ')}L${c.join(' ')}`).join(''), k.struck, 2) })),
      k.layer('Star', k.p('M80 56L130 86L180 56L176 117L229 150L176 183L180 244L130 214L80 244L84 183L31 150L84 117Z', k.metal, k.struck, 2.400), cell(-1, -1), cell(1, -1), cell(-1, 1), cell(1, 1), k.p('M43 150L85 123H175L217 150L175 177H85Z', BLACK)),
      k.layer('Name', k.text('KITIMAT', { x: 130, y: 162.500, h: 25, w: 122, font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 1.200 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
