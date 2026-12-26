const WHITE = '#eceef3'
const BLUE = '#25219c'
const RED = '#b5161d'
const SKIN = '#f0c6b1'

export default {
  id: 'silver-star-mogul-muncher',
  title: 'Silver Star, Mogul Muncher', place: 'Vernon',
  topic: 'towns',
  listings: ['204991539203'],
  kind: 'enamel', enamel: 'hard', metal: 'silver',
  size: [300, 209], mm: 34, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'A skier peers over the bump that just beat him, skis in the air.',
  about: ['Silver Star is Vernon’s ski hill, and this pin salutes the moguls that eat its skiers.', 'A big white bump takes up the whole pin. One wide-eyed skier in a striped toque clings to the top by his fingertips, and his red skis stick out at the sides.'],
  details: [
    { part: 'Skier', label: 'The skier', words: 'All you see of him is his toque, his eyes, his nose and two mittens’ worth of fingers.' },
    { part: 'Skis', label: 'The skis', words: 'The red tips curl up like horns on either side of the bump.' },
    { part: 'Silver Star', label: 'Silver Star', words: 'Bouncy blue script in a silver outline, as if it had just skied the run too.' },
    { part: 'Words', label: 'Mogul muncher', words: 'Is it the skier who munches the moguls, or the other way round?' }
  ],
  links: [{ label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } }],
  backing: { pattern: 'hammered', fitting: 'bar-pin' }, backSeen: true, backStory: 'The bar pin stands upright on a coarse hammered back.',
  cut: 'M3 209Q0 209 0 206C1 178 11 140 29 111L4 79C-1 68 2 55 13 51Q20 49 21 57Q21 65 25 69L46 93Q62 80 80 72V64Q70 61 70 50C71 43 76 40 83 39C90 18 108 1 137 0C156 1 168 12 172 22Q181 21 183 34Q183 38 179 40L181 55Q190 52 198 54Q207 52 212 57L213 69Q230 77 246 90L266 70C270 64 269 56 269 48Q271 41 279 42C291 47 296 63 289 79L264 109C285 134 299 172 300 206Q300 209 297 209Z',
  draw(k) {
    const M = k.metal
    const t = (name, ...o) => k.p(k.traced('silver-star-mogul-muncher', name), ...o)
    const words = (s, o) => k.text(s, { font: 'arimo-400', fill: k.struck, stroke: k.struck, strokeWidth: 1.1, ...o })
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Mogul', k.p('M4.500 203.500C7 170 22 132 48 100C62 86 80 77 100 76.500Q107 74 107.500 63L113 61.500L120 68L129 64L138 67.500Q147 73 156 68L162 65L171 65.500L180 60.500Q183 74 192 77.500L212 77Q230 85 244 101C272 130 293 170 295.500 203.500Z', WHITE)),
      k.layer('Skis',
        k.p('M14 57C7 62 5 71 8 79L36 116L45 104L19 71.500Q14 65 14 57Z', RED), k.p('M277 47C287 53 291 64 285.500 76L254 114L242 102L270 73Q277 65 277 47Z', RED),
        k.l('M55 94.500Q52 101 45 105Q38 110 35 117.500L29 127M232.500 92.500Q238 103 246 110L257.500 124.500', M, 3.6)),
      k.layer('Skier', t('blue', BLUE), t('red', RED), t('skin', SKIN),
        k.c(82, 50, 7.6, BLUE), k.l('M73 53Q78 50 80 58M79 46Q85 49 84 56', M, 2.2),
        [[85, 67], [94, 68], [103, 66.5], [189, 65], [197, 67], [205.500, 67]].map(([x, y]) => k.e(x, y, 2.9, 5.6, SKIN))),
      k.layer('Silver Star', k.p('M39 150L38 133L52 121L70 118L90 119L108 121L118 128L140 125L159 129L155 140L145 148L141 160L118 161L78 160L55 163L40 164L36 158ZM158 142L168 128L186 121L208 121L232 125L254 128L250 140L245 158L228 161L198 160L178 165L162 166L157 160Z', M, M, 2), t('star', M, M, 8.5), t('star', BLUE)),
      k.layer('Words', words('VERNON', { x: 133, y: 109.500, h: 18.6, w: 124 }), words('’S', { x: 212, y: 109.500, h: 19.2, w: 21 }), words('MOGUL', { x: 62, y: 197, h: 20.6, w: 102 }), words('MUNCHER', { x: 208.500, y: 197, h: 20.6, w: 150 }))
    ]
  }
}
