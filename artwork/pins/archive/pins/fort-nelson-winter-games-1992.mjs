const NAVY = '#141b52'
const WHITE = '#f1f0ee'
const GREEN = '#1f6b48'
const BLACK = '#17151a'
const ID = 'fort-nelson-winter-games-1992'

export default {
  id: ID,
  title: 'Highlight ’92, Fort Nelson',
  place: 'Fort Nelson',
  topic: 'games',
  listings: ['137957011291'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 27, sizeFrom: 'ruler', ground: NAVY, when: '1992',
  blurb: 'A dog team runs home under the northern lights.',
  about: [
    'Fort Nelson hosted the Northern B.C. Winter Games in 1992 and called them Highlight ’92. The name fits the picture: curtains of northern lights hang over a mountain in navy, green and gold.',
    'Below them a musher runs behind a loaded sled and a team of dogs.'
  ],
  details: [
    { part: 'Northern lights', label: 'Northern lights', words: 'Jagged gold rays climb from a green band into the dark, with a snowy mountain underneath.' },
    { part: 'Dog team', label: 'The dog team', words: 'The musher, the sled and the dogs are one long silhouette, racing from left to right.' },
    { part: 'Highlight', label: 'Highlight ’92', words: 'The name of the Games stands in black letters on a solid gold plate.' },
    { part: 'Ring', label: 'The ring', words: 'The full name of the Games goes round the top and Fort Nelson, B.C. round the bottom.' }
  ],
  links: [
    { label: 'Tourism Northern Rockies identity', to: { view: 'gallery', logos: 'collected-tourism-northern-rockies' } }
  ],
  backing: { pattern: 'stippled' }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const g = k.metal
    const word = { cx: 150, cy: 151, font: 'young-serif-400', fill: g, stroke: g, strokeWidth: 0.5 }
    const plate = (words, x, y, h, w) => [g, BLACK].map((fill, i) => k.text(words, { x, y, h, w, font: 'marcellus-400', fill, stroke: fill, strokeWidth: i ? 1.8 : 9 }))
    const rays = 'M89 122L87 108L95 113L93 97L102 107L101 87L110 99L107 80L118 93L115 73L125 89L121 70L133 88L129 66L141 87L137 63L146 86L146 62L151 86L155 61L158 89L163 72L166 95L171 74L174 99L179 76L182 101L187 79L190 106L195 83L197 111L203 88L205 117L209 95L212 122L216 104L216 126'
    const lines = [plate('H', 72, 215.500, 29, 28), plate('IGHLIGH', 155.500, 205, 18.500, 128), plate('T', 238.500, 215.500, 29, 25), plate('92', 157, 257, 34, 48), plate('’', 125, 257, 34)]
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Disc', k.c(150, 151, 119.500, WHITE, g, 5)),
      `<g id="pa-northern-lights" data-part="Northern lights"><clipPath id="disc"><path d="${k.ellipse(150, 151, 112.500)}"/></clipPath><g clip-path="url(#disc)">${k.p(k.traced(ID, 'art'), g)}${k.p(k.traced(ID, 'sky'), NAVY)}${k.p(`M82 130C84 100 108 57 153 57C196 57 224 94 224 136L214 134C204 116 184 101 160 97C158 92 154 91 145 92C120 95 100 112 90 129Z`, g)}${k.p(`M84 128C86 100 110 59 153 59C194 59 222 94 222 134L216 112C196 84 176 80 158 72H140C116 78 100 92 88 118Z`, NAVY)}${k.p('M90 129L92 118C104 100 122 84 142 80H156L160 90C184 96 204 108 215 132C204 116 184 101 160 97C158 92 154 91 145 92C120 95 100 112 90 129Z', GREEN)}${k.l(rays, g, 3)}${k.l('M90 129C100 112 120 95 145 92C154 91 158 92 160 97C184 101 204 116 215 133', g, 3.400)}</g></g>`,
      k.layer('Dog team', k.p('M42 158H262L271 162L250 179H60Z', g), k.p('M52 163.500H262L247 175H60Z', BLACK), k.p('M50 166H69V169.500H53ZM137 163H171V168.500H137ZM234 166H254L250 169.500H234Z', g)),
      k.layer('Highlight', k.p('M54 182.500H254V190H54Z M90 206H226V216H90Z', g), lines.map(([a]) => a), lines.map(([, b]) => b)),
      k.layer('Ring', k.arcText('1992 Northern B.C. Winter Games', { ...word, r: 126.500, h: 18, span: 212, at: -2 }), k.arcText('Fort Nelson, B.C.', { ...word, r: 143.500, h: 18.500, span: 108, at: 180, inside: true }), k.c(31, 216, 4.500, g), k.c(271, 216, 4.500, g)),
      k.layer('Rim', k.p(this.cut, 'none', g, 8))
    ]
  }
}
