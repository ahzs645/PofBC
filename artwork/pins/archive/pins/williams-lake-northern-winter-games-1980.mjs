const CREAM = '#f3eacb'
const NAVY = '#17185f'
const GREY = '#b4b7b2'

export default {
  id: 'williams-lake-northern-winter-games-1980',
  title: 'Northern B.C. Winter Games, Williams Lake 1980',
  place: 'Williams Lake',
  topic: 'games',
  listings: ['115301250288'],
  kind: 'brooch',
  size: [300, 300], mm: 63, sizeFrom: 'ruler', ground: CREAM, when: '1980', maker: 'The Gold Leaf Imprinters, Vernon, B.C.',
  blurb: 'A figure with a snowflake for a head steps out of a navy ring.',
  about: [
    'Williams Lake hosted the Northern B.C. Winter Games in 1980. The emblem is one simple figure with its arms held out, joined to the ring around it so that its legs become the bottom of the circle.',
    'It was made by the Gold Leaf Imprinters of Vernon, who left their name and maple leaf in red on the back.'
  ],
  details: [
    { part: 'Figure', label: 'The figure', words: 'One pale line splits the athlete down the middle. The gap between the legs opens the ring at the foot.' },
    { part: 'Snowflake', label: 'The snowflake', words: 'The head is a white snow crystal on a navy disc.' },
    { part: 'Dogwoods', label: 'Two dogwoods', words: 'Five-petalled flowers separate the place and the year from the name of the Games.' },
    { part: 'Lettering', label: 'Lettering', words: 'Round-ended capitals run all the way round the edge.' }
  ],
  links: [{ label: 'Williams Lake identity', to: { view: 'gallery', logos: 'collected-municipality-williams-lake' } }, { label: 'Quesnel identity', to: { view: 'gallery', logos: 'collected-municipality-quesnel' } }],
  backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const [x, y] = [150.500, 143.500]
    const both = (d) => d + k.shift(d, { sx: -1, about: [x, 0] })
    const flower = (cx, cy, turn) => {
      const five = (d) => Array.from({ length: 5 }, (_, i) => k.shift(d, { x: cx, y: cy, turn: turn + 72 * i })).join('')
      return k.p(five('M-3.500 -4C-8.500 -8 -8 -14 -4.500 -15Q0 -13 4.500 -15C8 -14 8.500 -8 3.500 -4Z'), CREAM, NAVY, 1.100) + k.p(five('M-3.200 -15.200Q0 -13.500 3.200 -15.200L0 -17.800Z'), NAVY) + k.p(k.polygon(...Array.from({ length: 5 }, (_, i) => [cx + 5 * Math.sin((turn + 36 + 72 * i) * Math.PI / 180), cy - 5 * Math.cos((turn + 36 + 72 * i) * Math.PI / 180)])), GREY, NAVY, 0.900)
    }
    const word = { cx: 150, cy: 150, font: 'nunito-900', fill: NAVY }
    const arm = 'M0 0V-19M0 -8L-6 -13.500M0 -8L6 -13.500'
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Ring', k.c(x, y, 101.500, NAVY), k.c(x, y, 82, GREY)),
      k.layer('Figure',
        k.p(both(`M${x} 119L84 156L93.500 173L129 154V189.500L110 220L122 246L${x} 192Z`), NAVY),
        k.p(`M${x} 191L176 243L172 255H129L125 243Z`, CREAM), k.l(`M${x} 120V194`, CREAM, 3)),
      k.layer('Snowflake', k.c(x, 91, 23, NAVY), k.l(Array.from({ length: 6 }, (_, i) => k.shift(arm, { x, y: 91, turn: 60 * i })).join(''), CREAM, 3.900)),
      k.layer('Dogwoods', flower(28.500, 101.500, 200), flower(271.500, 105, 160)),
      k.layer('Lettering',
        k.arcText('WILLIAMS   LAKE   1980', { ...word, r: 124, h: 15.500, span: 118, at: 2.500 }),
        k.arcText('NORTHERN   B.C.   WINTER   GAMES', { ...word, r: 135, h: 15.500, span: 197, at: 180, inside: true }))
    ]
  }
}
