import { gamesV } from './victoria-1994-volunteer.mjs'

const YELLOW = '#edca1b'
const RED = '#ea3b3c'
const PEACH = '#f2bd9d'
const NAVY = '#28306f'
const WHITE = '#f6f1ee'

export default {
  id: 'victoria-1994-tourism-malaysia',
  title: 'Media Hospitality Suite, Tourism Malaysia',
  place: 'Victoria',
  topic: 'games',
  listings: ['257723469761'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 303], mm: 25, sizeFrom: 'usual', ground: YELLOW, when: '1994',
  blurb: 'A little house with a sweeping red roof, from Malaysia’s room for reporters in 1994.',
  about: [
    'Malaysia welcomed the press to a hospitality suite at the 1994 Commonwealth Games in Victoria. Its capital, Kuala Lumpur, was the next host city, in 1998.',
    'The pin is cut like a house, with a curved gable that rises to a point.'
  ],
  details: [
    { part: 'Roof', label: 'The roof', words: 'Broad red eaves sweep up to a tall narrow peak, with a blue triangle in the gable.' },
    { part: 'Suite', label: 'Media Hospitality Suite', words: 'The name of the room is in plain blue capitals on a yellow wall.' },
    { part: 'Tourism Malaysia', label: 'Tourism Malaysia', words: 'The Y of Malaysia grows into a small red kite with a tail.' },
    { part: 'Games ribbon', label: 'Victoria 94', words: 'The striped V of the Games stands beside the host’s own mark.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M136 0H164Q169 0 170 6C172 28 183 45 199 57C222 74 255 91 294 105Q300 107 300 113V139Q300 145 294 145H287Q282 145 282 150V297Q282 303 276 303H24Q18 303 18 297V150Q18 145 13 145H6Q0 145 0 139V113Q0 107 6 105C45 91 78 74 101 57C117 45 128 28 130 6Q131 0 136 0Z',
  draw(k) {
    const mark = gamesV(k, { navy: '#26368a', red: RED, close: true, to: (d) => k.shift(d, { x: 157, y: 144, sx: 0.385, sy: 0.439, turn: -1 }) })
    const word = { font: 'archivo-narrow-700', fill: NAVY, stroke: NAVY, strokeWidth: 0.700, h: 14.500 }
    const [name, name2] = [{ font: 'jost-500', fill: NAVY, stroke: NAVY, strokeWidth: 0.400 }, { align: 'left' }]
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Wall', k.p('M31 124H269V296H31Z', PEACH), k.p('M37 126H263V291H37Z', YELLOW)),
      k.layer('Roof', k.p('M150 8C156 8 158 14 158 25C162 44 178 61 197 75L193 81H107L103 75C122 61 138 44 142 25C142 14 144 8 150 8Z', PEACH), k.p('M103 76L107 81H193L197 76L288 125H12Z', RED), k.p('M150 43L177 71.500H123Z', '#2541a6')),
      k.layer('Suite', k.text('MEDIA', { x: 99, y: 160, w: 53, ...word }), k.text('HOSPITALITY', { x: 98.500, y: 184.500, w: 109, ...word }), k.text('SUITE', { x: 98.500, y: 208.500, w: 48, ...word })),
      k.layer('Tourism Malaysia',
        k.p('M111 235.500L127 239.500C123 243 121 246 119.500 250Z', RED), k.p('M136 234H144L143.500 237H135Z', RED),
        k.text('TOURISM', { x: 61, y: 245, h: 9, w: 50, ...name, ...name2 }), k.text('MALA', { x: 70, y: 259.500, h: 11, w: 43, ...name, ...name2 }), k.text('SIA', { x: 123.500, y: 259.500, h: 11, w: 21, ...name, ...name2 }),
        k.p('M111.500 247L119 258.500V267H121.500V257C124 247 128 240 137 236.500C126 238 121.500 246 120 253L114 246.500Z', NAVY)),
      k.layer('Games ribbon', mark.short, mark.loop, mark.long, k.text('Victoria 94', { x: 199, y: 263.500, h: 10, w: 58, font: 'archivo-narrow-700', fill: NAVY, stroke: NAVY, strokeWidth: 0.400 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 11))
    ]
  }
}
