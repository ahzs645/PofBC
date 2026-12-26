const CREAM = '#f3ecdf'
const BLACK = '#2b2523'
const RED = '#d8322f'
const ID = 'pne-1973-canadianski'

export default {
  id: ID,
  title: 'PNE ’73, Canadianski!', place: 'Vancouver', topic: 'expo-pne',
  listings: ['127591558238'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: CREAM, when: '1973',
  blurb: 'A Mountie rides and a bearded Russian dances on the 1973 fair’s button.',
  about: [
    'The Pacific National Exhibition ran from August 18 to September 3 in 1973. Its button turns “Canadian” into a mock Russian word, with one N drawn backwards like a Cyrillic letter.',
    'The cartoon puts the two countries side by side: a scarlet Mountie on a black horse, and a dancer in a fur hat with a red star.'
  ],
  details: [
    { part: 'Canadianski', label: 'Canadianski!', words: 'The first N faces the wrong way, a joke on the Russian alphabet.' },
    { part: 'Riders', label: 'Mountie and dancer', words: 'The horse stretches along the bottom of the scene, its tail curling up behind the leaping dancer.' },
    { part: 'Dates', label: 'August 18 to September 3', words: 'The fair’s dates follow the lower edge in small wide capitals.' }
  ],
  links: [], backSeen: true,
  draw(k) {
    const ink = { fill: BLACK, font: 'archivo-black-400' }
    const arc = (words, at, span) => k.arcText(words, { cx: 150, cy: 150, r: 109, h: 21.500, at, span, ...ink })
    // Each letter's middle, in degrees from the top.
    const letters = [['C', -62.7], ['A', -49.6], ['A', -24.2], ['D', -10], ['I', 0.8], ['A', 11.6], ['N', 24], ['S', 37.2], ['K', 50.2], ['I', 60.4], ['!', 67]]
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), CREAM)),
      k.layer('Canadianski', letters.map(([a, at]) => arc(a, at)),
        k.rot(-36.6, 150, 150, k.move(150, 0, k.text('N', { x: 0, y: 41, h: 21.500, ...ink }), -1, 1))),
      k.layer('PNE 73', k.text('PNE ’73!', { x: 150, y: 94.500, h: 23.500, w: 126, ...ink })),
      k.layer('Riders', k.p(k.traced(ID, 'red'), RED), k.p(k.traced(ID, 'black'), BLACK)),
      k.layer('Dates', k.arcText('AUG. 18 - SEPT. 3', { cx: 150, cy: 150, r: 129, h: 8.4, at: 181, inside: true, span: 71, ...ink }))
    ]
  }
}
