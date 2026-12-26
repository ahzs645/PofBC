const [BLUE, YELLOW, INK, WOOD, BARK, SHADE, SKIN, ORANGE] = ['#2a2890', '#ecb422', '#15131f', '#b36a2c', '#4a2413', '#8a441d', '#f1ede8', '#dc5a22']
const FLAG = 'public/flags/imported/flag-of-prince-george-british-columbia.svg'

export default {
  id: 'prince-george-star-city-flag',
  title: 'Mr. PG with the city flag',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['167139230002'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [250, 300], mm: 25, sizeFrom: 'usual', ground: BLUE,
  blurb: 'Mr. PG steps out of a blue star with Prince George’s flag over his shoulder.',
  about: ['The flag is the real one. Prince George flies two snowflakes on blue, two wavy lines for its rivers, and a blue dogwood on gold, and Mr. PG carries it here on a pole as long as he is tall.', 'This is the modern Mr. PG, round and rough as a fresh cut log, with growth rings on the end of his nose. The ribbon calls his city “BC’s Northern Capital”.'],
  details: [
    { part: 'City flag', label: 'The city flag', words: 'We see it from the back, with the pole on the right.' },
    { part: 'Mr. PG', label: 'Mr. PG', words: 'His bark is cracked, his arms are split timbers and his cap is orange.' },
    { part: 'Ribbon', label: 'BC’s Northern Capital', words: 'A gold ribbon winds across the star and folds back at both ends.' }
  ],
  uses: [FLAG],
  links: [
    { label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } },
    { label: 'Flag of the City of Prince George', to: { view: 'flags', flag: 'cha-587-flag-2' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M127 0L171 39L240 41Q247 43 246 52L242 101L250 121L239 127L232 187L244 191Q249 194 249 205V243Q247 251 230 257L219 262V271Q216 276 205 278L90 298Q84 299 82 294L74 275L10 299Q5 301 4 296L0 247Q0 243 3 242L30 230L29 212Q30 208 34 209L56 212L57 203L2 151Q-1 148 2 145L28 113L5 47Q7 39 16 39H80L122 2Q125 -1 127 0Z',
  draw(k) {
    const line = (d, fill, w = 3) => k.p(d, fill, INK, w)
    const crack = (d, w = 1.800) => k.l(d, BARK, w)
    return [
      k.layer('Ground', k.p(this.cut, INK)),
      k.layer('Star', k.p('M10 44Q11 43 17 43H80L128 20L171 43L238 45Q242 46 242 52L230 190L214 262V270Q212 273 204 274L92 293Q87 294 86 290L62 215L60 190L34 115Z', BLUE)),
      k.layer('City flag', k.rot(-49.700, 127, 6, k.p('M-67 6H127V95Q90 88 60 95T-20 97Q-50 96 -67 97Z', YELLOW, INK, 7) + k.reuse(FLAG, { x: -67, y: 6, w: 194, h: 91, colours: { '#f8ee48': YELLOW, '#070de4': BLUE, '#0000ff': BLUE } })), k.l('M127 4L236 113', INK, 5), k.l('M130 7L236 113', '#6b6a76', 1.600)),
      k.layer('Ribbon', line('M226 194Q240 192 241 200Q240 208 224 212V203Z', YELLOW), line('M33 213L62 217V235L36 240Z', YELLOW), line('M4 246Q55 222 110 216Q180 220 241 200V243Q220 258 178 261Q110 252 9 295Z', YELLOW),
        k.pathText('PRINCE GEORGE', { along: 'M20 262Q75 236 147 237', h: 13.500, w: 128, font: 'poppins-500', fill: BLUE, stroke: BLUE, strokeWidth: 0.900 }), k.pathText('“BC’s Northern Capital”', { along: 'M18 278Q80 251 153 252', h: 9.500, w: 137, font: 'poppins-500', fill: BLUE, stroke: BLUE, strokeWidth: 0.400 })),
      k.layer('Mr. PG',
        line('M163 236L159 280Q165 283 173 279L179 233Z', WOOD), line('M181 233L191 276Q198 277 203 273L197 231Z', WOOD), crack('M169 240Q172 250 168 256Q165 266 167 276M187 238Q194 248 191 256Q198 262 196 272M194 236L198 256'),
        line('M197 140L213 145L220 117L232 119L222 154L217 158L197 151Z', SHADE), crack('M200 146L215 151L226 120', 1.400), line('M224 112L232 104L239 113L239 118L231 121L223 119Z', SKIN, 2), k.l('M231 105L229 113L238 116', INK, 1.300),
        line('M155 131L125 162Q123 167 126 171L149 204L160 199L139 168L156 152Z', SHADE), crack('M152 138L133 165L155 197M130 168L150 196', 1.400),
        line('M153 122Q172 114 196 120L200 224Q178 238 158 234Q155 180 153 122Z', WOOD), k.p('M186 119L196 120L199 224L188 229Z', SHADE), crack('M160 130Q168 138 162 150Q160 164 168 172Q164 188 169 204Q166 218 171 228M170 124Q176 134 172 144M176 160Q180 176 174 190M178 200Q176 214 181 226M156 196Q160 206 158 216', 2), crack('M154 122Q175 128 196 121'),
        k.text('P', { x: 184, y: 157, h: 27, w: 14, font: 'graduate-400', fill: INK, stroke: INK, strokeWidth: 2.200 }), k.text('G', { x: 186, y: 195, h: 27, w: 14, font: 'graduate-400', fill: INK, stroke: INK, strokeWidth: 2.200 }),
        line('M154 201L162 197L160 206L161 217L153 224L143 214Z', SKIN, 2), k.l('M154 202V211L160 217M154 211L146 216', INK, 1.300),
        line('M150 101Q149 92 154 80Q168 66 190 71L190 104Q184 119 168 119Q153 116 150 101Z', SKIN, 2.600), line('M150 90Q152 68 176 66Q188 67 191 73Q170 72 158 88Q155 96 151 98Z', ORANGE, 2.400),
        k.c(168, 81, 4.600, '#ffffff', INK, 1.500), k.c(169.500, 81.500, 2, INK), k.l('M162 74Q167 71 173 74', INK, 1.600), k.p('M162 93Q176 103 188 96Q186 107 175 107Q165 104 162 93Z', '#ffffff', INK, 2), line('M172 92L178 74Q184 66 191 72Q194 80 187 87L183 93Q177 98 172 92Z', SKIN, 2), k.c(187, 74, 6, '#d9b98f', INK, 1.800), k.c(187, 74, 2.600, 'none', INK, 1.300))
    ]
  }
}
