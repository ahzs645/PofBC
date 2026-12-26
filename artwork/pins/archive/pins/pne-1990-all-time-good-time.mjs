const BLUE = '#3b96ea'
const INK = '#2b2627'
const WHITE = '#fdfdfb'
const YELLOW = '#fbee4c'
const RED = '#e0482e'
const ID = 'pne-1990-all-time-good-time'

const RIBBON = 'M16 157Q22 171 60 173.500Q85 174 115 166Q150 155.500 180 150.500Q215 146 245 148.500Q284 152 285 170Q286 181 275 186Q262 175 235 173.500Q200 173.500 160 183Q110 197.500 70 200Q30 202 18 186Q14 172 16 157Z'

// A band between two circles, drawn over the scene to trim it to the ring.
export const band = (x, y, r1, r2) => [[r1, 1], [r2, 0]].map(([r, way]) => `M${x - r} ${y}A${r} ${r} 0 1 ${way} ${x + r} ${y}A${r} ${r} 0 1 ${way} ${x - r} ${y}Z`).join('')

// PACIFIC NATIONAL over the top and EXHIBITION under it. Arcs: middle and width in degrees.
export const ringWords = (k, { cx, cy, r, h, outer, arcs }) => ['PACIFIC', 'NATIONAL', 'EXHIBITION'].map((words, i) => k.arcText(words, { cx, cy, r: i === 2 ? outer : r, inside: i === 2, at: arcs[i][0], span: arcs[i][1], h, font: 'league-spartan-800', fill: '#fdfbf5', stroke: '#fdfbf5', strokeWidth: 0.8 })).join('')

export default {
  id: ID,
  title: 'PNE 1990, The All-Time, Good-Time Fair', place: 'Vancouver', topic: 'expo-pne',
  listings: ['133645973143'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: WHITE, when: '1990',
  blurb: 'A grinning boy, a roller coaster and a barnyard squeeze into one round window.',
  about: [
    'The Pacific National Exhibition called itself “The All-Time, Good-Time Fair” in 1990, when it ran from August 18 to September 3.',
    'The picture brings both sides of the fair together. The coaster climbs into a pink evening sky while a lamb, a horse, a calf and a duck crowd in around the boy.'
  ],
  details: [
    { part: 'Fairgoers', label: 'The crowd', words: 'The horse and the calf both have something to say. The calf and the duck lean right out over the ribbon.' },
    { part: 'Coaster', label: 'The roller coaster', words: 'Flags fly from the wooden trestles, and one or two poke out over the blue ring.' },
    { part: 'Ribbon', label: 'The ribbon', words: 'The slogan runs uphill between two tiny red pinwheels.' },
    { part: 'Ring', label: 'Pacific National Exhibition', words: 'The fair’s name circles the picture in chunky white capitals.' }
  ],
  links: [], backSeen: false,
  draw(k) {
    const t = (name, fill, ...more) => k.p(k.traced(ID, name), fill, ...more)
    const o = (d, fill, w = 1) => k.p(d, fill, INK, w)
    const flag = (x, y, way = 1) => k.move(x, y, k.p('M0.900 0V9L-1 7.500Q-4 9 -8.500 8.500L-8 5.500L-5 5Q-4 1.500 -0.900 1Z', INK) + k.l('M0 0V18', INK, 1.700), way, 1)
    const TAN = '#dd9c62'
    const PEACH = '#f6c485'
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), WHITE)),
      k.layer('Sky', k.c(149, 144.400, 82, '#ee86cc'), k.p('M76 62H222V82H76Z', '#fbc795'), k.p('M64 82H234V100H64Z', '#f69a90'), k.p('M60 100H240V119H60Z', '#f28bb0'), k.p('M66 155L105 143V175L60 185ZM160 158L198 138L200 150H234V160Z', INK)),
      k.layer('Coaster',
        k.l('M110 139L131 128M156 131L184 145M162 131V155M168 129V151M176 128V148M72 151L104 142M163 152L190 138', '#a26cc6', 4),
        k.l('M118.500 134V97Q118 85 128 79Q140 72 151 70.500H168M124 92Q126 85 132 82Q142 75.500 152 75.500H166', INK, 2.200),
        k.l('M151 60V83M160.500 60V88M139.500 60V80M125 69V88M97 79V102M107 83V106M151 76L145 83M151 76L157 84M160 76L164 84M125 82L128 88M133 78L137 84', INK, 1.700),
        k.l('M79 97Q95 94 106 99M77 102.500Q95 99 107 102Q113 104 113 119M84.500 97V112M74 114H84M78 103L85 112', INK, 1.900),
        k.l('M68 148.500L106 139M84 133V150M97 138V146M110 137L131 126M111 131L121 135M125 129V142', INK, 1.900),
        k.l('M196 100L216 95.500M196 107L222 100M203 98V113M215 96V122M205 105L216 116L221 106M211 122L228 117', INK, 1.900),
        k.l('M155 126L187 143M158 122L190 139M165 126V156M173 126L160 152M179 124V148M160 146L192 133M157 156L194 141M155 128V142', INK, 1.700)),
      k.layer('Fairgoers',
        // Boy
        o('M127 132Q134 128 136 137Q134 143 129 142Q125 138 127 132Z', '#b794d8', 0.8),
        o('M134 143L141 136Q143 133 147 140L151 134Q155 137 156 141Q161 145 161 157L141 163Q143 152 134 143Z', '#f3e4f2'), k.l('M147 140L149 143M142 158L149 145', INK, 0.8),
        o('M132 103Q127 101 125 105Q124 109 129 109Z', '#fbe3c4'),
        o('M131 101Q134 95 141 95Q150 99 158 100Q160 108 162 114Q166 112 168 116Q167 124 159 123Q157 131 151 133L147 139Q140 143 136 138L135 132Q124 128 120 118Q120 113 127 110Q131 107 131 101Z', '#fdebd2'), k.l('M161 119Q162 116 165 116', INK, 0.8),
        o('M129 103Q121 99 124 93Q131 83 144 83Q157 82 163 91Q171 98 169 108Q166 113 161 114Q157 108 158 101Q150 100 146 97Q139 93 133 99Z', YELLOW), k.l('M141 90Q150 96 158 97', INK, 0.7),
        k.e(137, 107.500, 1.900, 2.700, INK), k.e(147, 109, 1.900, 2.700, INK), k.c(137.500, 106.500, 0.6, WHITE), k.c(147.500, 108, 0.6, WHITE), k.l('M135.500 100Q137 98.500 139 99.500M146 100L149 101M136.500 112.500Q137 116 140 114M128.500 118Q131 120 134 119M147 121.500L148.500 123', INK, 0.9),
        k.e(128.500, 114, 3, 1.700, '#f7bda2'), k.e(148, 115.500, 3, 1.700, '#f7bda2'), o('M133 119Q141 121 147 122Q144 128 139 126Q134 123 133 119Z', '#8e2f2c', 0.9), k.p('M134.500 119.800Q141 122 145.500 122.200Q140 124 134.500 119.800Z', WHITE),
        // Lamb
        o('M104 137Q97 139 92 134Q88 130 91 124Q84 120 83 112Q85 106 91 107Q92 102 98 103Q102 101 106 105Q112 106 110 113Q112 118 116 117Q120 122 115 126Q114 128 110 127Q114 130 111 132L108 133Q112 139 118 141Q128 142 133 145Q141 148 143 158L144 170L100 178Q94 160 104 150Q106 143 104 137Z', WHITE),
        o('M92 124Q84 123 80 128Q73 129 71 131Q74 135 81 134Q90 132 92 124Z', WHITE), k.l('M100 124L97 118L101 115L100 112L105 111L107 113L111 113M93 127Q99 124 103 128Q107 128 108 132', INK, 0.8), k.e(104, 119, 1.700, 2.200, INK), k.c(104.700, 118.400, 0.6, WHITE),
        // Horse
        o('M187 131L196 132Q199 142 207 146L208 152H191Z', '#cf8250', 0.8), o('M221 130Q228 136 230 152H219Q223 140 221 130Z', '#cf8250', 0.8),
        o('M165 69Q170 73 172 79Q174 86 177 88L191 90Q195 90 198 93Q199 100 205 108Q211 118 215 122Q221 122 219 129Q223 133 221 139Q219 146 211 146Q203 145 198 140Q195 136 196 130.500Q184 131 179 121Q175 111 176 102Q173 98 172 94Q162 88 162 80Q162 73 165 69Z', TAN),
        k.p('M166 73Q165 84 171 88Q173 83 166 73Z', '#b5623c'), o('M175 82Q177 78 183 80Q182 73 176 67Q186 70 189 78Q188 84 191 91Q191 96 188 100Q184 95 178 94Q180 88 175 82Z', '#a8654a', 0.9), k.l('M182 83Q186 88 186 95', INK, 0.8),
        k.p(k.shift(k.ellipse(0, 0, 2.900, 5.600), { x: 180.500, y: 105, turn: -14 }), WHITE, INK, 0.8), k.e(180, 106, 1.700, 3.200, INK), k.l('M185 105Q192 114 201 127M194 129Q190 124 189 117M199 134Q201 130 205 133', INK, 0.9), k.l('M195 95L199 101', INK, 2.200), k.c(217, 126, 1.300, INK),
        // Calf, cow and duck, below the ribbon
        k.p('M60 188H240V240H60Z', WHITE), k.p('M88 190L108 186V200L100 206ZM145 218L150 188L158 176L178 176L195 183L204 195L203 206L190 206L180 220Q160 227 145 224Z', INK),
        k.p('M100 197L116 189L124 203L119 216Q106 209 100 197ZM141 209L149 208L147 224L140 222Z', '#45a5e6'),
        k.p('M200 178L217 170L232 172Q224 190 206 202L205 187Z', '#ef8f78'), o('M123 203Q118 212 119 218Q132 225 141 224L143 212Q130 210 123 203Z', PEACH, 0.8)),
      k.layer('Ring', k.p(band(149, 144.400, 78.800, 83.500), WHITE), k.p(band(149, 144.400, 82.500, 120.600), BLUE), k.p(band(149, 144.400, 118.600, 121.200), INK), ringWords(k, { cx: 149, cy: 144.400, r: 87.500, h: 24.500, outer: 113, arcs: [[-58, 78], [37, 97], [169, 112]] })),
      k.layer('Flags', flag(97, 78), flag(107, 82), flag(125, 69), flag(139.500, 60), flag(151, 59), flag(160.500, 59), flag(206, 80)),
      k.layer('Ribbon', k.p(RIBBON, YELLOW, INK, 3.400), t('ribbon-edge', INK), t('ribbon-end', INK), k.p(RIBBON, YELLOW),
        k.pathText('THE ALL-TIME, GOOD-TIME FAIR', { along: 'M37 194Q80 196 120 185.500Q160 173 200 167.500Q234 164.500 256 165.500', h: 10.500, w: 216, fit: true, font: 'tinos-700', fill: RED }),
        [[30, 184, 0], [265.500, 163.500, 10]].map(([x, y, turn]) => k.p(k.shift('M0 0L-1.500 -4.500L1.500 -3ZM0 0L4.500 -1.500L3 1.500ZM0 0L1.500 4.500L-1.500 3ZM0 0L-4.500 1.500L-3 -1.500Z', { x, y, turn }), RED, RED, 0.8)).join('')),
      k.layer('Friends in front',
        o('M92 166Q92 158 99 158Q107 157 112 160L115 168Q108 173 103 170Q96 173 92 166Z', WHITE, 0.8), k.p('M93 166Q96 162 100 166Q100 171 96 170ZM104 167Q107 163 111 167Q110 171 106 171Z', '#a6d3e6'),
        o('M206 145Q207 152 212 153Q219 153 221 142Q215 147 206 145Z', TAN, 0.9), k.p('M210 146.500Q217 148.500 219 141.500Q215 146 210 146.500Z', INK),
        // Calf
        o('M127 194Q116 193 110 201Q112 206 119 203Q124 202 127 198Z', PEACH, 0.9), o('M150 195Q154 197 159 192L160 197Q154 201 150 201Z', PEACH, 0.8),
        o('M126 184Q133 179 140 180Q147 181 149 187Q152 196 150 203Q148 210 141 210Q129 210 125 203Q123 198 128 195Q126 190 126 184Z', PEACH),
        o('M126 184Q127 178 131 178Q133 181 132 182Z', WHITE, 0.8), o('M121 187Q124 182 128 183Q130 188 126 191Q121 191 121 187Z', WHITE, 0.9), o('M150 187Q150 179 157 178Q162 181 161 190Q158 195 153 192Q150 190 150 187Z', '#fbe6e6', 0.9),
        k.e(139.500, 190, 4.800, 5.800, WHITE), k.e(139.500, 190, 3.300, 4.200, INK), k.c(140.800, 188.500, 1, WHITE), k.l('M124 205Q130 213 143 213', INK, 4.200), k.l('M124 205Q130 213 143 213', '#dc5260', 2.900),
        o('M151 211L167 206Q169 212 166 220L160 223Q153 218 151 211Z', '#e9dd58'), k.p('M153 212.500L160 211L157 219Z', '#dc8a4a'), k.p('M156 212L166 208.500L163 216.500Z', INK),
        // Duck
        o('M184 188Q182 200 182 210L179 218Q194 213 203 205.500Q195 204 191 201L192 192Z', WHITE, 0.8),
        o('M182 186Q182 170 194 168Q201 169 201 177Q200 185 202 190Q199 193 191 193Q184 192 182 186Z', WHITE, 0.9), k.p('M191 193Q197 191 203 188Q207 195 205 201Q199 204 191 202Z', INK),
        o('M173 177Q182 175 190 180L195 187Q190 190 186 187Q180 181 173 177Z', '#ef9d4c', 0.9), k.e(197, 178, 1.700, 3.100, INK), k.c(197.500, 176.800, 0.6, WHITE)),
      k.layer('Dates', k.arcText('AUG. 18 – SEPT. 3 ’90. VANCOUVER, B.C., CANADA', { cx: 149, cy: 144.400, r: 137, h: 9.200, at: 180, inside: true, span: 118, font: 'arimo-700', fill: INK }))
    ]
  }
}
