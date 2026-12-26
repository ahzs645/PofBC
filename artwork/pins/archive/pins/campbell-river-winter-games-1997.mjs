const ID = 'campbell-river-winter-games-1997'
const [SKY, MAROON, GREEN, BLACK] = ['#a9b6c9', '#5b1f2c', '#1f4a43', '#1b1d22']

export default {
  id: ID,
  title: 'B.C. Winter Games, Campbell River 1997',
  place: 'Campbell River',
  topic: 'games',
  listings: ['206204250313'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 265], mm: 25, sizeFrom: 'usual', ground: SKY, when: '1997',
  blurb: 'A bird with a long painted wing, for the Winter Games in Campbell River.',
  about: [
    'Campbell River hosted the B.C. Winter Games in 1997. The pin sets a bird on a pale winter sky, with its head turned up and its wing spread behind it.',
    'The bird is drawn in black, deep green and dark red between gold lines, with ovals, eyes and rows of feathers fitted into one another. Above it is the motto of the Games, “The Spirit Lives On”.'
  ],
  details: [
    { part: 'Bird', label: 'The bird', words: 'A large eye fills the shoulder of the wing, and four long feathers hang below it, each with a red cap.' },
    { part: 'Motto', label: 'The Spirit Lives On', words: 'The motto of the BC Games, in small gold capitals along the top.' },
    { part: 'Panel', label: 'The name panel', words: 'The Games, the city and the year in gold on dark red.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Campbell River identity', to: { view: 'gallery', logos: 'collected-municipality-campbell-river' } }
  ],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M16 0H284Q297 0 298.500 14L299 172L297 178L300 184L299 250Q298 265 283 265H18Q4 265 3 252L1.500 186L4.500 180L1 174L0 14Q1 0 16 0Z',
  draw(k) {
    const m = k.metal
    const type = { font: 'arimo-700', track: 0.14, fill: m }
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Sky', k.p('M23 4H279Q293 4 293.500 18V160Q293 175.500 279 175.500H26Q13.500 175.500 13 162L11.500 16Q12 4 23 4Z', SKY)),
      k.layer('Panel', k.p('M24 178.500H279Q291.500 179 291.500 191V244Q291.500 257 278 257H28Q15 257 14.500 244L13 192Q13.500 179 24 178.500Z', MAROON),
        k.text('B.C. WINTER GAMES', { ...type, x: 155, y: 202, h: 14.500, w: 255 }), k.text('CAMPBELL RIVER', { ...type, x: 154, y: 225, h: 14, w: 218 }), k.text('1997', { ...type, x: 151, y: 248.500, h: 14, w: 53 })),
      k.layer('Bird', k.p('M163.500 168V177', m, m, 2), k.p(k.traced(ID, 'bird'), m, m, 1.200), k.p(k.traced(ID, 'black'), BLACK), k.p(k.traced(ID, 'green'), GREEN), k.p(k.traced(ID, 'maroon'), MAROON)),
      k.layer('Motto', k.text('"THE SPIRIT LIVES ON"', { ...type, x: 153, y: 20, h: 12, w: 266 }))
    ]
  }
}
