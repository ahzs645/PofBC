import { BADGE, badge } from './bc-parks-flag.mjs'
const PIN = 'jerrys-ranger'
const GREEN = '#8fc414'
const PALE = '#f0f1d2'
const RED = '#6f1a0f'

export default {
  id: PIN,
  title: 'Jerry’s Ranger',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['316046133928'],
  kind: 'square', size: [200, 300], mm: 44, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'A bright green badge for young park rangers, signed by Jerry the Moose himself.',
  about: ['Jerry the Moose was the parks’ own mascot, and children who joined in could wear this badge as one of Jerry’s Rangers. The motto is “Protecting Our Parks”.', 'Jerry hikes with a bedroll, a pack and a walking stick, out of a round window of forest and snowy peaks.'],
  details: [
    { part: 'Jerry', label: 'Jerry the Moose', words: 'The mascot leans on a stick with a loaded pack. The shading is a fine dot pattern in pink.' },
    { part: 'Heading', label: 'Jerry’s Ranger', words: 'The title and motto stand at the top in the palest green.' },
    { part: 'Signature', label: 'Jerry’s signature', words: 'It runs uphill in a loose hand, as a proper autograph should.' },
    { part: 'Badge', label: 'BC Parks', words: 'The parks’ flag badge in outline.' }
  ],
  uses: [BADGE],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: {}, backSeen: true,
  cut: 'M17 0H183Q200 0 200 17V283Q200 300 183 300H17Q0 300 0 283V17Q0 0 17 0Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(PIN, name), fill)
    return [
      k.layer('Ground', k.p(this.cut, GREEN)),
      k.layer('Jerry', t('pink', '#dda183'), t('white', '#f6f1e6'), t('lines', RED)),
      k.layer('Heading',
        k.text('JERRY’S  RANGER', { x: 100, y: 35, h: 11, w: 148, font: 'arimo-700', fill: PALE }),
        k.text('Protecting  Our  Parks', { x: 100, y: 49, h: 8, w: 120, font: 'arimo-400', fill: PALE })),
      k.layer('Signature', k.l('M86 274Q80 270 81.5 266Q82 263 84.5 263Q87 265 87.5 269Q90 278 90 282Q89 285 87 283Q84 278 87 274Q90 270 91.5 267Q91 264 89.5 268Q89 272 92 272Q94 270 94 264Q95 268 98 268.500Q99 265 98 262Q100 267 103 266.500Q105 264 105.5 260.500Q104 264 107 263Q109 261 109.5 259.500Q110 264 111.5 273Q111 278 108.5 278Q105 277 104.5 272Q105 270 107 269.5', PALE, 1.1),
        k.l('M114.5 252L115 259Q116 262 118 261Q119.5 258 119.5 249.500L119 259Q121 254 122.5 254.500Q123 259 126 259Q129 256 128.5 253.500Q127 253 126.5 256Q127 259 130 257.500Q132.5 256 133 253M112 257L116 254', PALE, 1.1),
        k.l('M136 245Q136 248 133.5 247.500Q132 244 134 242Q136 240 137.5 242Q139 246 139 254.500M138 248Q139 243 142 242.500Q143.5 243 143.5 252.500Q143 242 146 240.500Q148 241 148 254Q148 246 152 245.500Q154.5 247 153 251Q150.5 253 149 249Q150 245 157.5 243.500Q160 244 159 248Q156.5 251 155 247Q156 243 162.5 241.500Q163 246 165 247.500Q163 248.5 162.5 247Q168 245 170 241Q169 239.5 168 243Q168 247 171 246.500Q174 244 174 238.5', PALE, 1.1)),
      k.layer('Badge', ...badge(k, { x: 14.5, y: 244, w: 50, h: 47, ink: PALE }))
    ]
  }
}
