import { lionsBadge } from './mcbride-lions-grizzly.mjs'
const [WOOD, BLACK, WHITE] = ['#bd9764', '#1c1310', '#f2efe6']
const [CX, CY, R] = [136, 163, 101]
const n = (v) => +v.toFixed(1)
/** The bark, a slightly bumpy edge, from one bearing to another. */
const bark = (from, to) => Array.from({ length: Math.round((to - from) / 4) + 1 }, (_, i) => { const a = (from + (to - from) * i / Math.round((to - from) / 4)) * Math.PI / 180; const r = R + (i % 2 ? 1.200 : -0.600); return `L${n(CX + r * Math.sin(a))} ${n(CY - r * Math.cos(a))}` }).join('')
/** Saw teeth between two points. */
const teeth = ([x, y], [u, v], count) => Array.from({ length: count }, (_, i) => `L${n(x + (u - x) * (i + 0.5) / count)} ${n(y + (v - y) * (i + 0.5) / count + 4)}L${n(x + (u - x) * (i + 1) / count)} ${n(y + (v - y) * (i + 1) / count)}`).join('')
const HANDLE = [272, 'Q267 38 268 25Q270 0 283 0Q296 1 297 24Q297 38 292 46']

export default {
  id: 'valemount-lions-axe',
  title: 'Valemount Lions axe and saw', place: 'Valemount', topic: 'north',
  listings: ['187843675281'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 265], mm: 40, sizeFrom: 'ruler', ground: WOOD,
  blurb: 'A two-man saw, a sawn log and an axe, all made into one Lions Club pin.',
  about: ['The Valemount Lions built their pin out of logging tools. A long crosscut saw lies over the end of a log, with a handle standing up at each end and the club’s name along the blade.', 'The log shows its growth rings, and an axe leans across it with its head hanging past the bark.'],
  details: [
    { part: 'Saw', label: 'The saw', words: 'The teeth are cut right into the lower edge of the metal.' },
    { part: 'Log', label: 'The log', words: 'Broken rings circle the centre of the wood, with B.C. and Canada set among them.' },
    { part: 'Axe', label: 'The axe', words: 'A black handle and a double striped head, laid corner to corner.' },
    { part: 'Lions badge', label: 'The Lions badge', words: 'The club’s round badge sits on the upper part of the log.' }
  ],
  links: [{ label: 'Valemount identity', to: { view: 'gallery', logos: 'collected-municipality-valemount' } }],
  backing: { pattern: 'woven', fitting: 'bar-pin' }, backSeen: true,
  cut: `M0 50Q0 46 4 46H14Q8 38 8 28Q10 2 21 2Q32 3 33 24Q32 38 27 46H${HANDLE[0]}${HANDLE[1]}H297Q300 46 300 50V74${teeth([300, 74], [214, 89], 14)}${bark(47, 57)}L229 101Q233 99 235 103L243 116Q244 120 240 122L231 126${bark(69, 226)}L44 242Q26 222 15 193L38 177${bark(262, 314)}${teeth([62, 91], [0, 78], 11)}Z`,
  draw(k) {
    // Broken growth rings, kept clear of the lettering.
    const rings = k.repeat(9, (j) => { const r = 11 + 10 * j; let d = ''; for (let a = 17 * j; a < 360 + 17 * j; a += 40 + (j * 13) % 30) { const at = (t) => [CX + r * Math.sin(t * Math.PI / 180), CY - r * Math.cos(t * Math.PI / 180)]; const [p, q] = [at(a), at(a + 30 + (j * 7) % 14)]; const busy = [p, q, at(a + 18)].some(([x, y]) => (x > 82 && x < 220 && y > 194 && y < 224) || (x > 166 && x < 226 && y > 150 && y < 178)); if (!busy) d += `M${p.map(n).join(' ')}A${r} ${r} 0 0 1 ${q.map(n).join(' ')}` } return d })
    const word = (text, o) => k.text(text, { font: 'jost-500', fill: k.struck, stroke: k.struck, strokeWidth: 0.8, ...o })
    const handle = (x, y) => k.move(x, y, k.p('M-4 44Q-11 36 -9.500 24Q-8 6 0 6Q8 7 9 22Q9 36 4 44V62Q4 67 0 67Q-4 67 -4 62Z', BLACK, k.metal, 2.200) + k.l('M-9 34H9', k.metal, 2) + k.c(0, 52, 1.300, k.metal) + k.c(0, 60, 1.300, k.metal))
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Saw', k.p('M3 49H297V72L214 86L190 96H86L62 88L3 76Z', WHITE), handle(20.500, 0), handle(282, -1.500), word('VALEMOUNT LIONS CLUB', { x: 148, y: 62, h: 9.500, w: 216 })),
      k.layer('Log', k.c(CX, CY, 97, WOOD, k.metal, 5), k.l(rings, k.struck, 2.400), k.c(CX, CY, 4, k.struck)),
      k.layer('Words', word('B.C.', { x: 197, y: 173, h: 17, w: 50 }), word('CANADA', { x: 151, y: 218, h: 19, w: 122 })),
      k.layer('Lions badge', lionsBadge(k, 100, 117, 27)),
      k.layer('Axe', k.p('M46 187L230 104L238 118L64 211Z', BLACK, k.metal, 3.400), k.p('M18 194L47 175L53 184Q56 200 70 221L45 239Q28 220 18 194Z', BLACK, k.metal, 3.400), k.p('M19.500 195L46 177L51 185L25 204ZM41 233L45 238L68 221L63 212L37 229Z', WHITE, k.metal, 2.200)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 4.500))
    ]
  }
}
