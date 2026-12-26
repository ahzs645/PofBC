const BLUE = '#1a1f9c'

export default {
  id: 'duncan-cowichan-summer-festival',
  title: 'Duncan Cowichan Summer Festival',
  place: 'Duncan',
  topic: 'festivals',
  listings: ['384952311142'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'ruler', ground: '#d6aa51',
  blurb: 'A blazing sun behind a blue mountain, on a disc of gold.',
  about: ['The Duncan Cowichan Summer Festival kept its pin to two things: bright gold and one strong blue.', 'The sun throws flames round a long flat hill, and four rows of ripples carry it down into the water.'],
  details: [
    { part: 'Sun', label: 'The sun', words: 'The rays are cut as separate blue flames, so the gold between them does the shining.' },
    { part: 'Mountain', label: 'The mountain', words: 'A long dark hill lies along the horizon, the one solid shape on the pin.' },
    { part: 'Water', label: 'The water', words: 'Each row of ripples is shorter than the last.' },
    { part: 'Name', label: 'Duncan Cowichan Summer Festival', words: 'Both lines are blue in the gold, with a dot at each side.' }
  ],
  links: [{ label: 'Duncan identity', to: { view: 'gallery', logos: 'collected-municipality-duncan' } }, { label: 'Cowichan Valley Regional District identity', to: { view: 'gallery', logos: 'collected-regional-district-cowichan-valley' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 150A150 150 0 0 1 300 150A150 150 0 0 1 0 150Z',
  draw(k) {
    const ripple = (x0, x1, y, n) => {
      const w = (x1 - x0) / n
      const dip = k.repeat(n, (i) => `Q${x0 + w * (i + 0.5)} ${y + 9} ${x0 + w * (i + 1)} ${y}`)
      const back = k.repeat(n, (i) => `Q${x1 - w * (i + 0.5)} ${y + 3.5} ${x1 - w * (i + 1)} ${y}`)
      return k.p(`M${x0} ${y}${[].concat(dip).join('')}${[].concat(back).join('')}Z`, BLUE, BLUE, 1.6)
    }
    const flame = (a, r0, r1, w) => k.p(k.shift(`M0 ${-r0}C${-w} ${-r0 - 6} ${-w * 0.2} ${-(r0 + r1) / 2} ${w * 0.4} ${-r1}C${w * 0.6} ${-(r0 + r1) / 2} ${w} ${-r0 - 5} 0 ${-r0}Z`, { x: 150, y: 158, turn: a }), BLUE)
    const word = { fill: BLUE, stroke: BLUE }
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Ring', k.c(150, 150, 106, 'none', BLUE, 5)),
      k.layer('Sun', k.l('M88 160A62 62 0 0 1 212 160', k.struck, 1.8), Array.from({ length: 25 }, (_, i) => flame(-96 + 8 * i, 66, i % 2 ? 82 : 90, 4.6))),
      k.layer('Mountain', k.p('M85 160V150Q93 143 104 143L112 139Q113 128 122 128Q140 131 152 129Q156 122 166 126Q180 127 186 136L212 146Q216 150 215 160Z', BLUE), k.l('M84 164H216', k.struck, 1.8)),
      k.layer('Water', ripple(87, 216, 172, 6), ripple(95, 208, 187, 5), ripple(106, 197, 201, 4), ripple(134, 167, 213, 2)),
      k.layer('Name',
        k.arcText('Duncan', { cx: 150, cy: 150, r: 117, h: 19, at: -44, span: 59, font: 'young-serif-400', ...word, strokeWidth: 1.5 }),
        k.arcText('Cowichan', { cx: 150, cy: 150, r: 117, h: 19, at: 34, span: 74, font: 'young-serif-400', ...word, strokeWidth: 1.5 }),
        k.arcText('SUMMER', { cx: 150, cy: 150, r: 138, h: 20, at: 227, inside: true, span: 72, font: 'cinzel-700', ...word, strokeWidth: 1.6 }),
        k.arcText('FESTIVAL', { cx: 150, cy: 150, r: 138, h: 20, at: 137, inside: true, span: 82, font: 'cinzel-700', ...word, strokeWidth: 1.6 }),
        k.c(23, 134, 3, BLUE), k.c(278, 146, 3, BLUE)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
