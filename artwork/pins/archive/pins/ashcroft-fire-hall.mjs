const WHITE = '#f4f0e6'
const RED = '#8f1322'
const BLACK = '#1d1613'

export default {
  id: 'ashcroft-fire-hall',
  title: 'Ashcroft, Gateway to the Highland Valley',
  place: 'Ashcroft',
  topic: 'towns',
  listings: ['114671039382'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [228, 300], mm: 17, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'Ashcroft’s red fire hall and its tall hose tower, on a white oval.',
  about: ['Ashcroft chose a building everyone in the village would know: a dark red fire hall with a square hose tower rising through its roof.', 'The village is the way in to the copper country to the south, and the pin says so round the top: “Gateway to the Highland Valley”.'],
  details: [
    { part: 'Tower', label: 'The hose tower', words: 'Tall towers like this let a fire crew hang up wet hoses to drain and dry.' },
    { part: 'Hall', label: 'The hall', words: 'Doors and windows are picked out in black inside gold frames.' },
    { part: 'Ribbon', label: 'Ashcroft B.C.', words: 'The village’s name is on a red ribbon that wraps across the foot of the oval.' },
    { part: 'Slogan', label: 'Gateway to the Highland Valley', words: 'The slogan climbs one side of the oval and runs well down the other.' }
  ],
  links: [{ label: 'Ashcroft identity', to: { view: 'gallery', logos: 'collected-municipality-ashcroft' } }],
  backing: { pattern: 'stippled' }, backSeen: true,
  cut: 'M0 224L27 227C18 200 13 175 13 148C13 66 58 0 114 0C170 0 215 66 215 148C215 175 210 200 201 227L228 224L219 252L228 281H206V296H140C132 301 96 301 88 296H22V281H0L9 252Z',
  draw(k) {
    const M = k.metal
    const window = (x, y, w, h) => k.p(k.rect(w, h, 0, x, y), BLACK, M, 2.6)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Hall', k.p('M44.5 151.3L97.1 143L115.5 161.4L142.3 171.4L182.5 193.2L172.4 192.2L171.4 225L41.9 226Z', RED, M, 3), k.l('M83 146L80.4 225', M, 3), k.l('M82.4 178.5L133.9 183.1L182.5 193.2', M, 3),
        window(52, 183, 10, 40), window(62, 183, 10, 40), window(91, 184, 15.5, 25), window(116.500, 189, 14, 35), window(149, 192, 11, 24)),
      k.layer('Tower', k.p('M102.1 80.4L123.9 76.3L142.6 80.4L141.3 170.1L124.6 164.7L99.8 152.3Z', RED, M, 3), k.l('M123.9 60.3L124.6 164.7', M, 3), k.p('M123.9 57.9L152 79.4L142.6 83L123.9 77.7L104.8 83L94.8 79.4Z', RED, M, 3), k.l('M123.9 57.9L123.9 77.7', M, 3)),
      k.layer('Slogan', k.arcText('GATEWAY TO THE HIGHLAND VALLEY', { cx: 114, cy: 150, r: 74.5, ry: 108.5, h: 20, at: 9, span: 198, font: 'archivo-narrow-700', fill: M, stroke: M, strokeWidth: 0.6 })),
      k.layer('Edge', k.p(this.cut, 'none', M, 7)),
      k.layer('Ribbon', k.p('M2 226L27 229H65V250H27V279H2L11 252Z', RED, M, 3), k.p('M226 226L201 229H163V250H201V279H226L217 252Z', RED, M, 3), k.p('M27 249L65 235', 'none', M, 3), k.p('M201 249L163 235', 'none', M, 3), k.p(k.rect(180, 46, 0, 24, 249), RED, M, 4),
        k.text('ASHCROFT B.C.', { x: 114, y: 285.5, h: 28, w: 160, track: 0.08, font: 'archivo-narrow-400', fill: M })),
      k.layer('Rim', k.p('M0 224L9 252L0 281H22V296H206V281H228L219 252L228 224', 'none', M, 5))
    ]
  }
}
