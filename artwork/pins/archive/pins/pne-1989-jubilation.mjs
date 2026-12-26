const CREAM = '#ece8da'
const PINK = '#eda9ab'
const RED = '#d23a2b'
const BLUE = '#2f94c6'
const GOLD = '#f0b03c'
const INK = '#17130f'
const ID = 'pne-1989-jubilation'

// Confetti as "x,y,side" for each little diamond.
const CONFETTI = [
  [RED, '143.4,54.8,4.1 148.3,61.2,6.3 139,67.1,5.3 162.1,73.7,4.6 149.8,74.5,5.3 126.7,76.4,6.7 167.9,80.6,6.4 124.9,85.6,5.3 138.3,86.9,4.3 173,86.4,4.3 110.6,89.7,4.9 162.8,94.3,5.4 114.9,95.6,5.8 171.1,96.2,5.3 148.7,98.1,4.3 189.8,100.6,4 140.1,106.2,7.2 151.5,105.8,5.7 125,110.6,5.3 149.4,117.4,4.4 115.2,119.5,5.9 142.8,138,6.2 181.2,171.5,6.3'],
  [BLUE, '138,59.5,3.8 155,67.9,6 130.4,68,5 144.8,68.1,3.8 143,80.6,6.6 152.4,81.5,4.7 131.9,82.9,4.5 158.4,88.2,4.6 178.2,89.6,4.6 142,94.5,5.8 123,94.7,5.3 182.4,95.8,4.2 156.1,98.2,4.2 108,99.3,5.1 134.4,99.2,4.6 120.8,102.8,5.2 171.6,106,5.3 157.8,114.7,5.8 92.3,114.9,5.9 143.1,115.3,4.6 188.3,116.2,5.2 144.7,127.4,5.7 86.6,140.2,5.5 192,175.2,5.7'],
  [GOLD, '137.4,74.1,5.9 159.3,78.9,5.4 117.2,81.6,5.9 166,88.1,5.6 150.4,89,6 131.7,91.6,7.2 101.2,97.5,5.7 162.4,103.1,6.5 181.8,103.8,7.1 133.2,120.6,6.5 200.9,149,5.5 99,169.4,5.7']
]

export default {
  id: ID,
  title: 'PNE 1989, Jubilation', place: 'Vancouver', topic: 'expo-pne',
  listings: ['147704422068'],
  kind: 'square', size: [300, 300], mm: 80, sizeFrom: 'ruler', ground: CREAM, when: '1989',
  blurb: 'Confetti falls through a pink diamond for the 75th PNE Fair.',
  about: [
    'The Pacific National Exhibition held its 75th fair from August 19 to September 4, 1989. The button calls it a Jubilation, with a grand J and N standing guard at each end.',
    'It is a square worn on its corner. Inside is a pink diamond full of red, blue and gold confetti, with the fair’s red pinwheel spinning at the foot.'
  ],
  details: [
    { part: 'Jubilation', label: 'Jubilation', words: 'The tall first and last letters spill right over the edges of the diamond.' },
    { part: 'Confetti', label: 'Confetti', words: 'Every scrap is a tiny diamond, the same shape as the button.' },
    { part: 'Ribbon', label: '75th PNE Fair', words: 'White letters ride a wavy blue ribbon with a bold black shadow.' },
    { part: 'Pinwheel', label: 'The pinwheel', words: 'Four red blades turn at the bottom of the diamond.' }
  ],
  links: [], maker: 'H.A.S. Novelties Ltd., Vancouver', backColor: '#26262a', backSeen: true,
  cut: 'M148 2Q150 0 152 2L298 148Q300 150 298 152L152 298Q150 300 148 298L2 152Q0 150 2 148Z',
  draw(k) {
    const side = (words, x, y, w, turn) => k.text(words, { x, y, w, turn, h: 7.4, align: 'left', font: 'jost-500', fill: INK, stroke: INK, strokeWidth: 0.35 })
    const chip = (spot) => { const [x, y, s] = spot.split(',').map(Number); const r = s * 0.74; return `M${x} ${(y - r).toFixed(1)}L${(x + r).toFixed(1)} ${y}L${x} ${(y + r).toFixed(1)}L${(x - r).toFixed(1)} ${y}Z` }
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), CREAM)),
      k.layer('Diamond', k.p('M45.500 147.500L145.500 247.500L244 148.500L244 153L145.500 251.500L45.500 151.500Z', INK), k.p('M143.800 48.500L243.600 147.500L145.500 246.500L45.600 147.500Z', PINK, INK, 1)),
      k.layer('Confetti', CONFETTI.map(([fill, spots]) => k.p(spots.split(' ').map(chip).join(''), fill)), k.p(chip('124.8,199,4.8'), BLUE)),
      k.layer('Jubilation', k.p(k.traced(ID, 'black'), INK)),
      k.layer('Pinwheel', k.p(k.traced(ID, 'red'), RED)),
      k.layer('Ribbon', k.p('M79.500 186L84 183V205Q103 192 121 192Q143 195 172 206.500Q190 210 207 206L205 209Q190 213 171 210Q143 197 121 194Q100 196 79.500 210.500Z', INK),
        k.p('M82.500 184.500Q103 168 126 167.500Q143 170 163 179Q183 187 207.500 184V205.500Q188 209 170 203Q143 191 122 189.500Q102 190 82.500 203.500Z', BLUE, INK, 1),
        k.pathText('75th', { along: 'M87 198Q103 187.500 119 185.500', h: 13, w: 32, font: 'tinos-700', fill: CREAM }), k.pathText('PNE', { along: 'M127 185Q142 186 158 191.500', h: 13, w: 30, font: 'tinos-700', fill: CREAM }), k.pathText('FAIR', { along: 'M164 194.500Q182 201 204 201.500', h: 13, w: 38, font: 'tinos-700', fill: CREAM })),
      k.layer('Dates and place', side('AUG.19-SEPT.4 ’89', 87.500, 212, 66, 44.5), side('VANCOUVER, B.C.', 148, 264, 66, -44), side('CANADA', 214, 197.5, 37, -44))
    ]
  }
}
