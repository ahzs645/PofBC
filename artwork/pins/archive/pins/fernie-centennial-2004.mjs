const CREAM = '#f1e2bf'
const BLUE = '#1b5270'
const HAZE = '#9fafae'
const BLACK = '#19191d'
const ORANGE = '#cb6f33'
const RUST = '#ab4029'
const RED = '#a3323a'
const STITCH = '#6f7e82'
const SITE = 'public/identity-recovered/municipalities/fernie/municipal-fernie-consultation-script.svg'
const ID = 'fernie-centennial-2004'

export default {
  id: ID,
  title: 'Fernie, 100 years', place: 'Fernie',
  topic: 'towns',
  listings: ['296872241029'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 203], mm: 25, sizeFrom: 'ruler', ground: CREAM, when: '2004',
  blurb: 'Fireworks over the mountains for Fernie’s first hundred years.',
  about: ['Fernie was founded as a city in 1904 and turned one hundred in 2004. Its pin sets off three fireworks over the ridge.', 'The big swinging FERNIE is the city’s own lettering, stitched round the edge here like a patch on a jacket.'],
  details: [
    { part: 'Fernie', label: 'The city’s lettering', words: 'The tall F reaches down past the other letters, and the last E kicks out a tail.' },
    { part: 'Mountains', label: 'The mountains', words: 'The peaks are drawn in black shadow and bare snow.' },
    { part: 'Ribbon', label: '1904 to 2004', words: 'An orange ribbon arches over “100 years”, written by hand.' },
    { part: 'Fireworks', label: 'Fireworks', words: 'One orange burst and one red one open over the right side.' }
  ],
  uses: [SITE],
  links: [{ label: 'Fernie identity', to: { view: 'gallery', logos: 'collected-municipality-fernie' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M9 0H291Q300 0 300 9V194Q300 203 291 203H9Q0 203 0 194V9Q0 0 9 0Z',
  draw(k) {
    const script = { x: 10, y: 23, w: 186, h: 108 }
    const edged = (colour, width) => `<g stroke="${colour}" stroke-width="${width}">${k.reuse(SITE, { ...script, all: colour }).replaceAll('stroke="none"', '')}</g>`
    const burst = (cx, cy, ends, colour, width) => k.l(ends.map(([x, y]) => `M${cx} ${cy}Q${((cx + x) / 2).toFixed(1)} ${((cy + y) / 2 - Math.hypot(x - cx, y - cy) * 0.17).toFixed(1)} ${x} ${y}`).join(''), colour, width)
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Evening haze', k.p('M74 108C96 92 128 78 150 70L176 66C190 68 200 80 202 100L140 128Z', HAZE), burst(186, 88, [[150, 84], [158, 72], [172, 64], [186, 60], [200, 65], [212, 76], [216, 90], [160, 100], [172, 106], [200, 104]], CREAM, 2)),
      k.layer('Mountains', k.p('M26 143L92 94L108 108L122 98L140 86L154 86L172 104L194 98L204 104L229 130L200 142H60Z', CREAM), k.p(k.traced(ID, 'slope') + k.traced(ID, 'mountains'), BLACK)),
      k.layer('Fernie', k.rot(3, 104, 78, edged(STITCH, 7.5) + edged(CREAM, 4.5) + k.reuse(SITE, { ...script, all: BLUE }))),
      k.layer('Fireworks',
        burst(224, 33, [[196, 12], [221, 9.500], [261, 20.500], [261, 41], [245, 51], [237, 70], [215, 57], [194, 47], [190, 30]], ORANGE, 2),
        burst(248, 107, [[204, 94], [233, 81], [288, 82], [294, 108], [268, 95], [278, 123], [272, 150], [256, 133], [243, 141], [222, 128], [211, 111]], RED, 2.3)),
      k.layer('Ribbon',
        k.p('M9.500 151.500C32 156 52 145 74 137L70 172C52 182 32 182 14 178L23 166Z', ORANGE), k.p('M263 151.500C240 156 220 145 198 137L204 172C222 182 242 182 259 178L250 166Z', ORANGE),
        k.p('M42 158C52 147 64 139 74 136L80 160L66 176L58 167Q50 164 42 158ZM230 158C220 147 208 139 198 136L192 160L207 176L215 167Q223 164 230 158Z', RUST),
        k.p('M74 137.500C112 120 160 120 198 137.500L209 176C168 147 106 147 64 176Z', ORANGE),
        k.pathText('1904-2004', { along: 'M75 160Q135 133 196 162', h: 15, w: 118, font: 'eb-garamond-700', fill: CREAM })),
      k.layer('100 years', k.p(k.traced(ID, 'years'), BLACK)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
