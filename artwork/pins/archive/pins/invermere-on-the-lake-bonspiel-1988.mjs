const BLUE = '#1f3f9e'
const WHITE = '#e8eef4'
const ICE = '#a9bbd2'
const GREEN = '#0f5638'

export default {
  id: 'invermere-on-the-lake-bonspiel-1988',
  title: 'On the Lake Bonspiel, 1988',
  place: 'Invermere',
  topic: 'festivals',
  listings: ['296872246681'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 272], mm: 25, sizeFrom: 'ruler', ground: WHITE, when: '1988',
  blurb: 'A curler slides out below the peaks, with the lake in the name.',
  about: ['Invermere stands on the shore of Lake Windermere, and the On the Lake Bonspiel put curling right beside the water in its name. This is the pin from 1988.', 'Its shape is the whole setting in one outline: a snowy peak above, a round of ice below and a blue banner in between.'],
  details: [
    { part: 'Curler', label: 'The curler', words: 'A few bars of gold make a curler stretched low behind the stone, one leg trailing.' },
    { part: 'Peak', label: 'The mountain', words: 'Facets of pale blue lie between gold ridges, with a clump of evergreens on the slope.' },
    { part: 'Banner', label: 'On the Lake Bonspiel, Invermere B.C.', words: 'The banner sticks out past both sides, with three speed lines at each end.' },
    { part: 'Year', label: '1988', words: 'The year sits in the curve at the bottom.' }
  ],
  links: [{ label: 'Invermere identity', to: { view: 'gallery', logos: 'collected-municipality-invermere' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M37 128V113L88 61L96 48L103 47L110 38L121 33L133 21L146 4Q150 -2 155 4L166 20L176 31L183 45L192 54L255 113V126H300V217H261Q222 272 151 272Q80 272 41 217H0V128Z',
  draw(k) {
    const bars = (x) => k.l([176, 184, 192].map((y) => `M${x} ${y}H${x + 40}`).join(''), k.metal, 2.8)
    const tree = (x, y, s) => k.p(k.shift('M0 -26L5 -18L3.5 -17L9 -9L6 -8L12 2H-12L-6 -8L-9 -9L-3.5 -17L-5 -18Z'.replaceAll('.500', '.5'), { x, y, scale: s }), GREEN, k.metal, 2.2)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Peak', k.p('M80 64L96 46L121 31L150 0L178 32L196 58L180 56L166 60L150 56L134 63L118 58L100 66Z', ICE, k.metal, 3),
        k.l('M150 4L144 26L128 40M144 26L158 40L150 56M158 40L176 34M128 40L132 62M128 40L112 38L104 60M112 38L100 44M176 34L172 58', k.metal, 3),
        k.p('M131 26L150 0L169 26L160 30L152 24L144 32L138 27Z', k.metal)),
      k.layer('Trees', tree(180, 94, 1), tree(196, 92, 1.08)),
      k.layer('Curler', k.e(115, 81, 9.5, 10.5, k.metal),
        k.p('M127 93Q134 88 137 92L130 106L118 134H110L118 107Q100 116 84 119Q80 121 77 117Q80 113 86 112Q108 106 127 93Z', k.metal),
        k.p('M133 97L176 107Q180 110 174 112L133 104Z', k.metal),
        k.p('M122 108H140Q156 112 166 121L204 125Q212 128 210 134H186L156 127L146 117L142 120L153 134H142L133 116Z', k.metal),
        k.p('M58 134Q56 126 63 124L78 122L70 120L72 116L88 122Q86 134 78 134Z', k.metal), k.p('M214 124H222L236 134H218Z', k.metal)),
      k.layer('Banner', k.p('M0 139H300V206H233L217 217L209 206H89L78 217L62 206H0Z', BLUE, k.metal, 4),
        k.text('ON THE LAKE BONSPIEL', { x: 148, y: 168, h: 18, w: 266, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.1 }),
        k.text('INVERMERE B.C.', { x: 150, y: 196, h: 18, w: 168, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.1 }), bars(9), bars(247)),
      k.layer('Year', k.text('1988', { x: 151, y: 241, h: 16.5, w: 55, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.2 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6.5))
    ]
  }
}
