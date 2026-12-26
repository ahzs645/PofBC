const CREAM = '#ebe6d9'
const RED = '#cb1330'

export default {
  id: 'nanaimo-loves-finland',
  title: 'Nanaimo loves Finland', place: 'Nanaimo', topic: 'towns',
  listings: ['236882729209'],
  kind: 'round', size: [300, 300], mm: 46, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'A red maple leaf and a greeting from Vancouver Island to the far north of Europe.',
  about: ['Red on cream, and a very plain message: Nanaimo, Canada, loves Finland.', 'The maple leaf has lost its stem, so it sits neatly in the middle of the ring of words.'],
  details: [
    { part: 'Maple leaf', label: 'The maple leaf', words: 'Canada’s leaf, drawn wide with a flat foot in place of a stem.' },
    { part: 'Words', label: 'Nanaimo loves Finland', words: 'The sentence starts on the left, goes over the top and finishes along the bottom.' }
  ],
  links: [{ label: 'Nanaimo identity', to: { view: 'gallery', logos: 'collected-municipality-nanaimo' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  draw(k) {
    const letters = { cx: 148, cy: 148, font: 'archivo-black-400', fill: RED, stroke: RED, strokeWidth: 0.4 }
    return [
      k.layer('Ground', k.p(k.rect(340, 340, 0, -20, -20), CREAM)),
      k.layer('Maple leaf', k.p('M145 60L160 85Q162 87 164 86L178 80L168 122Q168 129 173 124L193 104L197 113Q198 115 201 115L227 112L221 135Q221 138 223 139L231 144L191 177Q189 179 190 182L194 198Q169 194 145 193Q121 194 96 198L100 182Q101 179 99 177L59 144L67 139Q69 138 69 135L63 112L89 115Q92 115 93 113L97 104L117 124Q122 129 122 122L112 80L126 86Q128 87 130 85Z', RED, RED, 1.500)),
      k.layer('Words', k.arcText('NANAIMO', { ...letters, r: 115, h: 22, at: -38, span: 66 }), k.arcText('CANADA', { ...letters, r: 115, h: 22, at: 39, span: 65 }), k.arcText('LOVES', { ...letters, r: 134, h: 24, at: 229, span: 52, inside: true }), k.arcText('FINLAND', { ...letters, r: 134, h: 24, at: 147, span: 78, inside: true }))
    ]
  }
}
