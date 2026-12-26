const BLUE = '#1b2a8f'
const ID = 'lottery-winner'

export default {
  id: ID,
  title: 'Lottery Winner in B.C.',
  place: 'British Columbia',
  topic: 'public',
  listings: ['137960034554'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [209, 300], mm: 22, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'Lucky you! A pin the shape of the province, for people who had won.',
  about: ['Here is a pin you had to get lucky for: “Lottery winner in B.C.”', 'The whole province is cut out in deep blue and gold, leaning a little to one side, with the good news written across the north.'],
  details: [
    { part: 'Words', label: 'Lottery winner in B.C.', words: 'White capitals slope uphill, loose and cheerful as handwriting.' },
    { part: 'Province', label: 'The province', words: 'The Rockies make the long bent edge on the right. Inlets nibble at the coast on the left.' },
    { part: 'Vancouver Island', label: 'Vancouver Island', words: 'A strip of plain gold stands for the water between the island and the mainland.' }
  ],
  links: [{ label: 'BCLC identity', to: { view: 'gallery', logos: 'bclc' } }],
  backing: { pattern: 'pebbled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 0Q56 18 110 28Q142 33 163 34Q168 34.500 167 39.500L143.500 178Q143 182 145.500 185.500Q152 199 161 210Q182 231 193 256Q204 279 209 300Q142 289 72 285L66 291Q60 294 55 289Q43 283 35 271Q23 262 20 250Q13 247 13.500 240Q4 232 3 218Q3 210 9 211Q15 208 20 211Q22 205 21 198Q14 187 11 172Q7 163 8.500 157Q2 150 3 141Q8 127 17 117Q19 111 15 103Q19 97 20 91Q14 83 9 77Q2 71 2 64Q1 40 5 20Q4 12 0 6Z',
  draw(k) {
    const cut = this.cut
    return [
      k.layer('Ground', k.p(cut, k.metal)),
      k.layer('Province', k.p('M13 8.500Q60 24 110 33.500Q140 38 160.500 39.500L137 178Q136.500 182 139 186.500Q146 200 155.500 212Q177 233 187.500 258Q197 277 201.500 293.500Q140 283 76 279L73 271L63 268L64.500 260L58 247L51.500 239L47 227L40.500 218L30.500 215L26 207L28 198.500L38.500 193.500Q40 188 30 183.500L23 176L18 165L24 158.500V149.500L17 151L10 153L8.500 143L12 131Q18 125 23 116.500L21 104L25.500 91L15.500 75L9.500 66L8 40L11 19Z', BLUE)),
      k.layer('Vancouver Island', k.p('M8 217L16.500 223.500L20.500 226L31 236.500L38.500 248L45.500 258.500L52.500 268L58 278L60.500 286.500L50 279L38 267.500L31 256L20.500 247V239L12.500 232.500L8.500 225Z', BLUE)),
      k.layer('Words', k.p(k.traced(ID, 'words'), k.metal, k.metal, 2.800), k.p(k.traced(ID, 'words'), '#f7f4ea'))
    ]
  }
}
