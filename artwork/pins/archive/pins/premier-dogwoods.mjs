const WHITE = '#e9ecf2'
const GREEN = '#1c4a35'
const MIDDLE = '#c4741b'

const LEAVES = ['M7 104Q16 88 48 78L48 92Q36 100 12 105Z', 'M20 118Q28 108 40 104L36 124Z', 'M149 44Q162 43 190 54Q178 66 172 74Q162 80 154 76Q148 60 149 44Z', 'M226 61Q250 62 268 84L274 98Q264 92 258 84Q244 72 226 72Z',
  'M264 107Q280 104 279 118Q276 130 262 134Q254 126 262 118Z', 'M112 163Q150 156 162 166Q166 176 168 180Q140 185 120 181Z']
const BRANCHES = ['M84 172Q100 158 112 162Q104 170 104 178Q92 176 84 172Z', 'M88 50Q115 42 140 40Q112 46 96 56Z', 'M160 36Q200 38 232 54L222 56Q196 44 160 40Z']
const TOP = 'M60 24Q104 2 152 2Q206 3 252 26L240 50Q196 30 150 29Q110 29 72 50Z'
const FOOT = 'M9 142L31 130Q82 188 150 189Q218 188 266 148L286 163Q238 219 150 219Q56 217 9 142Z'
const TAILS = ['M44 52L63 36L72 52Q60 56 54 63L50 57Z', 'M243 48L250 36L268 45L261 50L265 62Q250 56 243 48Z', 'M2 119L27 126L9 142Q10 130 2 119Z', 'M262 145L299 135Q293 150 286 163Q272 152 262 145Z']
const PETALS = ['M49 82Q53 64 70 57L84 56Q96 62 97 72L94 88Q84 92 79 99Q62 94 49 82Z', 'M104 62L113 55L136 53Q149 72 147 84Q141 97 120 104Q112 92 98 89Q97 74 104 62Z', 'M40 108Q42 98 52 97Q66 98 74 103Q74 112 79 117Q70 130 56 138L48 137Q37 124 37 118Z',
  'M74 129L84 123Q92 130 101 130L104 150Q93 161 79 168Q66 161 62 150Q64 136 74 129Z', 'M104 128Q114 120 119 112L140 104Q146 122 154 133Q147 149 138 157Q126 161 118 157Q104 142 104 128Z',
  'M177 78Q181 60 196 53Q217 56 225 72Q223 84 212 97Q200 92 186 98Q177 92 177 78Z', 'M145 100Q154 86 164 83Q176 88 182 103Q180 110 184 118Q170 131 156 131Q148 116 145 100Z', 'M155 144L185 126Q194 132 203 134L208 150Q208 164 206 171Q188 173 173 175Q161 160 155 150Z',
  'M210 133Q216 128 220 123L246 131Q253 140 251 148L241 163Q226 169 212 159Z', 'M230 75L241 75Q255 80 263 94L259 118Q244 125 232 119L218 104Q216 92 230 75Z']
const FIELD = 'M72 50Q110 29 150 29Q196 30 240 50Q276 74 283 108Q286 130 266 148Q218 188 150 189Q82 188 31 130Q20 122 24 104Q36 70 72 50Z'
/** Every shape that reaches the pin's edge. */
export const SHAPES = [...LEAVES.slice(0, 5), TOP, FOOT, ...TAILS, FIELD]

export default {
  id: 'premier-dogwoods',
  title: 'Premier of British Columbia, dogwoods',
  place: 'British Columbia',
  topic: 'public',
  listings: ['296872239716'],
  kind: 'enamel', enamel: 'hard', metal: 'brass',
  size: [306.8, 226.8], mm: 20, sizeFrom: 'ruler', ground: '#62442c',
  blurb: 'Two white dogwoods between ribbons that read Premier and British Columbia.',
  about: [
    'This is the province’s flower with an office attached. Two white dogwoods fill an almond shaped pin, and a small ribbon above them says PREMIER.',
    'The enamel is hard and glassy, set in dark brass, which gives the little badge the look of a proper decoration.'
  ],
  details: [
    { part: 'Flowers', label: 'The dogwoods', words: 'Ten white petals in all, each its own pool of enamel, round two orange middles.' },
    { part: 'Premier', label: 'Premier', words: 'The office is named in dark brass letters on the upper ribbon.' },
    { part: 'British Columbia', label: 'British Columbia', words: 'The longer ribbon curves right under the flowers, with its ends folded back at the sides.' }
  ],
  links: [{ label: 'Flag of the Province of British Columbia', to: { view: 'flags', flag: 'cha-1406-flag-2' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M148.9 226.9C87.3 224.5 40.8 198.8 9.2 149.8C7.1 146.7 7.0 146.3 7.0 142.7C7.0 136.8 5.4 131.8 2.0 126.5C-0.4 122.8 -0.6 120.7 1.5 118.6C3.4 116.7 4.5 116.7 11.3 118.6C17.8 120.4 17.6 120.4 18.7 118.7C19.0 118.2 19.5 117.4 19.9 116.9C20.8 115.8 21.1 115.0 21.0 113.6C20.8 112.0 20.7 112.0 17.0 112.7L14.9 113.1L12.1 112.5C8.7 111.9 7.7 111.5 6.7 110.6C4.3 108.3 4.6 105.5 7.8 101.2C12.9 94.4 19.6 89.1 30.1 83.9C34.6 81.6 34.2 82.0 36.4 79.1C39.5 75.1 41.6 72.7 45.5 68.8C47.6 66.6 49.4 64.8 49.4 64.6C49.6 63.9 49.0 63.2 46.5 61.1C42.6 57.8 42.1 57.1 42.1 55.0C42.1 52.5 41.8 52.8 52.5 43.8C61.1 36.6 61.4 36.3 61.2 35.3C61.2 35.1 60.5 33.6 59.8 32.0C57.9 27.8 57.7 26.9 58.5 25.0C59.3 23.2 60.8 22.3 69.5 18.4C100.2 4.7 132.6 -1.4 165.1 0.4C197.2 2.3 227.1 9.9 254.6 23.2C260.3 26.0 261.1 27.8 258.7 32.7C257.7 34.8 257.6 35.3 258.3 35.9C258.5 36.1 262.1 38.0 266.1 40.0C274.2 44.0 274.8 44.4 275.5 46.0C276.6 48.5 275.7 50.9 272.7 53.0C269.9 54.9 269.9 54.8 271.6 60.1C273.3 65.3 273.3 66.2 271.6 68.4C270.5 69.8 270.5 70.1 272.3 72.2C280.6 81.8 287.0 94.2 290.1 106.6C292.3 115.4 291.7 124.4 288.2 133.3C286.6 137.2 286.2 137.1 295.0 134.7C299.6 133.5 301.2 133.1 302.0 133.1C305.2 133.1 307.5 136.1 306.8 139.2C305.8 143.1 295.4 165.4 293.0 168.9C292.1 170.2 287.6 175.1 284.1 178.6C254.9 207.7 217.2 223.4 169.6 226.5C163.1 226.9 154.0 227.1 148.9 226.9Z',
  draw(k) {
    const M = k.metal
    const at = (name, ...parts) => k.layer(name, k.move(3, 3, parts.join('')))
    const words = { font: 'nunito-900', fill: M, stroke: M, strokeWidth: 0.4 }
    return [
      k.layer('Ground', k.p(this.cut, k.struck)),
      at('Leaves', k.p(LEAVES.join(''), GREEN, M, 3), k.p(BRANCHES.join(''), M), k.l('M12 102L44 84M154 50Q162 62 166 74M176 53L158 66M232 65L264 88M106 176L110 164M116 178L112 164', k.struck, 1.500)),
      at('Flowers', k.p(PETALS.join(''), M, M, 8), k.p(PETALS.join(''), WHITE, WHITE, 0.600), k.c(98, 109, 18.500, M), k.c(98, 109, 14.500, MIDDLE), k.c(200, 112, 18.500, M), k.c(200, 112, 14.500, MIDDLE), k.p([98, 200].map((x, i) => [[4, 6], [9.500, 12]].map(([r, n]) => Array.from({ length: n }, (_, j) => k.ellipse(+(x + r * Math.cos(j * 6.283 / n)).toFixed(1), +(109 + 3 * i + r * Math.sin(j * 6.283 / n)).toFixed(1), 1.300)).join('')).join('')).join(''), M)),
      at('Ribbon ends', k.p(TAILS.join(''), WHITE, M, 4)),
      at('Premier', k.p(TOP, WHITE, M, 4.500), k.pathText('PREMIER', { along: 'M76 36.500Q112 22 152 21.500Q196 22 236 39', h: 14, w: 145, ...words })),
      at('British Columbia', k.p(FOOT, WHITE, M, 4.500), k.pathText('BRITISH COLUMBIA', { along: 'M18 148Q74 210 150 211Q226 209 280 160', h: 15.500, w: 262, ...words })),
      k.layer('Rim', k.p(this.cut, 'none', M, 7))
    ]
  }
}
