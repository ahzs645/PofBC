const WHITE = '#e9e7ec'
const PURPLE = '#3b2a68'
const RED = '#bf1d24'
const GREEN = '#146b2d'
const GOLD = '#eeb021'
const BROWN = '#a8622a'

export default {
  id: 'bc-parkway',
  title: 'BC Parkway', place: 'British Columbia',
  topic: 'transit',
  listings: ['256810584707'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [216, 300], mm: 30, sizeFrom: 'usual', ground: WHITE,
  blurb: 'The provincial flag flutters across an evergreen, with BC PARKWAY on its folds.',
  about: [
    'Take the flag of British Columbia, let the wind catch it, and wrap it round an evergreen: that is the badge of the BC Parkway.',
    'The pieces of the flag are all here in new places. The crosses of the Union Jack break up along the top and sides, the crown sits near the middle and the blue waves roll across the foot of the tree.'
  ],
  details: [
    { part: 'Tree', label: 'The evergreen', words: 'The top of the tree pokes out above the flag and its lowest branches and trunk show below.' },
    { part: 'Flag', label: 'The flag in the wind', words: 'Red, white and blue-purple panels, each in its own silver frame, ripple round the edges.' },
    { part: 'Crown', label: 'The crown', words: 'A small golden crown comes straight from the centre of the provincial flag.' },
    { part: 'Name', label: 'BC PARKWAY', words: 'Two lines of tree green capitals sit on the white of the flag.' }
  ],
  cut: 'M102 9Q108 -2 117 3Q131 20 139 40Q147 60 158 78Q166 89 180 87L198 82Q216 82 216 98V204Q216 213 207 216L196 220Q190 223 191 232L197 254Q199 264 190 268L166 272Q150 270 143 275Q139 280 142 285L146 295Q147 300 142 300H102Q94 299 95 290L97 277Q90 281 84 280L60 282Q45 284 36 279Q32 275 35 268H15Q0 267 0 252V132Q1 122 12 118L75 97Q84 94 83 86Q78 72 86 62Q95 52 93 45Q91 30 102 9Z',
  draw(k) {
    const part = (fill, ...paths) => k.p(paths.join(''), fill, k.metal, 2.6)
    const words = { font: 'arimo-700', fill: GREEN, stroke: k.metal, strokeWidth: 2, turn: -1 }
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Flag',
        part(WHITE, 'M11 131L24 122L78 104L86 120L98 117L130 95L138 94H207V212L189 214L184 222L176 230Q166 233 150 231L142 226L118 240L80 252L70 249L64 238L52 250L42 240L12 258Z'),
        part(PURPLE, 'M37 121L78 107Q76 117 79 122Q84 127 97 125Q101 127 99 135L93 147L88 138L75 132Q62 121 37 121Z', 'M137 95H160L172 110L153 135L145 133L137 135Z', 'M206 106L175 145L206 133Z',
          'M12 150H25V165L12 171Z', 'M12 213L23 207L26 221L12 230Z', 'M12 240Q40 219 65 218Q73 218 75 226Q78 231 87 229Q96 225 108 216Q122 215 138 215Q125 232 96 243Q80 247 74 242Q70 232 68 229Q62 227 50 231L14 257Z',
          'M190 176L206 170V184L190 190Z', 'M190 199L206 193V206L190 210Z', 'M150 216L182 214Q168 226 158 226Q149 224 150 216Z', 'M80 219Q87 217 94 219Q90 224 86 224Q81 223 80 219Z', 'M127 174L140 167Q147 165 150 173Q142 176 133 173Z'),
        part(RED, 'M12 131Q40 129 66 135Q62 138 56 136Q40 134 25 138V143H12Z', 'M12 187L24 179V196L14 203L12 200Z', 'M107 110L127 97V134L125 138L118 135L107 140Z', 'M188 95H203L170 145L156 149L155 144Z', 'M155 163L206 144V157L178 173L157 171Z')),
      k.layer('Tree', part(GREEN, 'M110 17Q126 32 128 52Q129 58 135 68L143 80Q143 90 137 93Q125 94 113 102L95 118L84 119L80 104L95 88Q100 78 92 76Q88 70 95 62L106 45Q100 40 100 33Q105 22 110 17Z',
        'M64 235Q69 238 70 246Q80 254 96 250Q120 242 141 227Q150 233 158 232L173 230Q175 245 180 249L188 259L183 262L165 263L152 255L140 255L128 248L122 253Q110 254 96 267Q88 272 75 269L65 275L46 274Q50 262 52 248Z'),
        part(BROWN, 'M109 261H127L132 290H106Z')),
      k.layer('Crown', part(GOLD, 'M92 155L101 156L102 146L112 151L119 141L126 149L137 143L133 158L98 167Z')),
      k.layer('Name', k.text('BC', { x: 57, y: 173, h: 22, w: 42, ...words }), k.text('PARKWAY', { x: 105, y: 205, h: 21.500, w: 138, ...words }))
    ]
  }
}
