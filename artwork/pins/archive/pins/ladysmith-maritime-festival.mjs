const SAND = '#e2d6ac'
const BLUE = '#2733c4'

export default {
  id: 'ladysmith-maritime-festival',
  title: 'Ladysmith Maritime Festival',
  place: 'Ladysmith', topic: 'festivals',
  listings: ['138013375340'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 255], mm: 25, sizeFrom: 'usual', ground: SAND,
  blurb: 'An anchor swings through half a ship’s wheel above the harbour waves.',
  about: [
    'Ladysmith looks out over its own harbour on the east side of Vancouver Island, and this pin is for its Maritime Festival.',
    'It is nearly all metal. The letters, waves and anchor stand up from a sandy ground, and the only colour is the bright blue rim of the wheel.'
  ],
  details: [
    { part: 'Wheel', label: 'The ship’s wheel', words: 'Half a wheel rises like a sun, in deep blue, with its handles sticking out past the rim.' },
    { part: 'Anchor', label: 'The anchor', words: 'It hangs at a slant behind the wheel, with its ring above and its points in the water.' },
    { part: 'Waves', label: 'The waves', words: 'Two rippling lines stand for the harbour.' },
    { part: 'Lettering', label: 'The lettering', words: 'Three lines of square, solid capitals fill the lower half.' }
  ],
  links: [{ label: 'Ladysmith identity', to: { view: 'gallery', logos: 'collected-municipality-ladysmith' } }],
  backing: { fitting: 'butterfly-clutch' }, backSeen: false,
  cut: 'M25 0H275Q300 0 300 25V230Q300 255 275 255H25Q0 255 0 230V25Q0 0 25 0Z',
  draw(k) {
    const g = k.metal
    // Raised metal, with the shadow at its foot drawn as a struck edge.
    const up = (d) => k.p(d, k.struck, k.struck, 4.400) + k.p(d, g)
    const bar = (d, width) => k.l(d, k.struck, width + 4.400) + k.l(d, g, width)
    const say = (words, x, y, w) => k.text(words, { x, y, w, h: 22, track: 0.14, font: 'arimo-700', fill: k.struck, stroke: k.struck, strokeWidth: 5.6 }) + k.text(words, { x, y, w, h: 22, track: 0.14, font: 'arimo-700', fill: g, stroke: g, strokeWidth: 1.8 })
    const shank = 'M198 28L147 134'
    return [
      k.layer('Ground', k.p(this.cut, g), k.p(k.rect(284, 239, 18, 8, 8), SAND)),
      k.layer('Waves', bar('M30 115Q44 126 58 119Q72 111 86 119Q100 126 114 118Q124 113 134 118M196 121Q210 122 220 116Q230 112 242 119Q256 123 270 115M52 136Q64 144 78 137Q90 131 104 138Q118 144 134 137M178 138Q190 143 204 138Q218 131 232 138Q242 142 250 136', 4.400)),
      k.layer('Anchor', bar(shank, 9), up('M147 145Q124 134 126 101L118 104L134 72L148 102L140 101Q140 118 150 126Q172 126 184 116L171 115L209 101L196 137L192 127Q172 144 147 145Z'),
        bar('M170 21L221 45', 7), k.l('M198 28L147 134', g, 9), k.c(202, 17, 7.500, 'none', k.struck, 9.500), k.c(202, 17, 7.500, 'none', g, 5.200)),
      k.layer('Wheel', bar('M37 75L58 86M263 75L242 86M108 18L114 38', 5), k.c(37, 75, 5.200, g, k.struck, 2), k.c(263, 75, 5.200, g, k.struck, 2), k.c(108, 18, 4, g, k.struck, 2),
        k.p('M53 105Q61 68 92 51Q120 36 150 36Q180 36 208 51Q239 68 247 105Q238 97 231 99Q224 101 222 109Q214 84 194 71Q174 59 150 59Q126 59 106 71Q86 84 78 109Q76 101 69 99Q62 97 53 105Z', BLUE, k.struck, 7.400),
        k.p('M53 105Q61 68 92 51Q120 36 150 36Q180 36 208 51Q239 68 247 105Q238 97 231 99Q224 101 222 109Q214 84 194 71Q174 59 150 59Q126 59 106 71Q86 84 78 109Q76 101 69 99Q62 97 53 105Z', BLUE, g, 4)),
      k.layer('Lettering', say('LADYSMITH', 150, 181, 254), say('MARITIME', 150, 211.500, 232), say('FESTIVAL', 150, 242, 212)),
      k.layer('Rim', k.p(this.cut, 'none', g, 9))
    ]
  }
}
