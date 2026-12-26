const GAMES = 'public/identity-collected/northern-bc-travel-guides/canada-winter-games-pg-full-colour-2013.svg'
const [WHITE, RED, MINT, NET] = ['#f6f3ea', '#e0311f', '#d3e2d8', '#8e918a']
const [BLACK, TOP, GREY, STICK] = ['#1d1b1b', '#3d3836', '#746d69', '#d6a25a']

/** Canfor's name in its white oval, the O a ring with a tree standing through it. */
export const canfor = (k, x, y, w) => k.move(x, y, [
  k.e(0, 0, 25, 9.5, '#fbfaf6'), k.text('CANF', { x: -19.5, y: 3.6, h: 7.2, w: 24, align: 'left', font: 'michroma-400', fill: BLACK, stroke: BLACK, strokeWidth: 0.3 }),
  k.c(9.4, 0, 3.7, 'none', BLACK, 1.2), k.l('M9.4 -6.500V6.500', BLACK, 1), k.text('R', { x: 14.2, y: 3.6, h: 7.2, w: 6, align: 'left', font: 'michroma-400', fill: BLACK, stroke: BLACK, strokeWidth: 0.3 })
].join(''), w / 50)
/** The Games lock-up as the three Canfor cards carry it. */
export const lockup = (k, x, y, w) => k.reuse(GAMES, { x, y, w })
/** The Games' leaf in its ring, cut out of the lock-up. `x` is its left tip, `y` its top tip and `s` its size (200 wide at 1). */
export const gamesLeaf = (k, { x, y, s, red = '#a9151f', edge, ring = 'none', disc = 'none' }) => k.reuse(GAMES, {
  x, y: y - 5 * s, w: 210 * s, h: 235 * s, crop: [12.996, 58.48, 46.2, 51.7], drop: ['#231f20'], colours: { '#c32032': red, '#ffcf36': edge ?? k.metal, '#c3962d': ring, '#ffffff': disc }
})
/** The Games' snow star, by its middle and its width, in one colour. */
export const gamesStar = (k, { x, y, w, ink }) => k.reuse(GAMES, { x: x - w / 2, y: y - w * 0.445, w, h: w * 0.89, crop: [122.3, 62.7, 44.5, 40.2], all: ink })
export const gamesLink = { label: 'Prince George 2015 Canada Winter Games identity', to: { view: 'gallery', logos: 'collected-canada-winter-games-2015' } }
export const canforLinks = [
  { label: 'Prince George 2015 Canada Winter Games identity', to: { view: 'gallery', logos: 'collected-canada-winter-games-2015' } },
  { label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }
]

export default {
  id: 'canada-games-2015-canfor-goalie',
  title: 'Canfor goalie, 2015 Canada Winter Games',
  place: 'Prince George',
  topic: 'games',
  listings: ['114670995530'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [278, 300], mm: 32, sizeFrom: 'ruler', ground: WHITE, when: '2015',
  blurb: 'A small goalie peers out past an enormous puck.',
  about: ['Canfor, the forest company, was a community partner of the 2015 Canada Winter Games in Prince George, and gave out a set of cartoon pins about winter sport.', 'This one is hockey. The puck is flying straight off the side of the card, and the goalie’s helmet sticks up over the net.'],
  details: [
    { part: 'Goalie', label: 'The goalie', words: 'All helmet and leg pads, with flame-shaped tufts painted on the mask and Canfor across the sweater.' },
    { part: 'Puck', label: 'The puck', words: 'It is drawn as big as the player because it is so close to you, and it breaks out through the edge of the pin.' },
    { part: 'Games', label: 'The Games mark', words: 'A maple leaf caught in a gold ring, and a snow star in the blues and greens of the Prince George games.' }
  ],
  uses: [GAMES],
  links: canforLinks,
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch', text: [{ lines: ['CANFOR'], x: 0, y: -0.26, style: 'printed' }] }, backSeen: true,
  cut: 'M74 44H116Q118 29 135 15Q158 0 183 0Q212 0 234 18Q246 30 246 44H274Q278 44 278 48V296Q278 300 274 300H74Q70 300 70 296V185Q40 173 17 160L2 146Q-1 141 1 134L17 100Q21 95 40 95L66 98Q70 98 70 94V48Q70 44 74 44Z',
  draw(k) {
    const both = (d) => d + k.shift(d, { sx: -1, sy: 1, about: [181, 0] })
    const eye = (x) => k.c(x, 55, 5.5, '#6b6968') + k.c(x - 2, 52.8, 2.800, '#fff')
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Net', k.p('M70 44H278V194L272 184H76L70 194Z', RED), k.p(k.rect(196, 127, 7, 76, 50), MINT),
        k.l('M77 58L122 102M77 85L112 51M246 55L271 84M230 108L271 62M233 156L271 121M248 118L271 140M232 154L254 176', NET, 5)),
      k.layer('Goalie',
        k.p('M131 109Q181 119 230 109L232 128L213 126L216 150L198 158L200 176H187L181 166L175 176H160L158 150L143 140L148 124L131 122Z', RED),
        k.p('M100 108Q101 102 110 101L124 103Q133 106 133 114V127L118 124Z' + k.rect(32, 32, 10, 226, 106), TOP),
        k.p('M100 75Q103 71 107 75L121 112L131 118L130 127L116 118ZM138 193L145 166L153 180L148 193ZM190 178L197 177V190H190Z', STICK),
        k.p('M148 140L164 142Q168 144 167 148L158 178H140ZM195 148L220 138Q226 138 227 142L237 178Q237 184 230 187L212 194Q206 196 205 190L194 150Z', GREY),
        k.l('M154 146L146 172M162 148L154 174M201 154L210 184M211 150L219 181M220 146L228 177', BLACK, 2.400),
        k.p('M204 187L236 176L237 184Q236 188 226 191L210 195.500Q205 196 204 187ZM148 177Q149 173 154 173L190 176Q195 177 194 182L193 190Q160 195 150 193.500Q146 192 146 188Z', BLACK),
        canfor(k, 182, 129, 49)),
      k.layer('Helmet',
        k.p('M116 44Q118 29 135 15Q158 0 183 0Q212 0 234 18Q246 30 246 46Q245 80 237 96Q229 109 209 113Q182 117 151 112.500Q132 109 126 96Q116 74 116 44Z', WHITE),
        k.p('M121 31Q130 17 146 8Q164 0 178 0L173 14L160 14L159 26L140 13L145 26L134 25L136 38ZM194 0Q216 1 231 14Q241 22 244 31L228 38.500L229 27L219 26L222 13L203 25L206 10L196 8Z', RED),
        k.p(both('M116.500 52L127 59L123 64L130 71L125 72L136 73.500L131 78L138 82L129 84V90L123.500 87Q118 70 116.500 52Z'), RED),
        k.p('M135 53Q138 42 160 41Q182 39.500 206 41Q228 43 229 54Q228 67 208 69Q184 72 158 69Q137 65 135 53Z', '#f5d9bb'), eye(159), eye(205),
        k.p(both('M170 83L179 77.500V88.500ZM172 95.500L179 91V100ZM174.500 106L179 103V109Z'), NET)),
      k.layer('Puck', k.p('M17 100L1 134Q-1 141 2 146L13 162Q45 180 82 190L112 194.500Q127 197 134 191Q141 184 148 146L60 120Z', BLACK, BLACK, 2),
        k.p('M17 100Q21 95 40 95L66 98Q104 103 130 120Q149 133 148 146Q144 157 126 154Q70 150 40 132Q15 117 17 100Z', TOP)),
      k.layer('Games', lockup(k, 91, 214, 168))
    ]
  }
}
