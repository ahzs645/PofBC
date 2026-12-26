const BLUE = '#1d5699'
const ROSE = '#e3c3a4'

export default {
  id: 'bc-government-retired-employees-60th',
  title: 'BC Government Retired Employees, 60th anniversary',
  place: 'British Columbia',
  topic: 'public',
  listings: ['138019374938'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [274, 300], mm: 25, sizeFrom: 'usual', ground: BLUE,
  blurb: 'A Steller’s jay keeps watch over sixty years of retired public servants.',
  about: ['The British Columbia Government Retired Employees Association marked its 60th anniversary with the province’s own bird.', 'The Steller’s jay sits with its back to us and looks over its shoulder, crest up, its long tail reaching down past the edge of the oval.'],
  details: [
    { part: 'Jay', label: 'The Steller’s jay', words: 'The provincial bird, in deep blue with every feather edge a line of raised metal.' },
    { part: 'Name', label: 'The association’s name', words: 'The full name runs right round the oval, with a dot on each side to part the two halves.' },
    { part: 'Ribbon', label: '60th Anniversary', words: 'The anniversary has a broad curved band of its own, which gives the pin its anchor shape.' }
  ],
  links: [],
  cut: 'M138.500 0A109 122.500 0 0 1 226 196L268 208Q275 210 273 216C257 263 205 300 139 300C72 300 18 263 1 217Q-1 211 5 208L51 196A109 122.500 0 0 1 138.500 0Z',
  draw(k) {
    const cx = 138.500
    const edge = [k.metal, 3]
    const name = { font: 'archivo-narrow-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.5 }
    return [
      k.layer('Ground', k.p(this.cut, BLUE)),
      k.layer('Ribbon', k.l('M-6 207L51 198M226 198L280 207', k.metal, 6),
        k.arcText('60th Anniversary', { cx, cy: 122, r: 157, h: 21, at: 180, inside: true, span: 95, font: 'arimo-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.4 })),
      k.layer('Name', k.p(k.ellipse(cx, 122.500, 107, 120), BLUE, k.metal, 5), k.e(cx - 1.500, 117.500, 72, 92.500, ROSE, k.metal, 5),
        k.arcText('BRITISH COLUMBIA GOVERNMENT', { cx, cy: 120, r: 80.500, ry: 99.500, h: 16, at: 0, span: 167, ...name }),
        k.arcText('RETIRED EMPLOYEES ASSOCIATION', { cx, cy: 120, r: 96, ry: 113, h: 16, at: 180, inside: true, span: 167, ...name }),
        k.c(49.500, 114, 3.600, k.metal), k.c(225.500, 114, 3.600, k.metal)),
      k.layer('Branch', k.l('M70 180Q86 172 100 172Q112 165 124 169L136 172M98 175L108 150L113 142M104 172L112 158L118 168M170 150L183 162L206 158M178 160L196 173', k.metal, 3.200)),
      k.layer('Jay',
        k.p('M156 60Q168 58 177 62Q182 66 178 71Q170 76 156 76Z', k.metal), k.l('M160 67.500H174', k.struck, 2),
        k.p('M137 37L133 42L129.500 42L128 52L124 63L117 75L112 82L103 91Q99.500 106 102 124L105 133Q109 150 120 163L132 174L138 164L141 164L142 206Q168 212 190 196L200 178L183 162L163 141Q170 128 168 112Q164 98 154 84L156 74L155 60L147 49Z', BLUE, ...edge),
        k.p('M137 37L133 42L129.500 42L128 52L124 63L117 75L112 82L103 91Q99.500 106 102 124L105 133Q109 150 120 163L132 174L138 164L141 164L142 206Q168 212 190 196L200 178L183 162L163 141Q170 128 168 112Q164 98 154 84L156 74L155 60L147 49Z', BLUE),
        k.l('M133 95Q140 104 141 116L144 128L142 134L144 147L139 164M104 132Q110 122 111 116Q116 124 123 129L131 114M123 129Q125 142 134 158L138 164M158 131L159 140L149 141M147 208L148 193M162 208L168 202M180 173L188 183M178 189L186 198M190 178L186 186', k.metal, 3),
        k.e(120, 89, 2, 3.600, k.metal), k.e(150, 93.500, 2, 3.200, k.metal), k.e(150.500, 101, 2, 3, k.metal), k.c(151, 60, 2.400, k.metal)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9))
    ]
  }
}
