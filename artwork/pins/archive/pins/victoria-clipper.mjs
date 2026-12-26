const WHITE = '#eff0f3'
const BLUE = '#1e2376'
const RED = '#93201f'

export default {
  id: 'victoria-clipper',
  title: 'Victoria Clipper', place: 'Victoria',
  topic: 'transit',
  listings: ['134451344722'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 125], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'A sleek passenger ferry cut to its own outline, with a flag’s bold bars across the stern.',
  about: [
    'The Victoria Clipper carried foot passengers to Victoria at speed, and this polished pin is cut to the shape of the ship, mast and all.',
    'Red and blue bars like a corner of the Union Jack wrap round the stern, and the name is set in gold between two rows of windows.'
  ],
  details: [
    { part: 'Stern', label: 'The painted stern', words: 'Red and blue bars cross here, and one red stripe slips forward along the hull.' },
    { part: 'Windows', label: 'Windows', words: 'Row upon row of bare gold windows run along the white decks.' },
    { part: 'Name', label: 'VICTORIA CLIPPER', words: 'The ship’s name is written on her side in tiny gold capitals.' },
    { part: 'Hull', label: 'The hull', words: 'Deep blue over a white waterline, drawn out to a sharp bow.' }
  ],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  post: { x: 0.05, y: 0.2 },
  cut: 'M1 78L4 72V64Q6 59 12 58L19 56L12 52L15 47L20 46L98 42L101 38L93 30L91 23L96 19L97 10L101 3Q104 0 108 0H113Q117 1 118 6L119 20L125 24L127 33L134 37L138 43L148 44L152 39L160 40L168 36L175 38L178 43L186 44L200 58L243 70L246 74H285Q291 75 293 82L299 94L298 99L276 123Q274 125 270 125H216Q100 124 12 108Q7 106 5 100L1 92Z',
  draw(k) {
    const g = k.metal
    const l = (d, w = 2.4) => k.l(d, g, w)
    const windows = (xs, y, h, w = 4.200) => xs.map((x) => k.p(k.rect(w, h, 1.8, x, y), g))
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Roof', k.p('M12 56L12 52L15 47L98 42L101 38L93 30L91 23L96 19L97 10L101 3Q104 -1 113 -1L118 6L119 20L125 24L127 33L134 37L138 43L148 44L152 39L160 40L168 36L175 38L178 43L186 44L200 58L243 70L246 74H285L294 84H243Q226 80 200 71L186 53H127L118 40L116 51L38 55L22 57L20 67H4V64Q6 59 12 58Z', g), k.l('M22 53L114 48M202 66L240 78M97 21H118M95 31L126 32M104 8Q109 4 114 9M103 15H116M104 38L112 37M134 40L131 47M148 46L154 42L162 47M168 40L172 47L186 48M22 59L20 65', k.struck, 1.5)),
      k.layer('Hull', k.p('M3 100L300 97L278 119Q200 120 80 111Q40 108 9 105Z', BLUE, g, 2.4), k.p('M48 94L298 96L296 100L46 98Z', BLUE), l('M44 98.500L299 101M48 93.500Q120 96 298 95.500'), l('M237 99L215 124')),
      k.layer('Stern', k.p('M2 75H21L28 92H2Z', BLUE, g, 2), k.p(k.rect(13, 5.500, 1, 6, 69), WHITE, g, 2), k.p(k.rect(14, 5, 1, 5, 78), WHITE, g, 2), k.p(k.rect(13, 5, 1, 4, 86), WHITE, g, 2), k.p('M24 57H28L28 73L34 76L30 90L21 77Z', BLUE, g, 2), k.p('M39 76H55V84L40 90Z', BLUE, g, 2), k.p('M20 80L30 94H25L19 87Z', RED, g, 2),
        k.p('M39 94V89L46 86L52 87L45 94Z', RED, g, 2), k.p('M3 95H31L34 75H40L37 95.500L72 98L66 104.500Q30 102 4 99Z', RED, g, 2.4), l('M30 57L31 72L38 70M31 57L38 70M41 56V75')),
      k.layer('Windows', windows([56, 62.500, 69, 75.500, 82, 88.500, 95, 102], 61, 9), windows([68.500, 75, 81.500, 88, 95, 102, 109, 116, 123], 82, 9), windows([113.500], 58, 5, 3.500), [[122, 60], [136, 61.500], [148, 62], [161, 62], [175, 62], [187, 62]].map(([x, y]) => k.rot(35, x, y, k.e(x, y, 4, 2.8, g))),
        l('M80 69L118 68.500L131 65L120 52M120 68L152 79M163 54L176 70L210 80M138 79H236'), k.p('M132 95L134 88L138 80H143V89H147V95H154L157 83L161 88H168V95Z', g), k.p('M171 87L182 86L298 86.500V95H171Z', BLUE, g, 2), l('M171 90.500H297'), l('M184 86L189 95M196 86L201 95M208 86L213 95M220 86L225 95M232 86L237 95M244 86L248 95M255 86L259 95M266 86L270 95M277 86L281 95', 2)),
      k.layer('Name', k.text('VICTORIA CLIPPER', { x: 94, y: 79, h: 7, w: 79, font: 'jost-700', fill: g, stroke: g, strokeWidth: 0.4 })),
      k.layer('Rim', k.p(this.cut, 'none', g, 5))
    ]
  }
}
