const [WHITE, INK, NAVY] = ['#f6f4ee', '#14141c', '#38385f']
const [DEEP, MID, SKY, FOAM, GREEN] = ['#1c5cb0', '#2b83d2', '#7db4e4', '#b3d0e4', '#4f8a7e']
const [SKIN, YELLOW, RED, PURPLE, MAGENTA] = ['#eac4b0', '#f7ea35', '#e2402f', '#41205f', '#a82a68']
const ID = 'vernon-winter-carnival-1998'

export default {
  id: ID,
  title: 'Vernon Winter Carnival 1998',
  place: 'Vernon',
  topic: 'festivals',
  listings: ['115577579942'],
  kind: 'brooch',
  size: [300, 198], mm: 59, sizeFrom: 'ruler', ground: WHITE, when: 'February 6 to 15, 1998', maker: 'Gold Leaf Imprinters Ltd.',
  blurb: 'Jopo the clown goes surfing, in February, in the Okanagan.',
  about: [
    'For 1998 the Vernon Winter Carnival put its clown on a surfboard. Jopo rides barefoot in shorts and a tank top while a breaker curls up behind him.',
    'The only hint of the season is the white snowflake at the right, just before the picture ends in a torn edge.'
  ],
  details: [
    { part: 'Jopo', label: 'Jopo', words: 'His nose matches his red shorts, and his hands are flapping to keep his balance.' },
    { part: 'Wave', label: 'The wave', words: 'The breaker is built from bands of blue and green, with white foam in the curl.' },
    { part: 'Surfboard', label: 'The surfboard', words: 'A yellow board with a jagged magenta stripe down the middle.' },
    { part: 'Lettering', label: 'Vernon Winter Carnival', words: 'The name follows the bottom of the wave, with ten days of February above it.' }
  ],
  links: [{ label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } }],
  backSeen: true,
  cut: 'M153 0Q172 1 184 14Q192 26 194 46Q197 64 210 76Q222 87 242 88L286 87Q299 87 300 98Q299 126 295 146Q291 168 276 180Q268 187 254 189L110 198Q78 198 50 185Q24 170 10 146Q0 128 0 104Q0 74 14 54Q26 36 46 34L88 37.500Q106 39 113 30Q124 14 134 6Q142 0 153 0Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const picture = 'M5 100Q6 70 20 51Q34 39 50 39.500L70 45L82 48L94 50L104 58L116 62L128 62H180L188 75L198 78L207 86L214 93L240 97L288 97.500L281 102L288 107L280 112L287 117L277 123L284 128L276 134L284 140L275 149L279 156Q274 166 268 170Q262 180 244 181L112 190Q84 190 60 180Q34 168 18 144Q5 124 5 100Z'
    const flake = Array.from({ length: 6 }, (_, i) => k.shift('M0 0V-14.500M-5 -14L0 -9L5 -14', { x: 257, y: 134, turn: 60 * i })).join('')
    const word = { font: 'jost-700', fill: WHITE }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Wave',
        k.p(picture, NAVY, INK, 1.800), t('deep', DEEP), t('mid', MID), t('sky', SKY), t('foam', FOAM), t('green', GREEN), t('white', WHITE),
        k.p('M236 98H288L281 102L288 107L280 112L287 117L277 123L284 128L276 134L284 140L275 149L279 156L250 158L236 130Q247 116 236 98Z', NAVY), k.l('M212 94L240 98L288 97.500', INK, 1.800)),
      k.layer('Surfboard',
        k.p('M97 124Q100 120 112 122L160 132Q206 139 246 151Q252 154 246 157Q214 158 180 153L150 145L112 133Q98 128 97 124Z', YELLOW, INK, 1.400),
        k.p('M99 124Q104 121 116 124L140 130L142 128L166 135L186 140L188 143L208 147L236 151L246 154L230 156L206 153L204 150L186 148L184 145L164 143L162 140L140 135L112 130Q100 127 99 124Z', MAGENTA), k.l('M116 127L128 130M144 133L158 136.500M166 139L176 141M180 143L190 145M198 147L206 148.500M214 150L222 151.500M230 153H236', INK, 2)),
      k.layer('Jopo', k.p('M131 72L137 66L145 60L156 66L156 93L124 94L123.500 86Z', PURPLE), t('skin', SKIN), k.p('M137 76Q134 79 139 80Q146 80 145.500 68L141 62L137 70ZM148 68L148.500 80Q152 82 154 72L155 68Z', SKIN), t('purple', PURPLE), t('yellow', YELLOW), t('red', RED), t('ink', INK),
        k.l('M124 94Q140 95 155 93M145.500 60Q147 78 139 80Q133 79 137 75M148 70Q147 82 151 81.500', INK, 1)),
      k.layer('Snowflake', k.l(flake, WHITE, 3.400)),
      k.layer('Lettering',
        k.text('1998', { x: 256.500, y: 113, h: 10.500, w: 36, turn: -4, ...word }), k.text('Feb. 6 - 15', { x: 125, y: 164.500, h: 9.500, w: 57, turn: -3, font: 'arimo-700', fill: WHITE }),
        k.pathText('VERNON WINTER CARNIVAL', { along: 'M15 131C36 170 72 185 112 183.500C164 182 212 178 262 169', h: 13, fit: true, ...word }))
    ]
  }
}
