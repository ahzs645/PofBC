import { gamesLeaf, gamesLink } from './canada-games-2015-canfor-goalie.mjs'
const ID = 'canada-games-2015-team-bc'
const [WHITE, NAVY, GREEN, GOLD, INK] = ['#f4f5f7', '#1a2769', '#1c7a2c', '#b59a22', '#1b1c22']

export default {
  id: ID,
  title: 'Team BC, 2015 Canada Winter Games',
  place: 'Prince George',
  topic: 'games',
  listings: ['401828074391'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 209], mm: 32, sizeFrom: 'usual', ground: WHITE, when: '2015',
  blurb: 'The home province’s pin: spruces, snowy peaks and a leaf for the sun.',
  about: ['British Columbia’s own team wore this pin when Prince George was host to the Canada Winter Games in 2015.', 'The whole pin ripples like a flag in the wind. The mountains are only a few black brush strokes on white, and the red leaf of the Games comes up from behind them.'],
  details: [
    { part: 'Spruces', label: 'The spruces', words: 'Two dark evergreens fill the left side, and their branches reach right out to the edge.' },
    { part: 'Leaf', label: 'The Games leaf', words: 'It rises behind the peaks inside a gold ring, where you would expect the sun.' },
    { part: 'River', label: 'The blue wave', words: 'Two ribbons of navy with a thread of gold run along the bottom, and Team BC is written on them.' }
  ],
  uses: ['public/identity-collected/northern-bc-travel-guides/canada-winter-games-pg-full-colour-2013.svg'],
  links: [gamesLink],
  cut: 'M14 32Q22 10 48 2Q66 -3 82 5Q100 12 160 8Q220 3 248 14Q266 22 268 44Q270 92 283 130Q293 152 299 168L300 202Q298 209 290 206Q262 195 232 195Q196 196 156 205Q120 211 90 208Q50 203 26 172Q4 140 1 100Q-3 62 14 32Z',
  draw(k) {
    const m = k.metal
    const navy = (words, at) => k.text(words, { font: 'saira-800', fill: NAVY, stroke: m, strokeWidth: 2.400, ...at })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Leaf', k.p(k.ellipse(222, 73, 40), 'none', m, 10), k.p(k.ellipse(222, 73, 40), 'none', GOLD, 6), gamesLeaf(k, { x: 162, y: 20, s: 0.5 }), k.p('M172 107L184 94L198 107L230 88L266 124L252 150L176 146Z', WHITE)),
      k.layer('Mountains', k.p(k.traced(ID, 'peaks'), INK)),
      k.layer('Spruces', k.p(k.traced(ID, 'trees'), GREEN, m, 3), k.p(k.traced(ID, 'trees'), GREEN)),
      k.layer('River', k.p('M56 153Q100 167 150 160Q190 154 214 155.500Q170 168 110 168Q80 167 56 153Z', GOLD, m, 2),
        k.p('M-4 132L14 140Q46 158 86 165Q120 170 160 163Q220 150 264 160L304 172V214H-4Z', NAVY, m, 3), k.l('M12 146Q46 172 96 177.500Q142 180 186 169Q246 156 302 182', m, 3.200)),
      k.layer('Lettering', navy('PRINCE GEORGE', { x: 124, y: 36.5, h: 12.5, w: 132 }), navy('2015', { x: 122, y: 63, h: 19, w: 67 }), navy('CANADA WINTER', { x: 121, y: 82, h: 9.5, w: 106 }), navy('GAMES', { x: 121, y: 94.5, h: 9, w: 46 }),
        k.text('TEAM BC', { x: 229, y: 189, h: 12, w: 114, font: 'michroma-400', fill: m, stroke: m, strokeWidth: 1 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
