const SYMBOL = 'public/identity-collected/expo-86-corporation/expo86-wordmark.svg'
const ID = 'expo-86-xerox'

export default {
  id: ID,
  title: 'Xerox at Expo 86', place: 'Vancouver', topic: 'expo-pne',
  listings: ['325309699145'],
  kind: 'enamel', enamel: 'soft', metal: 'gold', size: [300, 256], mm: 14, sizeFrom: 'ruler', ground: '#7d5721', when: '1986',
  // The letters' own ends, then the outside of the symbol's stroke and rings.
  cut: 'M0 7Q1 0 8 0L18 1L30.500 21L43 1L62 0H238L257 1L269.500 21L282 1L292 0Q299 0 300 7L282 40L300 73Q299 80 292 80L282 79L269.500 59L257 79L238 80H221V106L187.500 149A54.600 54.600 0 1 1 142.400 247A54.600 54.600 0 0 1 67.600 170A54.600 54.600 0 0 1 96 86.500L94 80H62L43 79L30.500 59L18 79L8 80Q1 80 0 73L19 40Z',
  // Between the letters' strokes and inside the symbol's rings there is no metal at all.
  openings: [
    'M134 17H147Q154 17 154 24Q154 32 147 32H134Z',
    'M191 40A16 23.5 0 1 1 223 40A16 23.5 0 1 1 191 40Z',
    'M83.3 154.5A33.6 33.6 0 1 1 143 154.5A54.6 54.6 0 0 0 83.3 154.5Z',
    'M83.3 185A33.7 33.7 0 0 0 128.3 230.5A54.6 54.6 0 0 1 119.8 193.3A54.6 54.6 0 0 1 83.3 185Z',
    'M159 170.5A33.7 33.7 0 1 1 159 230.5A54.6 54.6 0 0 0 159 170.5Z'
  ],
  blurb: 'A tiny gold pin that hangs the Expo 86 rings from a company name.',
  about: [
    'There is no colour here at all. The Xerox name and the linked rings of the Expo 86 symbol are joined into one small piece of gold metal.',
    'The long stroke of the 6 reaches up to touch the lettering, which holds the two halves together.'
  ],
  details: [
    { part: 'Symbol', label: 'The Expo 86 symbol', words: 'Three rings and one stroke make both numbers. The upper and lower rings are the 8, and the stroke turns the third ring into a 6.' },
    { part: 'Xerox', label: 'Xerox', words: 'Five bold capitals stretch wider than the rings below them.' }
  ],
  uses: [SYMBOL],
  links: [{ label: 'Expo 86', to: { view: 'events', event: 'expo-86' } }],
  backing: { pattern: 'ribbed', fitting: 'bare-post' }, backSeen: true,
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, k.struck)),
      k.layer('Symbol', k.reuse(SYMBOL, { x: 58.500, y: 85, w: 170, h: 170, all: k.metal })),
      k.layer('Xerox', k.l('M10 9L51 71M51 9L10 71M72 9V71M72 9H105M72 40H101M72 71H105M126 71V9H146Q162 9 162 24Q162 40 146 40H126M146 40L166 71M249 9L290 71M290 9L249 71', k.metal, 15), k.e(207, 40, 24, 31, 'none', k.metal, 15))
    ]
  }
}
