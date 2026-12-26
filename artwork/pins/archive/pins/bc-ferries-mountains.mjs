const DARK = '#24211f'
const BLUE = '#28287f'
const NAME = 'artwork/bc-ferries/legacy-wordmark-reconstruction.svg'
const FLAG = 'artwork/bc-ferries/legacy-lockup-reconstruction.svg'

export default {
  id: 'bc-ferries-mountains',
  title: 'BC Ferries below the mountains', place: 'British Columbia',
  topic: 'transit',
  listings: ['137390129641'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 183], mm: 22, sizeFrom: 'usual', ground: DARK,
  blurb: 'A ferry slides past forested peaks that make the ragged top edge of the pin.',
  about: [
    'Anyone who has stood at the rail on a coastal sailing knows this view: a white ship, dark water and mountains thick with trees right behind.',
    'The scene is all in aged gold, so the forest shows as a scatter of bright flecks in shadow. Only the band with the name has colour, a strong deep blue.'
  ],
  details: [
    { part: 'Ferry', label: 'The ferry', words: 'Two long decks of windows, a tall mast and a broad funnel, all in raised gold.' },
    { part: 'Mountains', label: 'The peaks', words: 'The skyline is cut into the edge of the pin, one tall peak with lower ridges on both sides.' },
    { part: 'Name', label: 'BC FERRIES', words: 'The dogwood flag and the old rounded wordmark stand out on blue.' }
  ],
  uses: [NAME, FLAG],
  links: [{ label: 'BC Ferries identity', to: { view: 'gallery', logos: 'bc-ferries' } }],
  backing: { pattern: 'pebbled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M4 48L12 37Q18 38 26 36L38 26Q42 24 45 29Q48 40 56 42Q62 41 66 46Q74 52 84 49Q94 46 100 38L124 8Q128 3 138 5L146 0.500Q150 -1 153 4Q157 12 166 11Q174 14 182 23L192 34Q202 32 210 34Q216 41 220 51Q230 53 236 54Q250 59 262 47L274 34Q278 31 282 35L292 47Q296 49 296 54V132Q300 134 300 140V179Q300 183 296 183H4Q0 183 0 179V124Q4 122 4 118Z',
  draw(k) {
    // The forest: flecks scattered in a fixed pattern, kept off the ship and inside the skyline.
    let seed = 7
    const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const skyline = [[8, 50], [40, 40], [56, 54], [80, 62], [100, 50], [128, 18], [150, 14], [170, 24], [192, 46], [210, 48], [222, 64], [240, 66], [258, 62], [278, 46], [291, 58]]
    const top = (x) => { const i = Math.max(0, skyline.findIndex(([a]) => a > x) - 1); const [[a, b], [c, d]] = [skyline[i], skyline[i + 1] ?? skyline[i]]; return b + (d - b) * (x - a) / (c - a || 1) }
    const ship = (x, y) => (x > 60 && x < 200 && y > 70) || (x > 92 && x < 110 && y > 48) || (x > 126 && x < 164 && y > 60) || (x > 134 && x < 150) || (x > 166 && x < 200 && y > 42) || (x > 190 && y > 80 && x < 264) || y > 96 && x < 60
    const flecks = []
    for (let i = 0; flecks.length < 230 && i < 4000; i++) {
      const [x, y] = [9 + next() * 281, 20 + next() * 94]
      if (y < top(x) || ship(x, y) || flecks.some(([a, b]) => Math.hypot(a - x, b - y) < 5.6)) continue
      flecks.push([x, y])
    }
    const forest = flecks.map(([x, y], i) => k.c(+x.toFixed(1), +y.toFixed(1), [1.5, 2.1, 1.7, 2.6][i % 4], k.metal)).join('')
    const outlined = k.reuse(NAME, { x: 71, y: 145, w: 216, h: 24, all: k.metal }).replaceAll('stroke="none"', `stroke="${k.metal}" stroke-width="7"`)
    const row = (n, x, y, dx, dy, w, h) => k.repeat(n, (i) => k.p(k.rect(w, h, 0, +(x + i * dx).toFixed(1), +(y + i * dy).toFixed(1)), DARK))
    return [
      k.layer('Ground', k.p(this.cut, DARK)),
      k.layer('Mountains', forest, k.l('M20 60L36 46M116 40L128 24M152 18L158 28M162 22L176 38M270 50L284 72', k.metal, 3)),
      k.layer('Ferry',
        k.l('M143 11V66M134 36H156M95 56H110M130 51H138M130 57H138M168 45H200', k.metal, 4), k.p('M99 52H106L107 70H99Z', k.metal), k.p('M126 66Q145 60 165 66L163 70H129Z', k.metal), k.p('M174 48H195V79H168V69L176 68Z', k.metal),
        k.p('M66 74Q100 69 130 72L144 77V73L170 76L196 80H246V88L262 92V108H8L20 98L64 97V88H62V83H66Z', k.metal), row(11, 71, 78.500, 5.800, -0.35, 3, 3), row(5, 69, 88, 8, 0, 5, 7), row(3, 112, 86, 8, 0, 5, 7), row(17, 150, 89, 6.500, 0.48, 3, 3), row(7, 146, 99, 6, 0.1, 3.5, 2.6), row(6, 204, 101, 8, 0.3, 5, 2), k.l('M70 82.500L132 80M144 96L262 99', DARK, 1.4),
        k.p('M8 99Q40 101 70 100L264 108L260 118Q240 128 200 130H96Q60 126 46 116Q34 106 8 104Z', k.metal), k.p('M52 108Q100 112 262 114L259 119Q240 127 200 128H96Q66 124 52 114Z', k.struck), k.l('M60 119Q120 122 250 120', k.metal, 2), k.p('M26 108Q38 107 46 118L62 126L24 126L14 114Z', DARK), k.l('M10 84V98M16 104L24 114M30 114Q38 106 52 104', k.metal, 3)),
      k.layer('Water', k.p('M4 122Q14 122 18 127Q30 131 44 129Q58 129 72 136Q90 143 150 137L296 133V179H4Z', BLUE, k.metal, 5), k.l('M244 129Q262 118 296 116', k.metal, 3)),
      k.layer('Name', k.p(k.rect(46, 31, 4, 10, 146.500), k.metal), k.p(k.rect(35, 20, 0, 15.500, 152), DARK), k.reuse(FLAG, { crop: [1.763, 6.172, 200, 135.777], x: 7, y: 146, w: 52, h: 32, drop: ['#00977a'], all: k.metal }), outlined),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9))
    ]
  }
}
