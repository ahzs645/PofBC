const BLUE = '#1c2a80'
export const BADGE = 'vendor/patcher/library/supplied/bc-parks-flag-badge/source/pofbc-flag-badge-ink.svg'
/** The badge's barrel-sided outline, 300 by 300. */
export const BARREL = 'M150 0C172 0 187 1.9 199.2 3.5C240.6 9.1 266.9 21.5 279 41.3C286.7 53.8 293 76.1 296.6 103.4C298.6 118 300 134 300 150C300 166 298.6 182 296.6 196.6C293 223.9 286.7 246.2 279 258.7C266.9 278.5 240.6 290.9 199.2 296.5C187 298.1 172 300 150 300C128 300 113 298.1 100.8 296.5C59.4 290.9 33.1 278.5 21 258.7C13.3 246.2 7 223.9 3.4 196.6C1.4 182 0 166 0 150C0 134 1.4 118 3.4 103.4C7 76.1 13.3 53.8 21 41.3C33.1 21.5 59.4 9.1 100.8 3.5C113 1.9 128 0 150 0Z'
/** The badge's frame alone, as one shape with a hole. */
export const FRAME = BARREL + 'M150 18C178 18 202 21 222.8 26C243.9 31.2 254.4 37.4 263.2 49.900C269.3 58.7 275.1 78.7 278.4 102.200C280.5 118 282 134 282 150C282 166 280.5 182 278.4 197.800C275.1 221.3 269.3 241.3 263.2 250.100C254.4 262.6 243.9 268.8 222.8 274C202 279 178 282 150 282C122 282 98 279 77.2 274C56.1 268.8 45.6 262.6 36.8 250.100C30.7 241.3 24.9 221.3 21.6 197.800C19.5 182 18 166 18 150C18 134 19.5 118 21.6 102.200C24.9 78.7 30.7 58.7 36.8 49.900C45.6 37.4 56.1 31.2 77.2 26C98 21 122 18 150 18Z'
/** The whole badge in one ink, on a paper colour when one is given. */
export const badge = (k, { x, y, w, h = w, ink, paper }) => [
  paper ? k.p(k.shift(BARREL, { x, y, sx: w / 300, sy: h / 300 }), paper) : '',
  k.reuse(BADGE, { x, y, w, h, all: ink, drop: ['#ffffff'] })
]
/** Its words and flag without the frame. `x` and `y` are where the badge's own corner would be, `lift` opens the two lines, and `flag` places the flag by itself. */
export const words = (k, { x, y, sx, sy = sx, ink, lift = 0, flag }) => {
  const part = (crop, box) => k.reuse(BADGE, { crop, ...box, drop: ['#ffffff', '#000000" fill-rule="evenodd'], all: ink })
  const at = ([cx, cy, w, h], up) => ({ x: x + cx * sx, y: y - up + cy * sy, w: w * sx, h: h * sy })
  const [bc, wave, parks] = [[50, 145, 200, 122], [259.6, 119.4, 181.8, 138.5], [50, 266, 395, 115]]
  return [part(bc, at(bc, lift)), part(wave, flag ?? at(wave, lift)), part(parks, at(parks, 0))]
}

/** The badge in full colour: blue lettering on paper, and the flag in blue, red and yellow. */
export const colourBadge = (k, { x, y, w, ink, paper, red, sun }) => {
  const n = w / 497.2
  const one = ([cx, cy], colour) => k.reuse(BADGE, { crop: [cx - 1, cy - 1, 2, 2], x: x + (cx - 1) * n, y: y + (cy - 1) * n, w: 2 * n, h: 2 * n, drop: ['#ffffff'], all: colour })
  const [bc, , parks] = words(k, { x, y, sx: n, ink })
  return [
    k.p(k.shift(BARREL, { x, y, scale: w / 300 }), paper), `<path transform="translate(${x} ${y}) scale(${w / 300})" d="${FRAME}" fill-rule="evenodd" fill="${ink}"/>`, bc, parks,
    ...[[345.3, 228.4], [348, 208.4], [293.4, 168.8], [423.7, 148.6], [395.7, 139.5], [361.6, 143], [317.4, 151.1]].map((at) => one(at, ink)),
    ...[[296.2, 188.3], [411.7, 182.6], [414.9, 146], [300.9, 156.6]].map((at) => one(at, red)), one([355.4, 181.8], sun)
  ]
}

export default {
  id: 'bc-parks-flag',
  title: 'BC Parks flag badge',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['137862636581', '384952311196'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 13, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'The parks’ badge with its waving flag, in gold on blue at the size of a shirt button.',
  about: ['BC Parks wore this badge for years: its name in plain bold letters beside the province’s flag, inside a square with bulging sides.', 'The pin is the badge itself. Its gold rim is the frame, and the flag’s sun and waves are picked out in metal.'],
  details: [
    { part: 'Flag', label: 'The flag', words: 'British Columbia’s flag ripples in the wind, cut down to a few strokes for the sun, its rays and the waves.' },
    { part: 'Name', label: 'BC Parks', words: 'Bold plain letters, stacked in two lines so that the flag fits in at the top right.' },
    { part: 'Rim', label: 'The frame', words: 'The soft barrel shape comes from the badge on park signs and brochures.' }
  ],
  uses: [BADGE],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: BARREL,
  draw(k) {
    const [bc, flag, parks] = words(k, { x: 16, y: 25.9, sx: 0.491, sy: 0.519, lift: 14.3, ink: k.metal, flag: { x: 145, y: 73, w: 102, h: 78 } })
    return [
      k.layer('Ground', k.p(BARREL, BLUE)),
      k.layer('Name', bc, parks),
      k.layer('Flag', flag),
      k.layer('Rim', `<path d="${FRAME}" fill-rule="evenodd" fill="${k.metal}"/>`)
    ]
  }
}
