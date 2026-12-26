const NAVY = '#2a3372'
const RED = '#a92c2d'
const INK = '#1b1a1e'

/**
 * The Games mark of 1994 for the pins that wear it among other things: the short arm, the long arm
 * and the loop at the foot. `to` places its paths. `gold` lies between the stripes, and `line` edges
 * every stripe with it. Leave `gold` out for the flat printed mark. `close` sets the stripes of the
 * long arm side by side, with only a line between them.
 */
export function gamesV(k, { to = (d) => d, navy = NAVY, red = RED, gold, line = 0, close = false }) {
  const paint = (fill) => (d) => k.p(to(d), fill, gold, line)
  const [blue, scarlet, base] = [paint(navy), paint(red), gold ? paint(gold) : () => '']
  return {
    short: base('M38 94H89L103 119L84 160Z') + blue('M38 94H62L93 143L84 160Z') + scarlet('M70 94H89L103 119L95 137Z'),
    loop: base('M104 189L94 241Q118 224 122 190L117 170Z') + blue('M104 189C111 205 111 226 100 242C119 229 119 205 109 184Z') + scarlet('M113 176C118 188 119 199 115 214C124 199 123 184 117 170Z'),
    long: base('M190 13L229 51C186 84 146 126 122 164C106 186 95 206 91 232L93 241C84 235 78 224 78 208C78 186 82 172 92 146C108 108 146 56 190 13Z')
      + blue(close ? 'M190 13L212 33C166 72 124 120 104 160C94 183 87 199 85 214C83 224 87 234 93 241C84 235 78 224 78 208C78 186 82 172 92 146C108 108 146 56 190 13Z' : 'M190 13L206 28C160 66 118 114 101 156C91 180 85 196 83 214C82 224 86 233 93 241C84 235 78 224 78 208C78 186 82 172 92 146C108 108 146 56 190 13Z')
      + scarlet('M214 35L229 51C186 84 146 126 122 164C106 186 95 206 91 232C83 218 85 196 96 178C120 132 164 78 214 35Z')
  }
}

export default {
  id: 'victoria-1994-volunteer',
  title: 'Volunteer, XV Commonwealth Games',
  place: 'Victoria',
  topic: 'games',
  listings: ['257683473477'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [187, 300], mm: 18, sizeFrom: 'usual', ground: '#d6aa51', when: '1994', maker: 'Spectrum',
  blurb: 'A blue V with the Games ribbon tied across it, for the people who gave their time.',
  about: [
    'Volunteers at the 1994 Commonwealth Games in Victoria wore this pin. The Games ribbon makes one V, and the blue shield behind it makes another.',
    'The point of the shield slips behind the gold name plate and comes out again underneath.'
  ],
  details: [
    { part: 'Shield', label: 'The blue V', words: 'A deep blue panel tapers like the V of Victoria. Its tip shows below the plate as a tiny blue triangle.' },
    { part: 'Ribbon', label: 'The Games ribbon', words: 'Navy and red stripes run up the long arm and past the top of the shield, then loop at the foot.' },
    { part: 'Name plate', label: 'The name plate', words: 'The Games are named in English and in French, in black on polished gold.' },
    { part: 'Volunteer', label: 'Volunteer', words: 'The title is the largest word on the pin, in tall red capitals.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch', text: [{ lines: ['SPECTRUM', '604-682-6151', '® REGISTERED', 'TRADEMARK', 'OF VCGS'], x: 0, y: -0.26, style: 'raised' }] },
  backSeen: true,
  cut: 'M3 59H102Q106 59 108 55Q120 28 141 3Q145 -2 149 3L179 40Q182 44 178 47L170 53Q168 59 175 59H184Q188 59 187 64L139 192Q138 197 143 197H148Q151 197 151 200V209H165Q169 209 169 213V273Q169 277 165 277H109Q104 277 103 281L97 297Q94 303 91 297L85 281Q84 277 79 277H25Q21 277 21 273V213Q21 209 25 209H38V200Q38 197 41 197H45Q50 197 49 192L1 64Q-1 59 3 59Z',
  draw(k) {
    const g = k.metal
    const mark = gamesV(k, { gold: g, line: 2.6, to: (d) => k.shift(d, { x: 3, y: 19.500, sx: 0.735, sy: 0.728, turn: -5.5 }) })
    const plate = (words, y, h, w, x, more) => k.text(words, { x, y, h, w, font: 'archivo-narrow-700', fill: INK, ...more })
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Shield', k.p('M11 67H177L128 198H54Z', NAVY), k.p('M87.500 280H99.500L93.500 290Z', NAVY)),
      k.layer('Ribbon', k.p('M76 142C71 160 72 184 84 199H96C108 184 109 160 103 139L90 130Z', g), mark.short, mark.loop, mark.long,
        k.p('M90 164C87 172 85 182 87 188Q90 192.500 93.500 188C95 181 93 171 90 164Z', NAVY),
        k.c(114, 187, 8.600, g), k.c(114, 187, 6.600, NAVY), k.text('R', { x: 114.300, y: 191, h: 8, font: 'arimo-700', fill: g })),
      k.layer('Name plate', plate('Victoria 94', 224, 18.500, 90, 95, { stroke: INK, strokeWidth: 0.8 }),
        plate('XV Commonwealth Games', 234.500, 7.600, 121, 92, { font: 'arimo-700' }), plate('XV Jeux du Commonwealth', 246.500, 7.600, 127, 95, { font: 'arimo-700' })),
      k.layer('Volunteer', plate('VOLUNTEER', 270.500, 20.500, 124, 95, { fill: RED, stroke: RED, strokeWidth: 0.8 })),
      k.layer('Rim', k.p(this.cut, 'none', g, 7))
    ]
  }
}
