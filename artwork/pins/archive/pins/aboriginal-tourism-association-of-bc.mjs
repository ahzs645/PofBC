const MARK = 'public/identity-collected/tourism-partners/itbc-gold-hands.svg'
const BLACK = '#1b1a1a'

export default {
  id: 'aboriginal-tourism-association-of-bc',
  title: 'Aboriginal Tourism Association of BC', place: 'British Columbia', topic: 'public',
  listings: ['820437179654'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 236], mm: 28, sizeFrom: 'usual', ground: '#c3c8cc',
  blurb: 'Two open hands in warm gold, on an oval of antique silver.',
  about: [
    'The Aboriginal Tourism Association of British Columbia worked with Indigenous-owned tourism businesses across the province. It goes by Indigenous Tourism BC today.',
    'The two raised hands on this pin are the association’s own mark. The later organisation kept them for its own.'
  ],
  details: [
    { part: 'Hands', label: 'The hands', words: 'Two palms face outwards, thumbs apart, with a round space in the middle of each.' },
    { part: 'Name', label: 'The association’s name', words: 'Bold black capitals run round the rim outside a black ring.' }
  ],
  uses: [MARK],
  links: [],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 118A150 118 0 0 1 300 118A150 118 0 0 1 0 118Z',
  draw(k) {
    const box = { crop: [350.6, 724.1, 75, 46.05], x: 50, y: 53, w: 199, h: 129 }
    const ink = { cx: 150, cy: 118, h: 18, font: 'arimo-700', fill: BLACK, stroke: BLACK, strokeWidth: 1.300 }
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Ring', k.p(k.ellipse(150, 118, 116, 87), k.metal, BLACK, 4.200)),
      k.layer('Hands', k.reuse(MARK, { ...box, all: k.struck }).replace(/ stroke="none"/g, '').replace(/<path /g, `<path stroke="${k.struck}" stroke-width="1.6" stroke-linejoin="round" `), k.reuse(MARK, { ...box, all: '#e6a02c' })),
      k.layer('Name', k.arcText('ABORIGINAL TOURISM', { ...ink, r: 124, ry: 94, span: 142 }), k.arcText('ASSOCIATION OF BC', { ...ink, r: 141, ry: 110, inside: true, span: 116 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
