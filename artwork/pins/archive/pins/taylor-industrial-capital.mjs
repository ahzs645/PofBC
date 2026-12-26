const ID = 'taylor-industrial-capital'
const [MAROON, NAVY, BROWN, SMOKE] = ['#7a1a17', '#1a2733', '#8a4322', '#75662e']

export default {
  id: ID,
  title: 'District of Taylor, The Industrial Capital', place: 'Taylor', topic: 'north',
  listings: ['137971273053'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'ruler', ground: MAROON,
  blurb: 'Two tall stacks smoke over a gas plant, on a pin proud to call itself industrial.',
  about: ['Most town pins choose an animal or a mountain. Taylor, on the Peace River, chose its plant and named itself The Industrial Capital.', 'Pipes, tanks and stacks stand out in dark enamel on bare gold, inside a maroon ring.'],
  details: [
    { part: 'Stacks', label: 'The stacks and the smoke', words: 'One plume rolls right across the top of the picture before it curls back.' },
    { part: 'Plant', label: 'The plant', words: 'A ring of short bars and blocks maps out the pipes, sheds and tanks.' },
    { part: 'Words', label: 'The Industrial Capital', words: 'Gold capitals run all the way round, from the slogan to District of Taylor, B.C., Canada.' }
  ],
  links: [{ label: 'Taylor identity', to: { view: 'gallery', logos: 'collected-municipality-taylor' } }, { label: 'Flag of the District of Taylor', to: { view: 'flags', flag: 'cha-2277-flag-2' } }],
  backing: { pattern: 'lettered', fitting: 'bare-post', repeat: 'TAIWAN' }, backSeen: true,
  draw(k) {
    const arc = (text, o) => k.arcText(text, { cx: 150, cy: 150, h: 12.500, font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 0.6, ...o })
    return [
      k.layer('Ground', k.c(150, 150, 150, MAROON), k.c(150, 150, 120, k.metal)),
      k.layer('Stacks', k.p(k.traced(ID, 'smoke'), SMOKE), k.p('M180 68H186L182 222H174ZM197 68H204L199 222H190Z', NAVY, NAVY, 1.500)),
      k.layer('Plant', k.p(k.traced(ID, 'plant'), NAVY), k.p(k.traced(ID, 'haze'), SMOKE), k.p(k.traced(ID, 'brown'), BROWN), k.rot(-15, 243, 183, k.e(243, 183, 6.500, 8.800, '#3d1410'))),
      k.layer('Words', arc('THE  INDUSTRIAL  CAPITAL', { r: 127, span: 116 }), arc('DISTRICT OF TAYLOR  B C  CANADA', { r: 139, inside: true, span: 163 })),
      k.layer('Rim', k.c(150, 150, 147, 'none', k.metal, 8))
    ]
  }
}
