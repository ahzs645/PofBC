const CREAM = '#e4ddc6'
const BLUE = '#25346f'
const BLACK = '#1d1b1e'
const GREY = '#717a78'
const MOSS = '#80805f'
const BROWN = '#6a2b1a'
const PALE = '#bdb9ab'
const RED = '#c0573f'

export default {
  id: 'prince-george-coat-of-arms',
  title: 'City of Prince George coat of arms',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['336927563583'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [251, 300], mm: 22, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'Two crowned birds, a moose and a leaping fish: the whole city arms on a lapel pin.',
  about: ['The full coat of arms of Prince George, worked in gold line and seven colours of enamel on a pin 22 mm wide.', 'The shield carries two snowflakes, a wavy blue river and a blue flower. The same pattern of blue waves and snowflakes flies on the city flag.'],
  details: [
    { part: 'Crest', label: 'The crest', words: 'A moose looks out over a gold wall of brick, the kind of crown that stands for a city.' },
    { part: 'Shield', label: 'The shield', words: 'Snowflakes above, a wavy river across the middle and a five-petalled flower below.' },
    { part: 'Birds', label: 'The two birds', words: 'Both wear little gold crowns and lift their wings, one with a white head and the other with a black stripe down its neck.' },
    { part: 'Motto', label: 'The motto', words: 'The blue ribbon reads “Shaping a Northern Destiny”.' }
  ],
  links: [
    { label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } },
    { label: 'Flag of the City of Prince George', to: { view: 'flags', flag: 'cha-587-flag-2' } }
  ],
  cut: 'M12 0H239V26Q245 40 246 58L250 72Q249 92 245 108L241 114Q241 134 238 149L251 182L242 186L249 200V215L245 222L251 232L247 247Q196 300 126 300T5 247L0 232L6 224L1 214V205L16 188L3 184L0 176L13 152Q9 130 9 112L4 98V60L11 42Z',
  draw(k) {
    const m = k.metal
    const part = (d, fill, w = 2) => k.p(d, fill, m, w)
    const mirror = (markup) => k.move(251, 0, markup, -1, 1)
    const crown = k.p('M56 47L62 51L65 46L70 49L73 44L77 49L81 46L84 51L88 47L82 60H60Z', m, k.struck, 1.200) + k.l('M61 56H82', k.struck, 1.200)
    const wing = (feathers) => k.p('M50 80L52 62Q53 40 49 23L43 32L40 28L38 34L30 22L27 31L21 29L20 44L13 41L14 56L8 54L9 66L6 80Z', m, k.struck, 1.400)
      + k.l('M27 38L36 62M38 38L44 64M20 52L28 70M14 62L20 74M34 50L40 72M45 46L48 70', k.struck, 1.500)
      + part('M9 80H60L62 92Q55 106 42 114L22 122L26 116L12 114L22 108L8 104L20 99L7 95L20 92L7 87L20 86Z', feathers)
      + k.l('M20 86L40 84M20 92L44 88M22 99L48 92M24 108L52 95M30 116L56 97', m, 2.400)
    const claws = 'M83 112L78 108L88 104L85 110L93 111L86 116L92 122L84 121L80 128L79 118Z'
    const gold = (d) => k.p(d, m)
    const flower = (x, y, s) => k.move(x, y, k.p('M-8 -5L-4 -4L-2 -9L2 -5L7 -7L6 -1L9 3L3 4L0 8L-4 5L-8 5L-6 0Z', m) + k.p('M-4 -2L0 -4L4 -2L3 3L-2 4Z', RED), s, s)
    const flowers = k.l('M78 169L84 184L98 176M84 184L104 187M98 170L84 184', m, 2.600) + flower(77, 165, 1) + flower(97, 168, 1.050) + flower(102, 180, 0.800)
    const flake = (x) => k.move(x, 94, k.repeat(6, (i) => k.rot(60 * i, 0, 0, k.l('M0 0V-12M0 -6L-4 -10M0 -6L4 -10', m, 2.200))))
    const sprig = gold('M36 172L46 170L40 163L52 167L60 160V170L70 173L62 177L66 186L56 181L48 180L44 184L43 177Z')
    const wall = k.p('M86 55L107 49L109 55L117 54V50H138V54L145 55L147 49L167 55L159 79Q126 74 95 79Z', m, k.struck, 1.300)
    const petal = 'M0 -3Q-6 -8 -4 -13Q-1 -16 0 -17Q1 -16 4 -13Q6 -8 0 -3Z'
    const letters = { font: 'jost-700', stroke: m }
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Hills',
        k.p('M14 190L20 178L42 158L60 162L72 152L84 149L88 145L126 150L164 145L172 152L186 154L196 162L212 160L236 184L200 212H52Z', MOSS),
        k.p('M20 178L42 158L60 162L72 152L84 149L92 146M160 146L172 152L186 154L196 162L212 160', 'none', m, 2.200),
        part('M50 204Q66 198 80 192Q96 192 106 185L118 183L126 189L140 183Q158 184 170 192Q186 194 202 204Q168 238 126 240T50 204Z', PALE),
        part('M55 203Q68 196 80 202Q92 202 101 196Q94 212 80 215Q66 212 55 203Z', BLUE), part('M148 198Q158 192 168 199Q180 201 188 197L199 203Q188 211 176 211Q164 206 148 198Z', BLUE), part('M82 230Q92 222 102 229Q114 231 124 225Q138 231 148 229L168 226Q148 239 126 239Q102 239 82 230Z', BLUE), k.l('M60 204Q72 210 92 204', PALE, 1.600)),
      k.layer('Fish', part('M93 219Q92 204 108 198Q126 192 144 206L156 209L160 200L164 212L158 226L150 216Q124 207 104 218L96 222Z', PALE, 2.400), k.p('M106 208Q118 198 134 204Q144 209 152 213Q130 208 106 214Z', m), k.c(99, 214, 2, m, k.struck, 1)),
      k.layer('Flowers', flowers, mirror(flowers), sprig, mirror(sprig)),
      k.layer('Birds',
        wing(BLUE), mirror(wing(BLUE)),
        part('M8 178L16 154L31 142L44 152L38 164L30 180L24 174L20 180L15 174Z', CREAM), mirror(part('M8 178L16 154L31 142L46 152L40 164L30 180L24 174L20 180L15 174Z', GREY)),
        part('M60 82H80Q86 104 76 122Q62 140 42 153L36 150L34 142L28 143Q34 122 52 106Q60 96 60 82Z', BLACK), part('M52 80Q54 64 62 60H78L82 66Q80 74 76 78L72 82L68 79L64 83L59 79L55 83Z', CREAM), part('M46 82H60L56 90L45 88Z', BLACK),
        mirror(part('M60 66H78L79 82Q84 100 76 114Q62 132 46 154L34 142Q38 126 52 108Q60 96 58 82Z', GREY)), mirror(part('M61 62Q72 60 76 64Q66 68 66 80L62 100L47 132L38 130Q44 110 56 98L58 78Z', BLACK)), mirror(part('M44 78H59L56 90L46 88Z', BLACK)),
        ...[(x) => x, mirror].map((side) => side(gold('M77 63Q86 62 85 69L82 73Q81 69 76 70Z') + k.c(72, 66, 1.400, k.struck) + crown + k.p(claws, m, k.struck, 1.200) + part('M50 154L62 138L66 156L52 158Z', MOSS)))),
      k.layer('Shield',
        k.p('M86 80H167V122Q165 152 126 180Q88 152 86 122Z', m),
        k.p('M88 82H165V108Q157 105 150 109Q138 114 126 106Q114 114 102 109Q94 105 88 108Z', BLUE), k.p('M88 125Q96 126 102 122Q114 114 126 122Q138 130 150 121Q158 117 165 121L163 132Q155 128 148 133Q138 139 126 131Q114 125 104 133Q96 137 90 133Z', BLUE),
        flake(105), flake(151), k.p('M88 108Q94 105 102 109Q114 114 126 106Q138 114 150 109Q157 105 165 108M88 125Q96 126 102 122Q114 114 126 122Q138 130 150 121Q158 117 165 121M90 133Q96 137 104 133Q114 125 126 131Q138 139 148 133Q155 128 163 132', 'none', k.struck, 1.300),
        k.move(127, 154, k.repeat(5, (i) => k.rot(72 * i, 0, 0, k.p(petal, BLUE)))), k.p('M86 80H167V122Q165 152 126 180Q88 152 86 122Z', 'none', k.struck, 1.300)),
      k.layer('Crest',
        ...[(x) => x, mirror].map((side) => side(part('M118 24Q106 26 106 14Q112 8 114 1H93L92 6L88 8L91 13L86 16L90 21L88 25L95 27L96 32L104 33Q112 32 116 29Z', BROWN, 2.400))),
        part('M115 25L120 19H133L138 25L136 32L138 51H116L117 32Z', BROWN), k.p('M121 25H132L131 40H122Z', m), k.p('M121 41H132V47H121Z', 'none', m, 2), wall,
        k.l('M90 61L163 61M92 68Q126 63 161 68M94 74Q126 69 160 74M100 55V61M108 61V67M96 61V68M103 67V73M112 67V72M108 72V77M146 61V67M157 61V68M151 67V73M142 67V72M146 72V77M154 55V61M118 72V76M136 72V76', k.struck, 1.300),
        k.c(127, 64, 6.500, m, k.struck, 1.300), k.repeat(4, (i) => k.rot(45 * i, 127, 64, k.l('M127 59V69', k.struck, 1.200)))),
      k.layer('Scroll', part('M7 228Q60 270 126 271T244 226L248 233L244 246Q196 295 126 296T8 246L3 232Z', PALE), part('M4 206L15 204Q24 212 18 224L8 224Q2 216 4 206Z', BLUE), mirror(part('M4 204L15 200Q24 208 20 220L8 221Q2 214 4 204Z', BLUE))),
      k.layer('Motto', part('M19 191L27 189Q66 242 126 243Q186 242 229 187L241 192L245 204Q196 266 126 267Q64 266 9 208Z', BLUE), k.pathText('SHAPING A NORTHERN DESTINY', { along: 'M27 210Q66 260 126 260T226 206', h: 12.500, w: 230, fill: m, strokeWidth: 0.700, ...letters })),
      k.layer('City', ...[3.600, 0].flatMap((halo) => [['C', -46, -40, 15.500], ['ITY', -38.500, -27.500, 12], ['OF', -25.500, -17, 12], ['P', -14, -9.500, 15.500], ['RINCE', -7.500, 12.500, 12], ['G', 15.500, 21, 15.500], ['EORGE', 23, 44, 12]].map(([words, from, to, h]) =>
        k.arcText(words, { cx: 126, cy: 132, r: 156, h, at: 180 - (from + to) / 2, span: to - from, inside: true, font: 'jost-700', fill: halo ? m : BLACK, stroke: halo ? m : BLACK, strokeWidth: halo || 0.400 })))),
      k.layer('Rim', k.p(this.cut, 'none', m, 5))
    ]
  }
}
