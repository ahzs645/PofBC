const ID = '100-mile-house-stagecoach-red'
const [RED, BLACK] = ['#cf1a22', '#181417']

export default {
  id: ID,
  title: 'District of 100 Mile House stagecoach',
  place: '100 Mile House',
  topic: 'north',
  listings: ['266406310499'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 264], mm: 25, sizeFrom: 'usual', ground: BLACK,
  blurb: 'A bright red stagecoach rolls along the district’s name.',
  about: ['100 Mile House began as a stopping place on the Cariboo Wagon Road, and the District chose a stagecoach for its pin.', 'The coach is fire engine red with black windows and a roof rail for the luggage. Its wheels stand on a black banner that curves like a rocker.'],
  details: [
    { part: 'Coach', label: 'The coach', words: 'Luggage rails, window posts and the driver’s seat are all drawn in polished metal.' },
    { part: 'Wheels', label: 'The wheels', words: 'The rear wheel is a good deal bigger than the front one, just as on the real thing.' },
    { part: 'Banner', label: 'District of 100 Mile House', words: 'The full name follows the curve in tall narrow letters.' }
  ],
  links: [
    { label: '100 Mile House identity', to: { view: 'gallery', logos: 'collected-municipality-100-mile-house' } },
    { label: 'Gold Rush Trail identity', to: { view: 'gallery', logos: 'collected-gold-rush-trail-tourism' } }
  ],
  backing: { fitting: 'butterfly-clutch' },
  cut: 'M17 76L19 70L54 67L60 60L85 56L90 38L104 33L108 22L122 18L126 11L138 7L155 1L195 0L205 9L221 13L229 24L245 34L258 68L274 101L257 120C260.6 125.5 264.2 131 266 136C267.8 141 268 145.3 268 150C268 154.7 267 159.3 266 164L300 217C291.2 223.4 282.5 229.8 270 236C257.5 242.2 240 249.7 225 254C210 258.3 193.3 260.3 180 262C166.7 263.7 156.7 264.2 145 264C133.3 263.8 123.8 263.4 110 261C95.8 258.5 74.3 253.8 60 249C45.7 244.2 34 237.7 24 232C14 226.3 7 220.7 0 215L24 190L44 164C43.1 160.2 42.2 156.3 43 152C43.8 147.7 46.4 142.8 49 138L40 130L29 110L21 92L17 76Z',
  // The space under the coach, between its wheels.
  openings: (k) => [k.traced(ID, 'opening')],
  draw(k) {
    const part = (name, colour, ...line) => k.p(k.traced(ID, name), colour, ...line)
    const wheel = (x, y, r, hub) => k.c(x, y, r + 5, k.metal) + k.c(x, y, r, BLACK) + k.repeat(12, (i) => k.rot(i * 30, x, y, k.l(`M${x} ${y}V${y - r}`, k.metal, 3))) + k.c(x, y, hub + 3, k.metal) + k.c(x, y, hub, BLACK)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Coach', ['body', 'seat', 'dash', 'front', 'lamp', 'chassis'].map((name) => part(name, RED)), k.l('M100 132.500H172M106 139H169M111 145.500H167M115 152H165', k.metal, 2.600),
        k.p('M118 73H193V112L184 125H118Z', k.metal), part('panes', BLACK), part('rails', BLACK), k.l(k.traced(ID, 'gear'), k.metal, 2.800)),
      k.layer('Wheels', wheel(80, 161, 30.500, 8.500), wheel(214, 153, 41, 9.500)),
      k.layer('Banner', part('banner', BLACK), k.pathText('DISTRICT OF 100 MILE HOUSE', { along: 'M19 206.500Q80 239 148 240.500Q216 240 275 205', h: 19, fit: true, font: 'archivo-narrow-700', fill: k.metal })),
      k.layer('Rim', this.openings(k).map((d) => k.p(d, 'none', k.metal, 6)), k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
