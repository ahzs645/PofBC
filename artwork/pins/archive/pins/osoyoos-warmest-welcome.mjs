const PEARL = '#dcd8cf'
const YELLOW = '#e2bb16'
const SAGE = '#8f9d78'
const TEAL = '#0d6b80'

export default {
  id: 'osoyoos-warmest-welcome',
  title: 'Osoyoos, Canada’s warmest welcome', place: 'Osoyoos', topic: 'towns',
  listings: ['257133133136'],
  kind: 'enamel', enamel: 'printed', metal: 'silver', size: [300, 110], mm: 33, sizeFrom: 'ruler', ground: PEARL,
  cut: 'M20 0H280Q300 0 300 20V90Q300 110 280 110H20Q0 110 0 90V20Q0 0 20 0Z',
  blurb: 'The town’s name in yellow, sage and teal, with a very big first O.',
  about: ['The town logo of Osoyoos on a slim silver pin. The first O is as round and yellow as the sun, and two linked rings make the double O near the end.', 'The slogan claims “Canada’s warmest welcome”, which works for the people and for the weather.'],
  details: [
    { part: 'Name', label: 'Osoyoos', words: 'Thin round letters go from yellow through sage green to lake teal, each with a fine silver edge.' },
    { part: 'Slogan', label: 'Canada’s warmest welcome', words: 'The tail of the y drops right through the line and splits it in two.' }
  ],
  links: [{ label: 'Osoyoos identity', to: { view: 'gallery', logos: 'collected-municipality-osoyoos' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  draw(k) {
    const s = (x, fill) => k.text('s', { x, y: 74, h: 50, w: 28, font: 'questrial-400', fill, stroke: fill, strokeWidth: 1.200 })
    const edged = (x, fill) => k.text('s', { x, y: 74, h: 50, w: 28, font: 'questrial-400', fill: k.metal, stroke: k.metal, strokeWidth: 4 }) + s(x, fill)
    const ring = (x, y, r, fill) => k.c(x, y, r, 'none', k.metal, 9) + k.c(x, y, r, 'none', fill, 5.800)
    const tail = 'M161 37L176 71M192 37L168 94'
    return [
      k.layer('Ground', k.p(this.cut, PEARL)),
      k.layer('Slogan', k.text('Canada’s', { x: 131, y: 95, h: 10.500, w: 62, font: 'jost-400', fill: '#7d8a6c', stroke: '#7d8a6c', strokeWidth: 0.500 }), k.text('warmest welcome', { x: 232, y: 95, h: 10.500, w: 114, font: 'jost-400', fill: '#7d8a6c', stroke: '#7d8a6c', strokeWidth: 0.500 })),
      k.layer('Name',
        k.c(41, 45.500, 28, 'none', k.metal, 10), k.c(41, 45.500, 28, 'none', YELLOW, 6.800),
        edged(91, SAGE), ring(133, 55, 18, SAGE),
        `<g stroke-linecap="butt">${k.l(tail, k.metal, 9)}${k.l(tail, TEAL, 5.800)}</g>`,
        ring(213, 55, 18, TEAL), ring(242, 55, 18, TEAL), k.p('M227.500 44A18 18 0 0 1 227.500 66', 'none', TEAL, 5.800),
        edged(280, TEAL)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
