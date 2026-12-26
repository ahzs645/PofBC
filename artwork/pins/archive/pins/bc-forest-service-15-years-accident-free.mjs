const GREEN = '#0d6b40'
const OLIVE = '#8a7c1d'
export const EMBLEM = 'artwork/pins/three-billionth-tree/source/shared-forest-service-outlined.svg'

export default {
  id: 'bc-forest-service-15-years-accident-free',
  title: 'BC Forest Service, 15 years accident free',
  place: 'British Columbia',
  topic: 'public',
  listings: ['820267454428'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [219, 300], mm: 20, sizeFrom: 'usual', ground: GREEN,
  blurb: 'Fifteen years in the woods without an accident, in green and gold.',
  about: ['Working in the bush is dangerous, so the Forest Service gave its people a pin for staying safe. This one is for fifteen years without an accident.', 'The service’s oval fills the middle, tree, mountains and all, with a gold ribbon wrapped beneath it.'],
  details: [
    { part: 'Years', label: '15 Years', words: 'The number of safe years runs across an olive panel at the top.' },
    { part: 'Emblem', label: 'The Forest Service oval', words: 'A tall evergreen stands over mountains and water, with the service’s name running round it.' },
    { part: 'Ribbon', label: 'Accident Free', words: 'A ribbon folds round the bottom of the pin, which is cut to follow it.' }
  ],
  uses: [EMBLEM],
  links: [{ label: 'BC Forest Service identity', to: { view: 'gallery', logos: 'collected-sub-bc-forest-service' } }],
  backing: { pattern: 'smooth', fitting: 'bare-post' }, backSeen: true,
  cut: 'M3 0H216Q219 0 219 3V243Q219 250 214 252Q209 256 212 264L217 279Q165 300 109.500 300Q54 300 2 279L7 264Q10 256 5 252Q0 250 0 243V3Q0 0 3 0Z',
  draw(k) {
    const line = [k.metal, 3.6]
    return [
      k.layer('Ground', k.p(this.cut, GREEN)),
      k.layer('Years', k.p('M0 0H219V48H0Z', k.metal), k.p('M10 9H209V45H10Z', OLIVE), k.text('15 YEARS', { x: 110, y: 33.500, h: 18.500, w: 160, track: 0.4, font: 'jost-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.8 })),
      k.layer('Panel', k.p('M0 40H10V252H0ZM209 40H219V252H209Z', k.metal), k.p('M8 222H211V266H8Z', OLIVE, ...line)),
      k.layer('Emblem', k.e(109.500, 151, 92, 107, k.metal), k.reuse(EMBLEM, { x: 25, y: 52, w: 169, h: 198, colours: { '#ffffff': k.metal, '#000000': GREEN } })),
      k.layer('Ribbon', k.l('M31 224L22 250M188 224L197 250', ...line),
        k.p('M22 249Q109.500 287 197 249L209 277Q109.500 309 10 277Z', OLIVE, k.metal, 4.5),
        k.pathText('ACCIDENT FREE', { along: 'M29 277Q109.500 301.500 190 277', h: 14, fit: true, font: 'jost-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.7 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 11))
    ]
  }
}
