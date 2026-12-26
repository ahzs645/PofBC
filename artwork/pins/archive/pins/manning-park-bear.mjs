const BROWN = '#46241a'
const WHITE = '#efeeec'

export default {
  id: 'manning-park-bear',
  title: 'Manning Park bear',
  place: 'Manning Park',
  topic: 'parks',
  listings: ['257439408315'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 250], mm: 19, sizeFrom: 'ruler', ground: BROWN,
  blurb: 'A brown bear strolls along the top of a white ribbon.',
  about: ['The whole pin is the bear, cut out in its own shape and standing on a curved ribbon with the park’s name.', 'A few gold lines are enough for the ears, legs and haunch. The brown enamel is clear, and the metal beneath is scratched to look like fur.'],
  details: [
    { part: 'Bear', label: 'The bear', words: 'Head low and shoulder high, it walks to the left.' },
    { part: 'Banner', label: 'The ribbon', words: 'White enamel in a gold frame, curved like a smile.' },
    { part: 'Name', label: 'MANNING PARK', words: 'Round-ended gold capitals follow the curve.' }
  ],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M7 136Q-1 129 0 118Q8 100 8 72Q9 49 22 48L37 48Q60 38 79 17Q94 -3 112 0Q142 8 168 10Q195 7 214 14Q250 28 268 60Q280 84 279 110Q276 134 266 158L276 157Q279 157 281 161L299 202Q301 206 297 209Q240 250 167 250Q95 249 37 210Q33 207 35 203L56 164Q59 160 64 162L98 175L98 165L112 149L105 132L89 113L71 114L45 128Q21 140 7 136Z',
  openings: ['M168 134L188 131L198 161L186 176L181 193L144 189L143 172L154 150Z'],
  draw(k) {
    const gold = k.metal
    const line = (d) => k.l(d, gold, 3.6)
    return [
      k.layer('Ground', k.p(this.cut, gold)),
      k.layer('Bear',
        k.p('M12 128Q5 124 7 114Q13 98 13 72Q14 54 24 52L38 52Q62 42 82 22Q95 9 112 8Q140 12 168 15Q195 12 212 18Q245 32 263 62Q274 85 274 108Q270 135 255 168L235 170L225 183L200 188Q188 187 190 178L203 162L191 127L166 130L150 148L138 170Q128 178 113 176Q103 174 103 167L118 150L110 130L92 108L70 110L42 124Q22 133 12 128Z', BROWN, gold, 5),
        k.c(26, 96, 4, gold), line('M39 64Q50 63 53 72Q53 80 49 84'), line('M68 61Q76 70 77 84'), line('M66 92V106L70 109'), line('M91 74Q91 92 98 112'), line('M166 129Q167 105 159 90'), line('M186 75Q187 105 193 130'), line('M235 170Q235 150 243 137Q258 118 263 100Q263 80 256 60'), line('M29 57Q16 62 14 84')),
      k.layer('Banner', k.p('M61 166Q115 194 168 195Q222 194 278 162L297 204Q240 244 167 245Q95 244 39 205Z', WHITE, gold, 5)),
      k.layer('Name', k.arcText('MANNING PARK', { cx: 172, cy: 16, r: 214, h: 21, inside: true, span: 60, font: 'nunito-900', fill: gold })),
      k.layer('Rim', k.p(this.cut + this.openings.join(''), 'none', gold, 7))
    ]
  }
}
