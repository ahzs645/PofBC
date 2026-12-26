const NIGHT = '#15161f'
const RED = '#a81f26'
const CUT = 'M27 17Q150 -17 273 17Q301 25 299 50L264 281Q261 300 241 300H59Q39 300 36 281L1 50Q-1 25 27 17Z'

export default {
  id: 'delta-police-keystone',
  title: 'Delta Police',
  place: 'Delta',
  topic: 'public',
  listings: ['820487423444'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: NIGHT,
  blurb: 'The Delta Police crest in gold on black, in the shape of a shoulder patch.',
  about: [
    'This pin has the outline of a police shoulder patch, wide and gently arched at the top and narrower at the foot.',
    'The gold disc carries Delta’s own sign, a triangle with a dot inside it. That is the capital Greek letter delta, a neat joke for a place named after a river mouth.'
  ],
  details: [
    { part: 'Crown', label: 'The crown', words: 'A royal crown with two red panels rests on the top of the disc.' },
    { part: 'Wreath', label: 'The wreath', words: 'Maple leaves climb both sides, drawn only as thin gold outlines on the black.' },
    { part: 'Disc', label: 'Delta', words: 'The name arches over the triangle, sunk into the gold.' },
    { part: 'Banner', label: 'Police', words: 'The word sits on a curved gold banner with rolled ends.' }
  ],
  links: [
    { label: 'Flag of the Delta Police Department', to: { view: 'flags', flag: 'cha-2322-flag-1' } },
    { label: 'Delta identity', to: { view: 'gallery', logos: 'collected-municipality-delta' } }
  ],
  backing: { pattern: 'dotted', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: CUT,
  draw(k) {
    const M = k.metal
    const LEAF = 'M0 -15L3.500 -9L7 -10L6 -4L12 -7L11.500 -2L16 1L9 5L10 9L2 8V13H-2V8L-10 9L-9 5L-16 1L-11.500 -2L-12 -7L-6 -4L-7 -10L-3.500 -9Z'
    const leaves = [36, 56, 76, 95, 113].flatMap((a) => [a, -a]).map((a) => k.shift(LEAF, { turn: a, x: 150 + 84 * Math.sin(a * Math.PI / 180), y: 164 - 84 * Math.cos(a * Math.PI / 180) })).join('')
    const beads = [[-28, 58], [-20, 47], [-10, 48], [10, 48], [20, 47], [28, 58]].map(([x, y]) => k.ellipse(150 + x, y, 2.600)).join('')
    return [
      k.layer('Ground', k.p(CUT, NIGHT)),
      k.layer('Wreath', k.p(leaves, NIGHT, M, 2.600)),
      k.layer('Disc', k.c(150, 163, 67, M),
        k.arcText('DELTA', { cx: 150, cy: 166, r: 44, h: 14, span: 128, font: 'arimo-700', fill: k.struck }),
        k.p('M150 144Q153 144 155 147L172 173Q175 179 169 179H131Q125 179 128 173L145 147Q147 144 150 144Z', 'none', k.struck, 4), k.c(150, 164, 4, k.struck), k.l('M146 139L150 134L154 139', k.struck, 2.600)),
      k.layer('Crown',
        k.p('M119 100L112 66Q108 48 126 43Q142 40 150 50Q158 40 174 43Q192 48 188 66L181 100Q150 88 119 100Z', NIGHT, M, 3.400),
        k.p('M117 61Q127 57 133 64Q139 57 146 60V80Q132 81 121 84ZM183 61Q173 57 167 64Q161 57 154 60V80Q168 81 179 84Z', RED, M, 2), k.p(beads, M),
        k.l('M150 44V84M118 86Q150 76 182 86M120 94Q150 84 180 94M133 82V92M150 80V88M167 82V92', M, 2.800),
        k.p('M150 19Q156 18 156 24Q163 23 163 30Q163 36 156 36Q156 41 150 41Q144 41 144 36Q137 36 137 30Q137 23 144 24Q144 18 150 19Z', NIGHT, M, 3), k.c(150, 30.500, 2.200, M)),
      k.layer('Banner',
        k.p('M75 208Q62 211 63 222Q64 230 70 231L68 249Q79 254 90 249V236ZM225 208Q238 211 237 222Q236 230 230 231L232 249Q221 254 210 249V236Z', M, k.struck, 1.800),
        k.p('M82 208Q150 178 218 208L212 243Q203 246 194 240Q150 221 106 240Q97 246 88 243Z', M, k.struck, 1.800),
        k.arcText('POLICE', { cx: 150, cy: 330, r: 107, h: 17.500, span: 46, font: 'arimo-700', fill: k.struck }), k.l('M93 214L99 236M207 214L201 236', k.struck, 2.400)),
      k.layer('Rim', k.p(CUT, 'none', M, 28))
    ]
  }
}
