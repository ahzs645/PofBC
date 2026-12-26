import { EMBLEM } from './bc-forest-service-15-years-accident-free.mjs'
const GREEN = '#0b6b3a'
const BLUE = '#1c93e4'

export default {
  id: 'kamloops-fire-centre',
  title: 'Kamloops Fire Centre',
  place: 'Kamloops',
  topic: 'public',
  listings: ['315831940287'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [274, 300], mm: 24, sizeFrom: 'ruler', ground: '#d6aa51',
  blurb: 'The other KFC: the crews who fight wildfires from Kamloops.',
  about: ['KFC here means the Kamloops Fire Centre, which looks after wildfires for the Forest Service across the dry country round Kamloops.', 'The initials take the top of a plain gold shield, with the service’s green oval tucked into the lower corner.'],
  details: [
    { part: 'Initials', label: 'KFC', words: 'Three tall green letters, sunk into the gold.' },
    { part: 'Emblem', label: 'The Forest Service oval', words: 'The service’s tree stands on bare gold against a bright blue sky.' },
    { part: 'Name', label: 'Kamloops Fire Centre', words: 'The name in full, for anyone who was expecting chicken.' }
  ],
  uses: [EMBLEM],
  links: [{ label: 'BC Forest Service identity', to: { view: 'gallery', logos: 'collected-sub-bc-forest-service' } }, { label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }, { label: 'Kamloops · reporting header and four boxes', to: { view: 'signs', sign: 'kamloops-2023' } }],
  backing: { pattern: 'pebbled' }, backSeen: true,
  cut: 'M0 32L27 9Q75 15 105 12.500Q125 10 137 0Q149 10 169 12.500Q199 15 247 9L274 32V190C274 234 246 260 205 280Q172 297 137 300Q102 297 69 280C28 260 0 234 0 190Z',
  draw(k) {
    const [x, y] = [210.500, 176]
    // The crown and the woods on the left are one shape on the emblem, and the trunk another.
    const tree = k.reuse(EMBLEM, { crop: [182.700, 134.300, 150, 251], x: 182, y: 125, w: 27.200, h: 45.500, drop: ['#ffffff'], all: GREEN }) +
      k.reuse(EMBLEM, { crop: [330, 567, 20, 10], x: 208.700, y: 203.400, w: 3.620, h: 1.810, drop: ['#ffffff'], all: GREEN })
    const green = { font: 'arimo-700', fill: GREEN }
    const gold = { font: 'jost-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.4 }
    return [
      k.layer('Ground', k.p(this.cut, k.metal), k.p(this.cut, 'none', k.struck, 9), k.p(this.cut, 'none', k.metal, 6)),
      k.layer('Initials', k.text('KFC', { x: 138, y: 79, h: 45, w: 113, ...green })),
      k.layer('Name', k.text('KAMLOOPS', { x: 81, y: 141, h: 19.500, w: 124, ...green }), k.text('FIRE', { x: 80, y: 168.500, h: 19.500, w: 46, ...green }), k.text('CENTRE', { x: 80, y: 196, h: 19.500, w: 85, ...green })),
      k.layer('Emblem', k.e(x, y, 58.500, 73.500, GREEN), k.e(x, y - 1, 41.500, 55, BLUE, k.metal, 3),
        k.p(`M${x - 40} 194L188 192L200 186L210 180L221 187L230 185L240 191L${x + 39} 195Q246 230 ${x} 230Q176 230 ${x - 40} 194Z`, k.metal),
        k.p('M176 205Q192 199 207 204V207Q190 205 177 209ZM214 204Q230 199 246 205L244 209Q230 205 214 207ZM190 222Q210 214 232 222Q222 230 210.500 230Q199 230 190 222Z', GREEN),
        tree.replace(/stroke="none"/g, `stroke="${k.metal}" stroke-width="1.900"`).replaceAll(`fill="${GREEN}"`, `fill="${k.metal}"`), tree,
        k.arcText('FOREST SERVICE', { cx: x, cy: y, r: 45, ry: 59, h: 11, at: 0, span: 150, ...gold }),
        k.arcText('BRITISH COLUMBIA', { cx: x, cy: y, r: 55.500, ry: 70, h: 11, at: 180, inside: true, span: 158, ...gold }),
        k.p(k.star(159.500, 170, 4.500, 2.500, 4), k.metal), k.p(k.star(261.500, 170, 4.500, 2.500, 4), k.metal))
    ]
  }
}
