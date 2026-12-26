const BLACK = '#17130f'
const NAVY = '#16235c'
const GREEN = '#0f4d3c'
const TEAL = '#1f7486'
const YELLOW = '#cf9f1c'
const ROSE = '#a4696a'
const GOLD = '#d6aa51'

export default {
  id: 'surrey-games-athletes-disability-1998',
  title: 'BC Games for Athletes with a Disability, Surrey 1998',
  place: 'Surrey',
  topic: 'games',
  listings: ['326691255708'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [246, 300], mm: 21, sizeFrom: 'ruler', ground: GOLD, when: '1998',
  blurb: 'A runner takes the tape beside a pair of evergreens.',
  about: [
    'Surrey hosted the BC Games for Athletes with a Disability in 1998. The pin is laid out like a little poster on soft matt gold.',
    'An athlete made of a few loose strokes throws both arms up at the finish line, with two dark firs standing by.'
  ],
  details: [
    { part: 'Athlete', label: 'The athlete', words: 'Two black strokes make the arms and the long stride, and a rose ribbon is the tape.' },
    { part: 'Trees', label: 'The trees', words: 'Two green firs place the Games firmly in British Columbia.' },
    { part: 'Lettering', label: 'The Games', words: 'Slab letters like old wood type carry the name.' },
    { part: 'Surrey', label: 'Surrey', words: 'The host’s name is spread across a green ribbon that sticks out past both sides.' }
  ],
  links: [{ label: 'Surrey identity', to: { view: 'gallery', logos: 'collected-municipality-surrey' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M12 0H234Q236 0 236 2V266L246 268L240 283L246 300Q123 284 0 300L6 283L0 268L10 266V2Q10 0 12 0Z',
  draw(k) {
    const g = k.metal
    const slab = { font: 'rokkitt-800', fill: BLACK, stroke: BLACK, strokeWidth: 0.8 }
    const fir = (x, top, foot, wide) => { const n = 5; const pts = [[x, top]]; const step = (foot - top) / n; for (let i = 1; i <= n; i++) { const w = wide * (0.35 + 0.65 * i / n); pts.push([x + w, top + step * i], ...(i < n ? [[x + w * 0.74, top + step * i - 1]] : [[x + wide * 0.55, foot + 3], [x + wide * 0.5, foot + 1], [x + 4, foot + 2], [x + 4, foot + 6]])) } return k.polygon(...pts, ...pts.slice(1).reverse().map(([a, b]) => [2 * x - a, b])) }
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Year', k.p(k.rect(222, 23, 0, 12, 3), NAVY), [...'1998'].map((d, i) => k.text(d, { x: [21, 85, 151, 216][i], y: 21, h: 14, font: 'rokkitt-800', fill: g })).join('')),
      k.layer('Lettering', k.text('BC GAMES', { x: 121, y: 61, h: 28, w: 202, ...slab }), [...'FOR'].map((d, i) => k.text(d, { x: [52, 118, 184][i], y: 200, h: 12, ...slab })).join(''), k.text('A', { x: 35, y: 240, h: 34, w: 32, ...slab }), k.text('THLETES', { x: 134, y: 240, h: 28, w: 164, ...slab }), k.text('WITH A DISABILITY', { x: 120, y: 260, h: 14, w: 194, font: 'arimo-700', fill: BLACK, stroke: BLACK, strokeWidth: 0.6 })),
      k.layer('Trees', k.p(fir(149, 67, 174, 33) + fir(195, 102, 174, 22), GREEN, g, 2)),
      k.layer('Athlete',
        k.p('M31 73H63Q66 79 63 85H31Q27 79 31 73ZM76 73H136Q140 79 136 85H76Q73 79 76 73Z', YELLOW), k.p('M39 90Q46 88 48 94Q50 108 55 119H37Q36 102 39 90ZM40 136H53Q50 152 43 166L37 161Q39 148 40 136Z', TEAL),
        k.p('M22 170H126Q123 178 120 184H22Q25 177 22 170Z', NAVY),
        k.p('M67 66Q72 84 86 95Q104 108 125 91Q122 112 104 117Q92 119 82 112Q66 98 67 66Z', BLACK), k.c(100, 94, 6.500, BLACK),
        k.p('M50 158Q60 140 78 135L92 132Q104 150 96 184Q88 164 84 156Q66 150 50 158ZM20 154Q28 156 38 154V160H20Z', BLACK),
        k.p('M22 126Q36 118 52 123Q66 128 78 126Q96 124 113 126V133Q92 134 76 134Q62 134 50 130Q36 127 24 134Z', ROSE, g, 1.600)),
      k.layer('Surrey', k.p('M3 270Q123 256 243 270L237 283L242 296Q123 281 4 296L9 283Z', GREEN), [...'SURREY'].map((d, i) => k.text(d, { x: 24 + 39.5 * i, y: 287 - [0, 3, 5, 5, 3, 0][i], h: 14, font: 'rokkitt-800', fill: g })).join('')),
      k.layer('Rim', k.p(this.cut, 'none', g, 5))
    ]
  }
}
