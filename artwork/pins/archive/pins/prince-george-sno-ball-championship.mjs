import { lionsEmblem } from './prince-george-lions-1974.mjs'

const ID = 'prince-george-sno-ball-championship'
const [WHITE, SKY, BLACK, RED, NAVY] = ['#f4f2ee', '#8dbbe8', '#25110d', '#b3201f', '#191a4d']
const inside = (x, y, ring) => ring.reduce((is, a, i) => { const b = ring[(i + 1) % ring.length]; return (a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0] ? !is : is }, false)

export default {
  id: ID,
  title: 'Lions World International Sno-Ball Championship',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['820503869735'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 280], mm: 32, sizeFrom: 'usual', ground: WHITE,
  blurb: 'A lion in a red cap and snowshoes has just let go of a snowball.',
  about: ['The North Nechako Lions of Prince George ran what they called the Lions World International Sno-Ball Championship, and this is its very serious badge.', 'The lion has a striped cap, a tongue out for balance and a snowshoe under his back feet. The snowball is already halfway across the sky.'],
  details: [
    { part: 'Lion', label: 'The lion', words: 'Dark brown enamel, with every tuft and whisker cut in gold.' },
    { part: 'Snowball', label: 'The snowball', words: 'Short gold lines behind it show how fast it is going.' },
    { part: 'Snowshoes', label: 'The snowshoes', words: 'Fine gold netting, laid down on the snow.' },
    { part: 'Emblem', label: 'The Lions emblem', words: 'It is set into the right edge, half on the pin and half off.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'waffle', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M2 78Q3 48 30 32Q90 0 155 0Q230 3 270 36L279 34Q288 37 291 46L300 58L297 66L295 103Q304 132 290 158Q278 172 254 175Q251 179 260 186Q286 206 283 236Q276 268 222 277Q150 288 88 250Q22 214 4 165Q-5 138 10 118Q1 96 2 78Z',
  draw(k) {
    const m = k.metal
    const line = (d, w = 2.600) => k.l(d, m, w)
    const word = { font: 'archivo-narrow-400', fill: m, stroke: m, strokeWidth: 0.900 }
    const mesh = (ring) => {
      const [xs, ys] = [ring.map(([x]) => x), ring.map(([, y]) => y)]
      const run = (from, to, at) => { let d = '', on = null; for (let t = from; t <= to + 1; t++) { const is = t <= to && inside(...at(t), ring); if (is && on === null) on = t; if (!is && on !== null) { d += `M${at(on)}L${at(t - 1)}`; on = null } } return d }
      const span = (a) => [Math.ceil(Math.min(...a)), Math.floor(Math.max(...a))]
      let d = ''
      for (let x = span(xs)[0] + 4; x < span(xs)[1]; x += 7) d += run(...span(ys), (t) => [x, t])
      for (let y = span(ys)[0] + 4; y < span(ys)[1]; y += 7) d += run(...span(xs), (t) => [t, y])
      return k.p(k.polygon(...ring), WHITE, m, 2.400) + line(d, 1.800)
    }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Sky', k.p('M8 141Q8 124 14 113Q40 70 100 56Q160 42 220 58Q278 76 296 106Q302 138 287 164L200 157V141Z', SKY, m, 3.400), line('M295 103Q300 84 296 66', 3)),
      k.layer('Snow', line('M21 178Q40 172 52 178T64 184M42 181H60M28 190Q44 196 56 194M48 188L66 192M31 201Q52 200 62 206T74 210M44 208L62 216M202 200Q218 196 226 200T238 203M210 205L224 207M200 222Q214 212 240 216T275 217M210 221H237M214 226L222 224L220 230L228 232')),
      k.layer('Snowshoes', mesh([[60, 224], [70, 213], [100, 212], [130, 214], [140, 188], [160, 183], [170, 194], [168, 210], [160, 224], [145, 230], [120, 228], [92, 220]]), mesh([[66, 194], [98, 194], [104, 209], [72, 211]])),
      k.layer('Lion', k.p(k.traced(ID, 'lion'), BLACK, m, 2.800),
        line('M135 116L145 118L138 124L148 127L144 133L152 135L150 142L158 144L156 151L164 151L163 158L171 158L170 165L178 165L180 172'), line('M170 125L178 126L176 133L184 132L184 139L192 138L194 146M150 108L158 108M146 102L156 103', 2.200),
        line('M62 162Q68 154 78 148M66 174Q68 164 76 156M72 182Q72 170 80 162M80 184Q80 172 86 166M94 176Q86 172 88 166M66 140Q74 134 92 135M108 146L120 152L114 154L124 160L120 164M110 152L118 156M132 134Q128 144 132 150M138 138Q138 150 144 156M126 148L134 162M146 144Q152 154 160 172M140 158Q150 170 160 178M118 158Q126 170 122 184M106 192L114 196M112 180Q110 192 104 198M124 182L118 198M176 172Q170 182 178 192M174 194L180 206M236 132L244 142M232 138L240 148M250 146L256 152'),
        line('M118 76L122 84M126 72L124 82M130 80L122 86M126 206L134 208M126 212L132 214M184 212V218M190 214V220M196 212V218M256 158L258 164M262 158L263 164', 2),
        k.l('M164 100Q158 92 158.500 82Q162 76 166 83L169 93', m, 6.500), k.l('M164 99Q160 92 160.500 83Q163 80 165 85L168 94', BLACK, 2.400),
        line('M162 100Q174 103 193 100M182 100L186 104M170 111L179 108L176 104'), k.p('M156 108Q163 102 169 106L170 111M170 119Q168 124 161 123Q155 119 157 113L156 108', 'none', m, 2.600), line('M170 119L172 118M166 122L175 121L172 130L180 127L177 135L184 133L182 137L188 136L186 144L194 138L192 147L196 144', 2.300),
        k.p('M174 116Q182 107 191 114Q190 121 181 120.500Q177 120 174 116Z', BLACK, m, 2.600), k.c(183, 116.500, 2.200, m), k.c(183, 116.500, 1, BLACK),
        line('M193 122L198 120L200 126L225 132V135M201 114Q206 118 220 122L227 123M221 122Q218 116 223 115M218 132L215 135', 2.300), k.p('M198 126L205 128Q201 134 203 137Q211 136 210 142Q207 146 202 146Q203 151 198 151.500Q194 150 195.500 142Q195 133 198 126Z', RED, m, 2.400)),
      k.layer('Cap', k.p('M164 98Q166 86 178 84Q192 86 192 98Q178 102 164 98Z', RED, m, 2.800), line('M178 84Q170 90 171 99M178 84Q186 90 185 99M178 84V99', 2)),
      k.layer('Snowball', k.c(269, 119, 12.500, WHITE, m, 2.800), line('M173 70Q210 86 244 111M197 88Q216 98 230 109M75 73Q92 72 107 76M246 113L255 114M245 119L254 120M242 125L254 124M255 131L262 132')),
      k.layer('Lettering',
        k.pathText('LIONS', { ...word, along: 'M34 55Q53 43 75 36', h: 15, fit: true }), k.pathText('WORLD', { ...word, along: 'M85 33Q108 26 134 24', h: 15, fit: true }), k.pathText('INTERNATIONAL', { ...word, along: 'M141 24Q200 23 250 46', h: 14.500, fit: true }), k.pathText('SNO-BALL', { ...word, along: 'M56 69Q88 51 129 45', h: 14, fit: true }), k.pathText('CHAMPIONSHIP', { ...word, along: 'M139 44Q190 41 241 60', h: 13.500, fit: true }),
        k.pathText('NORTH NECHAKO LIONS', { ...word, along: 'M50 143Q78 121 112 116Q152 104 175 66', h: 10.500, fit: true, strokeWidth: 0.700 }), k.pathText('PRINCE', { ...word, along: 'M97 239Q122 251 153 255', h: 15, fit: true }), k.pathText('GEORGE,', { ...word, along: 'M163 257Q200 259 231 254', h: 15, fit: true }), k.pathText('B.C.', { ...word, along: 'M237 253Q250 250 266 243', h: 15, fit: true })),
      k.layer('Rim', k.p(this.cut, 'none', m, 7)),
      k.layer('Emblem', k.move(278, 57, lionsEmblem(k, { words: false, ground: NAVY }), 0.500, 0.560))
    ]
  }
}
