const NAVY = '#1c2450'
const RED = '#a3242c'
const SUN = '#f2cd16'

const CUT = 'M72.300 0H184.300Q187.300 0 189.300 2L220.300 34Q223.300 37 223.300 41V158Q234.300 170 241.300 184L244.300 194L255.300 214Q258.300 219 254.300 224Q204.300 290 128.300 290Q52.300 290 2.300 224Q-1.700 219 1.300 214L12.300 194L15.300 184Q22.300 170 33.300 158V41Q33.300 37 36.300 34L67.300 2Q69.300 0 72.300 0Z'

/** The shield of British Columbia as these souvenir pins simplify it, over a curved ribbon. */
export function shield(k, { sea, navy = NAVY, red = RED, ribbon, words, ends, foot, line = k.metal }) {
  const at = (d, fill, width = 2.800) => k.p(d, fill, line, width)
  const side = (d) => d + k.shift(d, { sx: -1, sy: 1, x: 260 })
  const wave = (y) => { let d = `M46 ${y}`; for (let i = 0; i < 7; i++) d += `q6 -5.500 12 0t12 0`; return d }
  // Rays from the sun, broad at the root and sharp at the tip.
  const rays = Array.from({ length: 11 }, (_, i) => { const a = (-80 + 16 * i) * Math.PI / 180; const p = (r, b) => [130 + r * Math.sin(a + b), 216 - r * Math.cos(a + b)]; return k.polygon(p(44, -0.115), p(i % 2 ? 84 : 74, 0), p(44, 0.115)) }).join('')
  const layer = (name, ...parts) => k.layer(name, k.move(-1.7, 0, parts.join('')))
  return [
    k.layer('Ground', k.p(CUT, k.metal)),
    ...(ends ? [layer('Ribbon ends', k.p(side('M36 164Q24 174 20 188L24 198L42 204L48 214V170Z'), ends, line, 2))] : []),
    layer('Flag',
      at('M78 12H182L213 44V94H47V44Z', navy), k.l('M80 14L118 46M180 14L142 46M48 90L118 66M212 90L142 66', line, 3),
      at('M119 12H141V94H119Z', red, 3.600), at('M47 47H213V65H47Z', red, 3.600), k.p('M121 48.500H139V63.500H121Z', red),
      k.p('M121 62L119 50L125 55L130 47L135 55L141 50L139 62Z', line)),
    layer('Sea', k.p('M47 97H213V190Q210 214 184 222H76Q50 214 47 190Z', sea), k.l([112, 130, 148, 166].map(wave).join(''), line, 3.400), k.l('M47 94H213', line, 3)),
    layer('Sun', k.p(rays, line), k.c(130, 216, 47, line),
      k.p(side('M52 200Q72 196 92 204Q74 206 60 212ZM58 180Q78 182 96 196Q78 192 60 190Z'), line),
      k.p('M97 219A33.500 33.500 0 0 1 163 219Q144 220 130 233Q116 220 97 219Z', SUN, line, 2.600),
      ...(foot ? [k.p('M74 223Q110 216 130 235Q150 216 186 223Q160 240 130 241Q100 240 74 223Z', foot, line, 2.400)] : [k.p('M60 214Q90 224 100 222Q118 222 130 236Q142 222 160 222Q170 224 200 214Q176 246 130 246Q84 246 60 214Z', line)])),
    layer('British Columbia',
      k.p('M36 204Q78 244 130 244Q182 244 224 204L244 222Q196 276 130 276Q64 276 16 222Z', ribbon, line, 2.400),
      k.arcText('BRITISH COLUMBIA', { cx: 130, cy: 124, r: 144, h: 17, inside: true, span: 82, font: 'jost-500', fill: words, stroke: words, strokeWidth: 0.9 })),
    k.layer('Rim', k.p(CUT, 'none', k.metal, 7))
  ]
}

export default {
  id: 'british-columbia-shield-white-sea',
  title: 'British Columbia shield, white sea',
  place: 'British Columbia',
  topic: 'public',
  listings: ['226074116953', '158103510913', '287814522392'], lot: true,
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [256.600, 290], mm: 19, sizeFrom: 'usual', ground: '#d6aa51',
  blurb: 'The provincial shield in miniature: the Union flag over a setting sun.',
  about: [
    'The shield of British Columbia is boiled down here to its two halves. The Union flag with a small crown fills the top, and a half sun sinks into the waves below.',
    'White enamel stands in for the sea, so the gold rays and wave lines do most of the drawing.'
  ],
  details: [
    { part: 'Flag', label: 'The Union flag', words: 'A crown sits at the centre of the cross, for the province’s royal name.' },
    { part: 'Sun', label: 'The setting sun', words: 'The sun is a yellow half disc with a fan of gold rays, for a province at the western edge of the country.' },
    { part: 'British Columbia', label: 'British Columbia', words: 'The name bends round the foot on a dark blue ribbon.' }
  ],
  links: [
    { label: 'British Columbia flag', to: { view: 'flags', flag: 'cha-1406-flag-2' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: CUT,
  draw(k) { return shield(k, { sea: '#eceef2', ribbon: NAVY, words: k.metal }) }
}
