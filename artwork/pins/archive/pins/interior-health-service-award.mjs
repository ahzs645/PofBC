const SYMBOL = 'public/identity-collected/interior-health/interior-health-symbol-2024-strategic-direction.svg'

export default {
  id: 'interior-health-service-award',
  title: 'Interior Health service award', place: 'Interior', topic: 'public',
  listings: ['920195629264'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 190], mm: 18, sizeFrom: 'usual', ground: '#7d5721',
  blurb: 'The health authority’s leaping figure, alone in gold on a rough gold field.',
  about: [
    'Interior Health runs hospitals and clinics across the southern Interior. This small award in 10 karat gold fill carries its symbol and nothing else, not even a name.',
    'Two strokes and a dot make a person with arms thrown wide. The longer stroke swings right round underneath.'
  ],
  details: [
    { part: 'Figure', label: 'The figure', words: 'The smooth figure stands proud of the field, polished like the rim.' },
    { part: 'Field', label: 'The field', words: 'The ground is pebbled all over, so that the plain shapes catch the light.' }
  ],
  uses: [SYMBOL],
  links: [{ label: 'Interior Health identity', to: { view: 'gallery', logos: 'collected-interior-health' } }],
  backing: { pattern: 'stippled', fitting: 'bare-post', text: [{ lines: ['1/20', '10KT', 'GF'], x: 0.24, y: 0, style: 'sunk' }] }, backSeen: true,
  cut: 'M0 95A150 95 0 0 1 300 95A150 95 0 0 1 0 95Z',
  draw(k) {
    // A pebbled field: loose round grains, closer together than they are wide.
    let seed = 7
    const next = () => (seed = seed * 16807 % 2147483647) / 2147483647
    let dots = ''
    for (let y = 8; y < 184; y += 5.200) for (let x = 5; x < 297; x += 5.200) {
      const [px, py] = [x + (next() - 0.5) * 4.500, y + (next() - 0.5) * 4.500]
      if (((px - 150) / 143) ** 2 + ((py - 95) / 88) ** 2 < 1) dots += `M${px.toFixed(1)} ${py.toFixed(1)}h${(0.4 + next() * 1.800).toFixed(1)}`
    }
    return [
      k.layer('Ground', k.p(this.cut, k.struck)),
      k.layer('Field', k.l(dots, k.metal, 3.400)),
      k.layer('Figure', k.reuse(SYMBOL, { x: 50, y: 34, w: 208, h: 121, all: k.struck }).replace(/ stroke="none"/g, '').replace(/<path /g, `<path stroke="${k.struck}" stroke-width="1.8" `), k.reuse(SYMBOL, { x: 50, y: 34, w: 208, h: 121, all: k.metal })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 15))
    ]
  }
}
