const ID = 'port-coquitlam-wheel'
const [RED, WHITE, BLACK] = ['#b5121f', '#f3f5fb', '#17171a']
/** One opening of the wheel, between the hub and the rim, standing straight up. */
const GAP = 'M-15.500 -70.500Q-28.500 -93 -19.500 -108.600Q0 -111.500 19.500 -108.600Q28.500 -93 15.500 -70.500Z'

export default {
  id: ID,
  title: 'City of Port Coquitlam, the wheel and the salmon',
  place: 'Port Coquitlam',
  topic: 'towns',
  listings: ['326009071476'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 18, sizeFrom: 'ruler', ground: RED,
  blurb: 'A salmon curled round the hub of a bright red wheel.',
  about: [
    'Port Coquitlam’s small round pin is a wheel, seen square on: a red rim, red spokes and eight white openings between them.',
    'The hub is a salmon. It bends nose to tail round the axle, all gold line on black, with its eye, gills, fins and ribs drawn as curving shapes that lock together.'
  ],
  details: [
    { part: 'Salmon', label: 'The salmon', words: 'The fish follows the hub all the way round, and its open mouth almost meets its own tail.' },
    { part: 'Wheel', label: 'The wheel', words: 'Eight white gaps with bowed sides leave eight red spokes between them.' },
    { part: 'Name', label: 'City of Port Coquitlam', words: 'Tall, narrow capitals run round the rim, and a thin gold line joins the two halves of the name.' }
  ],
  links: [
    { label: 'Port Coquitlam identity', to: { view: 'gallery', logos: 'collected-municipality-port-coquitlam' } },
    { label: 'Flag of the City of Port Coquitlam', to: { view: 'flags', flag: 'cha-1644-flag-2' } }
  ],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 150a150 150 0 1 0 300 0a150 150 0 1 0 -300 0Z',
  draw(k) {
    const m = k.metal
    const at = (degrees, r) => { const a = degrees * Math.PI / 180; return `${(150 + r * Math.sin(a)).toFixed(1)} ${(150 - r * Math.cos(a)).toFixed(1)}` }
    const arc = (from, to, r) => `M${at(from, r)}A${r} ${r} 0 0 1 ${at(to, r)}`
    const type = { cx: 150, cy: 150, font: 'archivo-narrow-400', fill: m, stroke: m, strokeWidth: 1.200 }
    return [
      k.layer('Ground', k.p(this.cut, RED)),
      k.layer('Wheel', k.c(150, 150, 110.500, 'none', m, 2.800), k.l(arc(255, 339, 128.500) + arc(39, 123, 128.500), m, 2.800),
        [-14, 32, 75, 119.500, 166, 211, 254, 300].map((turn) => k.move(150, 150, k.rot(turn, 0, 0, k.p(GAP, WHITE, m, 2.800)))).join('')),
      k.layer('Salmon', k.c(150, 150, 70, m), k.p(k.traced(ID, 'black'), BLACK), k.c(151, 151, 14, WHITE, m, 7.500)),
      k.layer('Name', k.arcText('CITY OF', { ...type, r: 118, h: 24.500, at: 9, span: 57 }), k.arcText('PORT COQUITLAM', { ...type, r: 141, h: 23, at: 190.400, inside: true, span: 129 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 9))
    ]
  }
}
