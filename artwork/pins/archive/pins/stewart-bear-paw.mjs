const [TEAL, SEA, WHITE, INK] = ['#0f9b98', '#3a78c9', '#f2f2f6', '#16130f']

export default {
  id: 'stewart-bear-paw',
  title: 'Stewart bear paw and mountain', place: 'Stewart', topic: 'north',
  listings: ['126831477471'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 253], mm: 29, sizeFrom: 'ruler', ground: TEAL,
  blurb: 'A golden bear’s paw is pressed into a mountain, and the mountain stands in the sea.',
  about: ['Stewart lies at the head of the Portland Canal, with steep mountains straight above the water and bears close by. Its pin gets all of that into one rounded triangle.', 'The pad of the great gold paw doubles as a hill, with a miner’s pick and shovel crossed on it for the town’s mining past.'],
  details: [
    { part: 'Paw', label: 'The paw print', words: 'Five toes and five sharp claws in solid gold.' },
    { part: 'Tools', label: 'The pick and shovel', words: 'A tiny pair of crossed tools rests on the pad of the paw.' },
    { part: 'Snow', label: 'The snow cap', words: 'White enamel drips down from the point of the triangle.' },
    { part: 'Sea', label: 'The sea', words: 'Curling blue waves lap at the foot of the mountain, above the district’s name.' }
  ],
  links: [{ label: 'Stewart identity', to: { view: 'gallery', logos: 'collected-municipality-stewart' } }, { label: 'Stewart Bear Arts Festival identity', to: { view: 'gallery', logos: 'collected-stewart-bear-arts-festival' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M146 0Q168 1 181 17L293 188Q303 206 298 224Q291 245 268 249Q150 254 32 253Q8 250 1 226Q-2 210 6 195L108 17Q122 0 146 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, TEAL)),
      k.layer('Snow', k.p('M88 44Q94 58 95 64Q98 69 102 65Q107 58 111 51Q116 60 121 58Q127 55 132 47Q137 52 139 64Q146 77 153 68Q157 60 158 48Q166 52 173 49Q179 55 183 63Q188 69 195 65Q198 58 199 48L206 40L180 0H108Z', WHITE, k.metal, 3.200)),
      k.layer('Sea', k.p('M0 220Q22 217 41 211Q46 222 56 222Q76 218 92 203Q98 216 106 215Q124 213 136 208Q154 210 164 215Q186 214 200 202Q202 186 211 182Q210 196 218 201Q232 204 244 192Q252 182 250 160Q262 158 274 164L300 200V253H0Z', SEA, k.metal, 3.200)),
      k.layer('Paw', k.p('M102 205Q100 192 116 184Q130 172 139 160Q152 150 164 157Q172 166 180 177Q200 184 203 192Q202 206 190 212Q172 219 160 213Q148 207 134 210Q118 216 107 215Q102 212 102 205Z', k.metal, k.metal, 2),
        k.p(k.ellipse(92, 163, 11, 17) + k.ellipse(116, 137, 13, 17) + k.ellipse(144, 122, 12.500, 20) + k.ellipse(178, 124, 11.500, 23) + k.ellipse(205, 152, 11, 15), k.metal, k.metal, 1.500),
        k.p('M99 86Q104 94 104 102Q100 107 96 102Q94 96 99 86ZM130 74Q136 82 136 90Q131 95 127 90Q124 84 130 74ZM164 82Q169 88 169 95Q166 98 164 94Q162 88 164 82ZM80 118Q84 128 83 140Q80 145 77 138Q73 128 80 118ZM204 122Q209 128 207 134Q203 135 202 130Z', k.metal, k.metal, 1)),
      k.layer('Tools', k.l('M134 178L168 212M129 206L160 178', k.struck, 6), k.l('M134 178L168 212M129 206L160 178', '#efcf73', 3), k.l('M128 183Q134 174 144 174', k.struck, 4.500), k.p('M157 176Q158 167 168 167Q172 176 163 182Z', k.struck), k.l('M124 205L132 212', k.struck, 4)),
      k.layer('Name', k.text('DISTRICT OF STEWART', { x: 152, y: 242, h: 17, w: 250, font: 'arimo-700', fill: INK, stroke: k.metal, strokeWidth: 4 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9))
    ]
  }
}
