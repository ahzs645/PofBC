const BLACK = '#17151a'
const WHITE = '#e6e5ef'

export default {
  id: 'victoria-1994-klee-wyck',
  title: 'Klee Wyck, Victoria 94',
  place: 'Victoria',
  topic: 'games',
  listings: ['266142275630', '960092971634'], lot: true,
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [216, 300], mm: 18, sizeFrom: 'usual', ground: '#d6aa51', when: '1994',
  blurb: 'The Games’ killer whale leaps off a gold plate that carries its name.',
  about: [
    'This is the plainest portrait of the 1994 Commonwealth Games mascot: a killer whale in mid leap, with its name underneath and no sport to play.',
    '“Klee Wyck” is also the title of the first book by Emily Carr, the Victoria painter and writer.'
  ],
  details: [
    { part: 'Klee Wyck', label: 'The leap', words: 'The tail curls over the edge of the plate and the beak points up to the right. A medal hangs on its white chest.' },
    { part: 'Name', label: 'Its signature', words: 'The name is brushed on in quick slanting strokes, as if the whale had signed it.' },
    { part: 'Victoria 94', label: 'Victoria 94', words: 'The host city and year are in solid black letters.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M3 173Q14 168 17 160L14 144Q14 134 25 135C43 146 62 150 75 149Q84 147 84 138V108Q84 101 77 99L38 91Q29 87 32 79C38 66 58 54 75 51Q80 50 78 45C68 26 74 7 90 6C101 7 107 15 116 16C130 6 146 0 165 0C188 0 207 13 215 26Q218 32 212 36Q203 40 204 47Q208 60 203 66L195 71Q191 74 193 80C199 98 200 118 188 135Q184 140 178 136C171 130 160 125 151 123Q146 131 140 146Q134 162 141 168H203Q209 168 209 174L206 295Q206 300 200 300H5Q0 300 0 295Z',
  draw(k) {
    const g = k.metal
    const at = (name) => k.traced('victoria-1994-klee-wyck', name)
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Klee Wyck',
        k.p(at('black'), BLACK), k.p(at('white'), WHITE),
        k.p('M139 43C144 37 147 28 147 20Q147 13 152 10C164 5 182 7 190 12C200 18 206 26 205 30C189 37 170 36 154 39Z', BLACK), k.p('M136 37C133 25 138 13 146 10Q149 12 147 17C146 25 142 32 136 37Z', WHITE),
        k.p('M152 32C150 21 155 16 161 16C168 17 170 25 168 34Z', g), k.p('M156 30Q157 21 161 21Q165 22 164 30Z', BLACK), k.p('M158.500 29L160 25H162L163 29Z', g),
        k.p('M141 51Q150 45.500 162 45C168 56 180 62 196 63C190 70 178 74 163 81Q150 66 141 51Z', WHITE), k.p('M168 44C172 52 183 56 190 51C191 46 189 42 186 39.500Q178 44 168 44Z', '#8a3a94'),
        k.p('M172 81C182 88 190 99 190 111Q190 119 186 122C179 117 171 114 166 113C169 103 168 92 172 81Z', BLACK), k.l('M178 88Q186 98 186.500 112', g, 1.800),
        k.p(k.ellipse(152, 101, 13), BLACK, g, 2.800), k.l('M145 95L152 104Q154 97 161 93M152 104L148 111', g, 2.300)),
      k.layer('Name', k.p(at('script'), BLACK, BLACK, 1.300), k.c(131.500, 187, 10, g), k.c(131.500, 187, 8, 'none', BLACK, 1.600), k.text('R', { x: 132, y: 190.800, h: 7.600, font: 'arimo-700', fill: BLACK })),
      k.layer('Victoria 94', k.text('Victoria 94', { x: 106, y: 284, h: 28, w: 180, font: 'arimo-700', fill: BLACK })),
      k.layer('Rim', k.p(this.cut, 'none', g, 6))
    ]
  }
}
