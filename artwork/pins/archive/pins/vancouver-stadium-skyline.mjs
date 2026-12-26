const WATER = '#3d7a92'
const NAVY = '#101722'
const ROOF = '#cfeccb'
const RED = '#b81f26'

export default {
  id: 'vancouver-stadium-skyline',
  title: 'Vancouver stadium and skyline', place: 'Vancouver',
  topic: 'transit',
  listings: ['137903603401'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 209], mm: 25, sizeFrom: 'usual', ground: WATER,
  blurb: 'BC Place in its puffy white roof, downtown towers and a little red boat.',
  about: [
    'This is Vancouver with the air-supported stadium roof that used to swell over False Creek like a cushion.',
    'Three towers stand behind it, every window a cell of enamel between gold wires. A small red vessel chugs across the water in front and leaves a few flecks of wake.'
  ],
  details: [
    { part: 'Stadium', label: 'The stadium', words: 'BC Place wears its first roof, a quilted dome held up by air.' },
    { part: 'Towers', label: 'The towers', words: 'Windows are laid out in tiny grids, with the outline of the pin following the rooftops.' },
    { part: 'Boat', label: 'The red boat', words: 'The one spot of bright colour, heading for the right-hand shore.' },
    { part: 'Name', label: 'VANCOUVER CANADA', words: 'Thin gold capitals bend with the curve of the bay.' }
  ],
  links: [{ label: 'BC Place identity', to: { view: 'gallery', logos: 'collected-sub-bc-place' } }],
  cut: 'M0 155Q1 135 11 125V101Q12 96 18 94Q44 82 83 80L85 22Q88 15 94 14L97 7H117L121 14Q126 17 127 24L129 71H149V38Q152 32 166 32Q184 33 186 40V57L197 61L215 59L216 16Q216 13 220 12L246 0L266 11Q269 13 269 17V54H277Q279 54 279 57V121Q300 135 300 157Q298 185 250 200Q200 209 160 209Q90 208 45 195Q2 180 0 155Z',
  draw(k) {
    const g = k.metal
    const l = (d, w = 2.2) => k.l(d, g, w)
    const rows = (x, w, from, to, step) => k.repeat(Math.floor((to - from) / step) + 1, (i) => `M${x} ${+(from + i * step).toFixed(1)}H${x + w}`)
    const row = (...a) => Array.isArray(rows(...a)) ? rows(...a).join('') : rows(...a)
    return [
      k.layer('Ground', k.p(this.cut, WATER)),
      k.layer('Towers',
        k.p('M89 36L88 24Q90 18 96 16L99 9H115L119 16Q123 19 124 26V36Z', NAVY), l('M96 15.500H119M89 22H123M88 29H124M88 36H125'), l(row(88, 38, 44, 78, 8.5) + 'M97 36V82M106.500 36V84M116 36V86'),
        k.p('M151 88V40Q155 35 167 34V88Z', ROOF, g, 2.4), l('M156.500 50V82M162 50V82M174 36V100M168 89H151M168 46H174M168 55H174M168 64H174M168 73H174M168 82H174M174 88H184M184 42V100M129 80H150M140 72V80M133 90H151M139 90V100M145 90V100M184 60L198 65V100'),
        k.p('M201 64H216V100H201Z', NAVY, g, 2.2), l('M206.500 68V96M211.500 68V96'), k.p('M220 13L246 3L265 13Z', NAVY, g, 2.2), k.p('M245 14H266V109H245Z', NAVY), k.p('M267 57H277V112H267Z', NAVY, g, 2.2),
        l(row(245, 21, 21, 105, 7) + 'M245 13V109M252 13V109M259 13V109M218 13H246'), l('M232 20V96').replace('<path ', '<path stroke-dasharray="0.1 7" '),
        k.p('M133 101L245 100V110H279V127H133Z', NAVY, g, 2.2), l('M133 121H187M188 112H279M188 119H279M187 112V127M164 117H187' + 'M198 112V127M209 112V127M220 112V127M231 112V127M242 112V127M253 112V127M264 112V127'), [142, 154, 166, 175, 187, 197, 208, 216, 224, 232].map((x) => k.c(x, 106.500, 1.5, g))),
      k.layer('Stadium', k.p('M14 103Q14 128 14 127Q46 136 82 136Q112 135 133 130V103Z', NAVY, g, 2.4), l('M14 111Q46 121 82 121Q112 120 133 113M14 119Q46 129 82 129Q112 128 133 122M26 113V130M39 117V133M55 119V135M71 120V136M87 121V136M104 120V134M119 117V132'),
        k.p('M14 103Q32 89 66 84Q108 84 133 103Q108 114 82 114Q42 114 14 103Z', ROOF, g, 2.6), l('M34 102L58 91M46 106L74 90M60 108L86 91M78 109L98 94M58 91Q72 98 96 109M74 88Q92 95 112 107M92 88Q106 94 124 104', 1.8)),
      k.layer('Boat', k.p('M165 158Q163 152 167 147L180 145L181 141H188L190 137H200L201 141L215 142L217 147L224 148Q226 154 230 158Q231 164 226 166L210 169L192 168L182 165L170 166Z', RED, g, 2.4), l('M181 146Q200 149 224 148M165 154L194 157H229M194 147V167M194 152H226', 1.9), l('M123 155L128 156M139 159H143M153 162L159 163.500L165 162')),
      k.layer('Name', k.pathText('VANCOUVER  CANADA', { along: 'M40 176Q100 198 152 198Q210 198 264 184', h: 16.500, w: 218, font: 'questrial-400', fill: g, stroke: g, strokeWidth: 1.2 })),
      k.layer('Rim', k.p(this.cut, 'none', g, 6))
    ]
  }
}
