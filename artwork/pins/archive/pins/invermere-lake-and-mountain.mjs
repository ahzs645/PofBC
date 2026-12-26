const BLUE = '#2f7fc6'
const HILL = '#74a084'
const BLACK = '#231b1c'
const SNOW = '#f3eff0'

export default {
  id: 'invermere-lake-and-mountain',
  title: 'Invermere on the lake', place: 'Invermere', topic: 'towns',
  listings: ['286399463525'],
  kind: 'enamel', enamel: 'hard', metal: 'copper',
  size: [300, 273], mm: 25, sizeFrom: 'usual', ground: BLUE,
  blurb: 'Copper trees and a snowy peak break out of the top of a round pin.',
  about: [
    'Invermere sits at the north end of Windermere Lake, under the Purcells. Its pin puts the water in the bottom half and the mountains on top.',
    'All the lines and letters are bare copper, warm against the blue. The skyline makes the edge, so the firs stand clear of the circle.'
  ],
  details: [
    { part: 'Mountain', label: 'The mountain', words: 'White snow on the lit side and black rock on the other meet along a jagged copper line.' },
    { part: 'Trees', label: 'The firs', words: 'Three dark trees on a green shore, the tallest reaching the very top of the pin.' },
    { part: 'Name', label: 'Invermere', words: 'The name floats across the shoreline with short copper dashes on each side.' },
    { part: 'Lake', label: 'The lake', words: 'Three wavy lines of copper cross the blue, over British Columbia round the rim.' }
  ],
  links: [{ label: 'Invermere identity', to: { view: 'gallery', logos: 'collected-municipality-invermere' } }],
  cut: 'M2 118C8 106 22 98 40 93L43 74L50 62L57 50L64 60L70 47L74 36L80 28L87 38L96 41L101 24L107 9L112 0L119 10L127 24L133 38L139 53L146 55L160 44L178 40L196 39L213 38L225 32L233 30L240 37L254 45L268 56L282 66L290 77Q300 98 300 123A150 150 0 0 1 0 123Z',
  draw(k) {
    const on = (d, fill, w = 4) => k.p(d, fill, k.metal, w)
    const fir = (x, top, foot, half) => {
      const step = (foot - top) / 4
      const side = [1, 2, 3, 4].flatMap((i) => [[half * i / 4, top + step * i - 2], [half * i / 4 - 3.500, top + step * i + 1]])
      return k.p(k.polygon([x, top], ...side.map(([a, b]) => [x + a, b]), ...side.reverse().map(([a, b]) => [x - a, b])), BLACK, k.metal, 4)
    }
    return [
      k.layer('Ground', k.p(this.cut, k.metal), k.p('M-6 121H306V280H-6Z', BLUE)),
      k.layer('Mountain',
        on('M120 100L146 55L178 40L213 38L233 30L254 45L282 66L300 100V122H150Z', SNOW),
        on('M237 34L254 45L282 66L292 82L302 122H226L192 100L202 97L222 94L230 86L222 80L230 70L228 58L240 48Z', BLACK),
        k.p('M138 78L147 55L160 48L186 48L176 60L166 78L172 88L184 98L206 114L214 122H160L142 100L134 95L144 84Z', k.metal), k.l('M204 50L176 82M186 104L212 121', k.metal, 4), k.l('M286 72L280 80', k.metal, 4)),
      k.layer('Shore', on('M0 124C16 100 60 90 100 90C130 90 150 104 166 124Z', HILL)),
      k.layer('Trees', fir(52, 54, 96, 12), fir(78, 32, 97, 16), fir(112, 4, 96, 24)),
      k.layer('Lake', k.l('M-4 121H304', k.metal, 4),
        k.l('M2 167Q24 170 46 160Q60 170 78 167Q94 157 108 167Q128 166 142 158Q158 168 176 167Q190 157 204 166Q224 165 238 158Q256 168 298 163M54 184Q68 193 88 190Q106 182 120 180Q134 190 152 189Q166 180 180 187Q198 188 212 180Q228 188 250 186M74 205Q86 214 104 209Q114 200 122 201Q136 210 152 207Q166 198 176 201Q196 208 228 202', k.metal, 5),
        k.arcText('BRITISH COLUMBIA', { cx: 150, cy: 123, r: 140, h: 20, at: 181, inside: true, span: 128, font: 'nunito-700', fill: k.metal, stroke: k.metal, strokeWidth: 1.8 })),
      k.layer('Name', k.text('INVERMERE', { x: 151, y: 156, h: 32, w: 248, font: 'nunito-700', fill: k.metal, stroke: k.metal, strokeWidth: 2.6 }),
        k.l('M4 131H22M4 142H18M4 153H20M282 131H296M284 142H298M282 153H296', k.metal, 4)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
