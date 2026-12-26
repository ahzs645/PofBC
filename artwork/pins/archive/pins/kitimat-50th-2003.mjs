const [NAVY, WHITE] = ['#10246e', '#eceff6']
const R = 74
const at = (i, r = R) => [150 + r * Math.sin((30 + 60 * i) * Math.PI / 180), 150 - r * Math.cos((30 + 60 * i) * Math.PI / 180)]

export default {
  id: 'kitimat-50th-2003',
  title: 'Kitimat’s 50th anniversary', place: 'Kitimat', topic: 'north',
  listings: ['296872240365'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'ruler', ground: NAVY, when: '2003',
  blurb: 'The town’s snowflake opens up to make room for its fiftieth birthday.',
  about: ['Kitimat has long used a snowflake made of hexagons as its emblem. For the anniversary the middle was filled in, and a gold 50th was set where the flakes meet.', 'The dates run from the district’s beginning in 1953 to the birthday in 2003.'],
  details: [
    { part: 'Snowflake', label: 'The snowflake', words: 'Six hexagons, each cut by six small blue triangles, stand round a solid white centre.' },
    { part: 'Fifty', label: '50th', words: 'Round, open numerals in gold on the white.' },
    { part: 'Name and years', label: 'Kitimat BC, 1953 to 2003', words: 'Fine gold lettering follows the edge above and below.' }
  ],
  links: [{ label: 'Kitimat identity', to: { view: 'gallery', logos: 'collected-municipality-kitimat' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M150 0A150 150 0 1 1 150 300A150 150 0 1 1 150 0Z',
  draw(k) {
    const hex = (x, y, r) => k.star(x, y, r, r * 0.866, 6, 90)
    const flake = k.star(150, 150, 82, 53, 6, 0) + k.repeat(6, (i) => hex(...at(i), 32))
    // One blue triangle in each of a hexagon's six sectors, its point towards the middle.
    const holes = k.repeat(6, (i) => k.repeat(6, (j) => {
      const [x, y] = at(i)
      const a = j * Math.PI / 3
      return k.star(x + 17.300 * Math.sin(a), y - 17.300 * Math.cos(a), 9.600, 4.800, 3, 180 + 60 * j)
    }))
    const fine = { font: 'jost-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.9 }
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Snowflake', k.p(flake, WHITE, k.metal, 4.500), k.p(flake, WHITE), k.p(holes, NAVY, k.metal, 1.600)),
      k.layer('Fifty', k.text('50', { x: 142, y: 173.500, h: 46, w: 71, font: 'jost-500', fill: k.metal }), k.text('th', { x: 188.500, y: 147, h: 17, font: 'jost-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.6 })),
      k.layer('Name and years', k.arcText('KITIMAT BC', { ...fine, cx: 150, cy: 150, r: 113, h: 19.500, span: 79, at: -1 }), k.arcText('1953 - 2003', { ...fine, cx: 150, cy: 150, r: 134, h: 18.500, inside: true, span: 78 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 12))
    ]
  }
}
