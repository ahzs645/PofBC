const ID = '100-mile-house-curling-club'
const [RED, BLACK] = ['#b4202c', '#191512']

/** A leaning numeral 0: its outside or its counter, whole or only the part between two heights. */
const oval = (cx, cy, rx, ry, top = -Infinity, foot = Infinity) => {
  const points = Array.from({ length: 72 }, (_, i) => {
    const a = i * Math.PI / 36
    const y = cy - ry * Math.cos(a)
    return [cx + rx * Math.sin(a) - (y - cy) * 0.12, y]
  }).filter(([, y]) => y >= top && y <= foot)
  return `M${points.map((point) => point.map((v) => v.toFixed(1)).join(' ')).join('L')}Z`
}
const ZEROS = [[133.500, 37, 24.500, 29, 13.500, 26], [185.500, 43, 21, 24.500, 11.500, 21.500]]

export default {
  id: ID,
  title: '100 Mile Curling Club',
  place: '100 Mile House',
  topic: 'north',
  listings: ['820119347667'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 184], mm: 25, sizeFrom: 'usual', ground: RED,
  blurb: 'A curling stone and a corn broom under a big old-fashioned 100.',
  about: ['The 100 Mile Curling Club packed its whole game onto one uneven red shape: the stone, the broom and the number that gives the town its name.', 'Nothing stays inside the lines. The figures climb out of the top, and the bristles of the broom poke out of the side.'],
  details: [
    { part: 'Hundred', label: 'The 100', words: 'Black figures with fine gold edges, leaning like the numbers on an old clock.' },
    { part: 'Stone', label: 'The stone', words: 'The curling stone is bare metal with a black band, handle and all.' },
    { part: 'Broom', label: 'The broom', words: 'A corn broom, the kind curlers swept with for years, crosses behind the stone.' },
    { part: 'Club', label: 'Curling Club', words: 'The words follow the curve of the bottom edge.' }
  ],
  links: [{ label: '100 Mile House identity', to: { view: 'gallery', logos: 'collected-municipality-100-mile-house' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M67 34L67 19C71.2 17.6 75.3 16.2 80 13C84.7 9.8 89.8 4.9 95 0L111 0L109 20C111.7 16.2 114.3 12.5 118 10C121.7 7.5 126.3 5.5 131 5C135.7 4.5 141.7 5 146 7C150.3 9 154.3 13.2 157 17C159.7 20.8 160.8 25.4 162 30C164.2 26.7 166.3 23.3 170 21C173.7 18.7 179.3 16.2 184 16C188.7 15.8 194.2 17.5 198 20C201.8 22.5 205.2 27.3 207 31C208.8 34.7 208.9 38.3 209 42C214.9 44.9 220.8 47.8 226 51C231.2 54.2 236.3 57.8 240 61C243.6 64.1 245.8 67.1 248 70L274 64L296 63L300 88L285 90L284 95L257 99C256.8 101.8 256.7 104.7 255 107C253.3 109.3 249.8 111 247 113C244.2 115 239.2 116.5 238 119C236.8 121.5 239.8 124.8 240 128C240.2 131.2 241.2 134.6 239 138C236.7 141.7 231.7 146 226 150C220.3 154 212.7 158 205 162C197.3 166 189.2 170.8 180 174C170.8 177.2 160.3 179.3 150 181C139.7 182.7 128.8 183.8 118 184C107.2 184.2 96.3 183.7 85 182C73.7 180.3 60.8 177.7 50 174C39.2 170.3 27.5 164.3 20 160C13.3 156.2 8.3 152.3 5 148C1.7 143.7 0.3 138 0 134C-0.3 130 0.5 127.3 3 124C5.5 120.7 9.8 117.2 15 114C20.2 110.8 27.1 107.9 34 105C36.4 103.1 38.8 101.2 39 98C39.2 94.8 35.3 89.7 35 86C34.7 82.3 34.7 79.4 37 76C39.5 72.3 44 67.7 50 64C56.2 60.2 65.1 56.6 74 53L78 37L67 34Z',
  // Above the red, the noughts are open.
  openings: ZEROS.map(([x, y, , , ix, iy]) => oval(x + 1, y, ix, iy, -Infinity, 38)),
  draw(k) {
    const part = (name, colour, ...line) => k.p(k.traced(ID, name), colour, ...line)
    const words = { font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 0.8 }
    return [
      k.layer('Ground', k.p(this.cut, RED)),
      k.layer('Hundred', part('one', BLACK, k.metal, 6), part('one', BLACK),
        ZEROS.map(([x, y, rx, ry, ix, iy]) => k.p(oval(x, y, rx, ry), BLACK, k.metal, 6) + k.p(oval(x, y, rx, ry), BLACK) + k.p(oval(x + 1, y, ix, iy), k.metal, k.metal, 5) + k.p(oval(x + 1, y, ix, iy, 39), RED, k.metal, 2.600))),
      k.layer('Mile', k.text('MILE', { ...words, x: 171, y: 84.500, h: 10.500, w: 54, turn: 14 })),
      k.layer('Broom', k.l('M55 131L84 124M160 104L215 92', k.metal, 5), part('ferrule', k.metal), part('collar', BLACK), part('bristles', k.metal), k.l(k.traced(ID, 'gaps'), k.struck, 1.800)),
      k.layer('Stone', part('stone', k.metal, RED, 1.500), part('stone', k.metal), part('stripe', BLACK), part('handle', k.metal), k.p('M124 81L139 85.500L137.500 89.500L122.500 85.500Z', BLACK)),
      k.layer('Club', k.pathText('CURLING', { ...words, along: 'M12 143Q28 155 62 164.500T134 173', h: 17, fit: true }), k.pathText('CLUB', { ...words, along: 'M155 169.500Q195 160 230 137.500', h: 17, fit: true })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
