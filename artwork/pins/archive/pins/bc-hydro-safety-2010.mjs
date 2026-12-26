import { paralympic2010 } from './bclc-vancouver-2010.mjs'
import { games2010 } from './vancouver-2010-british-columbia.mjs'

const WHITE = '#edf3ef'
const GREEN = '#3f8a2c'
const BLUE = '#1c7fae'
const NAVY = '#1d2a55'
const SITE = 'public/identity-collected/northern-bc-travel-guides/bc-hydro-for-generations-2012.svg'

/** The dome on its shoulders, `inset` units in from the die's edge. */
const dome = (inset) => {
  const [r, i] = [99.5 - inset, inset]
  const y = 92 + i * 0.450
  const x = Math.sqrt(r * r - (99.5 - y) ** 2)
  const at = (n) => +n.toFixed(2)
  return `M${i} ${300 - i}V${132 + i * 0.3}Q${i} ${104 + i * 0.5} ${at(111.5 - x)} ${at(y)}A${at(r)} ${at(r)} 0 0 1 ${at(111.5 + x)} ${at(y)}Q${223 - i} ${104 + i * 0.5} ${223 - i} ${132 + i * 0.3}V${300 - i}Z`
}

export default {
  id: 'bc-hydro-safety-2010',
  title: 'BC Hydro Safety, 2010 Winter Games',
  place: 'British Columbia',
  topic: 'games',
  listings: ['116684287565'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [223, 300], mm: 29, sizeFrom: 'ruler', ground: BLUE, when: '2010',
  blurb: 'A white hard hat wears the emblems of the 2010 Games, seen from straight above.',
  about: [
    'BC Hydro’s safety pin for the 2010 Winter Games is a hard hat, drawn from above with its ribs, its brim and its peak. The two Games emblems run down the middle like the stickers crews put on their own hats.',
    'The metal is cut to the shape of the hat’s crown, and a green line and a blue line follow it all the way round.'
  ],
  details: [
    { part: 'Hard hat', label: 'The hard hat', words: 'Fine gold lines draw the ridges of the shell and the wide curve of the peak.' },
    { part: 'Olympic emblem', label: 'The Olympic emblem', words: 'The stone figure and the rings, small enough to need a close look.' },
    { part: 'Paralympic emblem', label: 'The Paralympic emblem', words: 'Sky, sea and shore in one stone, over the three agitos.' },
    { part: 'BC Hydro', label: 'BC Hydro and Safety', words: 'The company’s green and blue name fills the peak, and Safety stands below it in plain blue capitals.' }
  ],
  links: [
    { label: 'BC Hydro identity', to: { view: 'gallery', logos: 'bc-hydro' } },
    { label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } }
  ],
  uses: [SITE],
  backSeen: false,
  cut: dome(0).replace('M0 300', 'M2 300Q0 300 0 298').replace('V300Z', 'V298Q223 300 221 300Z'),
  draw(k) {
    const m = k.metal
    const olympic = games2010(k, { x: 112.8, y: 45, s: 0.42, sy: 0.47, line: m, width: 1.7, colours: { head: '#3c8a34', arms: NAVY, body: '#4f83b8', left: '#dc4a34', right: '#e3a52c' } })
    const rings = games2010(k, { x: 111.5, y: 39.8, s: 0.43, rings: m, ringWidth: 3.3 }).rings
    const scene = paralympic2010(k, { x: 111.5, y: 144, foot: 178.5, s: 0.8, sx: 0.72, line: m, width: 2, ink: m, bold: 0.9, agitos: 0.9, colours: { sky: '#137fb4', sea: '#17407f', shore: GREEN } })
    /** A line and its mirror about the hat's middle. */
    const both = (d, width) => k.l(k.shift(d, { x: 112 }) + k.shift(d, { x: 112, sx: -1, sy: 1 }), m, width)
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Border', k.p(dome(2.5), BLUE), k.p(dome(5.4), GREEN, m, 1), k.p(dome(10.5), WHITE, m, 1.2)),
      k.layer('Hard hat',
        both('M-82 104L-89 106.5Q-93 108 -93.5 118L-94 135C-94 165 -88 205 -70 233C-56 251 -25 251.5 0 251.5', 3.9),
        both('M0 20.5C-10 20.5 -19 22.5 -23 26Q-25.5 28.5 -25.5 31.5L-43 37L-45.5 36.2C-54 40 -58 46 -58.5 52C-70 65 -78 81 -81 97C-83 120 -83 145 -79 162Q-77 171 -72.5 179.5L-75 184.5C-70 191 -62 198 -54.5 201.5Q-52.5 202 -50 196.5C-32 204 -12 207 0 207', 2.9),
        both('M-25.5 30L-26 60C-26 85 -28 105 -32 124C-35 141 -39 156 -42.5 172M-43 38L-42.5 58C-42.5 75 -42.5 88 -44 102M-58.5 52L-58.5 66C-58.5 80 -61 95 -63.5 111', 2.7)),
      k.layer('Olympic emblem', olympic.figure, rings),
      k.layer('Paralympic emblem', scene.stone, scene.agitos),
      k.layer('BC Hydro', k.reuse(SITE, { crop: [22.5, 40.9, 78.1, 14.1], x: 53, y: 213, w: 119, h: 23, colours: { '#4fb848': '#39ac4c', '#00aeef': '#0c86b6' } }),
        k.text('SAFETY', { x: 112, y: 281.5, h: 25, w: 159, font: 'arimo-400', fill: '#0c86b6' })),
      k.layer('Rim', k.p(this.cut, 'none', m, 5))
    ]
  }
}
