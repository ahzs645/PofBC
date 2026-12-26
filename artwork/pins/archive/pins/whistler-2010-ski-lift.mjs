import { figure, rings } from './vancouver-2010-robson-square.mjs'

const SKY = '#8bb0c1'
const NAVY = '#232a62'
const LIME = '#5aa832'
const PINE = '#167245'
const WHITE = '#e9e8e4'
const DARK = '#4a4f55'

export default {
  id: 'whistler-2010-ski-lift',
  title: 'Whistler chairlift, XXI Olympic Winter Games',
  place: 'Whistler',
  topic: 'games',
  listings: ['206139277776'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 298], mm: 32, sizeFrom: 'usual', ground: SKY, when: '2008',
  blurb: 'A chairlift climbs over the treetops at Whistler, two years before the Games.',
  about: [
    'Whistler was the mountain half of the 2010 Winter Games. This pin shows the way up: a lift tower among the firs, with a loaded chair just passing it.',
    'It is built in two layers. A white tile with the mark of the Games is raised above the scene and hangs over the right edge.'
  ],
  details: [
    { part: 'Chairlift', label: 'The chairlift', words: 'Silver cables run corner to corner, and the skiers on the chair are one dark shape with their skis sticking out.' },
    { part: 'Trees', label: 'The trees', words: 'Lime green firs stand in front and darker ones behind, with a navy mountain at their backs.' },
    { part: 'Whistler', label: 'Whistler', words: 'The name is in fat navy letters with silver edges, and the cables run straight behind it.' },
    { part: 'XXI', label: 'Twenty-one', words: 'The Roman numerals count the Winter Games up to 2010.' }
  ],
  links: [
    { label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } },
    { label: 'Whistler identity', to: { view: 'gallery', logos: 'collected-municipality-whistler' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M20.1 8.2C98.6 -3.9 189.1 -1.9 267.6 9.2Q276.6 11.2 278.6 20.2L283.7 67.2L291.7 70.3Q299.7 73.3 299.7 82.3C300.8 125.3 298.7 165.4 294.7 203.4Q293.7 212.5 285.7 214.5L272.6 218.5C270.6 240.5 265.6 264.5 259.5 284.6Q256.5 293.6 246.4 294.6C179.1 300.6 88.5 298.6 26.2 289.6Q14.1 287.6 11.1 276.5C-1 215.5 -4 100.3 6.1 26.2Q8.1 11.2 20.1 8.2Z',
  draw(k) {
    const g = k.metal
    const line = (d, width = 2) => k.l(d, g, width)
    const seat = (d, fill) => k.p(d, fill, g, 2)
    const place = (d) => k.shift(d, { sx: 1.29, sy: 1.27, x: 129.500, y: -52 })
    const word = { font: 'saira-800', fill: DARK, stroke: DARK, strokeWidth: 0.600 }
    return [
      k.layer('Ground', k.p(this.cut, SKY)),
      k.layer('Mountain', seat('M0 114Q12 106 24 112Q34 124 45 127Q56 130 64 131L80 142L84 200L0 220Z', NAVY)),
      k.layer('Chairlift',
        line('M8 134L215 3M9 146L235 4M10 157L250 10M68 80L172 7M108 94L190 38L212 5M110 100L170 58', 1.900),
        k.p('M66 79H103V87L108 93L93 96L89 97H78L52 97L68 86Z', SKY, g, 2.300), line('M68 83H102M72 89H106', 1.700),
        k.p('M83.500 97H90L93.500 166H83.500Z', WHITE, g, 2.300),
        line('M118 69Q114 76 122 84L120 104', 2.300), line('M101 103Q104 132 113 134Q121 138 114 142L107 147L155 133', 2.200),
        k.p('M105 108L113 105L119 109L124 105L130 109L129 116L138 122Q144 122 146 128L155 131V138L118 143L116 134Q106 128 105 118Z', NAVY, g, 1.700), line('M132 138L157 127M137 134L156 124', 2)),
      k.layer('Trees',
        k.p('M70 206V176L76 150L82 164L88 160L93 168L98 135L104 150L110 143L128 147L135 145L145 140L150 138L160 136V192Q120 193 70 208Z', PINE, g, 2),
        line('M88 162L92 172M104 150L109 176L114 152M130 158L136 172L141 189M146 142L149 160M158 170L148 190', 1.800),
        k.p('M50 138L57 152L54 154L62 170L58 172L66 184L63 187L70 207L33 208L36 186L32 184L41 168L38 166L46 152L43 151Z', LIME, g, 2.200),
        k.p('M4 142L9 158L7 160L14 176L11 178L18 190L15 193L22 210L0 220V150Z', LIME, g, 2.200), k.p('M160 170V190H146Z', LIME, g, 1.500), k.p('M280 34L284 70L262 60Z', LIME, g, 2)),
      k.layer('Snow', k.p('M0 220Q20 207 60 206Q105 197 160 190V204H284V300H0Z', WHITE, g, 2.500)),
      k.layer('Tile', k.p('M176 51Q230 55 290 70Q297 73 297 82C298 125 296 165 292 201Q291 210 283 212Q230 220 170 224Q161 224 160.500 216Q157 140 164.500 60Q167 51 176 51Z', WHITE, g, 3),
        [['head', '#24804f'], ['arms', NAVY], ['body', '#6f8aa5'], ['left', '#cf2b26'], ['right', '#dd9a24']].map(([n, c]) => k.p(place(figure[n]), c, g, 2.300)).join('')),
      k.layer('Vancouver 2010', k.text('vancouver 2010', { x: 228, y: 171, h: 10, w: 108, font: 'saira-500', fill: DARK, stroke: DARK, strokeWidth: 0.500 }), rings(k, 228, 189, 10, 9.300, 8, DARK, 1.900)),
      k.layer('Whistler', k.text('WHISTLER', { x: 143, y: 43, h: 28, w: 201, font: 'saira-800', fill: g, stroke: g, strokeWidth: 7.500, track: 0.1 }), k.text('WHISTLER', { x: 143, y: 43, h: 28, w: 201, font: 'saira-800', fill: NAVY, stroke: NAVY, strokeWidth: 0.300, track: 0.1 })),
      k.layer('XXI', k.p('M14 230H30L60 279H44ZM44 230H60L30 279H14ZM74 230H90L60 279H44ZM90 230H104V279H75L44 230H60L90 278Z', DARK),
        k.text('OLYMPIC', { x: 187, y: 256, h: 23.500, w: 135, ...word, font: 'saira-500', strokeWidth: 1.500 }), k.text('WINTER GAMES', { x: 187, y: 280, h: 13, w: 135, ...word })),
      k.layer('Rim', k.p(this.cut, 'none', g, 6))
    ]
  }
}
