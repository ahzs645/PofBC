import { gamesV } from './victoria-1994-volunteer.mjs'

const NAVY = '#2b377f'
const RED = '#a32a2b'
const INK = '#1b1a1e'

export default {
  id: 'victoria-1994-transportation-team',
  title: 'Transportation Team ’94, Commonwealth Games',
  place: 'Victoria',
  topic: 'games',
  listings: ['257675005632'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 229], mm: 28, sizeFrom: 'usual', ground: '#d6aa51', when: '1994', maker: 'Spectrum',
  blurb: 'A red wheel and the Games ribbon, for the crew who kept the 1994 Games moving.',
  about: [
    'Athletes, officials and visitors all had to get around Victoria in August 1994. The transportation team did it, with a spoked wheel as their badge.',
    'The plate is round at one end like a wheel guard, and the ribbon shoots out through its top corner.'
  ],
  details: [
    { part: 'Wheel', label: 'The wheel', words: 'Eight red spokes meet in the middle, with polished gold showing between them.' },
    { part: 'Ribbon', label: 'The Games ribbon', words: 'Two striped arms cross as a V for Victoria. The long one breaks the border and carries on.' },
    { part: 'Lettering', label: 'Transportation Team ’94', words: 'The team’s name rolls round the wheel in small blue capitals and straightens out along the bottom.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch', text: [{ lines: ['TM VCGS', 'SPECTRUM', '(604) 682-6151'], x: 0, y: -0.26, style: 'raised' }] },
  backSeen: true,
  cut: 'M83 63H221Q226 63 228 59Q243 28 264 3Q268 -2 272 3L298 40Q302 45 298 50L282 70Q280 73 280 77V224Q280 229 275 229H83A83 83 0 0 1 83 63Z',
  draw(k) {
    const g = k.metal
    const mark = gamesV(k, { navy: NAVY, red: RED, gold: g, line: 1.8, close: true, to: (d) => k.shift(d, { x: 136.500, y: 12.500, sx: 0.685, sy: 0.771, turn: -3 }) })
    const [cx, cy] = [85.500, 147]
    const spokes = Array.from({ length: 4 }, (_, i) => k.shift('M-4.500 -46H4.500V46H-4.500Z', { x: cx, y: cy, turn: 45 * i })).join('')
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Border', k.l('M229 72H83A74.500 74.500 0 0 0 83 220.500H273.500V74', INK, 2.200)),
      k.layer('Wheel', k.p(k.ellipse(cx, cy, 53) + k.ellipse(cx, cy, 42.500), RED).replace('<path', '<path fill-rule="evenodd"'), k.p(spokes, RED), k.c(cx, cy, 14, RED)),
      k.layer('Ribbon', mark.short, mark.loop, mark.long),
      k.layer('Lettering',
        k.pathText('TRANSPORTATION TEAM ’94', { along: `M18.700 162A68.500 68.500 0 0 0 ${cx} 215.500L152 213`, h: 7.600, fit: true, font: 'arimo-700', fill: NAVY, stroke: NAVY, strokeWidth: 0.5 }),
        k.text('VICTORIA', { x: 211.500, y: 212, h: 7.600, w: 53, font: 'arimo-700', fill: INK, stroke: INK, strokeWidth: 0.5 }),
        k.text('TM', { x: 234, y: 185.500, h: 5.200, w: 14, font: 'arimo-700', fill: INK })),
      k.layer('Rim', k.p(this.cut, 'none', g, 7))
    ]
  }
}
