const TEAL = '#1d6f66'
const PLUM = '#4b2236'
const GREEN = '#4f6c17'

export default {
  id: 'enderby-river-valley',
  title: 'City of Enderby', place: 'Enderby',
  topic: 'towns',
  listings: ['296872241140'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 18, sizeFrom: 'ruler', ground: TEAL,
  blurb: 'A giant gold E stands in the river at Enderby like a monument.',
  about: ['The City of Enderby planted its initial right in the landscape. The letter rises out of the river with the green valley on both sides and dark hills behind.', 'Every ridge and ripple is a loose gold line, so the little pin keeps the feel of a pen sketch.'],
  details: [
    { part: 'Letter', label: 'The big E', words: 'Its arms flare at the ends like old carved lettering, and its foot stands in the water.' },
    { part: 'Hills', label: 'The hills', words: 'Two dark plum ridges run along the skyline, bristling with tiny trees.' },
    { part: 'Fields', label: 'The valley', words: 'Green fields come down to the river, with a line of trees marching across the right side.' },
    { part: 'River', label: 'The river', words: 'Quick zigzag lines make the water shimmer round the name.' }
  ],
  links: [{ label: 'Enderby identity', to: { view: 'gallery', logos: 'collected-municipality-enderby' } }],
  backing: { pattern: 'waffle', text: [{ lines: ['TAIWAN'], x: 0, y: -0.26, style: 'sunk' }] }, backSeen: true,
  cut: 'M0 150A150 150 0 1 1 300 150A150 150 0 1 1 0 150Z',
  draw(k) {
    const M = k.metal
    const thin = { font: 'jost-400', fill: M, stroke: M, strokeWidth: 1 }
    const firs = (list) => k.p(list.map(([x, y, h]) => `M${x} ${y - h}L${x + h * 0.3} ${y}H${x - h * 0.3}Z`).join(''), M, M, 1)
    return [
      k.layer('Ground', k.c(150, 150, 150, TEAL)),
      k.layer('Hills',
        k.p('M93 101L102 87L112 82L122 71.500L158 76L180 85L230 95L275 104L292 102L292 140H93Z', PLUM, M, 3),
        k.p('M18 119L35 106L54 96.500L93 101L114 105L131 113V152H60Z', PLUM, M, 3),
        firs([[45, 101, 5], [66, 98, 5], [80, 100, 5], [112, 82, 5], [196, 89, 5], [214, 93, 5], [234, 97, 5], [252, 101, 5]])),
      k.layer('Fields',
        k.p('M-4 116L22 119L41 126L60 136L95 142L131 150V206L104 202L68 208L57 216L22 224L-4 226Z', GREEN, M, 3),
        k.p('M140 152L174 137L183 126L205 121.500L237 113L262 106L304 101V240L275 229L262 218L227 213L218 205L186 199L140 196Z', GREEN, M, 3),
        k.l('M8 169.500L63 175L84 179L126 191M63 176L70 188L128 196M76 180L126 194M100 160L128 156M170 162Q180 166 192 166L218 159.500L255 158L292 155', M, 2.8),
        firs([[41, 126, 7], [48, 129, 8], [55, 133, 8], [73, 138, 6], [87, 140, 6], [100, 143, 6], [116, 147, 6], [222, 117, 6], [205, 122, 5], [245, 111, 5], [204, 165, 13], [220, 160, 20], [235, 160, 8], [250, 158, 17], [262, 157, 9], [271, 157, 14], [280, 156, 13], [291, 156, 17]])),
      k.layer('River', k.l('M42 225L62 222L52 231L64 229M54 243L70 240L58 250L68 250M70 262L88 262L80 270L104 270L98 278L122 280M146 286L176 284L166 290L186 289M168 284L214 277M112 236L132 236L124 245L150 243L190 240M92 219L118 218L108 211L124 210L112 204M132 220L200 221M158 232L190 226L176 226M160 236L188 233L166 241M200 214L234 214L224 219M236 223H264L256 232L262 236L250 246L256 249L234 260M204 228L216 224L206 234', M, 2.8)),
      k.layer('Letter', k.p('M128.500 90L188.500 92L187 114L160 111.500Q147 111.500 147 122V139Q166 142 174.500 136.500Q170 149 172 161.500Q156 157 148 160L145.500 184Q146 193 156 192.500L186 190L185 219L129.500 213.500Z', M)),
      k.layer('Names',
        k.arcText('CITY OF', { cx: 150, cy: 150, r: 111, h: 22.500, at: 2.500, span: 69, ...thin }),
        k.arcText('Enderby B.C.', { cx: 150, cy: 150, r: 125, h: 23, at: 181, span: 93, inside: true, ...thin })),
      k.layer('Rim', k.c(150, 150, 148, 'none', M, 6))
    ]
  }
}
