const RED = '#cf3526'
const NAVY = '#14193c'
const YELLOW = '#fdca17'

const FLAG = [
  ['M177 36Q190 27 213.500 25L212.500 36Q195 37 177 44Z', RED],
  ['M177.500 48.500Q192 39 212.500 38L211.500 46.500Q195 48 177.500 56Z', NAVY],
  ['M177 61Q192 51 211 50L210 59Q195 60 176 71.500Z', NAVY],
  ['M216.500 27L219 23.500L224 22.500L228.500 20.500L231 17L236 17L239 14.500L243 15.500L246 13.500L249 16L252 16.500L254 20L255 29Q240 35 230 40.500Q222 44 216.500 44Z', YELLOW],
  ['M216 48Q222 48 232 43.500Q245 36.500 254 33.500L253 41.500Q240 46 230 52Q222 57 216 56.500Z', NAVY],
  ['M215.500 61.500Q224 61 232 57Q243 50 252 46.500V55Q240 60 228 68Q222 72 218 70.500Q215 68 215.500 61.500Z', NAVY],
  ['M260 28.500Q272 25 283 20V30Q272 35 260 38Z', RED],
  ['M258 42.500Q270 40 282 34.500V42.500Q270 47.500 258 49Z', NAVY],
  ['M257.500 53.500Q270 52 281 47V54Q270 59 257.500 60Z', NAVY]
]

export default {
  id: 'i-love-lotteries',
  title: 'I Love Lotteries',
  place: 'British Columbia',
  topic: 'public',
  listings: ['227107842153'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 190], mm: 25, sizeFrom: 'usual', ground: RED,
  blurb: 'A big red heart says the middle word of “I love lotteries”.',
  about: ['There is no word for love here, because the whole pin is one: a fat red heart with gold letters across it.', 'The lottery corporation’s flag, with its rising sun, waves from the top corner and bursts out through the edge.'],
  details: [
    { part: 'I', label: 'I love', words: 'The I stands alone on the heart, and the heart finishes the thought.' },
    { part: 'Lotteries', label: 'Lotteries', words: 'Gold capitals run from edge to edge. The red border swells to follow the round shapes of the O and the last S.' },
    { part: 'Flag', label: 'The flag', words: 'A yellow sun sits between red and navy waves, each colour fenced in by gold.' }
  ],
  links: [{ label: 'BCLC identity', to: { view: 'gallery', logos: 'bclc' } }],
  backing: {}, backSeen: false,
  cut: 'M3 81H32Q36.500 81 37.500 86Q40 82 43.500 80Q40 66 41.500 53Q46 26 73 14Q98 6 123 17Q144 27 153.500 43Q166 27 186 17Q203 10 219 12.500L224 9L230 9L233 5.500L238 6L242 2.500L246 0L250 4L255 5.500L257.500 10L263 11L266 14.500Q279 11 290 6Q294.500 5 294.500 10L293.500 57Q293 60.500 289 61.500L267 69Q260 71 260 78V84Q279 77 289 84Q297 91 294.500 104Q300 111 300 119Q299 135 284 136H210Q196 141 181 155Q165 171 156 187Q151 193 146 187Q134 170 119 157L99 136.500Q88 134 74 137Q58 140 42 135.500H3Q0 135.500 0 132.500V84Q0 81 3 81Z',
  draw(k) {
    const cut = this.cut
    const word = { font: 'libre-baskerville-700', fill: k.metal, stroke: k.metal, strokeWidth: 1.200 }
    return [
      k.layer('Ground', k.p(cut, RED)),
      k.layer('I', k.text('I', { ...word, x: 90, y: 70.500, h: 38.500, w: 22 })),
      k.layer('Lotteries', k.text('LOTTERIES', { ...word, x: 149, y: 125.500, h: 37, w: 279 })),
      k.layer('Flag', FLAG.map(([d]) => k.p(d, k.metal, k.metal, 5.500)), FLAG.map(([d, colour]) => k.p(d, colour))),
      k.layer('Rim', k.p(cut, 'none', k.metal, 9))
    ]
  }
}
