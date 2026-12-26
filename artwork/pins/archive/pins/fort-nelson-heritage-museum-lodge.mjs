const ID = 'fort-nelson-heritage-museum-lodge'
const [WHITE, GREEN, GREY, DARK] = ['#edeee6', '#0f2a20', '#6d7479', '#171a17']

export default {
  id: ID,
  title: 'Fort Nelson Heritage Museum',
  place: 'Fort Nelson',
  topic: 'north',
  listings: ['177619938317'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 212], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'The museum’s log building in its trees, on a sign shaped like a park gate.',
  about: ['The Fort Nelson Heritage Museum put its own front door on its pin.', 'The log building sits low under a wide grey roof with a dark line of spruce behind it. The shape around it, peaked in the middle and narrower at the foot, has the look of an old highway sign.'],
  details: [
    { part: 'Building', label: 'The museum', words: 'Every log and every pane of the door is picked out in gold.' },
    { part: 'Trees', label: 'The spruce', words: 'A dark row of treetops zigzags along above the roof.' },
    { part: 'Name', label: 'The name', words: 'Two lines of slim gold capitals on white.' }
  ],
  links: [
    { label: 'Fort Nelson Heritage Museum identity', to: { view: 'gallery', logos: 'collected-fort-nelson-heritage-museum' } },
    { label: 'Alaska Highway tourism identity', to: { view: 'gallery', logos: 'collected-alaska-highway' } }
  ],
  backing: { pattern: 'smooth', fitting: 'rubber-clutch' }, fittingColor: '#e8cf2e', backSeen: true,
  cut: 'M150 0Q168 13 200 17Q230 21 262 21Q300 22 299.500 48Q294 90 284 180Q280 212 250 212H50Q20 212 16 180Q6 90 0.500 48Q0 22 38 21Q70 21 100 17Q132 13 150 0Z',
  draw(k) {
    const type = { x: 150, font: 'archivo-narrow-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.200 }
    const log = (x, y, w) => k.rect(w, 4.200, 1.600, x, y)
    const wall = (x0) => [0, 1, 2, 3, 4, 5].map((r) => r % 2 ? log(x0, 103.500 + r * 6, 10) + log(x0 + 13, 103.500 + r * 6, 16) + log(x0 + 32, 103.500 + r * 6, 20) : log(x0, 103.500 + r * 6, 18) + log(x0 + 21, 103.500 + r * 6, 16) + log(x0 + 40, 103.500 + r * 6, 12)).join('')
    return [
      k.layer('Ground', k.p(this.cut, k.metal), k.p('M150 13Q170 26 200 30Q232 34 262 34Q286 34 286 50Q281 92 271 176Q268 199 248 199H52Q32 199 29 176Q19 92 14 50Q14 34 38 34Q68 34 100 30Q130 26 150 13Z', WHITE)),
      k.layer('Border', k.l('M150 21Q172 34 202 37.500Q232 41 258 41Q278 41 277 54Q272 96 262 172Q259 189 244 189H56Q41 189 38 172Q28 96 23 54Q22 41 42 41Q68 41 98 37.500Q128 34 150 21Z', k.metal, 2.600)),
      k.layer('Trees', k.p('M42 133L30 84L38 74L34 70L46 46L56 56L62 60L69 51L78 58L86 49L95 57L104 48L112 56L122 47L131 56L141 45L151 56L160 45L168 57L178 40L188 57L196 49L203 58L212 50L221 60L231 51L238 62L246 56L252 66L260 56L266 68L263 74L270 84L258 133Z', GREEN, k.metal, 3),
        k.l('M66 60L62 68M82 57L78 66M99 56L95 66M117 56L113 66M136 55L132 65M155 55L151 65M174 52L170 62M192 56L188 66M208 58L204 68M226 60L222 69M244 66L240 76M48 58L42 70M46 74L40 84L52 90V132M40 98L36 104M256 70L250 82M262 86L256 96M264 100L254 112L258 128', k.metal, 2.200)),
      k.layer('Building', k.p('M62 102H238V139.500H62Z', k.metal), k.p('M72 75H228L240 102H60Z', GREY, k.metal, 3), k.p(wall(66), DARK), k.p(wall(184), DARK),
        k.p('M126 104L152 86L178 104L174 139H130Z', k.metal), k.p('M128 101L152 85.500L176 101V108H128Z', GREY, k.metal, 2.600), k.p('M141 100L152 92.500L163 100Z', DARK), k.l('M136 104H168', k.metal, 2),
        k.p('M134 112H171V139H134Z', DARK), k.p('M142 139V121Q142 116 147 116H156Q161 116 161 121V139', DARK, k.metal, 2.600), k.l('M151.500 118V139M144 129H159', k.metal, 2.600), k.l('M126 108L131 112M126 115L131 119M126 122L131 126M126 129L131 133M178 108L173 112M178 115L173 119M178 122L173 126M178 129L173 133', k.struck, 2)),
      k.layer('Name', k.text('FORT NELSON', { ...type, y: 159, h: 14.500, w: 134, track: 0.16 }), k.text('HERITAGE MUSEUM', { ...type, y: 180, h: 14.500, w: 187, track: 0.16 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
