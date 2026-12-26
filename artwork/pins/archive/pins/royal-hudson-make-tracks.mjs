const SKY = '#2c8ddb'
const RED = '#e8362e'
const INK = '#1e1c26'
const PAPER = '#f6f2ee'
const ID = 'royal-hudson-make-tracks'

export default {
  id: ID,
  title: 'Royal Hudson, Make Tracks', place: 'British Columbia',
  topic: 'transit',
  listings: ['311410311723'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: PAPER,
  blurb: 'Engine 2860 steams straight out of the button under a cloud big enough for the slogan.',
  about: [
    'British Columbia invited visitors to make tracks for the province with its best-known steam engine, the Royal Hudson. Number 2860 comes round the bend with BRITISH COLUMBIA across its front.',
    'The smoke does double duty. It rises from the stack and spreads into the white cloud that carries the slogan in big red letters.'
  ],
  details: [
    { part: 'Engine', label: 'Royal Hudson 2860', words: 'The smooth black nose carries a badge over the headlight and a name board above the pilot.' },
    { part: 'Slogan', label: 'Make tracks', words: 'MAKE TRACKS FOR BRITISH COLUMBIA THIS YEAR! in heavy red capitals.' },
    { part: 'Cloud', label: 'The smoke', words: 'A scalloped cloud with an ink outline runs from edge to edge.' },
    { part: 'Track', label: 'The track', words: 'Rails and rough grass, scratched in like an old engraving.' }
  ],
  backing: {}, backSeen: true,
  draw(k) {
    const line = (words, y, x, w) => k.text(words, { x, y, h: 17, w, font: 'archivo-black-400', fill: RED, stroke: RED, strokeWidth: 0.8 })
    const said = (words, y, x, w) => k.text(words, { x, y, h: 10, w, font: 'arimo-400', fill: INK, stroke: INK, strokeWidth: 0.5 })
    const edge = 'M-5 134Q8 142 20 138Q26 138 27 134Q30 129 36 130Q46 136 52 134Q54 143 62 144Q70 151 80 150Q88 157 100 153Q110 156 116 150Q120 155 127 153Q132 160 138 157V160H145V153Q154 154 162 150Q172 154 180 150Q180 157 192 156Q196 156 197 152Q200 158 208 156.500Q216 157 221 154Q224 159 228 157Q236 156 234 149Q242 150 253 144Q254 151 262 149Q269 151 272 143Q278 143 282 138Q288 143 292 141Q298 141 305 136'
    return [
      k.layer('Ground', k.p(k.rect(300, 300), PAPER)),
      k.layer('Sky', k.p('M-5 120H305V232L192 235L84 250L70 249L46 243L-5 250Z', SKY)),
      k.layer('Cloud', k.p(edge + 'V-5H-5Z', PAPER), k.l(edge, INK, 1.4), k.p('M137.500 154H146L147 159L137 163Z', PAPER)),
      k.layer('Track', k.p('M-5 244L46 243L70 249L84 246L305 231V305H-5Z', PAPER), k.p(k.traced(ID, 'land'), INK), k.p('M186 231L268 232L300 230V234L268 236L188 236Z', INK),
        k.l('M36 247L50 252M48 256L62 262M60 250L74 254M54 266L70 276M66 262L80 270M78 280L90 290M100 288L108 296M120 291L126 298M150 290L156 297M176 288L190 294M206 284L218 290M228 276L238 282M84 272L96 280M250 262L262 266M240 250L272 252M236 268L250 274', INK, 2.2)),
      k.layer('Engine', k.p('M134 170L137 163Q141 159 146 158L148 162Q157 161 163 167Q172 174 172.500 186Q173 196 170.500 201L177 198.500Q180 199 182 203Q190 216 191.500 234H185V261L160 261L130 257L120 253L94 250L83 247Q81 240 81 228Q82 221 89 214L91 207L95 205L101 204L130 171Z', INK),
        k.p('M127 173L101 202L95 212L97 214L116 197Q114 189 118 184Z M116 214L119 221L121 236L124 246L118 245L114 232L115 224Z M93 231L96 225L99 228L98 236ZM101 222L103 221L104 232L101 233ZM116 201L119 201L118.500 206L116 205Z', PAPER),
        k.l('M91 225.500L112 211.500L114 206L111 203L93 218M85 219V244M88 216V247M91 210V247M106 227L114 225M106 230L114 229M108 233L109 244L104 246M112 233L110 247M103 246H116M92 211H95V208H91', PAPER, 1.3), k.l('M102 249Q104 257 107 249M109 250Q112 259 115 250M116 251Q119 261 122 251M124 252Q127 262 129 253M131 254Q134 263 136 255', PAPER, 1.5),
        k.l('M132 171Q138 164 146 162.500M129 171Q138 173 138.500 186Q138 205 154 205Q169 204 169 188Q169 181 171 179', PAPER, 1.7), k.c(154, 187, 4, PAPER), k.c(153, 185, 1, INK), k.p('M148 169L151 172L152 167H155L156 172L159 169L158.500 177H148.500Z', PAPER), k.text('2860', { x: 152.500, y: 166.500, h: 3.2, w: 9, font: 'arimo-700', fill: PAPER }),
        k.p(k.rect(56.500, 8, 1.5, 127.500, 218.500), INK, PAPER, 1), k.text('BRITISH COLUMBIA', { x: 155.700, y: 224.700, h: 4.6, w: 51, font: 'tinos-700', fill: PAPER }),
        k.l('M133 233V230H184V234H152V231M141 233L152 249L158 251M144 232.500Q149 238 153 249M124 207L126 219M160 240H169V246M147 207H148M157 207H158M184 240V256', PAPER, 1.1), k.p('M163 242H167V246L164 248Z', PAPER)),
      k.layer('Slogan', line('MAKE', 55, 148, 73), line('TRACKS', 79, 145, 96), line('FOR', 100, 148, 46), line('BRITISH COLUMBIA', 122.500, 152, 228), line('THIS YEAR!', 145, 153, 135)),
      k.layer('Royal Hudson', said('THE', 172, 220, 24), said('ROYAL', 186, 222, 39), said('HUDSON', 200, 222, 54), said('CANADA', 227.500, 222, 52))
    ]
  }
}
