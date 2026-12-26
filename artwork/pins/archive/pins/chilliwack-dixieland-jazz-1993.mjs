const PINK = '#e07fb2'
const INK = '#17070d'

export default {
  id: 'chilliwack-dixieland-jazz-1993',
  title: 'Chilliwack Dixieland Jazz ’93',
  place: 'Chilliwack',
  topic: 'festivals',
  listings: ['296872249834'],
  kind: 'square',
  size: [300, 300], mm: 36, sizeFrom: 'ruler', ground: PINK, when: '30 April to 2 May 1993', maker: 'Laurie Artiss Ltd., Regina',
  blurb: 'A clarinet player in a straw boater, black on hot pink.',
  about: ['For the first weekend of May in 1993, Chilliwack belonged to Dixieland jazz. This square button was made for the three days of the festival.', 'A clarinet player in a straw hat, bow tie and striped blazer leans into a tune. The staff of notes that pours out of the clarinet becomes the frame around the whole picture.'],
  details: [
    { part: 'Player', label: 'The clarinet player', words: 'One leg crossed over the other and moustache flying, he plays right out to the edge of the frame.' },
    { part: 'Jazz ’93', label: 'Jazz ’93', words: 'Leaning letters with a fine line down each heavy stroke, in the style of the 1920s.' },
    { part: 'Chilliwack', label: 'Chilliwack, Canada', words: 'Dixieland runs down one side and Canada down the other, with the city’s name along the foot.' },
    { part: 'Dates', label: 'April 30 to May 2', words: 'The three days of the festival stand below the frame.' }
  ],
  links: [{ label: 'Chilliwack identity', to: { view: 'gallery', logos: 'collected-municipality-chilliwack' } }, { label: 'Tourism Chilliwack identity', to: { view: 'gallery', logos: 'collected-tourism-chilliwack' } }],
  backSeen: true, backStory: 'The pink film folds over a black card with mitred corners. The maker’s name runs along the fold: Laurie Artiss Ltd., Regina, Sask.',
  cut: 'M3 0H297Q300 0 300 3V297Q300 300 297 300H3Q0 300 0 297V3Q0 0 3 0Z',
  draw(k) {
    const t = (name) => k.p(k.traced(this.id, name), INK)
    const column = (words, x, y, step, h, w, ink) => [...words].map((a, i) => k.text(a, { x, y: y + step * i, h, w: a === 'I' ? undefined : w, fill: INK, stroke: INK, ...ink }))
    return [
      k.layer('Ground', k.p(this.cut, PINK)),
      k.layer('Player', k.l('M240 17.5H254Q261 17.5 261.5 25L265 247Q265 255 256 255.5L90 260.5', INK, 1.4), t('ink')),
      k.layer('Jazz ’93', t('jazz')),
      k.layer('Chilliwack', t('chilliwack'), column('DIXIELAND', 74.5, 60, 21.8, 15, 16.5, { font: 'arimo-700', strokeWidth: 0.4 }), column('CANADA', 250.5, 102, 27.1, 19, 10.5, { font: 'arimo-700', strokeWidth: 1 })),
      k.layer('Dates', ...[['APRIL', 80, 72, 281], ['30', 140, 28, 279], ['-', 168, 8, 279], ['MAY', 209, 57, 278], ['2', 255, 13, 277]].map(([words, x, w, y]) => k.text(words, { x, y, h: 15, w, font: 'jost-700', fill: INK, stroke: INK, strokeWidth: 1.1 })))
    ]
  }
}
