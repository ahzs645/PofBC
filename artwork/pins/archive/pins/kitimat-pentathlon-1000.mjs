const GREY = '#8f9d9a'
const DARK = '#50565a'
const ID = 'kitimat-pentathlon-1000'

export default {
  id: ID,
  title: 'Pentathlon 1000 Competitor, Kitimat',
  place: 'Kitimat',
  topic: 'games',
  listings: ['820444888188'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 296], mm: 28, sizeFrom: 'usual', ground: DARK, maker: 'Rodney, Ontario',
  blurb: 'Five events, five wedges, and a target where they meet.',
  about: [
    'A competitor in a Kitimat pentathlon earned this five-sided pin. It is all silver and grey, with rifles in the four upper wedges, a pistol in the lowest one and a target in the middle.',
    'The number 1000 sits on the bull’s eye.'
  ],
  details: [
    { part: 'Wedges', label: 'Five events', words: 'Each wedge holds the outline of one firearm, bent to fit its corner.' },
    { part: 'Target', label: 'The target', words: 'Rings of light and dark grey close in on the number 1000.' },
    { part: 'Kitimat', label: 'Kitimat', words: 'The host is on a little plate that squares off the bottom of the pentagon.' }
  ],
  links: [{ label: 'Kitimat identity', to: { view: 'gallery', logos: 'collected-municipality-kitimat' } }],
  backing: { pattern: 'stippled', fitting: 'bar-pin', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['RODNEY ONTARIO', 'CANADA'], style: 'raised' }] }, backSeen: true,
  cut: 'M146 1.500Q150 -1.500 154 1.500L296 100Q301 104 299 110L236 259L234 292Q234 296 230 296H70Q66 296 66 292L64 259L1 110Q-1 104 4 100Z',
  draw(k) {
    const g = k.metal
    const mirror = (d) => d + k.shift(d, { sx: -1, sy: 1, about: [150, 0] })
    const wedges = mirror('M143.500 28V73A86 86 0 0 0 66 134L17 121ZM17.500 129L62.500 141A88 88 0 0 0 98 227L70 256Z') + 'M104 228A88 88 0 0 0 196 228L221 259H79Z'
    return [
      k.layer('Ground', k.p(this.cut, DARK)),
      k.layer('Wedges', k.p(wedges, GREY, g, 3.200), k.p(k.traced(ID, 'rifles'), g, g, 0.9)),
      k.layer('Target', k.c(150, 158, 53, GREY, g, 3.400), k.c(150, 158, 32, DARK, g, 3.400), k.text('1000', { x: 150, y: 167, h: 18, w: 52, font: 'jost-500', fill: g, stroke: g, strokeWidth: 0.9 })),
      k.layer('Titles',
        k.arcText('PENTATHLON', { cx: 150, cy: 158, r: 62.500, h: 20, span: 138, font: 'jost-500', fill: g, stroke: g, strokeWidth: 0.9 }),
        k.arcText('COMPETITOR', { cx: 150, cy: 158, r: 73, h: 12, span: 98, inside: true, at: 180, font: 'jost-500', fill: g, stroke: g, strokeWidth: 0.7 })),
      k.layer('Kitimat', k.p(k.rect(150, 24, 0, 75, 266), GREY, g, 3), k.text('KITIMAT', { x: 150, y: 285, h: 14, w: 92, font: 'jost-500', fill: g, stroke: g, strokeWidth: 0.9 })),
      k.layer('Rim', k.p(this.cut, 'none', g, 10))
    ]
  }
}
