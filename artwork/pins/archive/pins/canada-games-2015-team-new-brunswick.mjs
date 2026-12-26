import { gamesLink } from './canada-games-2015-canfor-goalie.mjs'
const [RED, BLACK] = ['#9b1822', '#15161a']

export default {
  id: 'canada-games-2015-team-new-brunswick',
  title: 'Team New Brunswick, 2015 Canada Winter Games',
  place: 'Prince George',
  topic: 'games',
  listings: ['404126089875'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 265], mm: 28, sizeFrom: 'usual', ground: '#5b6167', when: '2015',
  blurb: 'A red maple leaf with a curling wave running through it.',
  about: ['New Brunswick sent its athletes across the whole country to Prince George for the 2015 Canada Winter Games.', 'Their pin is mostly polished silver, with one large leaf in deep red. Thin raised lines sweep through it like wind over water.'],
  details: [
    { part: 'Leaf', label: 'The leaf', words: 'The silver lines cut it into pieces, and one long tail curls away from its foot.' },
    { part: 'Team', label: 'Team Équipe NB', words: 'New Brunswick is Canada’s officially bilingual province, so both words get the same size.' },
    { part: 'Ring', label: 'Jeux du Canada Games', words: 'The name of the event reads in French and English by sharing one word.' }
  ],
  links: [gamesLink],
  cut: 'M31.700 196A140 140 0 1 1 223 265H5Q0 265 1 259L14 200Q15 196 20 196Z',
  draw(k) {
    const m = k.metal
    return [
      k.layer('Ground', k.p(this.cut, k.struck)),
      k.layer('Leaf',
        k.p('M161 43Q168 66 178 75Q190 72 202 63Q194 86 190 104L190 114Q202 106 210 91Q212 104 220 110Q234 108 248 101Q240 118 238 134Q250 140 259 144Q222 160 205 180Q208 190 213 195Q200 190 190 193Q160 196 140 193Q125 194 118 190Q96 196 69 206Q82 188 102 168Q84 154 62 152Q74 148 78 139Q76 122 66 110Q84 112 98 111Q104 102 107 91Q114 108 126 118Q124 86 110 65Q128 74 140 75Q154 62 161 43Z', RED, m, 3.500),
        k.l('M136 88Q147 100 141 122Q135 138 117 155M136 88Q172 86 189 104M190 112L186 132Q191 142 186 150Q178 134 162 134Q136 138 102 168M69 206Q116 170 150 160Q168 154 181 157Q176 172 152 191M118 190Q118 180 133 180Q143 182 146 192M166 183Q180 175 190 178Q190 186 182 191', m, 3)),
      k.layer('Ring', k.arcText('JEUX DU CANADA GAMES 2015', { cx: 160, cy: 139, r: 105, h: 21, at: 11, span: 222, font: 'libre-franklin-500', fill: m, stroke: m, strokeWidth: 0.6 })),
      k.layer('Team', k.text('TEAM', { x: 80, y: 228, h: 21, w: 86, font: 'poppins-700', fill: m }), k.text('ÉQUIPE', { x: 69, y: 256, h: 21, w: 112, font: 'poppins-700', fill: m }),
        k.text('NB', { x: 171, y: 256, h: 55, w: 88, font: 'libre-franklin-800', fill: BLACK, stroke: m, strokeWidth: 6 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}
