const [BLUE, RED, BLACK] = ['#26308f', '#c8201a', '#17181f']
const [X, Y] = [150, 115.5]

export default {
  id: 'alaska-highway-50-years',
  title: 'Alaska Canada Highway, 50 years',
  place: 'Alaska Highway',
  topic: 'north',
  listings: ['128269257333'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 231], mm: 20, sizeFrom: 'ruler', ground: '#d6aa51', when: '1992',
  blurb: 'Stars on one side, maple leaves on the other: fifty years of the road to Alaska.',
  about: ['The Alaska Highway was pushed through in 1942 to link the two countries by land. This pin marks its fiftieth year.', 'It is shaped like a gold medal on a ribbon. The blue tab carries three stars, the red one three maple leaves, and the big 50 lies across blue bars in the middle.'],
  details: [
    { part: 'Fifty', label: 'The big 50', words: 'The numerals overlap and melt into gold bars, like a road seen through a slatted fence.' },
    { part: 'Stars', label: 'Three stars', words: 'The United States’ end of the ribbon.' },
    { part: 'Leaves', label: 'Three maple leaves', words: 'Canada’s end of the ribbon.' },
    { part: 'Dates', label: '1942 to 1992', words: 'The years sit at the foot of the ring with a diamond between them.' }
  ],
  links: [
    { label: 'Alaska Highway tourism identity', to: { view: 'gallery', logos: 'collected-alaska-highway' } },
    { label: 'Alaska Highway House identity', to: { view: 'gallery', logos: 'collected-alaska-highway-house' } }
  ],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M8 62H47.600A115.500 115.500 0 0 1 252.400 62H292Q300 62 300 70V160Q300 168 292 168H253.200A115.500 115.500 0 0 1 46.800 168H8Q0 168 0 160V70Q0 62 8 62Z',
  draw(k) {
    const bars = Array.from({ length: 11 }, (_, i) => {
      const [top, bottom] = [Math.max(-57, -56 + i * 10.300), Math.min(57, -56 + i * 10.300 + 6.400)]
      const wide = (y) => Math.sqrt(58 * 58 - y * y)
      return `M${(X - wide(top)).toFixed(1)} ${(Y + top).toFixed(1)}H${(X + wide(top)).toFixed(1)}A58 58 0 0 ${1} ${(X + wide(bottom)).toFixed(1)} ${(Y + bottom).toFixed(1)}H${(X - wide(bottom)).toFixed(1)}A58 58 0 0 1 ${(X - wide(top)).toFixed(1)} ${(Y + top).toFixed(1)}Z`
    }).join('')
    const ring = { cx: X, cy: Y, font: 'archivo-narrow-700', fill: BLACK, stroke: BLACK, strokeWidth: 0.3 }
    const leaf = (x, y) => k.move(x - 9, y - 9, k.p(k.leaf, k.metal, k.metal, 6), 0.18)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Stars', k.p('M9 66.500H50V163.500H9Q4.500 163.500 4.500 159V71Q4.500 66.500 9 66.500Z', BLUE), [84, 115, 145].map((y) => k.p(k.star(18.500, y, 7, 3.200), k.metal, k.metal, 1.200))),
      k.layer('Leaves', k.p('M291 66.500H250V163.500H291Q295.500 163.500 295.500 159V71Q295.500 66.500 291 66.500Z', RED), [82, 113, 144].map((y) => leaf(276, y))),
      k.layer('Rings', k.c(X, Y, 115.500, k.metal), k.c(X, Y, 108.500, 'none', RED, 5.500), k.c(X, Y, 66, 'none', RED, 6)),
      k.layer('Fifty', k.p(bars, BLUE), k.text('5', { x: 128, y: 141, h: 68, w: 46, font: 'oswald-700', fill: k.metal, stroke: k.metal, strokeWidth: 2 }), k.text('0', { x: 159, y: 161, h: 66, w: 38, font: 'oswald-700', fill: k.metal, stroke: k.metal, strokeWidth: 2 })),
      k.layer('Name', [['ALASKA', -85, 62], ['CANADA', -6.500, 68], ['HIGHWAY', 78, 79]].map(([word, middle, span]) => k.arcText(word, { ...ring, r: 79, h: 17.500, at: middle, span }))),
      k.layer('Dates', k.arcText('1942', { ...ring, r: 98, h: 18, at: 209, inside: true, span: 29 }), k.p('M147 196L151 203L147 210L143 203Z', BLACK), k.arcText('1992', { ...ring, r: 98, h: 18, at: 151, inside: true, span: 29 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
