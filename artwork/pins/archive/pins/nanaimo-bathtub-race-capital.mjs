const RED = '#94201d'
const NAVY = '#17235f'
const INK = '#15111a'
const WHITE = '#f3f0ec'
const SKIN = '#ecd6cd'

export default {
  id: 'nanaimo-bathtub-race-capital',
  title: 'Bathtub Race Capital of the World',
  place: 'Nanaimo', topic: 'festivals',
  listings: ['336879304492'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 294], mm: 28, sizeFrom: 'usual', ground: NAVY,
  blurb: 'A sailor and a pirate share one tub, taps and all, on the open sea.',
  about: [
    'Every summer people take to the water off Nanaimo in souped up bathtubs. The city calls itself the Bathtub Race Capital of the World, and nobody has argued.',
    'The pin takes the idea at face value. A sailor in a striped jersey and a pirate in a big hat ride a white tub with its taps still on, through curling waves and past a deep red sun.'
  ],
  details: [
    { part: 'Sailor', label: 'The sailor', words: 'Blue cap, striped jersey, rosy grin and one hand on the taps.' },
    { part: 'Pirate', label: 'The pirate', words: 'A black hat with a flower pinned to the front, a patch, a moustache and a hand raised to the brim.' },
    { part: 'Tub', label: 'The tub', words: 'A white claw foot bathtub with Nanaimo, B.C. along its side in raised gold.' },
    { part: 'Banner', label: 'The banner', words: 'The claim to fame is spelled out on a block of deep blue sea.' }
  ],
  links: [
    { label: 'Nanaimo identity', to: { view: 'gallery', logos: 'collected-municipality-nanaimo' } },
    { label: 'Nanaimo flag', to: { view: 'flags', flag: 'commons-flag-of-nanaimo-canada' } }
  ],
  backSeen: false,
  // Daylight shows between the drain pipe and the tub.
  openings: ['M31 187Q39 195 43 210L31 206Z'],
  cut: 'M0 294V216Q4 208 17 207L17 184Q8 176 8 168Q6 160 14 154L13 142Q6 138 6 130Q6 122 14 121Q22 116 26 112Q28 107 34 104Q42 90 62 84Q50 76 51 63Q52 51 64 49Q72 47 73 42L69 36Q72 28 88 28Q98 26 104 26Q136 0 176 0Q222 2 252 38Q282 74 283 134L294 135Q300 138 300 143Q290 158 286 178Q283 192 279 201L285 206L294 210Q297 216 298 224H300V294Z',
  draw(k) {
    const g = k.metal
    const at = (d, fill, width = 3) => k.p(d, fill, g, width)
    const line = (d, width = 3) => k.l(d, g, width)
    const curl = (d, fill) => k.p(d, fill, g, 2.800)
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Sun', at('M108 28Q138 5 176 5Q220 7 248 41Q276 76 278 137L112 150V100Z', RED)),
      k.layer('Taps', k.p('M44 112Q56 102 72 99L62 152L30 156V146L52 148Q54 130 40 129L34 122Z', '#b5893a'), k.l('M23.5 184V205', '#c3cbca', 2.600), at('M12 132Q10 126 18 126Q22 118 26 126L30 132H40Q52 134 52 146L42 146Q42 142 36 141L27 142L28 154L17 156V140Q12 138 12 132Z', WHITE, 2.600)),
      k.layer('Sailor',
        at('M72 84Q46 90 36 108L43 111Q52 98 72 96Z', NAVY), at('M108 84Q128 88 133 104Q138 118 132 128L124 126Q126 108 110 100Z', NAVY),
        at('M118 129Q120 122 127 126L133 131Q134 138 126 138Q118 138 118 129Z', WHITE, 2.600), k.c(31, 113, 5, WHITE, g, 2.400),
        at('M72 86Q90 94 110 86L113 148L62 151Q62 118 72 86Z', WHITE),
        ['M71 96L111 95V101L69 102Z', 'M67 108L112 107V113L65 115Z', 'M64 121L112 119V126L63 128Z', 'M62 134L112 132V139L62 141Z'].map((d) => k.p(d, NAVY, g, 2)).join(''),
        at('M78 62Q62 58 60 68Q64 76 76 74Q86 60 104 58Q114 58 116 68Q118 56 112 48L80 48Q80 56 78 62ZM60 68Q54 66 57 56Q62 50 68 56', INK, 2.800),
        at('M78 74Q80 60 98 57Q114 60 113 74Q110 88 95 88Q80 88 78 74Z', SKIN), k.c(90, 68, 2, g), k.c(102, 67, 2, g), k.c(95, 72.500, 2.200, g), k.c(87, 76, 2, g), k.c(106, 74, 2, g), line('M89 79Q97 84 104 78', 2.200),
        at('M73 37Q88 31 112 34L113 46Q94 44 78 50Q77 43 73 37Z', NAVY), k.c(94, 39.500, 3.200, WHITE, g, 1.800), line('M80 50Q96 45 113 48', 3)),
      k.layer('Pirate',
        at('M172 98Q154 98 144 118Q140 126 142 132L149 132Q152 118 164 112Q174 108 180 112Z', INK), at('M140 134Q136 126 144 126Q152 128 150 136Q144 140 140 134Z', WHITE, 2.600),
        at('M172 108Q190 92 210 98L209 142L160 144Q160 124 172 108Z', NAVY), at('M182 102L190 112L200 102L196 114L199 124H186L189 114Z', SKIN, 2.200),
        at('M206 72Q222 64 230 82Q232 102 214 110L208 104Q220 98 218 84Q216 78 208 80Z', INK),
        at('M166 74Q170 98 188 99Q206 98 208 74Q188 66 166 74Z', SKIN), line('M176 76L186 82M178 88Q184 95 189 88Q194 95 202 87', 2.400), k.c(199, 77, 2, g), k.c(181, 77, 3, INK, g, 2), k.c(189, 83, 2.200, g),
        at('M166 74Q146 78 143 62Q144 50 156 52Q162 56 156 61Q166 60 170 44Q174 26 186 26Q198 28 204 44Q208 54 214 52Q210 40 220 40Q234 44 230 60Q224 72 206 66Q186 64 166 74Z', INK),
        k.p(k.star(186, 51, 11, 6.500, 8, 0), g), k.c(186, 51, 2.600, INK), at('M203 66Q202 58 209 60L214 66Q214 72 208 72Q203 72 203 66Z', WHITE, 2.200)),
      k.layer('Tub', at('M12 163Q90 148 288 140L295 141Q286 158 281 180Q274 212 258 214L72 222Q55 218 49 202Q43 182 24 179Q10 173 12 163Z', WHITE, 3.600), k.l('M14 162Q90 149 294 139.500', g, 5),
        k.text('NANAIMO, B.C.', { x: 158, y: 188, h: 20, w: 200, turn: -1, font: 'arimo-400', fill: g, stroke: g, strokeWidth: 1.8 })),
      k.layer('Waves', k.p('M0 224Q30 214 50 226Q90 228 130 204Q150 196 170 206Q210 194 240 206Q252 218 266 220Q280 206 288 214Q292 222 300 222V240H0Z', NAVY),
        curl('M4 212Q28 206 52 226Q28 222 4 220Z', INK), curl('M78 226Q106 220 124 206Q142 196 160 204Q142 204 132 214Q112 230 78 226Z', INK),
        curl('M112 222Q130 220 142 210Q162 202 190 210Q176 222 150 224Q132 228 112 222Z', WHITE), curl('M160 204Q176 206 190 210Q206 204 218 200Q196 194 160 204Z', INK),
        curl('M178 224Q200 218 212 206Q236 198 252 214Q256 220 246 220Q236 210 224 214Q206 228 178 224Z', WHITE), line('M262 218Q270 218 272 208Q276 216 280 208Q284 220 294 212', 3)),
      k.layer('Banner', k.p('M0 228Q60 232 130 230Q220 230 300 224V294H0Z', NAVY), k.l('M4 226Q16 230 28 232M262 222Q276 224 298 222', g, 2.600),
        k.text('BATHTUB RACE CAPITAL', { x: 146, y: 256, h: 17, w: 276, turn: -1, font: 'arimo-700', fill: g }), k.text('OF THE WORLD', { x: 149, y: 279.500, h: 17, w: 176, font: 'arimo-700', fill: g, turn: -0.5 })),
      k.layer('Rim', k.p(this.cut, 'none', g, 8))
    ]
  }
}
