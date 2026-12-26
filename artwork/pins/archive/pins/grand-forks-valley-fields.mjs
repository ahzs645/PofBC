const BLACK = '#17171a'
const WHITE = '#ffffff'
const SITE = 'public/identity-display/municipal-grand-forks-brand-book-shield.light.svg'

export default {
  id: 'grand-forks-valley-fields',
  title: 'Grand Forks, valley and fields', place: 'Grand Forks', topic: 'towns',
  listings: ['266288942516'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 174], mm: 25, sizeFrom: 'usual', ground: '#c3c8cc',
  blurb: 'The city’s black shield, with the fields of its valley running to the horizon.',
  about: [
    'Grand Forks put its whole emblem on this pin: a six-sided shield in black and white with a broad silver edge.',
    'The name bends upward in the middle, over a set of curved fields that fall away like the farmland along the Kettle and Granby rivers.'
  ],
  details: [
    { part: 'Name', label: 'Grand Forks', words: 'Tall narrow capitals follow the peak of the shield, with BC between two short dashes beneath.' },
    { part: 'Fields', label: 'The fields', words: 'Five white bands sweep past one another. Read them as furrows, as roads, or as rivers meeting.' }
  ],
  uses: [SITE],
  links: [{ label: 'Grand Forks identity', to: { view: 'gallery', logos: 'collected-municipality-grand-forks' } }],
  backing: { pattern: 'smooth' },
  cut: 'M0 50Q0 37 13 33L125 3Q150 -3 175 3L287 33Q300 37 300 50V124Q300 137 287 141L175 171Q150 177 125 171L13 141Q0 137 0 124Z',
  draw(k) {
    const s = 1.93, sy = 1.87
    const part = ([x, y, w, h]) => k.reuse(SITE, { crop: [x, y, w, h], x: 4.500 + (x - 82.743) * s, y: 10.500 + (y - 186.519) * sy, w: w * s, h: h * sy, drop: ['#292829'], all: WHITE })
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Shield', k.p('M9 54Q9 42 20 39L128 11.500Q150 7 172 11.500L280 39Q291 42 291 54V120Q291 132 280 135L172 162.500Q150 167 128 162.500L20 135Q9 132 9 120Z', BLACK)),
      k.layer('Name', part([98, 197, 118, 37.500])),
      k.layer('Fields', part([90, 235.800, 131, 28]))
    ]
  }
}
