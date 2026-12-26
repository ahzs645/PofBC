const [WHITE, GREEN, GOLD] = ['#f7f7f3', '#1d4738', '#b9863a']

export default {
  id: 'prince-george-curling-club-white-spruce',
  title: 'North America’s largest white spruce producer',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['820119347536'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [227, 300], mm: 24, sizeFrom: 'usual', ground: WHITE,
  blurb: 'Two corn brooms lean inside a white spruce, with a boast nailed across the trunk.',
  about: ['Curling came to Prince George early, and the date on the little gold stone is 1920. The pin puts the club and the town’s great business, spruce lumber, into one tree.', 'White spruce is the wood, so white enamel is the joke. Birks, the jewellers, put their name on the back.'],
  details: [
    { part: 'Brooms', label: 'The brooms', words: 'Old-style corn brooms with green bands. Their long handles pass behind the sign and cross near the top.' },
    { part: 'Sign', label: 'The sign', words: 'A leaning green board with slanted gold capitals, wider than the tree that holds it.' },
    { part: 'Stone', label: 'The stone', words: 'A curling stone seen from the side, with 1920 where the granite would be.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'stippled', fitting: 'bar-pin', text: [{ lines: ['BIRKS'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M114 0Q117 0 119 6Q128 28 148 54Q149 60 140 57Q146 74 162 86Q162 91 153 92L151 95H222Q229 95 226 102L204 143Q202 147 197 147H186Q190 156 199 160Q198 165 180 164Q184 186 216 207Q214 212 198 212Q204 226 222 234Q212 247 178 250Q180 258 186 262Q160 274 128 263Q126 284 135 297Q135 300 131 300H102Q98 300 100 296Q107 282 105 262Q74 274 47 264Q48 260 58 251Q24 250 8 239Q8 236 28 230Q38 224 40 216Q24 218 14 214Q15 210 30 202Q48 186 50 167Q36 168 30 164Q42 158 45 147H4Q0 146 0 140L15 99Q16 95 21 95H78L69 90Q66 86 78 80Q90 70 93 58Q84 60 82 55Q100 32 110 6Q111 0 114 0Z',
  draw(k) {
    const m = k.metal
    const broom = (d, band, foot, straws) => [k.p(d, GOLD, m, 3), k.p(band, GREEN, m, 2.400), k.l(straws, m, 2.200), k.l(foot, m, 3.500)]
    const sign = 'M17 95H226L202 147H0Z'
    const board = (words, y, x, w) => k.text(words, { x, y, h: 11.5, w, font: 'jost-500', slant: 14, fill: m, stroke: m, strokeWidth: 0.7 })
    const plain = (words, y, x, w) => k.text(words, { x, y, h: 13.5, w, font: 'jost-500', fill: GOLD, stroke: GOLD, strokeWidth: 0.6 })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Brooms', k.l('M121 31L74 192M110 31L160 191', GOLD, 4.200),
        broom('M66 193Q74 188 81 195L82 212L78 249Q60 246 43 236Q54 222 60 210Z', 'M59 212L81 216L79 226L55 220Z', 'M44 236Q60 246 78 248', 'M70 196L66 208M75 197L74 209M56 226L52 238M64 228L61 242M72 229L70 245'),
        broom('M153 195Q159 188 168 193L176 210Q180 222 189 233Q174 244 156 246Q158 230 154 212Z', 'M155 215L176 209L180 217L157 225Z', 'M157 245Q174 243 188 233', 'M160 197L160 210M166 196L170 207M164 227L164 241M171 225L173 239M177 222L181 235')),
      k.layer('Sign', k.p(sign, m), k.p('M19 99H219L198 139H5Z', GREEN, k.struck, 1.2), board('NORTH AMERICA’S LARGEST', 114.5, 115, 192), board('WHITE SPRUCE PRODUCER', 131.5, 106, 186)),
      k.layer('Town', plain('PRINCE', 170, 117.5, 53), plain('GEORGE', 189, 118, 66), plain('B .  C .', 208.5, 121, 54)),
      k.layer('Stone', k.l('M109 217H126Q131 218 128 224', GOLD, 4), k.e(118, 237, 28, 14.5, GOLD, m, 2.400), k.text('1920', { x: 118, y: 245.5, h: 17, w: 46, font: 'tinos-700', fill: GREEN, stroke: GREEN, strokeWidth: 1 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
