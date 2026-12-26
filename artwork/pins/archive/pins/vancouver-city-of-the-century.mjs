const ID = 'vancouver-city-of-the-century'
const GREEN = '#3b6b38'
const BLUE = '#142c84'
const BLACK = '#131110'

export default {
  id: ID,
  title: 'Vancouver, City of the Century', place: 'Vancouver', topic: 'towns',
  listings: ['227296624281'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 156], mm: 30, sizeFrom: 'usual', ground: BLUE, maker: 'Kelbert Trophies, Vancouver',
  blurb: 'The North Shore mountains and the skyline inside a gold number 100.',
  about: [
    'Vancouver turned 100 in 1986 and called itself the “City of the Century”. This pin puts the whole city inside the number.',
    'Green mountains and a gold skyline fill the top half of the 100, with the round lookout of Harbour Centre standing up on the right. The slogan runs through the blue water below. It was sold by Kelbert Trophies of Vancouver.'
  ],
  details: [
    { part: 'Mountains', label: 'Mountains and skyline', words: 'The towers are left in bare gold against dark green slopes streaked with gold.' },
    { part: 'Vancouver', label: 'Vancouver', words: 'Broad black capitals sit on the gold waterfront.' },
    { part: 'Slogan', label: 'City of the Century', words: 'Gold letters cross a deep blue harbour that fills the bottom of all three figures.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin', text: [{ lines: ['KELBERT TROPHIES', 'VANCOUVER, B.C.'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M16.500 1.500H73L76.800 12.400A78 78 0 0 1 171 19A78 78 0 1 1 171 137A78 78 0 0 1 63.500 132.800V154.500H8.500L15.500 52H0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Mountains', k.p(k.traced(ID, 'green'), GREEN)),
      k.layer('Vancouver', k.p(k.traced(ID, 'vancouver'), BLACK)),
      k.layer('Water', k.p('M0 106H300V160H0Z', BLUE)),
      k.layer('Slogan', [['CITY', 42, 45], ['OF', 89, 22], ['THE', 138, 38], ['CENTURY', 223.500, 105]].map(([word, x, w]) => k.text(word, { x, y: 128.500, h: 14.500, w, track: 0.2, font: 'jost-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.9 }))),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
