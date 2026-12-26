import { gamesLink, gamesStar } from './canada-games-2015-canfor-goalie.mjs'
const ID = 'canada-games-2015-team-ontario'
const [WHITE, BLACK, GREEN, RED, TRUNK] = ['#f4f5f7', '#17181c', '#1d6b2a', '#a11a20', '#6d4030']

export default {
  id: ID,
  title: 'Team Ontario says thank you, 2015 Canada Winter Games',
  place: 'Prince George',
  topic: 'games',
  listings: ['125833017311'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 257], mm: 30, sizeFrom: 'usual', ground: BLACK, when: '2015',
  blurb: 'A thank-you note to Prince George, with a big spruce on it.',
  about: ['Teams trade pins with everyone they meet at the Canada Games. Ontario’s pin for 2015 was made to say thank you to the people of Prince George.', 'A tall spruce for the host city stands on the left. A white trillium, Ontario’s flower, opens out from behind the province’s name.'],
  details: [
    { part: 'Spruce', label: 'The spruce', words: 'Seven tiers of green needles, with the trunk standing out below the edge of the pin.' },
    { part: 'Star', label: 'The Games star', words: 'The snow star of the 2015 Games, in black on white, with a maple leaf at its heart.' },
    { part: 'Thank you', label: 'Thank You', words: 'Silver handwriting that runs right off the side of the oval.' },
    { part: 'Ontario', label: 'Team Ontario Équipe', words: 'The province’s name in fat slanted red letters, and the word for team in both languages.' }
  ],
  uses: ['public/identity-collected/northern-bc-travel-guides/canada-winter-games-pg-full-colour-2013.svg'],
  links: [gamesLink],
  cut: 'M56 22Q100 0 148 0Q222 0 274 60Q288 55 294 70Q303 80 298 92L292 98Q298 122 294 150Q286 202 236 233Q184 257 130 256Q98 254 72 244L76 257H32L42 232Q22 234 4 226Q-2 218 4 206Q10 200 4 188Q-2 160 2 130Q6 116 18 100L24 74L26 60Q34 50 40 40Q48 30 56 22Z',
  draw(k) {
    const m = k.metal
    // One tier of the spruce: a crown and drooping points either side.
    const tier = (y, h, w, n) => {
      const [left, right] = [[], []]
      for (let i = 0; i <= n; i++) {
        const u = i / n
        const [out, low] = [w / 2 * (1 - 0.72 * u), y + h * (0.62 + 0.38 * Math.sqrt(u))]
        left.push([54 - out, low], [54 - out + w * 0.07, low - h * 0.2]); right.push([54 + out, low], [54 + out - w * 0.07, low - h * 0.2])
      }
      return k.polygon([54 - w * 0.2, y + 2], [54, y], [54 + w * 0.2, y + 2], ...right, ...left.reverse())
    }
    const tiers = [[24, 28, 26, 3], [55, 26, 50, 4], [79, 30, 66, 4], [108, 34, 76, 5], [140, 36, 90, 5], [172, 38, 98, 6], [203, 26, 104, 6]].map((v) => tier(...v))
    const script = (words, at) => [[BLACK, BLACK, 13], [m, m, 0.6]].map(([fill, stroke, strokeWidth]) => k.text(words, { font: 'kaushan-script-400', fill, stroke, strokeWidth, ...at }))
    const big = 'M145 164C158 164 161 172 158 186C154 205 141 219 124 220C107 220 100 212 103 197C107 177 124 164 145 164ZM142 171C134 172 129 183 125 197C122 208 122 213 126 213C132 213 137 203 141 190C145 177 146 171 142 171Z'
    const small = (fill, stroke, strokeWidth) => k.text('ntario', { x: 217, y: 204, h: 32, w: 118, font: 'playfair-display-700i', fill, stroke, strokeWidth, turn: -2 })
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Field', k.p('M70 68Q130 48 186 56Q256 66 285 116Q294 178 238 224Q180 252 112 246L66 234Q6 200 7 150Q8 112 30 92Z', WHITE, m, 2.500)),
      k.layer('Star', gamesStar(k, { x: 131, y: 115, w: 84, ink: BLACK }), k.l('M114 53L127 69.500H133L149 53M124 53L131 62L139 53', BLACK, 3.200)),
      k.layer('Trillium', k.p('M112 174Q114 160 134 160Q152 162 167 159Q162 170 148 174ZM70 156Q98 160 110 180L98 194Q82 178 70 156ZM106 222Q111 234 113.500 241Q118 232 120 222Z', WHITE, BLACK, 2.400)),
      k.layer('Spruce', k.p('M43 230H63L74 255H33Z', TRUNK, m, 3), k.p(tiers.join(''), BLACK, BLACK, 13), tiers.map((d) => k.p(d, '#12401c', m, 2.500)), k.p(k.traced(ID, 'tree'), GREEN)),
      k.layer('Prince George', k.pathText('PRINCE GEORGE', { along: 'M72 47Q178 14 262 70', h: 19, w: 198, font: 'libre-franklin-800', fill: WHITE })),
      k.layer('Thank you', script('Thank', { x: 236, y: 99, h: 28, w: 112, turn: -5 }), script('You', { x: 236, y: 130, h: 27, w: 72, turn: -5 })),
      k.layer('Ontario', k.p(big, BLACK, BLACK, 11), small(BLACK, BLACK, 11), k.p(big, RED, m, 2.500), small(RED, RED, 2),
        k.text('2015', { x: 242, y: 150, h: 12, w: 43, font: 'libre-franklin-500', fill: BLACK }), k.text('team', { x: 215, y: 171, h: 18, w: 62, font: 'libre-franklin-800i', fill: BLACK, turn: -2 }), k.text('équipe', { x: 195, y: 226, h: 18, w: 80, font: 'libre-franklin-800i', fill: BLACK, turn: -2 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
