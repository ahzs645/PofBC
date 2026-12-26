const FIELD = '#8f9599'
const [X, Y, R] = [120.5, 161, 120]
const on = (deg, r) => [X + r * Math.sin(deg * Math.PI / 180), Y - r * Math.cos(deg * Math.PI / 180)]
const LEAF = 'M112 249L117 257L122 253L122 262L131 259L130 266L141 270L135 276L139 283L129 283L127 292L118 288L112 300L106 288L97 292L95 283L86 283L88 276L81 270L93 267L92 259L102 262L102 253L107 257Z'

export default {
  id: 'dawson-creek-25-years',
  title: 'Dawson Creek, 25 years as a city',
  place: 'Dawson Creek',
  topic: 'north',
  listings: ['147591262958'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [241, 300], mm: 17, sizeFrom: 'ruler', ground: FIELD, when: '1983',
  blurb: 'A little silver medal for a city’s silver anniversary, 1958 to 1983.',
  about: ['Dawson Creek became a city in 1958. Twenty-five years later it marked the occasion in the right metal.', 'The pin looks like a medal, with a ring at the top, a wreath up both sides and a maple leaf where the branches meet.'],
  details: [
    { part: 'Number', label: 'The big 25', words: 'Broad polished figures stand up from the grained background.' },
    { part: 'Dates', label: '1958 and 1983', words: 'The two years are stacked one above the other.' },
    { part: 'Wreath', label: 'The wreath', words: 'Two long sprays of leaves follow the edge.' },
    { part: 'Name', label: 'Dawson Creek', words: 'The name climbs down one side and up the other.' }
  ],
  links: [
    { label: 'Dawson Creek identity', to: { view: 'gallery', logos: 'collected-municipality-dawson-creek' } },
    { label: 'Flag of the City of Dawson Creek', to: { view: 'flags', flag: 'cha-1370-flag-2' } }
  ],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M111.7 299.9C111.6 299.9 110.2 297.1 108.5 293.8C106.4 289.6 105.4 287.8 105.3 287.8C105.2 287.8 103.2 288.6 100.9 289.6C98.6 290.7 96.6 291.5 96.4 291.5C96.1 291.5 96.1 291.3 95.1 286.8C93.9 281.6 94.7 282.2 89.3 282.2C83.7 282.2 84.2 282.9 85.7 277.9C86.1 276.3 86.5 274.9 86.5 274.8C86.5 274.6 86.6 274.6 83.0 273.4C76.1 271.2 69.0 268.1 62.8 264.8C61.6 264.1 60.4 263.4 59.9 263.2C59.1 262.7 56.7 261.3 55.3 260.4C54.8 260.0 54.3 259.8 54.2 259.8C53.8 259.8 46.1 254.1 42.9 251.3C38.2 247.3 31.2 240.4 27.8 236.4C-9.2 192.5 -9.2 127.5 27.8 83.6C35.2 74.8 46.4 65.1 55.5 59.5C57.7 58.1 60.0 56.8 60.1 56.8C60.1 56.8 60.8 56.4 61.7 55.9C74.1 48.9 88.1 44.1 101.9 42.1C103.1 41.9 104.2 41.7 104.5 41.7C105.2 41.6 105.0 40.9 103.8 39.7C100.1 35.5 98.8 24.5 101.4 17.2C109.2 -5.3 141.9 -5.8 150.3 16.4C150.5 16.9 150.7 17.3 150.8 17.4C151.0 17.6 151.8 20.9 152.1 22.8C152.5 26.5 151.9 32.3 150.8 34.2C150.7 34.4 150.5 35.0 150.2 35.6C149.4 37.8 148.2 39.8 146.3 42.1C145.5 43.1 145.5 43.2 145.9 43.3C146.1 43.3 147.4 43.7 148.9 44.0C151.6 44.6 151.6 44.6 154.3 44.6C157.3 44.6 157.2 44.6 157.3 45.6C157.3 46.3 157.2 46.2 160.3 47.3C166.2 49.4 173.0 52.4 178.2 55.3C179.1 55.7 180.2 56.4 180.8 56.7C181.6 57.1 182.8 57.8 185.5 59.5C194.5 65.0 205.8 74.9 213.2 83.6C250.2 127.5 250.2 192.5 213.2 236.4C209.8 240.4 202.8 247.4 198.1 251.3C194.9 254.1 187.2 259.8 186.8 259.8C186.7 259.8 186.3 260.0 185.9 260.3C184.4 261.2 181.8 262.8 181.1 263.2C180.7 263.4 179.4 264.1 178.2 264.8C166.7 271.1 153.9 275.5 140.4 277.8C138.3 278.1 138.3 278.0 139.6 280.0C141.2 282.4 141.5 282.2 135.3 282.2C130.9 282.2 130.1 282.3 130.0 282.4C129.9 282.5 129.4 284.5 128.9 286.8C127.9 291.3 127.9 291.5 127.5 291.5C127.4 291.5 125.7 290.8 123.8 289.9C119.0 287.8 118.8 287.8 118.6 287.8C118.4 287.8 117.5 289.6 115.3 293.9C112.2 300.0 112.1 300.2 111.7 299.9Z',
  draw(k) {
    const blade = 'M0 0C8 -8 11 -24 3 -38C-8 -26 -9 -10 0 0Z'
    /** The right-hand spray, from the foot of the disc to its shoulder: leaves in pairs, one inside, one out. */
    const spray = Array.from({ length: 10 }, (_, i) => [[96, -20], [106, 4]].slice(i > 8 ? 1 : 0).map(([r, lean]) => {
      const deg = 163 - i * 13.500
      const [x, y] = on(deg, r)
      return k.move(+x.toFixed(1), +y.toFixed(1), k.rot(deg - 90 + lean, 0, 0, k.p(blade, k.metal, k.struck, 1.800) + k.l('M0.500 -6Q3 -18 2.500 -29', k.struck, 1.500)), 0.860)
    }).join('')).join('')
    const word = { cx: X, cy: Y, font: 'arimo-700', fill: k.metal }
    return [
      k.layer('Ground', k.p(this.cut, FIELD)),
      k.layer('Ring', k.c(126, 26, 25, k.metal), k.c(126, 26, 12, k.struck)),
      k.layer('Wreath', spray, k.move(2 * X, 0, spray, -1, 1), k.p(LEAF, k.metal, k.struck, 2)),
      k.layer('Number', k.text('25', { x: 119, y: 155, h: 73, w: 104, font: 'archivo-black-400', fill: k.metal, stroke: k.metal, strokeWidth: 1 })),
      k.layer('Dates', k.text('1958', { x: 120, y: 181, h: 20, w: 61, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.200 }), k.text('1983', { x: 120, y: 206, h: 20, w: 61, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.200 })),
      k.layer('Name', k.arcText('DAWSON', { ...word, r: 85, h: 21.500, at: 248, inside: true, span: 118 }), k.arcText('CREEK', { ...word, r: 85, h: 21.500, at: 113, inside: true, span: 101 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
