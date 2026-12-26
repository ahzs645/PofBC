const WHITE = '#f1f1ed'
const INK = '#1d1d1f'
const BLUE = '#1a57a3'
const GREEN = '#2f8a4c'
const RED = '#c92a2c'
const YELLOW = '#dfa312'

export default {
  id: 'vancouver-whistler-2010-bring-the-games-home',
  title: 'Bring the Games Home!',
  place: 'Vancouver',
  topic: 'games',
  listings: ['398072076196'],
  kind: 'square',
  size: [300, 300], mm: 50, sizeFrom: 'usual', ground: WHITE, when: '2010 bid',
  blurb: 'A square button from the years when Vancouver and Whistler were asking for the Winter Games.',
  about: [
    'Before there was a 2010 Winter Games there was a campaign for one. This button asks for it in three words and an exclamation mark, over the mountain mark of the bid.',
    'The web address along the bottom, winter2010.com, belonged to the bid as well.'
  ],
  details: [
    { part: '2010', label: '2010', words: 'Blue, yellow, green and red, one colour for each digit.' },
    { part: 'Mountains', label: 'The mountains', words: 'Pale strokes for snow and dark ones for the ridges. The highest peak overlaps the yellow zero.' },
    { part: 'Words', label: 'Vancouver, Whistler', words: 'The city and the resort are set to exactly the same width, one above the other.' }
  ],
  links: [
    { label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } },
    { label: 'Whistler identity', to: { view: 'gallery', logos: 'collected-municipality-whistler' } }
  ],
  backSeen: true,
  cut: 'M3 0H297Q300 0 300 3V297Q300 300 297 300H3Q0 300 0 297V3Q0 0 3 0Z',
  draw(k) {
    const at = (name) => k.traced(this.id, name)
    const city = { h: 16.500, w: 169, font: 'jost-500', fill: INK, stroke: INK, strokeWidth: 0.400, track: 0.2 }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('2010',
        k.p('M66 72.500C68 62 76 56 86.500 56C97 56 105 63 105 72.500C105 79 102 84 97 88L82 99.500H109V107H65.500V102L91 82.500C95 79 97 76.500 97 73C97 67 92.500 63.500 86.500 63.500C80 63.500 75.500 67 74 74.500Z', BLUE),
        k.c(135, 83.500, 23.300, 'none', YELLOW, 6), k.p('M158.500 58.500H178V109H170V66H160.500Z', GREEN), k.c(211, 85, 23.300, 'none', RED, 6.200)),
      k.layer('Mountains', k.p('M96 130.500C108 115 120 105 131 101Q138 100 145 106L166 131.500Q150 118 141 109Q135 105.500 128 108.500C116 115 106 123 96 130.500ZM176.500 126.500C181 121 187 119.500 193 120.500C201 122 210 132 218.500 147.500Q205 133 196 127Q188 123 176.500 126.500Z', '#6c92c8', WHITE, 0.900), k.p(at('ridges'), BLUE)),
      k.layer('Slogan', k.text('Bring the Games Home!', { x: 150.500, y: 42, h: 17.500, w: 269, font: 'arimo-700', fill: INK })),
      k.layer('Words', k.text('VANCOUVER', { x: 149.500, y: 226.500, ...city }), k.text('WHISTLER', { x: 149.500, y: 253.500, ...city, track: 0.42 }), k.text('www.winter2010.com', { x: 149, y: 281, h: 16.500, w: 242, font: 'arimo-700', fill: INK }))
    ]
  }
}
