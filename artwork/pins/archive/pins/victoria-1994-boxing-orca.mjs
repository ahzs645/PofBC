const RED = '#d3281f'
const PURPLE = '#5a3596'
const PINK = '#d2658b'
const BLACK = '#17151a'
const WHITE = '#f1f0f4'

export default {
  id: 'victoria-1994-boxing-orca',
  title: 'Klee Wyck the boxer, enamel pin',
  place: 'Victoria',
  topic: 'games',
  listings: ['298197581795'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [296, 300], mm: 28, sizeFrom: 'usual', ground: '#d6aa51', when: '1994', maker: 'Spectrum',
  blurb: 'The 1994 Games mascot boxes in purple gloves on a stepped red shield.',
  about: [
    'Klee Wyck the killer whale stands on its tail and throws a left. It was the mascot of the 1994 Commonwealth Games in Victoria and took up more than one sport on its pins and buttons.',
    'The stepped sides in pink and purple look like the front of an old cinema.'
  ],
  details: [
    { part: 'Klee Wyck', label: 'Klee Wyck', words: 'Purple boxing gloves, a pink tongue and a medal for the winner.' },
    { part: 'Steps', label: 'The stepped sides', words: 'Pink and purple bars climb toward the middle on each side of the red panel.' },
    { part: 'Victoria 94', label: 'Victoria 94', words: 'The city and the year are in black on the purple base.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch', text: [{ lines: ['TM VCGS', 'SPECTRUM', '(604)682-6151'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M46 0H250Q254 0 253.500 4L250 45H273Q278 45 277 50L269 89H292Q297 89 295.500 94L223 297Q222 300 218 300H78Q74 300 73 297L0.500 94Q-1 89 4 89H27L19 50Q18 45 23 45H46L42.500 4Q42 0 46 0Z',
  draw(k) {
    const g = k.metal
    const at = (name) => k.traced('victoria-1994-boxing-orca', name)
    const both = (d) => d + k.shift(d, { sx: -1, about: [148, 0] })
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Steps', k.p('M10 96.500H37L81.500 251.500H214.500L259 96.500H286L217.500 292.500H78.500Z', PURPLE), k.p(both('M28 53H55.500L90.500 248.500H81.500Z'), PINK)),
      k.layer('Red panel', k.p('M50.500 7.500H245.500L202.500 248.500H94Z', RED)),
      k.layer('Klee Wyck',
        k.p(at('body'), g, g, 2.200), k.p(at('black'), BLACK), k.p(at('white'), WHITE), k.p(at('purple'), PURPLE), k.p(at('pink'), PINK),
        k.p('M147 66C149 56 157 53 164 55C171 57 175 65 172 72L171 75L150 73Z', PURPLE, g, 2), k.p('M151 75L170 79L168 84.500Q158 84 152 79Z', PURPLE, g, 2),
        k.p(k.ellipse(169, 104, 10.500, 13), BLACK, g, 2.300), k.l('M164 101L167.500 108Q169 101 174 96', g, 2),
        k.l('M111.500 73C110 82 110 93 111.500 101M120 76C121 89 128 98 138 101Q149 104 157 98M139 72Q144 79 145 87', g, 2.200),
        k.p('M154 30C156 22 164 21 167 28L168 38L157 37Z', WHITE), k.p('M159 31Q161 26 164 31V35.500H159.500Z', BLACK)),
      k.layer('Victoria 94', k.text('Victoria 94', { x: 147, y: 284, h: 24, w: 138, font: 'arimo-700', fill: BLACK, stroke: BLACK, strokeWidth: 0.800 })),
      k.layer('Rim', k.p(this.cut, 'none', g, 6))
    ]
  }
}
