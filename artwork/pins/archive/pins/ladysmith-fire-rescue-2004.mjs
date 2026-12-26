const BLUE = '#2f3cb4'
const YELLOW = '#cb9a0c'
const GREEN = '#17583a'
const WHITE = '#e3e6ea'
const RED = '#7c1a22'

export default {
  id: 'ladysmith-fire-rescue-2004',
  title: 'Ladysmith Fire Rescue, 1904 to 2004', place: 'Ladysmith', topic: 'towns',
  listings: ['336927657133'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [290, 290], mm: 22, sizeFrom: 'ruler', ground: YELLOW, when: '2004',
  blurb: 'A firefighter’s cross with a dogwood at its heart, for a century of service.',
  about: [
    'Ladysmith’s firefighters marked a hundred years in 2004 with this bright pin. Its flared cross is the badge fire departments across North America share, and the dogwood in the middle says that this one is in British Columbia.',
    'Every shape is edged in polished gold, down to the four little green points that peek out between the arms.'
  ],
  details: [
    { part: 'Dogwood', label: 'The dogwood', words: 'Four white petals and four green leaves make a neat eight-pointed flower on deep blue.' },
    { part: 'Cross', label: 'The cross', words: 'Four flared arms in yellow, each with a blue panel for its words.' },
    { part: 'Name', label: 'Ladysmith Fire Rescue', words: 'Dark red letters bend with the ring, the town above and the service below.' },
    { part: 'Years', label: '1904 and 2004', words: 'The two years run down the side arms, one figure under the other.' }
  ],
  links: [{ label: 'Ladysmith identity', to: { view: 'gallery', logos: 'collected-municipality-ladysmith' } }],
  backing: {}, backSeen: false,
  cut: 'M145 0Q188 13 226 7Q238 6 238 16Q238 21 234 25L196 72L219 65Q225 64 225 71L218 94L265 56Q269 52 274 52Q284 52 283 64Q277 102 290 145Q277 188 283 226Q284 238 274 238Q269 238 265 234L218 196L225 219Q226 225 219 225L196 218L234 265Q238 269 238 274Q238 284 226 283Q188 277 145 290Q102 277 64 283Q52 284 52 274Q52 269 56 265L94 218L71 225Q65 226 65 219L72 196L25 234Q21 238 16 238Q6 238 7 226Q13 188 0 145Q13 102 7 64Q6 52 16 52Q21 52 25 56L72 94L65 71Q64 65 71 65L94 72L56 25Q52 21 52 16Q52 6 64 7Q102 13 145 0Z',
  draw(k) {
    const M = k.metal
    const four = (markup) => k.repeat(4, (i) => k.rot(90 * i, 145, 145, markup))
    const word = { font: 'oswald-600', fill: RED }
    const edged = (set) => set({ ...word, fill: M, stroke: M, strokeWidth: 6 }) + set({ ...word, stroke: RED, strokeWidth: 0.6 })
    const petal = 'M133 132Q116 131 107 126Q101 121 102 108L100 95Q122 94 135 101Q141 113 144 126Z'
    const digits = (list, x) => list.map((n, i) => edged((ink) => k.text(n, { x, y: 113 + 25.500 * i, h: 19, ...ink })))
    return [
      k.layer('Ground', k.p(this.cut, YELLOW)),
      k.layer('Cross', four(k.p('M218 69L203 74L216 87Z', GREEN, M, 3)), four(k.p('M76 25Q110 29 145 17Q180 29 214 25L186 66H104Z', BLUE, M, 3.200)), four(k.l('M53 20L101 78M237 20L189 78', M, 3))),
      k.layer('Ring', k.c(145, 145, 87, YELLOW, M, 3.600), k.c(145, 145, 72, BLUE, M, 3.600)),
      k.layer('Dogwood', [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([sx, sy]) => k.p(k.shift(petal, { sx, sy, about: [145, 145] }), WHITE, M, 3) + k.l(k.shift('M136 127L128 107M132 131L114 111M129 135L110 125', { sx, sy, about: [145, 145] }), M, 2.200)),
        four(k.p('M145 84Q155 92 156 103Q153 115 145 125Q137 115 134 103Q135 92 145 84Z', GREEN, M, 3)), k.c(145, 145, 16.500, YELLOW, M, 3), [[0, 0], [6, 0], [-6, 0], [3, 6], [-3, 6], [3, -6], [-3, -6], [9, 6], [-9, 6], [9, -6], [-9, -6], [0, 11], [0, -11]].map(([x, y]) => k.c(145 + x, 145 + y, 1.600, M))),
      k.layer('Name', edged((ink) => k.arcText('LADYSMITH', { cx: 145, cy: 145, r: 100, h: 16, span: 62, ...ink })), edged((ink) => k.arcText('FIRE/RESCUE', { cx: 145, cy: 145, r: 116, h: 16, inside: true, span: 60, ...ink }))),
      k.layer('Years', digits(['1', '9', '0', '4'], 38), digits(['2', '0', '0', '4'], 252)),
      k.layer('Rim', k.p(this.cut, 'none', M, 7))
    ]
  }
}
