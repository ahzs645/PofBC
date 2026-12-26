const CREAM = '#efe0b8'
const RED = '#a92d20'
const BLACK = '#1d1210'

export default {
  id: 'abbotsford-berry-festival',
  title: 'Abbotsford Berry Festival',
  place: 'Abbotsford',
  topic: 'festivals',
  listings: ['197630292237'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 292], mm: 27, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'A striped festival tent hung all round with strawberries.',
  about: ['The Fraser Valley around Abbotsford is berry country, and the Berry Festival pin says so with a carousel tent in red and black stripes.', 'Look along the edge of the canopy: big ripe strawberries hang between the scallops where the fringe would be.'],
  details: [
    { part: 'Tent', label: 'The tent', words: 'Red and black stripes run up to a peak with a black pennant flying from the pole.' },
    { part: 'Strawberries', label: 'The strawberries', words: 'Four berries with gold leaves hang along the valance.' },
    { part: 'Name', label: 'Abbotsford Berry Festival', words: 'The city’s name is in sweeping script, black inside a fine gold edge.' }
  ],
  links: [{ label: 'Abbotsford identity', to: { view: 'gallery', logos: 'collected-municipality-abbotsford' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 289V150C0 58 58 0 150 0C242 0 300 58 300 150V289Q300 292 297 292H3Q0 292 0 289Z',
  draw(k) {
    const roof = 'M147 67L42 118H257Z'
    const stripe = (a, b) => `M${147 + a * 0.14} 77L${147 + a} 119H${147 + b}L${147 + b * 0.14} 77Z`
    const swag = 'M31 122H267L268 156Q262 164 256 157Q246 166 234 158Q227 164 219 158Q206 166 196 158Q180 168 164 158Q148 166 132 158Q118 168 102 158Q92 165 84 158Q74 165 66 158Q54 168 42 158Q36 163 30 156Z'
    const berry = (x) => k.p(`M${x - 14} 133Q${x - 15} 146 ${x - 4} 157Q${x} 162 ${x + 4} 157Q${x + 15} 146 ${x + 14} 133Q${x} 123 ${x - 14} 133Z`, RED, k.metal, 2.6) +
      k.l(`M${x} 131Q${x - 3} 121 ${x - 9} 123Q${x - 8} 130 ${x} 131Q${x + 3} 121 ${x + 9} 123Q${x + 8} 130 ${x} 131Q${x - 11} 130 ${x - 11} 138Q${x - 3} 139 ${x} 131Q${x + 11} 130 ${x + 11} 138Q${x + 3} 139 ${x} 131`, k.metal, 2.2)
    const hang = (x, w) => k.p(`M${x - w} 126H${x + w}L${x} ${126 + w * 0.62}Z`, BLACK, k.metal, 2) + k.p(`M${x - w} 153H${x + w}Q${x} ${153 + w * 0.8} ${x - w} 153Z`, BLACK, k.metal, 1.8)
    const words = k.traced(this.id, 'swash')
    const set = (letters, x, y, h, w, font, heavy = 0) => k.text(letters, { x, y, h, w, font, fill: BLACK, stroke: k.metal, strokeWidth: 2.2 + heavy }) + (heavy ? k.text(letters, { x, y, h, w, font, fill: BLACK, stroke: BLACK, strokeWidth: heavy - 0.8 }) : '')
    return [
      k.layer('Ground', k.p(this.cut, k.metal), k.p('M12 283V150C12 66 64 9 150 9C236 9 288 66 288 150V283Z', CREAM)),
      k.layer('Tent', k.l('M147 30V68', k.metal, 2.4), k.p('M147 29Q158 36 168 35Q176 47 198 49Q190 56 176 54Q168 58 160 52Q152 50 147 53Z', BLACK, k.metal, 2),
        k.p(roof, RED, k.metal, 5), [[-86, -76], [-70, -53], [-33, -13], [16, 35], [55, 71], [81, 91]].map(([a, b]) => k.p(stripe(a, b), BLACK, k.metal, 1.6)), k.e(147, 73, 9, 4, BLACK, k.metal, 1.6),
        k.p('M26 114Q24 110 30 110Q38 109 42 117H258Q261 108 270 109Q277 112 272 117Q268 118 267 124H32Q32 119 26 114Z', RED, k.metal, 2.4)),
      k.layer('Strawberries', k.p(swag, RED, k.metal, 3), k.l('M66 140Q76 146 86 140T106 140M130 140Q148 150 166 140M194 140Q204 146 214 140T232 140', k.metal, 2),
        hang(74, 7), hang(92, 8), hang(148, 14), hang(205, 9), hang(226, 7), [54, 117, 180, 243].map(berry)),
      k.layer('Name', k.p(words, BLACK, k.metal, 2.4), k.p(words, BLACK),
        set('bbotsford', 180, 225.5, 31, 148, 'tinos-700i'), set('B', 98, 276, 40, 21, 'rokkitt-500', 1), set('ERRY', 131, 258, 13, 41, 'rokkitt-800'), set('F', 166, 276, 40, 18, 'rokkitt-500', 1), set('ESTIVAL', 210, 258, 13, 63, 'rokkitt-800')),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
