const BLUE = '#2a4fc4'
const GOLD = '#c0a263'
const INK = '#24212b'
const WHITE = '#f1f2f3'
const PINK = '#ee62c4'
const YELLOW = '#eeea4e'
const ORANGE = '#e08a55'
const ID = 'pne-1986-flashback-party'

export default {
  id: ID,
  title: 'PNE ’86 Flash-Back Party', place: 'Vancouver', topic: 'expo-pne',
  listings: ['375654633805'],
  kind: 'square', size: [300, 300], mm: 72, sizeFrom: 'ruler', ground: BLUE, when: '1986',
  blurb: 'A pocket watch swings back to 1886 on a button worn as a diamond.',
  about: [
    'The Pacific National Exhibition threw a flash-back party in 1986, the year Vancouver turned 100. It ran from August 16 to September 1.',
    'A gold pocket watch fills the button, chain and all. In place of clock hands, two real hands in white cuffs point back and forward across a hundred years.'
  ],
  details: [
    { part: 'Hands', label: 'Flash-Back', words: 'Two sleeves make the hands of the watch. The words run along them in hot pink.' },
    { part: 'Watch', label: 'The pocket watch', words: '1886 sits above the centre and 1986 below, where the hours would be.' },
    { part: 'Chain', label: 'The chain', words: 'Gold links loop from the crown, pass out of sight and come back at the lower left.' },
    { part: 'Rays', label: 'Party rays', words: 'Yellow, orange and pink beams fan out to three corners.' }
  ],
  links: [], backColor: '#26262a', backSeen: true,
  cut: 'M148 2Q150 0 152 2L298 148Q300 150 298 152L152 298Q150 300 148 298L2 152Q0 150 2 148Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const arc = (words, how) => k.arcText(words, { cx: 144, cy: 146, font: 'libre-baskerville-700', fill: INK, ...how })
    const slant = (words, x, y, w, turn) => k.text(words, { x, y, w, turn, h: 11.800, font: 'tinos-700i', fill: PINK, stroke: PINK, strokeWidth: 0.6 })
    const ring = (r, fill) => k.c(144, 146, r, fill)
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), BLUE)),
      k.layer('Rays',
        k.p('M52 60L74 74Q71 92 77 106L70 135L60 117L45 90Z', YELLOW), k.p('M40 88L54 98L64 113L75 130L60 130L30 127L15 115Z', ORANGE), k.p('M20 120L30 127Q50 122 66 124L72 138Q45 147 3 148L-5 140Z', PINK),
        k.p('M243 86L290 86L275 125L215 142L214 128Q240 116 243 86Z', PINK), k.p('M263 112L310 130V165L283 170Q262 148 222 147L218 138Q250 134 263 112Z', ORANGE), k.p('M284 169L264 181Q250 162 216 157L218 145Q262 147 284 169Z', YELLOW),
        k.p('M131 218Q130 246 111 260L124 278L132 276Q141 250 139 218Z', YELLOW), k.p('M139 218Q141 250 127 277L150 310L160 293Q149 256 149 218Z', ORANGE), k.p('M148 218Q149 256 158 294L180 272Q163 250 159 218Z', PINK)),
      k.layer('Chain', t('chain', INK), t('links', GOLD)),
      k.layer('Watch', ring(78, INK), ring(77, GOLD), ring(72, INK), ring(71, GOLD), ring(69.800, INK), ring(68.800, WHITE), ring(31.500, INK), ring(30.600, GOLD),
        arc('PNE ’86 PARTY', { r: 46.5, h: 13.200, at: 4, span: 126 }), arc('1886', { r: 18.8, h: 9.8, at: 1, span: 88 }),
        arc('1986', { r: 27.5, h: 11, at: 180, span: 70, inside: true }), arc('AUG 16-SEPT 1', { r: 52.5, h: 12, at: 180, span: 118, inside: true }),
        arc('VANCOUVER B.C. CANADA', { r: 65, h: 8.200, at: 180, span: 119, inside: true, font: 'tinos-700' })),
      k.layer('Hands', t('band', WHITE), t('band-ink', INK), k.p('M196 121L203 125L198 130L186 131V127Z', WHITE), k.p('M85.500 120.500L144.500 138L201.500 131.500L203 147.500L145 156L81.500 137.500Z', INK),
        slant('FLASH', 113, 144.500, 53, 13.5), slant('BACK', 175, 149.800, 47, -6), k.c(145, 146.500, 1.300, WHITE))
    ]
  }
}
