const BLUE = '#2a55a3'
const GREEN = '#2b5434'

export default {
  id: 'port-moody-city-of-the-arts',
  title: 'Port Moody, City of the Arts', place: 'Port Moody', topic: 'towns',
  listings: ['336914917301'],
  kind: 'enamel', enamel: 'hard', metal: 'gold', size: [300, 214], mm: 22, sizeFrom: 'ruler', ground: BLUE,
  cut: 'M0 150A150 150 0 0 1 300 150V210Q300 214 296 214H4Q0 214 0 210Z',
  blurb: 'Town, inlet and mountain under a golden arch, like the view from the water.',
  about: ['Port Moody sits at the head of Burrard Inlet, with the hills right behind. The pin sets that view under an arch: blue sky, a dark green mountain, a gold line of rooftops with a sail in front, and rippling water.', 'The name goes over the top in deco capitals. The city’s other name, “City of the Arts”, gets the blue panel below.'],
  details: [
    { part: 'Name', label: 'Port Moody', words: 'Green capitals are set into the wide gold arch, with slim slots inside the round letters.' },
    { part: 'View', label: 'Mountain and inlet', words: 'A gold ridge line splits sky from forest, and fine gold waves cross the blue water.' },
    { part: 'City of the Arts', label: 'City of the Arts', words: 'Loose gold lettering, as if written with a broad pen, over a stripe of green.' }
  ],
  links: [{ label: 'Port Moody identity', to: { view: 'gallery', logos: 'collected-municipality-port-moody' } }],
  draw(k) {
    const m = k.metal
    const wave = (y, x0, step, high) => `M${x0} ${y}` + Array.from({ length: Math.ceil((244 - x0) / step) }, (_, i) => `q${step / 2} ${i % 2 ? high : -high} ${step} 0`).join('')
    const said = (words, x, h, w, font = 'eb-garamond-500i') => k.text(words, { x, y: 190, h, w, align: 'left', font, fill: m, stroke: m, strokeWidth: 1.700 })
    const half = (r) => `M${150 - r} 148A${r} ${r} 0 0 1 ${150 + r} 148Z`
    return [
      k.layer('Ground', k.p(this.cut, BLUE)),
      k.layer('Arch', k.p('M9 148A141 141 0 0 1 291 148Z', m)),
      k.layer('View',
        `<clipPath id="view"><path d="${half(99)}"/></clipPath><g clip-path="url(#view)">`,
        k.p(k.rect(210, 110, 0, 45, 45), BLUE),
        k.p('M40 122V92L62 84Q76 80 90 86Q104 92 118 89Q132 84 146 78Q160 77 172 69Q186 63 204 66Q236 84 252 122Z', GREEN, m, 4.500),
        k.p('M40 118H62Q66 114 73 117L76 119L88 97L93 96L95 118L104 114L111 118L114 109H119L121 116L131 119H147Q150 109 160 110Q165 114 173 116L183 113L186 108H193L196 104H212L215 114L222 109H236L242 118V123H40Z', m),
        k.l(`M48 127H78M100 127H246${wave(131.500, 48, 16, 3)}${wave(136, 56, 16, -3)}${wave(142, 40, 20, 5)}${wave(142, 40, 20, -5)}`, m, 1.900), '</g>',
        k.l('M51 148A99 99 0 0 1 249 148', m, 3)),
      k.layer('Name', k.arcText('PORT', { cx: 150, cy: 150, r: 106, h: 25, at: -50, span: 62, font: 'limelight-400', fill: GREEN, stroke: GREEN, strokeWidth: 2.600 }), k.arcText('MOODY', { cx: 150, cy: 150, r: 106, h: 25, at: 36, span: 86, font: 'limelight-400', fill: GREEN, stroke: GREEN, strokeWidth: 2.600 })),
      k.layer('Panel', k.p(k.rect(300, 58, 0, 0, 156), BLUE), k.p(k.rect(300, 12, 0, 0, 202), GREEN), k.l('M0 154H300M0 201H300', m, 3)),
      k.layer('City of the Arts', said('C', 26, 27, 25), said('ity', 53, 22, 35), said('of', 100, 21, 24), said('the', 134, 21, 42), k.text('A', { x: 188, y: 190, h: 32, w: 28, align: 'left', font: 'eb-garamond-400', fill: m, stroke: m, strokeWidth: 1.700 }), said('rts', 219, 20, 44)),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
