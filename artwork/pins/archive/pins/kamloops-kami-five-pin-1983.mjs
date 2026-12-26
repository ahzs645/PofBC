const CREAM = '#f3ecdf'
const BLUE = '#20309a'
const ID = 'kamloops-kami-five-pin-1983'

export default {
  id: ID,
  title: 'Kami at the 1983 five pin championship',
  place: 'Kamloops', topic: 'games',
  listings: ['296872246691'],
  kind: 'round', size: [300, 300], mm: 48, sizeFrom: 'ruler', ground: CREAM, when: '1983', maker: 'Commercial Novelties, Kamloops',
  blurb: 'Kamloops’s cowboy trout turns out for a bowling championship.',
  about: [
    'Five pin bowling is Canada’s own version of the game, with a small ball and only five pins. In 1983 the B.C. Interior championship was rolled in Kamloops.',
    'Kami, the city’s trout, hosts it in his ten gallon hat and gun belt, drawn entirely in blue line. The row of dots growing toward the city’s name could be balls coming down the lane.'
  ],
  details: [
    { part: 'Kami', label: 'Kami', words: 'He has a huge grin, one big round eye and his name in quotation marks beside his tail.' },
    { part: 'Championship', label: 'The championship', words: 'Tall, narrow capitals fill the arch from side to side.' },
    { part: 'Year', label: '1983', words: 'The year is split in two, with Kami standing between the halves.' },
    { part: 'Kamloops', label: 'Kamloops and the dots', words: 'Three small dots and one large one lead in to the city’s name from each side.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  edgeText: { text: 'COMMERCIAL NOVELTIES (604) 374-0443 KAMLOOPS', at: 180, cap: 1.05 }, backSeen: true,
  draw(k) {
    const face = { cx: 150, cy: 150, font: 'league-gothic-400', fill: BLUE, stroke: BLUE, strokeWidth: 0.9 }
    const spot = (deg, r, size) => k.c(150 + r * Math.sin(deg * Math.PI / 180), 150 - r * Math.cos(deg * Math.PI / 180), size, BLUE)
    const year = { y: 153, h: 27, font: 'libre-baskerville-700', fill: BLUE, stroke: BLUE, strokeWidth: 0.6 }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), CREAM)),
      k.layer('Championship', [['B.C. INTERIOR', -56.5, 73], ['5', -14, 5], ['PIN', 0.5, 17], ['CHAMPIONSHIP', 54.5, 81]].map(([words, at, span]) => k.arcText(words, { ...face, r: 111.5, at, h: 24, span })).join('')),
      k.layer('Year', k.text('19', { ...year, x: 80, w: 40 }), k.text('83', { ...year, x: 225, w: 43 })),
      k.layer('Kami', k.p(k.traced(ID, 'kami'), BLUE)),
      k.layer('Kamloops', k.arcText('KAMLOOPS', { ...face, r: 131.500, inside: true, at: 176.5, h: 28, span: 63 }),
        [115.500, 122.700, 129.500].map((a, i) => spot(-a, 122.500, [2.9, 3.3, 3.8][i]) + spot(a - 7, 122.500, [2.9, 3.3, 3.8][i])).join(''), spot(-141, 120, 9.6), spot(135.500, 120, 9.6))
    ]
  }
}
