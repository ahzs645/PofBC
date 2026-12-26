const WHITE = '#f1f1f5'
const GREEN = '#235c37'
const RED = '#a8202c'
const INK = '#1d1a1e'
const SKIN = '#e0bdb0'

export default {
  id: 'delta-summer-games-1987',
  title: 'I’m B.C., Delta Summer Games 1987',
  place: 'Delta',
  topic: 'games',
  listings: ['325670920190'],
  kind: 'enamel', enamel: 'hard', metal: 'brass',
  size: [222, 300], mm: 17, sizeFrom: 'ruler', ground: WHITE, when: '1987', maker: 'P.J. Novelty',
  blurb: 'A smiling evergreen jogs along with the Games torch.',
  about: [
    'This little tree introduces itself in three words: “I’m B.C.” It is carrying the torch to Delta, host of the B.C. Summer Games in 1987.',
    'One hand is on its hip, one shoe is off the ground, and it seems to be having a very good time.'
  ],
  details: [
    { part: 'Tree', label: 'The runner', words: 'A green tree with shining eyes and a wide smile, in running shoes.' },
    { part: 'Torch', label: 'The torch', words: 'A black torch with a curling red flame, held as high as a short arm allows.' },
    { part: 'Lettering', label: 'Delta, 1987', words: 'The host, the Games and the year fill the lower third in small rounded capitals.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Delta identity', to: { view: 'gallery', logos: 'collected-municipality-delta' } }
  ],
  backing: { pattern: 'stippled', fitting: 'bar-pin', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['PJ NOVELTY', 'TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M0 29C62 -9.700 160 -9.700 222 29V265C160 311.700 62 311.700 0 265Z',
  draw(k) {
    const g = k.metal
    const at = (d, fill, width = 3) => k.p(d, fill, g, width)
    const thin = { font: 'jost-400', fill: g, stroke: g, strokeWidth: 1.2 }
    const fat = { font: 'varela-round-400', fill: g, stroke: g, strokeWidth: 1.6 }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Torch',
        at('M62 100L82 114L76 124L60 110Z', SKIN, 2.600),
        at('M53 60H81L78 70L73 74L70 124Q66 130 61 124L58 74L54 70Z', INK, 3.200), k.l('M54 69H79', g, 2.200), at('M57 101Q66 97 71 103L70 110Q62 112 57 108Z', SKIN, 2.200),
        at('M60 56C52 48 55 38 60 29L64 35C72 33 78 28 82 17C86 30 82 38 85 46C87 52 82 57 77 58C78 52 73 49 68 52C64 53 62 54 60 56Z', RED, 2.800)),
      k.layer('Tree',
        at('M102 176V192H114V176Z', SKIN), at('M99 192C95 204 98 214 106 214C114 214 117 204 115 192Z', WHITE), k.l('M99 196H115M97 203Q106 199 115 203M97 206L91 204L94 214Q98 214 100 211', g, 2.600),
        at('M113 68L137 101L134 104L140 118L139 122L180 178H38L78 131L72 129L92 106L90 100Z', GREEN, 3.400),
        k.l('M104 138C104 146 106 150 104 174M94 146H128M94 146V171H124M106 156Q110 160 114 154Q120 162 128 156M108 164H126', g, 2.200),
        k.p(k.ellipse(101.500, 106.500, 5, 7) + k.ellipse(121.500, 106.500, 5, 7), INK, g, 1.800), k.c(99.800, 104, 1.900, '#ffffff'), k.c(119.800, 104, 1.900, '#ffffff'),
        k.p('M101 123Q110 127 119 123Q116 132 110 132Q104 132 101 123Z', '#ffffff', g, 2.200),
        at('M144 126C156 122 163 132 160 141C157 149 150 149 147 156C139 154 134 148 134 143C140 141 144 146 149 143C154 138 150 132 144 134Z', SKIN, 3),
        at('M133 168C122 178 119 194 124 204C130 211 138 208 141 203C145 194 148 186 148 178C146 168 140 164 133 168Z', WHITE, 3.200), k.l('M125 186Q136 184 146 189M124 204L134 208L145 206L142 202', g, 2.800)),
      k.layer('I’m B.C.', k.text('I’M B.C.', { x: 144.500, y: 61, h: 33, w: 98, ...thin })),
      k.layer('Lettering',
        k.text('DELTA', { x: 109.500, y: 240, h: 13.500, w: 65, ...fat }), k.text('B.C. SUMMER GAMES', { x: 110.500, y: 261.500, h: 12.500, w: 194, ...fat }), k.text('1987', { x: 112, y: 280, h: 14, w: 48, ...fat })),
      k.layer('Rim', k.p(this.cut, 'none', g, 9))
    ]
  }
}
