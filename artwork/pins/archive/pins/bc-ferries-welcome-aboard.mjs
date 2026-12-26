const WHITE = '#efeeea'
const GREEN = '#127a41'
const INK = '#1b1a19'
const FLOWER = 'artwork/bc-ferries/legacy-geometric-dogwood.svg'
const NAME = 'artwork/bc-ferries/legacy-wordmark-reconstruction.svg'

// The greeting is drawn as one even line, in letters 10 high: how wide each is, and its path.
const LETTERS = {
  W: [11, 'M0 0L2.600 10L5.500 2.500L8.400 10L11 0'],
  E: [7.4, 'M7.400 0H4Q0 0 0 5Q0 10 4 10H7.400M0.200 5H6.600'],
  L: [6.4, 'M0 0V7Q0 10 3 10H6.400'],
  C: [8.4, 'M8.400 0H5.500Q0 0 0 5Q0 10 5.500 10H8.400'],
  O: [10, 'M5 0Q10 0 10 5Q10 10 5 10Q0 10 0 5Q0 0 5 0Z'],
  M: [9.6, 'M0 10V0.200L4.800 8L9.600 0.200V10'],
  A: [9, 'M0 10L4.500 0L9 10M1.700 6.600H7.300'],
  B: [7.8, 'M0 0V10H5Q7.800 10 7.800 7.300Q7.800 4.800 5 4.800H0M5 4.800Q7.200 4.600 7.200 2.400Q7.200 0 4.500 0H0'],
  R: [7.6, 'M0 10V0H4.700Q7.600 0 7.600 2.900Q7.600 5.800 4.700 5.800H0M4.300 5.800L7.600 10'],
  D: [8.8, 'M0 0V10H4Q8.800 10 8.800 5Q8.800 0 4 0Z']
}

export default {
  id: 'bc-ferries-welcome-aboard',
  title: 'Welcome Aboard',
  place: 'British Columbia',
  topic: 'transit',
  listings: ['278308776836'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: WHITE,
  blurb: 'A greeting from the crew, with the dogwood flag flying.',
  about: ['“Welcome Aboard” curls round this white button in the ferry fleet’s green, with its dogwood flag waving in the middle.', 'The five squared petals and the rounded black letters are the mark BC Ferries wore for years on its ships and terminals.'],
  details: [
    { part: 'Greeting', label: 'Welcome Aboard', words: 'Thin, rounded green letters, with the first word over the flag and the second under it.' },
    { part: 'Flag', label: 'The dogwood flag', words: 'The house flag of the fleet: a white dogwood of five straight sided petals on green.' },
    { part: 'Name', label: 'BC Ferries', words: 'The name is in its own rounded lettering, where the E has a curved back.' }
  ],
  uses: [FLOWER, NAME],
  draw(k) {
    const place = (words, spots, under) => k.repeat(words.length, (i) => {
      const [wide, d] = LETTERS[words[i]]
      const a = spots[i] * Math.PI / 180
      return k.p(k.shift(k.shift(d, { x: -wide / 2, y: -5 }), { x: 150 + 129 * Math.sin(a), y: 150 - 129 * Math.cos(a), scale: 2.850, turn: under ? spots[i] - 180 : spots[i] }), 'none', GREEN, 5.400)
        .replace('/>', ' stroke-linecap="butt" stroke-linejoin="miter"/>')
    })
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), WHITE)),
      k.layer('Greeting',
        place('WELCOME', [-61.500, -39, -21.800, -7, 9, 30, 50.500]),
        place('ABOARD', [227.500, 208.500, 190, 170.500, 151.500, 132], true)),
      k.layer('Flag', k.p('M64 104C92 90 118 92 142 94C168 96 190 95 211 87L217 171C194 182 170 182 142 178C118 174 92 178 69 188Z', GREEN),
        k.reuse(FLOWER, { x: 103, y: 102, w: 68, h: 67, colours: { '#ffffff': WHITE, '#f8c400': GREEN } }), k.c(138, 138.500, 4, GREEN)),
      k.layer('Name', k.rot(-3, 152, 209, k.reuse(NAME, { x: 76, y: 200, w: 151, h: 18.500, all: INK })))
    ]
  }
}
