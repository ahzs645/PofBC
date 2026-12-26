const GREEN = '#2f5f40'
const BLUE = '#2a38a8'
const ID = 'vancouver-1986-centennial-100'

// The city's centennial mark: a 100 whose two noughts run together, 300 wide and 155 high.
export const HUNDRED = 'M11 0H57.5Q60 14 65 23.3A77.5 77.5 0 0 1 171.2 19.6A77.5 77.5 0 1 1 171.2 135.4A77.5 77.5 0 0 1 65 131.7V155H17V38H0Z'
export const WATER = 'M22.500 118H283.800A73.500 73.500 0 0 1 171.200 130.100A73.500 73.500 0 0 1 66 127.900L63.500 122L59 127V150H22.500Z'

export default {
  id: ID,
  title: 'Vancouver’s centennial 100', place: 'Vancouver', topic: 'expo-pne',
  listings: ['398162170826'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 155], mm: 25, sizeFrom: 'usual', ground: '#d6aa51', maker: 'Kelbert Trophies Ltd., Vancouver',
  blurb: 'Mountains, towers and harbour, all fitted inside the number 100.',
  about: [
    'Vancouver marked its hundredth birthday in 1986 with a 100 that holds the whole city. The North Shore mountains stand in green, the skyline is bare gold and the harbour fills the bottom in blue.',
    'The pin needs no words. The number is the outline, and the snow on the peaks is simply the metal left showing.'
  ],
  details: [
    { part: 'Mountains', label: 'The North Shore', words: 'Gold gullies cut down into the green forest from the snow line.' },
    { part: 'Harbour', label: 'The harbour', words: 'Blue water lies level across all three numerals and follows their curves along the bottom.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: { pattern: 'stippled', fitting: 'bar-pin', text: [{ lines: ['KELBERT', 'TROPHIES LTD.', 'VANCOUVER'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: HUNDRED,
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Mountains', k.p(k.traced(ID, 'forest'), GREEN)),
      k.layer('Harbour', k.p(WATER, BLUE)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
