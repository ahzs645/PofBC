const GREY = '#90968f'
const BLACK = '#121214'
const ROCK = '#22211a'

export default {
  id: 'rogers-pass-mountain-goat',
  title: 'Rogers Pass mountain goat',
  place: 'Rogers Pass',
  topic: 'parks',
  listings: ['801057402506'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [236, 300], mm: 19, sizeFrom: 'ruler', ground: GREY,
  blurb: 'A shaggy mountain goat stands on a black crag over the name of the pass.',
  about: ['Rogers Pass crosses the Selkirk Mountains in Glacier National Park, where mountain goats live on the cliffs above the highway.', 'The goat fills almost the whole pin. Its shaggy coat is only a scatter of short jagged gold lines on plain grey.'],
  details: [
    { part: 'Goat', label: 'The goat', words: 'It turns its long bearded face to look straight out, with two black horns above.' },
    { part: 'Crag', label: 'The crag', words: 'Black rock broken by wandering gold cracks.' },
    { part: 'Name', label: 'ROGERS PASS', words: 'Thin upright capitals on a black plinth.' }
  ],
  links: [],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.36, w: 0.3, h: 0.08 }], text: [{ lines: ['CHINA'], style: 'raised' }] }, backSeen: true,
  cut: 'M36 300Q31 300 31 295V246Q33 240 42 235L60 224L61 212L49 204Q41 190 39 171L35 150L33 135L20 133L3 129Q-2 124 1 119L20 107L30 94L55 64Q70 57 85 49L104 39L115 29L135 17L150 9L170 9L176 5L181 5Q183 -1 193 1L202 14H209L223 1Q232 0 236 14Q229 25 227 36L229 56L227 70L223 90L219 102Q213 110 206 111L200 111L197 122L188 142L180 158L178 170L190 176L195 195L202 203L213 212L215 225L222 240V295Q222 300 217 300Z',
  draw(k) {
    const gold = k.metal
    const line = (d, w = 2.5) => k.l(d, gold, w)
    return [
      k.layer('Ground', k.p(this.cut, gold)),
      k.layer('Crag',
        k.p('M34 244Q45 238 62 227L74 224L82 215L84 206Q110 200 133 193L137 202L145 200L146 188L160 192L163 198L171 196L173 180L188 180L193 200L210 213L213 226L220 244Z', ROCK, gold, 2.4),
        k.p('M97 180L108 174L119 174L131 185L132 192L99 201Z', '#8a6526', gold, 2.4), ...[[106, 184], [113, 181], [120, 184], [109, 191], [117, 190], [125, 189]].map(([x, y]) => k.c(x, y, 1.7, gold)),
        line('M82 214Q100 206 128 200M56 238L68 236L74 240L80 238M82 243L90 234L98 236L106 240L112 247L122 246M96 222L104 226M114 211Q126 208 134 211Q138 218 128 221L121 227M84 226L92 222L104 224M118 236L130 232L140 225L148 232L156 229L164 240M138 212L142 218L148 214M158 208L168 211L176 210M160 220L174 222L184 218L192 212L198 220', 2.2)),
      k.layer('Goat',
        k.p('M5 122L22 110L33 96L57 68Q90 52 107 41L117 32L137 20L152 13L168 13L180 16L188 30L195 33H214L222 26L231 14L225 36L226 56L220 86L216 100L206 108L198 107L194 122L185 142L176 157L171 165L170 195L160 198L154 178L147 172L145 199L136 202L131 182L118 171L108 172L98 177L96 190L94 200L84 204L76 216L74 224L64 226L62 212L50 203Q42 190 41 172L38 152L36 134L26 131L18 128L10 128Z', GREY, gold, 3.4),
        k.p('M183 5Q190 1 195 8L203 30L196 34Q190 16 183 5Z', BLACK, gold, 2.4), k.p('M212 31Q215 14 228 3L231 6L216 33Z', BLACK, gold, 2.4),
        line('M180 16L188 32L190 42L184 62L189 66L186 72L189 80L188 95L198 107M136 42L132 53L143 48M138 56L129 69L138 68M175 37L166 38L159 47L166 46M160 52L154 60L165 60M162 66L156 80L165 72M84 75L76 90L82 88M74 95L78 94L72 100M86 92L78 105L88 100L87 113L96 110M172 98L170 108L176 108M183 98L181 109L188 107'),
        line('M112 116L115 125L112 133L114 140L108 145L110 152L107 158L118 171M78 125L88 148L90 170L82 198L74 203L76 216M88 148L110 133M160 110L154 122L153 145L148 165L146 180M160 110L164 122L172 126L174 137L164 147L153 172M49 121L42 132L34 133M43 143L37 152M42 157L38 168M48 171L41 184'),
        line('M194 46L199 53M218 47L213 54M201 81H209L205 86V92M201 93Q205 90 209 92', 2.6)),
      k.layer('Plinth', k.p('M35 247H218V294H35Z', BLACK, gold, 3)),
      k.layer('Name', ...[['ROGERS', 92, 93], ['PASS', 182, 58]].map(([word, x, w]) => k.text(word, { x, y: 281, h: 23, w, font: 'archivo-narrow-400', fill: gold, stroke: gold, strokeWidth: 0.6 }))),
      k.layer('Rim', k.p(this.cut, 'none', gold, 6))
    ]
  }
}
