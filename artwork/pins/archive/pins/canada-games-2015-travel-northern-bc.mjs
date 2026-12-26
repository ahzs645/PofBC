import { gamesLeaf, gamesLink } from './canada-games-2015-canfor-goalie.mjs'
const [WHITE, BLUE, BLACK, RED] = ['#f4f5f7', '#1c3f63', '#17181c', '#b3161c']

export default {
  id: 'canada-games-2015-travel-northern-bc',
  title: 'Travel Northern British Columbia, 2015 Canada Winter Games',
  place: 'Prince George',
  topic: 'games',
  listings: ['404233130432'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 279], mm: 27, sizeFrom: 'usual', ground: BLACK, when: '2015',
  blurb: 'A trail sign tips over the top edge, and the Games leaf blows across the corner.',
  about: ['The north’s tourism brand took its turn at pin trading during the 2015 Canada Winter Games in Prince George.', 'Nothing on it sits quite straight. The blue tile leans like a signpost, the conifer is a few quick strokes, and the lettering looks scratched in with a stick.'],
  details: [
    { part: 'Tile', label: 'The conifer tile', words: 'A tall trunk with branches on one side only, on a blue square tilted well off level.' },
    { part: 'Travel', label: 'Travel', words: 'Brush-stroke capitals, with the bar of the T thrown far out to the left.' },
    { part: 'Leaf', label: 'The Games leaf', words: 'It breaks out of the corner and its stem trails down over the black.' }
  ],
  uses: ['public/identity-collected/northern-bc-travel-guides/canada-winter-games-pg-full-colour-2013.svg'],
  links: [{ label: 'Northern BC Tourism identity', to: { view: 'gallery', logos: 'collected-northern-bc-tourism' } }, gamesLink],
  cut: 'M4 134H44L27 58Q23 34 46 27L142 2Q167 -4 173 19L193 104Q197 124 190 134H238L250 114Q258 104 266 114L278 134H296Q300 134 300 138V265Q300 279 286 279H14Q0 279 0 265V138Q0 134 4 134Z',
  draw(k) {
    const m = k.metal
    const tile = (inset, fill, w) => k.rot(-13.5, 110, 83, k.p(k.rect(147 - 2 * inset, 137 - 2 * inset, 24 - inset * 0.6, 38.5 + inset, 14.5 + inset), fill, m, w))
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Card', k.p('M0 134H300V161H0Z', WHITE, m, 3), k.p('M0 161H300V188H0Z', BLUE, m, 3), k.text('PRINCE GEORGE 2015', { x: 111, y: 182, h: 15, w: 205, font: 'libre-franklin-500', fill: m })),
      k.layer('Tile', tile(1, BLUE, 5), tile(13, BLUE, 3), k.l('M73 41L96 140', m, 4.500), k.p('M80 46Q88 54 105 60Q96 64 91 66Q92 76 110 79L126 83Q110 90 98 88Q112 104 138 109L160 106L159 110L140 114Q114 116 106 130L102 127Q108 114 128 111Q104 104 94 88Q96 84 108 84Q86 80 88 64Q90 60 94 60Q84 56 80 46Z', m, m, 1)),
      k.layer('Travel', k.l('M39 205.500L116 197M76 206L69 243M85 210L82 243M83 212Q116 205 115 214Q108 223 86 227L119 248M118 241L136 209L149 243M115 228L148 226M152 213L167 242L188 203M206 213Q190 214 187 224Q186 238 196 242L211 239M187 227H207M228 206L220 241L255 240', m, 4.500), k.c(40, 205.5, 4, m),
        k.text('NORTHERN BRITISH COLUMBIA', { x: 148, y: 267, h: 14, w: 270, font: 'patrick-hand-400', fill: m, stroke: m, strokeWidth: 0.8 })),
      k.layer('Leaf', k.c(262, 163, 33, WHITE, m, 4), gamesLeaf(k, { x: 214, y: 112, s: 0.412, red: RED })),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}
