const BROWN = '#2d211d'
const OLIVE = '#93a56e'
const SHIRT = '#8fb4e2'
const WATER = '#2d82d8'
const FISH = '#55512f'
const NAVY = '#16264f'

export default {
  id: 'bc-parks-jerry-goes-fishing',
  title: 'Jerry the Moose goes fishing',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['920194996893'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [222, 300], mm: 32, sizeFrom: 'ruler', ground: BROWN, when: '2013', maker: 'Landsharkz Custom Pins and Coins',
  blurb: 'Jerry the Moose stands in the lake with a rod bent double and a trout on the hook.',
  about: ['The parks’ moose is having a very good day. The rod curves right over the top of the pin, and a speckled trout leaps at the other end.', 'Jerry stands in the water in a blue shirt with the name across the chest, one hand on a hip. The year, 2013, is on the back.'],
  details: [
    { part: 'Jerry', label: 'Jerry the Moose', words: 'Green antlers and mitts, a dark brown face and a sideways grin.' },
    { part: 'Rod', label: 'The rod', words: 'It bends in a great loop that makes the top edge of the pin, round a panel of bare silver.' },
    { part: 'Trout', label: 'The trout', words: 'Dark back, pale belly and dozens of raised silver spots.' },
    { part: 'Water', label: 'The water', words: 'Bright blue waves spill over the edges and run down past the name.' }
  ],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch', text: [{ lines: ['Custom pins and coins', 'www.landsharkz.ca', '2013'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M2 300V264L5 258Q-2 249 1 243Q4 235 18 227L29 218Q4 212 5 203Q8 194 24 192L23 184Q14 176 14 168Q6 145 8 110Q15 60 38 17Q56 -3 82 2Q104 13 105 34L112 22L112 9Q117 2 126 9L134 14L135 24L140 31L138 38L143 48L156 55L167 55L172 48L180 45L190 38L201 34L215 27Q222 26 222 34V60Q218 86 200 87Q186 88 172 84Q166 88 156 84L148 98L160 101L174 109L192 133L191 163L190 171Q184 181 169 183L164 189Q184 190 192 200Q190 208 172 216Q190 220 198 232Q194 242 181 250L191 262V300Z',
  draw(k) {
    const m = k.metal
    const cell = (d, fill, w = 2.6) => k.p(d, fill, m, w)
    const spots = [[46, 166], [54, 166], [62, 168], [70, 171], [77, 176], [83, 183], [87, 191], [89, 200], [88, 209], [52, 172], [60, 174], [68, 177], [75, 183], [80, 190], [83, 198], [82, 207], [58, 180], [66, 184], [73, 190], [77, 198], [80, 214], [50, 179], [70, 222], [62, 227]]
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Rod', k.l('M17 171Q8 142 12 109Q20 58 43 16Q60 1 82 6Q101 18 100 46Q96 76 84 100', NAVY, 5), k.l('M84 100L68 130', '#1c1b1e', 9), k.p('M61 121L76 124L70 139Q64 143 60 137Z', '#1c1b1e', m, 1.6), k.l('M63 133L71 130M64 129L73 126', m, 1.4), k.c(57, 125, 7, m, k.struck, 2.4), k.c(57, 125, 2.8, '#1c1b1e')),
      k.layer('Water', cell('M7 204Q8 197 26 195L95 190L163 192Q182 192 189 201Q184 208 168 216Q187 221 194 232Q190 242 177 251L187 265Q188 276 180 277L174 270Q166 266 158 273Q153 287 148 289Q142 288 138 276Q132 266 120 264L70 262L22 265Q10 261 3 249Q4 239 17 230L33 218Q9 212 7 204Z', WATER)),
      k.layer('Trout',
        cell('M17 170Q24 162 45 162Q75 163 89 181Q97 201 87 217L77 224L64 232L43 242L56 224L58 210L75 208Q70 196 48 191Q28 190 20 179Z', FISH, 2.2),
        cell('M18 175Q22 171 28 176Q42 180 60 190Q76 198 79 207L66 208Q50 200 35 193Q22 187 18 175Z', '#9aa06f', 2), cell('M84 172L96 171L95 186L90 186Z', FISH, 2), cell('M64 214Q74 208 76 220Q68 228 62 222Z', '#9aa06f', 1.8),
        ...spots.map(([x, y]) => k.c(x, y, 1.1, m)), k.c(32, 170, 2.2, BROWN, m, 1.4), k.l('M39 170Q45 176 41 184M27 186Q22 196 26 200M44 172Q49 178 46 186', m, 1.6)),
      k.layer('Jerry',
        cell('M100 159Q120 166 140 160L157 156L153 166Q160 178 167 180L161 200L158 225L157 243Q150 248 143 245L141 225L136 200L131 188L127 200L126 232Q120 236 113 232L110 205L100 180Z', BROWN), k.l('M123 175Q128 186 141 186', m, 2.4),
        cell('M92 103L112 107L104 118Q88 125 76 119Z', BROWN), cell('M172 113L182 121L190 134L187 163L178 153L175 140L162 131Z', BROWN),
        cell('M84 87L94 101L80 117Q72 119 63 115L62 104L66 94Z', OLIVE), cell('M151 160Q150 156 158 157L170 157Q182 160 187 167Q184 178 168 179Q156 178 152 169L157 166Z', OLIVE),
        cell('M124 101L104 111L101 117L111 119L104 138L101 158Q120 164 140 158L172 151L162 131L171 109L146 98Z', SHIRT), k.l('M144 99Q145 119 162 131M124 104L112 120', m, 2.2),
        k.rot(12, 128, 131, k.text('Jerry', { x: 128, y: 134, h: 10, w: 40, font: 'arimo-700', fill: m })),
        cell('M108 32L113 25L114 12Q119 8 126 14L131 17V25L136 31L133 38L138 46L139 54Q120 49 107 43Z', OLIVE), cell('M157 63L166 60L171 53L181 50L189 44L197 42L203 37L212 34L218 31L219 58Q212 78 200 81Q178 80 164 68Z', OLIVE),
        cell('M126 59Q134 51 148 52L157 61L155 73Q152 84 145 93Q141 104 133 104Q126 102 127 95L120 70Z', BROWN), cell('M156 72Q165 69 171 79Q164 84 156 72Z', BROWN), cell('M126 58Q124 66 131 67L133 60Z', BROWN, 1.8),
        k.e(108, 84, 23, 23, BROWN, m, 2.6), k.c(91.5, 89, 2.4, 'none', m, 1.8), k.c(98.5, 90, 2.4, 'none', m, 1.8),
        k.e(135, 66, 3.8, 5.4, '#b8d0f0', m, 1.6), k.e(142, 68, 3.8, 5.4, '#b8d0f0', m, 1.6), k.c(134.5, 67.5, 1.8, BROWN), k.c(140.5, 69.5, 1.8, BROWN), k.p('M129 98Q136 93 134 81L138 80Q141 97 129 98Z', '#c9bfe0', m, 1.8)),
      k.layer('Ripples', cell('M91 227L108 226L112 236L98 246Q95 252 104 251L130 250L113 246L120 236L106 224Z', '#a6c6ec', 1.8), cell('M182 228L164 239L160 249L150 251Q152 256 168 254Q176 250 166 245Z', '#a6c6ec', 1.8)),
      k.layer('Name', k.text('BC Parks', { x: 81.5, y: 288, h: 19, w: 115, font: 'arimo-700', fill: '#17256b' })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
