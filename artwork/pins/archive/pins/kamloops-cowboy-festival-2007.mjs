const INK = '#1c1413'

/** The horseshoe is the same die every year, with a new colour and date. */
export const horseshoe = (colour, year) => function (k) {
  const g = k.metal
  const letters = { fill: INK, font: 'arvo-700' }
  return [
    k.layer('Ground', k.p(this.cut, g)),
    k.layer('Colour', k.p('M126 40C172 40 209 98 209 165C209 205 198 230 186 247C180 256 183 266 187 273C172 287 150 294 126 294C102 294 80 287 65 273C69 266 72 256 66 247C54 230 43 205 43 165C43 98 80 40 126 40Z', colour, k.struck, 1.500)),
    k.layer('Cowboy', k.move(4, 0, k.p('M90 64C100 50 111 42 128 38L134 41C142 52 148 61 156 70L187 69L200 72L195 78L156 92C161 96 166 103 164 110C160 115 163 121 160 126C154 130 157 137 152 142C151 148 147 153 142 152C144 159 147 164 145 171C143 178 148 183 146 191C146 200 140 202 138 207L130 222C126 210 114 199 108 187C104 178 100 172 90 172C86 172 81 175 79 170C82 164 74 162 74 156C76 150 85 148 86 142L84 128C72 130 57 134 44 141L39 136C58 126 78 114 84 100C88 90 86 76 90 64Z', g, k.struck, 1.200))),
    k.layer('Initials', ['B', 'C', 'C', 'H', 'S'].map((letter, i) => k.text(letter, { ...letters, x: 122 + i * 2.6, y: 77 + 29 * i, h: 21.5, w: 24, stroke: INK, strokeWidth: 0.6 })).join('')),
    k.layer('Year', k.text(year, { x: 126, y: 246, h: 26, w: 92, font: 'arimo-700', fill: k.struck, stroke: k.struck, strokeWidth: 3 }), k.text(year, { x: 126, y: 246, h: 26, w: 92, font: 'arimo-700', fill: g, stroke: g, strokeWidth: 0.6 }), k.l('M98 253Q126 269 154 253', k.struck, 6.400), k.l('M98 253Q126 269 154 253', g, 4)),
    k.layer('Brand', k.move(-1, -5, [[k.struck, 5.400], [g, 3]].map(([ink, wide]) => k.l('M117 290C108 283 101 278 101 272C101 265 113 265 115 272C119 264 131 266 130 273C129 280 123 285 117 290ZM139 268V290M156 268L140 280M145 277L157 290', ink, wide)).join(''))),
    k.layer('Horseshoe', k.pathText('KAMLOOPS COWBOY FESTIVAL', { along: 'M41 233C35 211 32 192 32 166C32 90 74 31 126 31C178 31 220 90 220 166C220 192 217 211 211 233', h: 19.5, fit: true, ...letters, stroke: INK, strokeWidth: 1 })),
    k.layer('Rim', k.p(this.cut, 'none', g, 5))
  ]
}

export const shape = {
  place: 'Kamloops', topic: 'festivals',
  kind: 'enamel', enamel: 'soft', metal: 'gold', size: [252, 300], mm: 22, sizeFrom: 'usual',
  cut: 'M126 0C194 0 252 78 252 160C252 196 242 222 230 240C229 247 237 253 237 264C237 277 226 285 214 285C206 285 200 282 196 278C180 293 152 300 126 300C100 300 72 293 56 278C52 282 46 285 38 285C26 285 15 277 15 264C15 253 23 247 22 240C10 222 0 196 0 160C0 78 58 0 126 0Z',
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.5, h: 0.22 }], text: [{ lines: ['ARTISS-REGINA', 'C H I N A', '1-800-667-8168'], style: 'raised' }] }, backSeen: true,
  maker: 'Artiss, Regina'
}

export default {
  id: 'kamloops-cowboy-festival-2007',
  title: 'Kamloops Cowboy Festival 2007',
  listings: ['134484243454'],
  ...shape, ground: '#48a0ad', when: '2007',
  blurb: 'A cowboy in profile looks out from the middle of a lucky horseshoe.',
  about: [
    'The Kamloops Cowboy Festival gathers poets, pickers and working cowboys, and its pin is a horseshoe you can wear all weekend.',
    'Look at the gold shape in the middle and a face appears: a broad hat with its brim tipped, and the craggy line of a profile below it. The letters of the BC Cowboy Heritage Society run down through it.'
  ],
  details: [
    { part: 'Cowboy', label: 'The cowboy', words: 'He is all outline, under a wide hat whose brim touches the horseshoe on both sides.' },
    { part: 'Horseshoe', label: 'The horseshoe', words: 'The festival’s name follows the shoe from heel to heel in dark western letters.' },
    { part: 'Year', label: 'The year', words: 'Raised gold numbers for 2007, on teal.' },
    { part: 'Brand', label: 'The heart and K', words: 'A heart, a K and a curve sit at the bottom, put together like a cattle brand.' }
  ],
  draw: horseshoe('#48a0ad', '2007')
}
