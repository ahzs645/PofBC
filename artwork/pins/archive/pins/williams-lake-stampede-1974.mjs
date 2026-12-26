import { lionsBadge } from './mcbride-lions-grizzly.mjs'
const [SKY, BROWN, WHITE] = ['#6d9fd9', '#2f1b0f', '#f1efe8']

export default {
  id: 'williams-lake-stampede-1974',
  title: 'Williams Lake Lions, B.C.’s Stampede City', place: 'Williams Lake', topic: 'north', when: '1974',
  listings: ['187831542393'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 206], mm: 36, sizeFrom: 'ruler', ground: BROWN,
  blurb: 'A cowboy rides a bucking bronc inside a heavy timber gate.',
  about: ['The Williams Lake Lions made this pin for 1974 and gave the town a title on a ribbon, B.C.’s Stampede City.', 'The whole pin is a ranch gate of dark timbers. In the opening, a rider in a white shirt throws one arm out for balance while the horse drops its head.'],
  details: [
    { part: 'Rider', label: 'The rider and the bronc', words: 'Fine gold lines mark the reins, the chaps and the horse’s ragged mane.' },
    { part: 'Gate', label: 'The gate', words: 'Four slanting posts hold up a rounded log with the club’s name on it.' },
    { part: 'Ribbon', label: 'B.C.’s Stampede City', words: 'A white ribbon waves along the bottom with its ends flying.' },
    { part: 'Lions badge', label: 'The Lions badge', words: 'The club’s round badge hangs in the sky behind the rider.' }
  ],
  links: [{ label: 'Williams Lake identity', to: { view: 'gallery', logos: 'collected-municipality-williams-lake' } }],
  backing: { pattern: 'stippled', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M33 0H257Q264 0 264 12Q264 27 255 27H247L272 160H288Q295 160 292 165L285 174L298 183Q303 190 292 191L262 194L258 200Q240 196 215 196Q190 197 160 204Q120 208 80 203Q50 198 36 205Q27 207 27 199V191L6 188Q-2 186 2 181L10 177L2 169Q1 164 8 164H14L41 28H36Q27 28 27 14Q27 1 33 0Z',
  draw(k) {
    const line = (d, w = 2) => k.l(d, k.metal, w)
    const up = (...parts) => k.move(0, -10, parts.join(''))
    return [
      k.layer('Ground', k.p(this.cut, BROWN)),
      k.layer('Sky', k.p('M66 25H219L214 176H70Z', SKY, k.metal, 2.600), k.p('M42 138L45 172H37ZM239 138L246 172H234Z', SKY, k.metal, 2)),
      k.layer('Gate', line('M61 26L38 166M223 26L246 166', 2.400), k.p('M33 2H257Q262 3 262 13Q262 25 255 25H36Q29 25 29 14Q29 3 33 2Z', BROWN, k.metal, 3), k.text('WILLIAMS', { x: 35, y: 20, h: 13, w: 83, align: 'left', font: 'jost-500', fill: k.metal }), k.text('LAKE', { x: 134, y: 20, h: 13, w: 46, align: 'left', font: 'jost-500', fill: k.metal }), k.text('LIONS', { x: 201, y: 20, h: 13, w: 53, align: 'left', font: 'jost-500', fill: k.metal })),
      k.layer('Lions badge', lionsBadge(k, 91, 67, 20)),
      k.layer('Rider', up(
        k.p('M88 108Q95 108 104 110L113 104L126 92L141 77L157 76L166 79L176 78Q182 82 185 86L190 96L192 102L189 108L190 116L183 117L190 122L186 128L197 133L201 139L196 142L190 139L180 130L171 134L162 139L168 147L170 151L165 153L160 150L158 144L152 143L147 136L147 132L152 130L149 120L131 130L133 140L127 146L128 155L136 160L135 164L128 164L120 152L116 146L121 139L118 134L113 138L104 144L102 148L109 152L105 157L98 152L93 146L97 158L102 168L101 173L93 172L90 166L85 155L81 148L85 140L83 134Q83 122 86 114Z', BROWN, k.metal, 2.200),
        line('M97 120Q96 132 101 145M150 120L160 149M157 105L160 121L178 126L183 129M160 122L162 137M162 84Q157 94 158 106Q162 116 165 108M170 85Q159 80 156 88Q160 94 166 88M178 82Q188 98 184 112L179 124M185 127L180 131'),
        k.p('M142 75L157 75L160 84L128 100L119 104L116 112L111 109Q118 104 114 102L126 91Z', BROWN, k.metal, 2),
        k.p('M112 56L136 58L147 60L155 54Q164 60 165 72L164.500 80L159 80L158 75H143Q143 66 136 62L113 61Z', WHITE, k.metal, 2), line('M155 65Q159 70 158 76'),
        k.p('M103 53L109 50L115 53V61L109 61L104 58Z', BROWN, k.metal, 2),
        k.p('M140 53L145 59L152 53Z', BROWN, k.metal, 1.600), k.p('M139 49Q139 43 145 43Q151 43 151 50L145 54L139 52Z', WHITE, k.metal, 2), k.p('M151 51Q154 43 160 42Q165 44 160 48Q156 52 151 51ZM140 53Q133 55 129 51Q133 48 140 50Z', WHITE, k.metal, 1.800))),
      k.layer('Year', k.text('’74', { x: 192, y: 155, h: 14, w: 34, font: 'jost-500', fill: k.metal })),
      k.layer('Ribbon', k.p('M28 170H5L14 177L3 184L28 188ZM258 168L290 163L282 174L297 187L258 191Z', WHITE, k.metal, 2.600), k.p('M28 172L45 166L44 178H30ZM258 170L240 163L242 176Z', WHITE, k.metal, 2.200),
        k.p('M29 173Q50 168 80 174Q120 181 160 176Q190 169 215 168.500Q240 168 259 172V197Q240 193 215 193.500Q190 194 160 201Q120 206 80 200Q50 195 30 202Z', WHITE, k.metal, 3),
        k.pathText('B.C.’S STAMPEDE CITY', { along: 'M34 195Q55 188.500 80 193.500Q120 199.500 160 194.500Q190 187.500 215 187Q238 186.500 254 190', h: 14, w: 212, font: 'jost-500', fill: k.struck, stroke: k.struck, strokeWidth: 0.8 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
