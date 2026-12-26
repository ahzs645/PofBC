const BLUE = '#28278a'
const RED = '#c51e22'
const BLACK = '#17181c'

export default {
  id: 'bc-ferries-25th-1985',
  title: 'B.C. Ferry Corporation, 25 years', place: 'British Columbia',
  topic: 'transit', when: '1985', maker: 'Artiss-Regina',
  listings: ['137704008036'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 242], mm: 30, sizeFrom: 'usual', ground: BLUE,
  blurb: 'A silver ferry steams right across the badge, between 1960 and 1985.',
  about: [
    'The ferry service turned twenty-five in 1985, and the B.C. Ferry Corporation marked it with a pin that could not keep its ship inside the circle.',
    'The long silver ferry crosses from edge to edge and out past both sides. Above it are 1960 and a band of deep blue; below it, 1985 and a band of red.'
  ],
  details: [
    { part: 'Ferry', label: 'The ferry', words: 'A polished hull with a blue and a red stripe, and row upon row of windows above.' },
    { part: 'Years', label: '1960 and 1985', words: 'Black old-style numerals on a silver ground dotted all over with tiny bumps.' },
    { part: 'Title', label: 'B.C. FERRY CORPORATION', words: 'The company’s full name curves round the blue half of the badge.' },
    { part: 'Anniversary', label: '25th ANNIVERSARY', words: 'The occasion runs along the red half below.' }
  ],
  links: [{ label: 'BC Ferries identity', to: { view: 'gallery', logos: 'bc-ferries' } }],
  backing: { pattern: 'hammered', fitting: 'bar-pin', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['ARTISS-REGINA', 'TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M29.017 119A121 121 0 0 1 270.797 114L277 117Q284 121 288 131L291 142L298 146Q301 149 298 151L290 156H265.800A121 121 0 0 1 34.200 156H14Q11 156 10 152L2 151Q-1 149 2 146L9 143V122Q9 119 12 119Z',
  draw(k) {
    const bump = k.repeat(17, (j) => k.repeat(17, (i) => {
      const [x, y] = [82 + i * 8.500 + (j % 2) * 4, 52 + j * 8.500]
      return Math.hypot(x - 150, y - 121) < 70 && (y < 104 || y > 160) ? k.c(+x.toFixed(1), y, 1.2, k.struck) : ''
    }))
    const ring = { cx: 150, cy: 121, font: 'arimo-700', fill: k.metal }
    const year = { cx: 150, cy: 121, font: 'caprasimo-400', fill: BLACK, stroke: k.metal, strokeWidth: 2 }
    const windows = (x, y, n, step, w, h) => k.repeat(n, (i) => k.p(k.rect(w, h, 0, +(x + i * step).toFixed(1), y), BLACK))
    return [
      k.layer('Ground', k.p('M0 0H300V135H0Z', BLUE), k.p('M0 135H300V242H0Z', RED)),
      k.layer('Rim', k.c(150, 121, 119, 'none', k.metal, 5)),
      k.layer('Centre', k.c(150, 121, 84, k.metal), k.c(150, 121, 80.500, 'none', k.struck, 2), bump),
      k.layer('Years', k.arcText('1960', { ...year, cy: 160, r: 77, h: 36, at: 0, span: 58 }), k.arcText('1985', { ...year, cy: 84, r: 114, h: 34, inside: true, at: 180, span: 41 })),
      k.layer('Title', k.arcText('B.C. FERRY CORPORATION', { ...ring, r: 92, h: 17, at: -1, span: 146 })),
      k.layer('Anniversary', k.arcText('25th ANNIVERSARY', { ...ring, r: 111, h: 16, inside: true, at: 178, span: 112 })),
      k.layer('Ferry',
        k.p('M10 120H78L83 104H122L127 96L135 98L133 91L163 97L168 109H222V112L270 115Q284 120 288 131L291 142L299 147V150L290 155H13L10 151L1 149L10 144Z', k.metal, k.struck, 1.6),
        k.p('M137 99L165 103V107L137 103Z', BLUE), k.p('M137 95.500L164 100V101.500L137 97Z', RED),
        k.l('M78 116H164M168 119H276', RED, 1.6), k.l('M80 111H100M112 112H132', k.struck, 2), windows(80, 119, 7, 6.500, 4.500, 4.500), windows(152, 119, 3, 6, 4, 4), windows(190, 111, 5, 6, 4, 5), windows(176, 120.500, 6, 6, 4, 4), windows(214, 121.500, 10, 5.500, 4, 4),
        k.l('M84 128H164M172 128H272', k.struck, 1.4),
        k.p('M12 137Q18 131 30 131L288 132L289 135L30 134.500Q20 135 14 140Z', BLUE), k.p('M18 140Q24 137.500 32 137.500L290 138.500V140.500L32 140Z', RED),
        k.p('M4 147.500H296L292 150.500H14L10 149.500Z', BLACK))
    ]
  }
}
