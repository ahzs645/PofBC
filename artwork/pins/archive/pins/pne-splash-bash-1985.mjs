const BLACK = '#141318'
const WHITE = '#f6f5f2'
const RAYS = ['#e8ea3c', '#f28a1e', '#dc2a24', '#e23a9c']

export default {
  id: 'pne-splash-bash-1985',
  title: 'PNE ’85 Splash Bash!',
  place: 'Vancouver',
  topic: 'expo-pne',
  listings: ['277763545107'], lot: true,
  kind: 'square',
  size: [300, 300], mm: 54, sizeFrom: 'usual', ground: BLACK, when: '1985',
  blurb: 'A blue firework, three rainbow beams and the loudest letters at the fair.',
  about: [
    'The Pacific National Exhibition called its 1985 fair a Splash Bash, and this square button goes off like one.',
    'Rainbow light shoots out from behind the big block letters, while a blue burst throws white drops across the dark.'
  ],
  details: [
    { part: 'Splash Bash', label: 'Splash Bash!', words: 'The letters are black with white edges, pushed out in deep blue as if they were cut from blocks.' },
    { part: 'Beams', label: 'Rainbow beams', words: 'Yellow, orange, red and pink run together to three corners of the button.' },
    { part: 'Burst', label: 'The burst', words: 'Curling blue streaks and scattered white drops could be fireworks or water.' }
  ],
  links: [],
  backColor: '#c3c8cc', backSeen: false,
  cut: 'M8 0H292Q300 0 300 8V292Q300 300 292 300H8Q0 300 0 292V8Q0 0 8 0Z',
  draw(k) {
    // A fixed scatter, so the button comes out the same every time.
    let seed = 85; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const streaks = (n, r0, r1, bend) => Array.from({ length: n }, (_, i) => {
      const a = i / n * 2 * Math.PI + rnd() * 0.06; const r = r1 - rnd() * 18
      const p = (rad, b) => [(148 + rad * Math.sin(a + b)).toFixed(1), (156 - rad * Math.cos(a + b)).toFixed(1)].join(' ')
      return `M${p(r0, 0)}Q${p(r * 0.92, 0.02 * bend)} ${p(r, 0.17 * bend)}`
    }).join('')
    const drops = Array.from({ length: 150 }, (_, i) => { const a = i / 150 * 2 * Math.PI + rnd() * 0.05; const r = 88 + rnd() * 46; const s = 0.7 + rnd() * 1.9; return k.shift(k.ellipse(0, 0, s, s * 0.72), { x: +(148 + r * Math.sin(a)).toFixed(1), y: +(156 - r * Math.cos(a)).toFixed(1) }) }).filter((d) => +d.match(/ (-?[\d.]+)/)[1] < 262).join('')
    const beam = (near, far) => RAYS.map((c, i) => k.p(k.polygon(near[i], far[i], far[i + 1], near[i + 1]), c, c, 0.5)).join('')
    const LINES = [['PNE ’85', 158, 118, 38, 114], ['PLASH', 164, 167, 45, 128], ['BASH!', 150, 220, 46, 130]]
    const word = ([text, x, y, h, w], [dx, dy], fill, stroke, strokeWidth) => k.text(text, { x: x + dx, y: y + dy, h, w, font: 'anton-400', fill, stroke, strokeWidth })
    const all = (d, ...look) => [...LINES, ['S', 82, 167, 57, 27]].map((l) => word(l, d, ...look)).join('')
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Burst', k.c(148, 156, 98, '#1a1c5e'), k.l(streaks(54, 40, 134, 1), '#1b2a86', 5.500), k.l(streaks(46, 40, 126, 1), '#2756c4', 2.600), k.l(streaks(38, 40, 118, 1), '#3f86e8', 1.300)),
      k.layer('Beams',
        beam([[180, 84], [188, 84], [198, 84], [208, 84], [218, 84]], [[213, 0], [233, 0], [255, 0], [278, 0], [300, 0]]),
        beam([[70, 158], [70, 148], [70, 141], [70, 135], [70, 129]], [[0, 162], [0, 148], [0, 134], [0, 119], [0, 103]]),
        beam([[214, 204], [212, 212], [209, 219], [207, 226], [204, 233]], [[300, 264], [300, 281], [292, 300], [273, 300], [246, 300]])),
      k.layer('Drops', k.p(drops, WHITE)),
      k.layer('Splash Bash', all([-7, 6], '#1f2a7c', WHITE, 4.500), [-6, -5, -4, -3, -2, -1].map((i) => all([i, -i * 0.86], '#1f2a7c', '#1f2a7c', 2.400)).join(''), all([0, 0], BLACK, WHITE, 3.400)),
      k.layer('Vancouver, Canada', k.text('VANCOUVER, CANADA', { x: 156, y: 280, h: 12, w: 172, font: 'jost-400', fill: WHITE }), k.text('Aug. 17 Sept. 2', { x: 150, y: 298, h: 13.500, w: 162, font: 'jost-500', fill: '#d8265a' }))
    ]
  }
}
