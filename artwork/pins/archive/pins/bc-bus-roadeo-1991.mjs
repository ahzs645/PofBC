const RED = '#cf1a26'
const NAVY = '#1f1d62'
const ID = 'bc-bus-roadeo-1991'

export default {
  id: ID,
  title: 'BC Bus Roadeo 1991', place: 'British Columbia',
  topic: 'transit', when: '1991',
  listings: ['286411781766'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 250], mm: 25, sizeFrom: 'usual', ground: RED,
  blurb: 'Two arms take a firm grip on a steering wheel, with the year in the spokes.',
  about: ['The BC Bus Roadeo pin for 1991 puts the driver’s job at the centre: two hands on a big steering wheel.', 'The contest’s name and the year fill the gaps between the spokes in navy enamel, and a thick curve of red wraps around it all.'],
  details: [
    { part: 'Arms', label: 'Hands on the wheel', words: 'Rough textured sleeves run down each side to hands that hold the rim, with a neckerchief below.' },
    { part: 'Wheel', label: 'The steering wheel', words: 'Three broad spokes divide the wheel into navy panels.' },
    { part: 'Lettering', label: 'BC BUS ROADEO 1991', words: 'Two curved lines at the top, and 19 and 91 on either side of the column.' }
  ],
  links: [{ label: 'BC Transit identity', to: { view: 'gallery', logos: 'bc-transit' } }],
  cut: 'M84 21L91 23Q117 0 152 0Q188 0 219 24L231 23L236 11Q241 5 248 10L257 20Q270 24 280 38Q287 50 291 65Q299 85 300 103Q299 125 294 142Q288 150 281 163Q276 178 268 189Q260 197 254 208Q246 221 232 229L216 233Q209 244 201 250H84Q76 246 68 236Q58 229 46 223Q34 210 30 195Q21 183 20 172Q17 158 13 149Q3 132 0 108Q0 85 9 66Q14 48 28 30Q38 19 50 15Q60 4 70 4Q79 5 79 14Z',
  draw(k) {
    const word = (words, r, h, at, span) => k.arcText(words, { cx: 150, cy: 97, r, h, at, span, font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 0.6 })
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Red curve', k.p(k.traced(ID, 'red'), RED)),
      k.layer('Arms',
        k.p('M75 24L82 26Q64 47 58 76Q52 90 46 86Q44 72 54 54Q62 36 75 24Z', k.struck), k.p('M224 28L232 27Q242 42 247 56Q256 72 257 82Q250 92 246 80Q240 50 224 28Z', k.struck),
        k.p('M86 163Q115 183 150 183Q182 183 205 166Q210 180 204 191Q198 192 190 186Q176 186 160 208Q144 220 133 206Q121 186 100 182Q92 184 90 188Q84 178 86 163Z', k.struck),
        k.repeat(9, (i) => k.c(98 + i * 13, 185 + (i % 2) * 4 + (i > 1 && i < 7 ? 2 : -1), 1.3, k.metal)), k.repeat(4, (i) => k.c(130 + i * 11, 199 + (i % 2) * 4, 1.3, k.metal)),
        k.l('M58 77Q60 88 69 93Q71 86 71 78M50 88L55 102M59 90L64 101', k.struck, 1.8), k.l('M243 84Q240 95 230 99Q230 90 230 84M253 88L244 108M247 86L240 102', k.struck, 1.8),
        k.l('M78 34Q56 62 60 100M223 35Q246 66 241 104M83 157Q112 178 150 178Q188 178 212 155', k.struck, 1.8)),
      k.layer('Wheel', k.p(k.traced(ID, 'navy'), NAVY)),
      k.layer('Lettering', word('BC', 60, 12.5, -33, 27), word('BUS', 60, 12.5, 29, 48), word('ROADEO', 43.500, 12, 2, 87),
        k.text('19', { x: 104, y: 124, h: 20, w: 25, font: 'courier-prime-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.8 }), k.text('91', { x: 194, y: 126, h: 20, w: 25, font: 'courier-prime-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.8 }))
    ]
  }
}
