const [SKY, SNOW, GREEN, BLACK, SUN, SKIN, COAT] = ['#93aee4', '#bfe2f0', '#0f4d28', '#171416', '#f2ba12', '#e7a78e', '#8092d6']

export default {
  id: 'valemount-snow-goers',
  title: 'Timberline Snow Goers, Valemount', place: 'Valemount', topic: 'north',
  listings: ['317741386348'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 233], mm: 25, sizeFrom: 'usual', ground: SKY,
  blurb: 'A snowmobiler rides out of the trees with the winter sun straight behind.',
  about: ['The Timberline Snow Goers of Valemount put a whole winter outing on their pin. The rider leans in at the bars of a black machine, with snowy hills on one side and tall spruce on the other.', 'Broad beams shoot out from the sun across a pale blue sky.'],
  details: [
    { part: 'Rider', label: 'The rider', words: 'A black helmet, a rosy face and a big machine with a dark windshield.' },
    { part: 'Sun', label: 'The sun', words: 'A yellow sun in a halo, with long beams crossing the picture.' },
    { part: 'Forest', label: 'The forest', words: 'Dark green spruce, their branches scribbled in gold.' },
    { part: 'Words', label: 'Timberline Snow Goers', words: 'The club’s name follows the curve of the top edge, and the town’s the bottom.' }
  ],
  links: [{ label: 'Valemount identity', to: { view: 'gallery', logos: 'collected-municipality-valemount' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['A.C.E.', 'TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M10 40Q13 30 24 26Q86 2 150 0Q214 2 272 21Q285 26 289 38Q300 78 300 117Q299 160 287 195Q283 205 271 209Q215 231 150 233Q85 231 28 208Q16 203 12 191Q0 155 0 117Q1 78 10 40Z',
  draw(k) {
    const line = (d, w = 2.200) => k.l(d, k.metal, w)
    const beam = (d) => k.l(d, k.metal, 7.600) + k.l(d, SNOW, 3.800)
    return [
      k.layer('Ground', k.p(this.cut, SKY)),
      k.layer('Hills', k.p('M0 91L20 97L40 101L62 108L88 116L120 121L160 112L200 106L300 160V233H0Z', SNOW, k.metal, 2.200),
        line('M11 83V95M34 87V100M38 91V102M48 94V108M62 102V116M67 102V116M72 103V116M88 105V117M100 112L105 120L108 114M112 116L118 127L124 116', 2.600),
        line('M10 106H18M34 111L40 107M16 121L34 117M34 123L54 116M14 147Q24 146 34 138Q46 138 56 146M34 146Q46 152 60 154M14 161H36M10 165Q50 164 86 172M12 173Q30 168 44 176L62 182M60 166Q70 160 80 160M70 154L92 168M16 187L36 188L40 182M12 195Q50 188 88 185')),
      k.layer('Sun', k.c(153, 83, 31, SNOW, k.metal, 2.600), k.c(153, 83, 19.500, SUN, k.metal, 2.400), k.l('M153 60V106M130 83H176', k.metal, 2), beam('M91 53L143 78M115 52L145 73M139 47L150 68M171 47L159 68M169 86L214 99M163 95L187 125M147 97L140 104'), k.c(153, 83, 12, SUN, k.metal, 2.400)),
      k.layer('Forest', k.p('M75 148V119L80 112L84 117L90 111L95 119L100 130L106 136L110 142V158L100 155L92 148Z', GREEN, k.metal, 2.200), k.p('M56 148V130L58 125L61 129L64 125L67 129L70 125L73 130V148Z', k.metal), line('M62 131V146M68 131V146'), k.p('M2 126L8 122L13 138L15 163H5L0 140Z', GREEN, k.metal, 2),
        k.p('M184 184V118L190 96L194 103L198 108L204 100L208 104L212 98L217 109L222 102L227 108L230 97L235 107L240 101L246 109L250 89L255 107L261 101L263 84L267 78L270 63L275 79L279 99L283 87L287 84L291 102L294 116L300 120V166L260 172L215 181Z', GREEN, k.metal, 2.600),
        line('M188 134Q194 126 198 134Q200 142 193 144Q187 142 188 134ZM189 156Q194 148 200 154Q198 162 192 162M193 164V172M212 112Q214 126 208 130M222 116Q230 112 230 124M214 142Q222 132 230 138Q240 144 238 134M224 150Q230 160 222 166Q230 174 240 166M238 146Q250 150 242 160M252 134Q262 130 260 142Q250 146 252 134ZM268 136Q278 130 280 140Q274 148 266 144M264 110Q270 104 274 112Q270 118 264 110M284 106V118M244 122Q252 118 254 126M258 154L268 148M196 180L208 172', 2)),
      k.layer('Rider',
        k.p('M97 188Q130 194 180 193L214 186H100Z', k.metal), k.p('M88 185V175H116V185Z', BLACK, k.metal, 2.200),
        k.p('M131 119Q123 127 127 136L111 160Q99 165 95 176L105 178L118 168L128 153L138 134Q150 128 160 132L156 123Q148 118 143 120Z', COAT, k.metal, 2.200),
        k.p('M126 157L137 134Q149 128 160 134Q167 145 169 154L150 153Z', BLACK, k.metal, 2.400), k.p('M116 185L118 170Q120 158 132 156L150 152Q172 152 183 163Q190 172 184 185Z', BLACK, k.metal, 2.400),
        line('M122 167L186 169M118 176H186M130 158L164 169M140 135L144 142L140 148L147 152M154 136L158 142M164 162Q170 158 174 164', 2), k.c(96, 171, 4, 'none', k.metal, 2.400),
        k.p('M131 113Q130 126 139 126Q148 126 147 113Z', SKIN, k.metal, 2), k.p('M129.500 113Q129 102 139 102Q149 102 148.500 113Q139 109 129.500 113Z', BLACK, k.metal, 2), k.c(136, 117, 1, BLACK), k.c(142, 117, 1, BLACK)),
      k.layer('Words', k.pathText('TIMBERLINE  SNOW  GOERS', { along: 'M28 65Q150 19 278 66', h: 18, w: 256, font: 'oswald-400', fill: k.struck, stroke: k.struck, strokeWidth: 0.7 }), k.pathText('VALEMOUNT, B.C.', { along: 'M66 208Q155 233 252 203', h: 17, w: 178, font: 'oswald-400', fill: k.struck, stroke: k.struck, strokeWidth: 0.7 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9))
    ]
  }
}
