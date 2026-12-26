import { gamesLeaf, gamesLink } from './canada-games-2015-canfor-goalie.mjs'
const [WHITE, RED, BLUE, YELLOW, GREEN] = ['#f4f5f7', '#a3182a', '#173f7c', '#f2cf1f', '#3f7f2a']

export default {
  id: 'canada-games-2015-treasure-cove',
  title: 'Treasure Cove casino chip, 2015 Canada Winter Games',
  place: 'Prince George',
  topic: 'games',
  listings: ['401814381386'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 300], mm: 30, sizeFrom: 'usual', ground: RED, when: '2015',
  blurb: 'A pin that would pass for a poker chip.',
  about: ['Treasure Cove is Prince George’s casino and bingo hall, and it was a community partner of the 2015 Canada Winter Games.', 'What else could its pin be? Red blocks go round the edge just as they do on a chip, and the Games leaf takes the place of one of them at the bottom.'],
  details: [
    { part: 'Chip', label: 'The chip', words: 'Red enamel blocks set in a band of bare dark metal.' },
    { part: 'Cove', label: 'The cove', words: 'A blue headland under a yellow sky, with a pair of tall green trees.' },
    { part: 'Ring', label: 'Community partner', words: 'The lettering goes nearly all the way round, from one side of the leaf to the other.' }
  ],
  uses: ['public/identity-collected/northern-bc-travel-guides/canada-winter-games-pg-full-colour-2013.svg'],
  links: [gamesLink, { label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const m = k.metal
    const block = (a) => k.rot(a, 150, 150, k.p('M135.500 34Q150 32 164.500 34L162 53.500Q150 52 138 53.500Z', RED, m, 2.800))
    return [
      k.layer('Ground', k.p(this.cut, RED)),
      k.layer('Chip', k.c(150, 150, 120, k.struck, m, 3.500), k.repeat(12, (i) => block(30 * i)), k.c(150, 150, 94, WHITE, m, 3.500)),
      k.layer('Ring', k.arcText('OFFICIAL COMMUNITY PARTNER CANADA WINTER GAMES 2015', { cx: 150, cy: 150, r: 125.5, h: 14.5, at: 0, span: 302, font: 'jost-500', fill: m, stroke: m, strokeWidth: 0.6 })),
      k.layer('Cove',
        k.p('M75 128H94Q98 118 97 110Q110 84 128 84L191 112V131H217Q223 134 221 142V158Q221 165 213 165H84Q79 164 81 152L75 146Q72 134 75 128Z', BLUE, m, 3),
        k.p('M96 112Q102 75 144 74Q184 76 191 116Q170 112 156 104Q140 91 126 91Q106 96 96 112Z', YELLOW, m, 3), k.e(160, 88, 5.5, 17, GREEN, m, 2.500), k.e(175, 93, 5, 15.500, GREEN, m, 2.500),
        k.l('M108 104Q100 132 134 135Q152 134 164 124Q174 119 186 127', m, 3),
        k.text('Treasure Cove', { x: 148, y: 159, h: 22, w: 134, font: 'rokkitt-800', fill: m }), k.text('Casino & Bingo', { x: 148, y: 194, h: 21, w: 150, font: 'tinos-700', fill: k.struck })),
      k.layer('Leaf', k.c(154, 264, 32, WHITE, m, 4), gamesLeaf(k, { x: 104, y: 212, s: 0.44, red: RED })),
      k.layer('Rim', k.p(this.cut, 'none', m, 8))
    ]
  }
}
