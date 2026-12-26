// Thin smoky paint over the modelled metal.
const SKY = '#44646a'
const SNOW = '#b4b2c6'
const ROCK = '#6c574c'
const GREEN = '#4b5a2c'
const HIDE = '#8d6a55'
const HORN = '#a98a72'
const MUZZLE = '#b89a86'
const BRASS = '#ab9049'
const DARK = '#2c211c'

export default {
  id: 'fort-steele-bighorn-ram',
  title: 'Fort Steele’s bighorn ram', place: 'Fort Steele',
  topic: 'towns',
  listings: ['366617043875'],
  kind: 'enamel', enamel: 'soft', metal: 'silver', sculpted: true,
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: '#c3c8cc',
  blurb: 'A bighorn ram with a full curl of horn stands guard in front of the mountains.',
  about: ['The ram is modelled in deep relief and fills the round face of this Fort Steele pin, horns sweeping out nearly to the rim on both sides.', 'Behind it a snowy ridge runs from edge to edge above dark green slopes, all in soft, smoky colours.'],
  details: [
    { part: 'Head', label: 'The ram', words: 'The head turns a little to the right, so one horn tip swings clear and the other tucks in beside the cheek.' },
    { part: 'Left horn', label: 'The horns', words: 'Close ridges run the whole way round each curl, from the brow to the tip.' },
    { part: 'Mountains', label: 'The mountains', words: 'A sharp central peak rises between the horns, with a band of snow along the ridge.' },
    { part: 'Banner', label: 'Fort Steele BC', words: 'Sunk capitals follow the curve of a banner with folded ends.' }
  ],
  links: [],
  cut: 'M0 150A150 150 0 1 1 300 150A150 150 0 1 1 0 150Z',
  draw(k) {
    const m = k.metal
    const s = k.struck
    /** A raised part: its own closed shape with a struck line round it. */
    const part = (d, paint) => k.p(d, paint, s, 1.8)
    const hair = (d, width = 1.4) => k.l(d, s, width)
    // Tufts of grass over the slopes, kept clear of the ram and the banner.
    const tufts = Array.from({ length: 330 }, (_, i) => {
      const x = 16 + ((i * 0.618) % 1) * 268
      const y = 132 + ((i * 0.7549 + 0.2) % 1) * 146
      const inside = Math.hypot(x - 150, y - 150) < 131
      const ram = (x > 46 && x < 90 && y < 180) || (x > 104 && x < 192 && y < 204) || (x > 188 && x < 262 && y < 184)
      const banner = y > 196 + ((x - 150) / 105) ** 2 * 22 && !(Math.abs(x - 148) < 32 && y > 234 && y < 249) && !(Math.abs(x - 148) < 6 && y > 234)
      return inside && !ram && !banner ? `M${x.toFixed(1)} ${y.toFixed(1)}l1.2 -4` : ''
    }).join('')
    return [
      k.layer('Ground', k.c(150, 150, 150, m)),
      k.layer('Sky', k.c(150, 150, 138, SKY, s, 1.4)),
      k.layer('Mountains',
        part('M28 86L46 70L58 56L72 45L84 40L96 48L112 50L124 42L134 28L147 22L158 31L168 40L184 43L204 48L224 52L236 64L250 77L262 86L272 86Q287 116 288 150H12Q13 112 28 86Z', ROCK),
        part('M46 70L58 56L72 45L84 40L96 48L112 50L124 42L134 28L147 22L158 31L168 40L184 43L204 48L224 52L236 64L250 77L262 86L246 80L228 66L214 61L196 58L178 58L164 54L150 51L142 48L134 58L122 62L108 60L92 57L78 55L68 64L58 71Z', SNOW),
        hair('M138 34L142 48M147 24L145 46M156 34L164 52M172 44L178 56M130 40L126 56M88 44L92 55M70 50L66 60M206 50L212 59M232 62L240 74M30 96L42 80M22 118L38 96M34 124L46 104M136 62L130 72M150 56V76M160 58L166 70M232 80L244 104M254 92L238 126M262 96L276 122M262 94L254 118')),
      k.layer('Slopes', part('M12.5 134Q36 127 70 130L150 134L232 131Q256 126 286.5 130Q288 140 288 150A138 138 0 0 1 12 150Q12 142 12.5 134Z', GREEN), hair(tufts, 1.3)),
      k.layer('Neck', part('M112 154Q112 176 106 194L104 206H184Q190 194 188 182Q184 172 176 162Z', HIDE), hair('M112 182L109 201M118 178L116 201M125 180L124 202M132 182V202M140 184V202M148 184V202M156 184V202M164 182L165 202M172 178L174 202M179 176L182 200')),
      k.layer('Ears', part('M93 101Q102 99 109 108Q113 116 110 125Q101 122 95 113Z', HIDE), hair('M97 105Q99 113 106 119'), part('M190 108Q198 101 204 107Q204 117 194 121Q189 116 190 108Z', HIDE), hair('M200 107Q199 113 194 117')),
      k.layer('Head',
        part('M148 86Q126 94 117 104Q110 114 109 126Q112 142 118 152Q124 164 136 171Q150 177 166 175Q176 172 180 160Q183 148 182 138Q188 128 190 116Q186 102 172 94Q160 84 148 86Z', HIDE),
        part('M162 124Q152 136 149 150Q148 166 156 173Q166 176 174 171Q180 162 180 150Q180 136 174 128Q168 120 162 124Z', MUZZLE),
        part('M117 120Q126 113 137 120Q133 127 126 127Q120 126 117 120Z', HIDE), part('M179 123Q184 118 189 122Q188 129 183 130Q179 128 179 123Z', HIDE),
        k.p('M122 119Q127 116 132 119Q131 125 127 125Q123 124 122 119ZM181.5 122.5Q184 120.5 187 122.5Q186 128 184 128Q182 127 181.5 122.5Z', s),
        k.p('M156 151Q161 147 165 154Q161 158 156 151ZM168 154Q172 149 175 153Q174 159 168 154Z', s),
        hair('M151 162Q164 167 177 160M166 157V164', 1.7), hair('M115 113Q126 104 139 114M176 116Q183 111 190 115M150 96Q148 106 152 114M160 96Q162 106 160 114M142 100Q140 106 142 112M120 136Q126 150 136 162M128 140Q132 150 142 158M164 130Q160 138 159 146M172 132Q174 140 173 147')),
      k.layer('Left horn',
        part('M149 88Q143 74 124 68Q104 62 86 70Q66 78 56 100Q48 124 50 144Q52 164 60 173Q66 170 68 160Q68 146 78 132Q84 118 92 108Q92 102 100 101Q120 102 136 99Q146 96 149 88Z', HORN),
        hair('M143 96L138 77M136 98L129 72M128 99L119 69M119 99L109 67M110 99L98 68M101 99L88 71M93 103L78 76M89 110L69 83M84 117L62 92M80 125L57 101M76 133L54 111M72 141L52 121M69 149L51 132M68 157L51 143M66 165L54 153'),
        part('M60 173Q74 178 85 172Q88 158 84 144Q80 130 71 124Q66 128 67 140Q69 154 64 164Q58 168 60 173Z', HORN),
        hair('M68 136L78 133M70 142L82 142M70 149L84 150M69 156L85 157M67 163L85 164M64 169L83 170')),
      k.layer('Right horn',
        part('M161 86Q168 72 186 66Q204 66 214 76Q222 88 223 106L224 152L228 172Q222 180 212 178Q202 172 199 160Q192 148 194 132Q200 122 202 110Q196 102 184 102Q170 98 161 86Z', HORN),
        hair('M168 92L176 72M174 97L186 69M181 100L195 69M188 101L203 72M196 101L212 79M202 105L219 88M202 112L222 98M200 119L223 108M197 126L223 118M194 134L223 128M194 142L223 138M196 150L223 148M199 158L225 157M203 166L226 166M208 173L227 172'),
        part('M224 172Q220 164 226 158Q236 146 242 134Q247 123 254 122Q260 124 257 132Q250 150 240 164Q234 174 226 178Q222 177 224 172Z', HORN),
        hair('M229 158L236 166M234 151L242 159M239 143L247 150M243 135L252 141M248 127L256 132')),
      k.layer('Scrolls',
        part('M58 249Q78 240 98 240Q104 248 118 252Q132 256 137 264Q138 271 133 275Q124 266 104 264Q78 262 58 249Z', BRASS), hair('M76 249Q104 252 124 260'),
        part('M240 247Q220 240 200 240Q192 249 176 252Q160 256 156 264Q156 272 163 274Q172 266 194 263Q220 260 240 247Z', BRASS), hair('M222 248Q194 252 172 260')),
      k.layer('Banner', part('M40 224Q92 199 150 199Q206 199 256 227L236 247Q190 230 146 230Q98 232 57 249Z', BRASS), k.pathText('FORT STEELE BC', { along: 'M54 243Q98 223 148 222.5Q196 223 240 243', h: 15.5, w: 182, font: 'arimo-700', fill: DARK })),
      k.layer('Rim', k.c(150, 150, 144, 'none', m, 12), k.c(150, 150, 138, 'none', s, 1.8), k.c(150, 150, 146, 'none', s, 0.9))
    ]
  }
}
