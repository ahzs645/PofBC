import { lionsBadge } from './mcbride-lions-grizzly.mjs'

const [BLUE, SEA, WHITE] = ['#2b66a8', '#1d56a0', '#eef0f2']
const HULL = 'M2 231L5 219L11 213V205Q17 203 20 195L24 188L42 184L62 183L70 168Q78 161 88 163L92 170L102 167L104 157L130 155L189 152L190 158L196 159L195 168L207 170L212 187L222 187L225 191L254 183L278 183L263 210L257 237H9Z'

export default {
  id: 'prince-rupert-lions-cruise-ship',
  title: 'Prince Rupert Lions, cruise ship', place: 'Prince Rupert', topic: 'north',
  listings: ['187839330608'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 239], mm: 44, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'A blue and white ship swings on chains below its own name bar.',
  about: ['This Lions Club pin comes in two pieces. The town’s name is on a blue bar, and a ship hangs under it from real metal links, so it rocks when the wearer moves.', 'The ship is drawn with great care for something so small, down to its portholes, funnel and masts. Under the name, 19A-4 is the club’s place in the Lions’ own numbering.'],
  details: [
    { part: 'Ship', label: 'The ship', words: 'Rows of windows, a blue stripe that sweeps up to the bow and two rows of portholes.' },
    { part: 'Chains', label: 'The links', words: 'Three rings on each side join the ship to the bar.' },
    { part: 'Name bar', label: 'Prince Rupert, B.C., 19A-4', words: 'Thin gold letters on blue, in a gold frame.' },
    { part: 'Lions emblem', label: 'The Lions emblem', words: 'A gold medallion with a black centre stands on top of the bar.' }
  ],
  links: [{ label: 'Prince Rupert Lioness Club', to: { view: 'pins', pin: 'prince-rupert-lioness-club' } }, { label: 'Prince Rupert identity', to: { view: 'gallery', logos: 'collected-municipality-prince-rupert' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin', text: [{ lines: ['MADE IN', 'TAIWAN'], x: 0, y: 0.37, style: 'sunk' }] }, backSeen: true,
  post: { x: 0, y: -0.22 },
  cut: 'M142 8Q148 0 160.500 0Q173 0 179 9L181 14L184 19L183 25L180 30Q180 37 176 40L181 42H295Q298 43 298 46L300 86Q299 89 296 90H276L275 104L268 120Q266 126 265 132Q268 144 260 150L255 155V168Q259 174 258 182L280 182L265 211L258 239H8L0 232L3 218L9 212V203L15 201L18 194L22 187L24 184Q20 176 26 169L27 154Q16 148 15 136Q17 124 27 119L29 108L38 95V89H17L15 85L21 45L24 43.500H138L144 39Q141 35 141 30L137 26V19L141 14Z',
  // The bar and the ship touch only through the links, and the two middle rings are open.
  openings: [
    'M53 92L51 106L47 120Q53 128 51 138Q49 149 41 155V167Q45 172 44 180L48 179L45 156Q48 151 52 155L60 169L72 161Q80 157 89 160L92 168L100 164L101 157L97 150L90 150L87 141L90 137L104 132L107 124L110 131L118 131L118 140L124 144L123 151L130 153L190 149L192 156L198 157L197 166L209 168L214 185L223 185L226 188L237 184Q235 173 242 167V155Q229 148 229 137Q230 124 242 118L245 107L257 95V92Z',
    'M25 138A8 7.500 0 1 1 41 138A8 7.500 0 1 1 25 138Z',
    'M240 139.500A8 7.500 0 1 1 256 139.500A8 7.500 0 1 1 240 139.500Z'
  ],
  draw(k) {
    const m = k.metal
    const shape = (d, fill, w = 1.700) => k.p(d, fill, m, w)
    const line = (d, w = 1.700) => k.l(d, m, w)
    const dots = (list, r = 1.700) => list.map(([x, y]) => k.c(x, y, r, m)).join('')
    // A row of windows that climbs with the deck.
    const windows = (x, y, w, h, n, rise) => shape(`M${x} ${y}L${x + w} ${y - rise}V${y - rise + h}L${x} ${y + h}Z`, BLUE) + line(k.repeat(n - 1, (i) => { const t = (i + 1) / n; return `M${x + w * t} ${y - rise * t}V${y - rise * t + h}` }), 1.500)
    const link = (x, y, turn, rx, ry, w) => k.rot(turn, x, y, k.e(x, y, rx, ry, 'none', k.struck, w + 1.600) + k.e(x, y, rx, ry, 'none', m, w))
    return [
      k.layer('Ground', k.p(this.cut, k.struck)),
      k.layer('Chains', link(33, 137, 0, 15, 14.500, 4), link(248, 138, 0, 15, 14.500, 4), link(39.500, 111, 20, 7, 18, 4), link(259, 112, 24, 7, 18, 4), link(33.500, 163, 2, 3.500, 18, 3.600), link(248.500, 164, 0, 3.500, 18, 3.600), k.c(45, 95, 5.500, 'none', m, 3), k.c(267, 97, 5.500, 'none', m, 3), k.c(33, 178, 8, 'none', m, 3), k.c(248, 177, 8, 'none', m, 3)),
      k.layer('Name bar', k.p('M24 46L294 45L297 87L18 86Z', m), k.p('M26 49L292 48L293 81L21 80Z', BLUE), k.text('PRINCE RUPERT, B.C.', { x: 156, y: 65, h: 13, w: 244, font: 'jost-500', fill: m }), k.text('19A-4', { x: 156, y: 77, h: 7.500, w: 48, font: 'jost-500', fill: m })),
      k.layer('Lions emblem', k.p('M136 46L146 37H175L185 46Z', m), lionsBadge(k, 160.500, 19.500, 18.800, '#0c0b14')),
      k.layer('Masts', shape('M47 155L51 156L66 180H52Z', k.struck), k.p('M51 166L58 180H53Z', BLUE), shape('M88 142L104 135L118 133L116 140L122 146L120 153L130 156V162H100L104 157L98 148L92 148Z', k.struck), k.p('M91 142L96 139L98 146L93 147ZM110 134H115L114 138L110 137ZM112 144L120 147L119 151L112 148Z', BLUE), shape('M106 136H109L112 153L116 163L101 166L103 158L106 153Z', WHITE), line('M107 126V136M98 138L104 156', 2.400)),
      k.layer('Ship', shape(HULL, WHITE, 2.200), shape('M4 232L262 222L257 237H9Z', SEA), shape('M4 217Q50 219 96 214Q130 210 170 202L240 186Q252 186 260 200L262 213Q258 196 246 194Q240 193 230 196L160 210Q120 218 90 219Q40 223 4 221Z', BLUE), shape('M262 184H277L267 203Q266 192 262 184Z', SEA), line('M250 184Q262 190 264 210'),
        shape('M22 194L62 190V201L22 206Z', WHITE), k.p('M23 194L61 190V197L23 200Z', BLUE), line('M22 199L62 195M31 199V205M41 198V204M52 196V202M24 189L62 184M63 184L70 182V196Q68 204 62 204'),
        shape('M71 169Q78 162 87 163L90 190L71 193Z', WHITE), shape('M71 169Q78 162 87 163L88 167L71 171Z', BLUE), shape('M75 172H83V176H75Z', BLUE), line('M71 182L89 179'), shape('M92 171L99 189L92 190Z', BLUE), line('M70 194L105 190L110 183L150 180M93 170L130 161'),
        shape('M122 174L148 171L142 178H129Z', BLUE), shape('M121 166H130V171H121Z', BLUE), windows(152, 155, 37, 5, 8, 1.500), line('M142 163L148 161M138 167L148 165M151 171H157M161 170H167M170 169H175M178 169H195M185 163H195', 2), windows(116, 189, 31, 7, 5, 3), windows(116, 201, 48, 7, 8, 5), windows(174, 184, 34, 7, 6, 3), line('M154 197L178 191L222 187'), shape('M184 196L194 194L192 200L184 202Z', BLUE), shape('M210 208L228 208L229 220L219 219L218 213Z', BLUE),
        line('M91 195V198M94 195V197M97 194V198M100 193V198M104 192V197M93 206V208M97 205V208M101 204V210M105 204V210M109 203V210', 2), dots([[15, 212], [20, 212], [26, 212], [32, 212], [38, 212], [44, 212], [51, 212], [55, 212], [59, 212], [5, 228.500], [12, 228.500], [18, 228.500], [24, 228], [31, 228], [39, 228], [46, 227.500], [101, 226], [107, 225], [115, 225], [123, 224.500], [132, 224], [141, 224], [149, 223.500], [138, 218], [146, 217], [155, 216], [173, 213], [181, 211.500], [189, 210]]), k.p('M61 223H67V226H61Z', m)),
      k.layer('Rim', k.p(this.cut, 'none', m, 2.600), this.openings.map((d) => k.p(d, 'none', m, 2.600)).join(''))
    ]
  }
}
