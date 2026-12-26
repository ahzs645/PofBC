const NAVY = '#143a62'
const RUST = '#8f3b14'
const GREEN = '#1f5a38'
const CREAM = '#dedac8'

const LETTERS = [
  'M41 82L57 63Q64 56 71 61Q80 68 73 79Q69 83 70 85L74 91L67 101Q65 104 61 101Z',
  'M72 47L88 38Q92 37 110 54Q114 58 111 60L101 65Q95 61 92 65Q90 68 93 73L80 80Q77 80 77 76Z',
  'M136 21L138 31Q143 40 142 50Q130 58 113 58L112 49Q106 44 106 36Q106 24 136 21Z',
  'M176 21L175 31Q180 39 177 45Q175 52 168 54Q155 56 143 51V42Q148 41 144 36Q139 27 146 23Q160 18 176 21Z',
  'M174 51L195 30Q198 28 215 35Q216 40 214 48L211 68Q210 71 207 70L197 65Q198 59 194 56Q190 55 187 59Q183 60 174 51Z',
  'M212 68Q214 56 228 52Q240 51 255 73Q255 75 245 81L242 88Q235 94 230 92Q210 82 212 68Z',
  'M231 96L264 82Q266 90 274 110L262 115L250 119Q247 121 243 124Q237 112 231 96Z',
  'M244 128Q252 122 266 123Q277 127 280 153H269Q266 159 258 157Q246 156 243 145Q242 136 244 128Z'
].join('')
const SLITS = 'M125 33Q130 31 139 32M111 45Q118 47 124 46M162 31Q168 31 175 33M144 36Q150 41 159 43M248 109L251 118M259 104L264 114M255 140Q254 130 259 126M268 144Q267 149 264 154'

export default {
  id: 'bc-ferries-passages',
  title: 'Passages, BC Ferries', place: 'British Columbia',
  topic: 'transit',
  listings: ['298534770097'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 24, sizeFrom: 'ruler', ground: NAVY,
  blurb: 'A ferry stretched into a speedboat, racing over a rust and green sun.',
  about: [
    'Passages is written in fat cream letters round this BC Ferries pin, the last of them tucked behind the stern of a ship.',
    'The ferry has been drawn for speed. Its bow runs out to a needle point across a disc that is sunset above the waterline and deep green below.'
  ],
  details: [
    { part: 'Ferry', label: 'The ferry', words: 'A long pointed bow, two decks with portholes and slim hulls skimming the water beneath.' },
    { part: 'Passages', label: 'PASSAGES', words: 'Letters so plump they nearly touch, each one cut to fit the curve.' },
    { part: 'Disc', label: 'Sky and sea', words: 'Two half circles, rust over green, meet behind the hull.' },
    { part: 'BC Ferries', label: 'BC FERRIES', words: 'The company’s name is spaced out along the bottom in fine gold capitals.' }
  ],
  links: [{ label: 'BC Ferries identity', to: { view: 'gallery', logos: 'bc-ferries' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  draw(k) {
    const cream = (...paths) => k.p(paths.join(''), CREAM)
    const small = (words, at, span) => k.arcText(words, { cx: 150, cy: 148, r: 119, h: 12, inside: true, at, span, track: 0.6, font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 0.8 })
    const dots = (n, x, y, dx, dy) => k.repeat(n, (i) => k.c(+(x + i * dx).toFixed(1), +(y + i * dy).toFixed(1), 1.2, k.metal))
    return [
      k.layer('Ground', k.p('M-5 -5H305V305H-5Z', NAVY)),
      k.layer('Rim', k.c(150, 150, 143, 'none', k.metal, 14)),
      k.layer('Disc', k.c(149, 148, 86, RUST), k.p('M63.600 158A86 86 0 0 0 234.400 158Z', GREEN), k.c(149, 148, 86, 'none', k.metal, 3)),
      k.layer('BC Ferries', small('BC', 241, 14), small('FERRIES', 183, 71)),
      k.layer('Passages', k.p(LETTERS, CREAM, k.metal, 3.4), k.l(SLITS, k.metal, 2.8), k.l('M227.500 75Q226 69 234 69Q240 72 245 78', k.metal, 4.5), k.c(59, 77, 2.6, k.metal), k.c(87, 54, 2.4, k.metal), k.c(199, 47, 2, k.metal)),
      k.layer('Ferry',
        k.p('M20 146Q28 140 62 132L77 128L82 110L100 108L112 121L122 122L124 112L158 110L156 105L150 103V101L160 102L165 101L171 111L216 118L214 124L204 131L212 154L236 160L242 168L264 171L266 184L262 192L253 195L250 205L257 212L255 218L242 229L222 220Q205 216 196 220Q186 222 176 219Q135 212 98 181L82 171L92 168Q80 160 62 155Z', k.metal),
        k.p('M97 173Q120 180 150 191L193 212Q196 216 190 215.500Q160 210 130 195Q112 185 97 173Z', GREEN),
        cream('M29 147Q55 137 95 135.500H149L155 149L180 152L182 162L237 175V188L241 195L233 211Q180 196 140 180Q90 164 29 147Z',
          'M153 136L202 139L208 153L160 146.500Z', 'M183.500 153.500L224 159L228 170L221 165L192 160.500L184 160Z',
          'M127 120L209 125L202 131L199 136.500L133 132.500Z', 'M126 117Q140 112.500 157 113V117.500Z', 'M174 114L213 119.500L209 122.500L173 118.500Z', 'M161.500 113.500L168 114.500V118L162 117.500Z',
          'M84 113L97 110.500L106 122.500L80 127Z', 'M231 163L240 170V180L233 176Z', 'M243.500 177.500L262 182L258 190.500L243 187Z', 'M249 195L246 205L254 212L252 216L238 224L242 214L239.500 207Z',
          'M116 176Q150 183 204 213Q188 212 168 203Q140 191 116 176Z', 'M106 184.500Q140 205 182 217Q160 219 140 209Q120 198 106 184.500Z'),
        k.p('M124 154L129 160L137 158L145 162.500L151 161L158 166.500L163 163L169 168L171 161Z', k.metal), k.p('M191 174L236 183V189L220 186Z', k.metal),
        k.l('M101 151Q150 155 182 162', k.metal, 2.6),
        dots(11, 88, 137, 5.4, 0.25), dots(3, 134, 125, 5.500, 0.3), dots(4, 158, 126.500, 5.600, 0.5)
      )
    ]
  }
}
