const DARK = '#2a2017'
const ID = 'kettle-valley-railway-trestle'
const [CX, CY] = [148.5, 148.5]
const put = (a, r, top = 0) => `${+(CX + r * Math.sin(a * Math.PI / 180)).toFixed(2)} ${+Math.max(top, CY - r * Math.cos(a * Math.PI / 180)).toFixed(2)}`
const under = (a, r) => put(a, r, 257)
// Teeth twelve degrees apart, with none where the banner crosses.
const tooth = (a, at = put) => `L${at(a - 4.9, 128)}L${at(a - 1.3, 146.5)}Q${at(a, 149.6)} ${at(a + 1.3, 146.5)}L${at(a + 4.9, 128)}L${at(a + 6, 125.5)}`
const teeth = (from, n, at) => Array.from({ length: n }, (_, i) => tooth(from + i * 12, at)).join('')
const spike = (a) => `M${put(a - 3.7, 128.5)}L${put(a, 144)}L${put(a + 3.7, 128.5)}Z`

export default {
  id: ID,
  title: 'Kettle Valley Railway trestle', place: 'Kettle Valley',
  topic: 'transit',
  listings: ['147697170836'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [300, 297], mm: 32, sizeFrom: 'ruler', ground: DARK,
  blurb: 'Walkers and cyclists cross an old railway trestle inside a giant bicycle cog.',
  about: [
    'Trains no longer cross the trestles of the Kettle Valley Railway. Now the line belongs to people on foot and on bicycles, and this antique brass badge puts them where the locomotives used to be.',
    'The edge is cut like the cog of a bicycle, a neat way of saying what the old railway is for today.'
  ],
  details: [
    { part: 'Travellers', label: 'Walkers and riders', words: 'Two hikers with packs lead the way, and two cyclists follow them over the deck.' },
    { part: 'Trestle', label: 'The trestle', words: 'A web of timber beams rises between tall firs.' },
    { part: 'Cog', label: 'The cog', words: 'Pointed teeth run all the way round, broken only by the name.' },
    { part: 'Name', label: 'KETTLE VALLEY RAILWAY', words: 'Tall railway capitals, with an outsized K and Y holding up the ends.' }
  ],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch', text: [{ lines: ['kettlevalleytrail.com'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: `M2 196H28.500L${put(-109.3, 125.5)}${teeth(-103.3, 18)}L268 194H297Q300 194 299 198L288 236Q292 242 286 242H260V254Q260 257 257 257H226${teeth(148.7, 6, under)}L68 257H47Q44 257 44 254V245H3Q0 245 1 241L8 236V204L1 200Q0 196 2 196Z`,
  draw(k) {
    const g = k.metal
    const words = { font: 'tinos-700', fill: g, stroke: g, strokeWidth: 0.8 }
    const banner = 'M-2 193H302V244H262V258H42V247H-2Z'
    return [
      k.layer('Ground', k.p(this.cut, DARK)),
      k.layer('Cog', k.repeat(30, (i) => { const a = 4.7 + i * 12; return a > 102 && a < 148 || a > 212 && a < 256 ? '' : k.p(spike(a), g) }), k.c(CX, CY, 122.500, 'none', g, 2.8)),
      k.layer('Trestle', k.p(k.traced(ID, 'scene'), g)),
      k.layer('Travellers', k.p(k.traced(ID, 'walkers'), g), k.p(k.traced(ID, 'riders'), g), [[161, 118.5, 7.5], [185, 114.500, 7.5], [205, 116, 5.8], [222, 113, 5.8]].map(([x, y, r]) => k.c(x, y, r, DARK, g, 2.2) + k.l(`M${x - r} ${y}H${x + r}M${x} ${y - r}V${y + r}`, g, 1.1))),
      k.layer('Ring', k.c(CX, CY, 97, 'none', DARK, 10), k.c(CX, CY, 109, 'none', g, 21), k.c(CX, CY, 94, 'none', g, 2.6),
        k.arcText('BRITISH  COLUMBIA', { cx: CX, cy: CY, r: 104.500, h: 10, at: 0, span: 211, font: 'jost-700', fill: DARK, stroke: DARK, strokeWidth: 0.6 })),
      k.layer('Name', k.p(banner, DARK), k.text('K', { x: 21, y: 242, h: 43, w: 37, ...words }), k.text('ETTLE', { x: 90, y: 230, h: 31, w: 104, ...words }), k.text('VALLE', { x: 208, y: 230, h: 31, w: 110, ...words }), k.text('Y', { x: 280, y: 240, h: 43, w: 34, ...words }),
        k.l('M66 235.500H231', g, 2.8), k.text('RAILWAY', { x: 152, y: 254, h: 13.500, w: 210, ...words })),
    ]
  }
}
