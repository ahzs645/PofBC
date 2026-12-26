const ID = 'williams-lake-75-years'
const RED = '#9a1b1b'

export default {
  id: ID,
  title: 'Williams Lake, 75 Years', place: 'Williams Lake', topic: 'north', when: '2004',
  listings: ['185723931541'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 280], mm: 30, sizeFrom: 'usual', ground: RED,
  blurb: 'A big red 75 rolls across a wagon wheel, with looping script spilling off the edge.',
  about: ['Williams Lake turned 75 in 2004, and this pin gives the dates in full, 1929 to 2004.', 'Behind the numbers turns a wagon wheel, an old friend here, since one stands at the centre of the city’s coat of arms. The Y of Years throws two great loops outside the circle and takes the metal with it.'],
  details: [
    { part: 'Wheel', label: 'The wheel', words: 'Thin double lines make the spokes, and the lower half is filled in solid red.' },
    { part: 'Seventy-five', label: 'The 75', words: 'Tall numerals with a clear silver edge where they cross the red.' },
    { part: 'Years', label: 'Years', words: 'Flowing penmanship with loops wide enough to change the shape of the pin.' },
    { part: 'Ring', label: '1929 to 2004', words: 'The dates and the city’s name run round the rim.' }
  ],
  links: [{ label: 'Williams Lake identity', to: { view: 'gallery', logos: 'collected-municipality-williams-lake' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M16 150Q14 134 17 114Q24 71 52 42Q92 0 152 0Q210 1 252 38Q292 75 299 128Q303 170 276 208Q262 228 240 240L200 253Q186 263 168 267Q140 273 112 258Q106 259 100 265Q80 281 58 280Q30 279 19 256Q12 232 30 216Q36 210 45 207L39 196Q18 196 8 186Q-3 172 2 160Q6 152 16 150Z',
  draw(k) {
    const line = (d, w = 2) => k.l(d, RED, w)
    const arc = (text, from, to, h = 9, r = 114.500) => k.arcText(text, { cx: 156, cy: 141, r, h, at: (from + to) / 2, span: to - from, font: 'arimo-700', fill: RED })
    const over = (name, w) => k.p(k.traced(ID, name), RED, k.metal, w).replace('<path', '<path paint-order="stroke"')
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Ring', line('M32 150Q19 105 39 70Q72 11 150 10Q215 10 257 58Q290 98 286 140Q279 190 240 217Q218 231 190 238', 2.600), arc('1929', -94, -76), line('M43 101L47.500 89', 2.200), arc('2004', -59, -41, 9, 119), arc('WILLIAMS', 11, 52), arc('LAKE', 59, 78), arc('B.', 84.500, 91), arc('C.', 100, 107)),
      k.layer('Wheel',
        k.p('M54 91L78 97Q100 90 126 88Q99 94 96 108Q98 120 120 122L119 135Q120 148 132 147Q147 147 146 138L145 124L208 127L210 143L150 157Q120 160 100 174Q92 162 75 163L58 166Q45 130 54 91Z', RED),
        k.p('M162 108Q198 105 208 125L176 122Q168 118 162 108Z', RED), k.p('M64 170Q80 164 89 170Q92 178 78 187Z', RED),
        k.p('M225 105L238 104L264 114L265 120L240 117L228 111ZM228 114L264 123L265 128L230 131Z', RED),
        line('M65 78L84 89M60 86L78 95M88 92L62 78Q70 62 87 51M97 54L122 84M103 47L128 80M155 29L191 35L182 57M200 38L190 58M200 39Q222 48 237 66L196 90M241 71L203 95M242 72Q255 88 260 108L250 106M229 133L251 135.500L230 142ZM152 58L148 78M154 60L158 98L146 80')),
      k.layer('Seventy-five', over('figures', 5)),
      k.layer('Years', over('years', 4.500)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
