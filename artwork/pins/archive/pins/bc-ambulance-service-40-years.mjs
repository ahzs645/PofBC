const RED = '#cc1f27'
const WHITE = '#f4f4f1'

export default {
  id: 'bc-ambulance-service-40-years',
  title: 'BC Ambulance Service, 40 years',
  place: 'British Columbia',
  topic: 'public',
  listings: ['366838756382'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 253], mm: 28, sizeFrom: 'usual', ground: '#5b6167', when: '2014',
  blurb: 'A silver shield and a red ribbon for four decades of answering the call.',
  about: ['British Columbia’s ambulance crews became one provincial service in 1974. Forty years later they had this pin.', 'A red ribbon with both dates wraps right round a silver shield with a pebbled face, and the service’s white badge sits where it crosses.'],
  details: [
    { part: 'Badge', label: 'The service badge', words: 'The provincial arms in a white ring with the service’s name, like the crest on an ambulance door.' },
    { part: 'Ribbon', label: '1974 and 2014', words: 'The ribbon folds behind the shield on both sides, and its ends stick out past the edge.' },
    { part: 'Motto', label: 'Proudly serving British Columbia', words: 'A slim curved band finishes its sentence with the number below: proudly serving British Columbia for 40 years.' }
  ],
  links: [{ label: 'BC Ambulance Service identity', to: { view: 'gallery', logos: 'collected-bc-ambulance-service' } }],
  backing: { pattern: 'smooth', fitting: 'bare-post' }, backSeen: true,
  cut: 'M48 0H252V43Q259 45 266 47L264 58L300 64L279 76L288 98L254 87V150Q254 185 232 208Q205 232 150 253Q95 232 68 208Q46 185 46 150V87L12 98L21 76L0 64L36 58L34 47Q41 45 48 43Z',
  draw(k) {
    const shield = 'M48 0H252L254 150Q254 185 232 208Q205 232 150 253Q95 232 68 208Q46 185 46 150Z'
    // Pebbles in loose rows, pushed about by a rule so they come out the same each time.
    const jog = (n) => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v) }
    let pebbles = ''
    for (let row = 0; row < 40; row++) for (let i = 0; i < 34; i++) {
      const n = row * 34 + i
      const [x, y] = [58 + i * 5.700 + (row % 2) * 2.800 + 2.400 * jog(n), 13 + row * 5.700 + 2.400 * jog(n + 999)]
      const half = y < 148 ? 90 : 90 - (y - 148) * 0.420 - Math.max(0, y - 196) * 1.350
      if (Math.abs(x - 150) < half && y < 236) pebbles += `M${x.toFixed(1)} ${y.toFixed(1)}h0`
    }
    const bold = { fill: k.metal, font: 'arimo-700' }
    return [
      k.layer('Ground', k.p(this.cut, k.struck)),
      k.layer('Shield', k.p(shield, k.struck), k.l(pebbles, k.metal, 3.700), k.p(shield, 'none', k.metal, 17)),
      k.layer('Motto', k.p('M58 113Q150 91 242 113V127Q150 105 58 127Z', k.struck), k.l('M58 112Q150 90 242 112M58 127Q150 105 242 127', k.metal, 2),
        k.pathText('PROUDLY SERVING BRITISH COLUMBIA FOR', { along: 'M62 122.500Q150 101.500 238 122.500', h: 8.800, fit: true, font: 'archivo-narrow-700', fill: k.metal })),
      k.layer('Years', k.text('40', { x: 150, y: 181, h: 55, w: 96, font: 'jost-500', fill: k.metal, stroke: k.struck, strokeWidth: 7 }), k.text('YEARS', { x: 150, y: 209, h: 19, w: 78, font: 'jost-700', fill: k.metal, stroke: k.struck, strokeWidth: 5 })),
      k.layer('Ribbon', k.p('M48 57L0 64L21 76L12 98L52 84ZM252 57L300 64L279 76L288 98L248 84Z', RED, k.metal, 4),
        k.p('M35 48Q150 25 265 48L258 86Q150 63 42 86Z', RED, k.metal, 4),
        k.text('1974', { x: 79, y: 70, h: 15.500, w: 54, turn: -8, ...bold }), k.text('2014', { x: 221, y: 70, h: 15.500, w: 54, turn: 8, ...bold })),
      k.layer('Badge', k.c(150, 54, 38, WHITE, k.metal, 5), k.c(150, 54, 26, 'none', k.metal, 1.800),
        k.arcText('BRITISH COLUMBIA', { cx: 150, cy: 54, r: 28.500, h: 5.200, at: 0, span: 150, font: 'tinos-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.3 }), k.arcText('AMBULANCE SERVICE', { cx: 150, cy: 54, r: 33.500, h: 5.200, at: 180, inside: true, span: 150, font: 'tinos-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.3 }),
        k.p(k.traced(this.id, 'arms'), k.metal))
    ]
  }
}
