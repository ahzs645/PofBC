import { BADGE, words } from './bc-parks-flag.mjs'
const BROWN = '#35190d'

export default {
  id: 'bc-parks-75th-birthday',
  title: 'BC Parks 75th birthday',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['116057793376'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 280], mm: 23, sizeFrom: 'ruler', ground: BROWN,
  blurb: 'The parks’ badge, tipped to one side, bursts out of a brown birthday banner.',
  about: ['Strathcona, the first provincial park, dates from 1911, and BC Parks counted its 75 years from there. This is one of its birthday pins.', 'Gold and dark brown are the only colours. The badge leans one way and the banner the other, with a split tail at the foot like a ribbon.'],
  details: [
    { part: 'Badge', label: 'BC Parks', words: 'The barrel-sided badge is polished gold, with the name and the flag sunk into it in brown.' },
    { part: 'Birthday', label: '75th Birthday', words: 'Raised gold italics climb to the right across the banner.' }
  ],
  uses: [BADGE],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', text: [{ lines: ['IBEC', 'TAIWAN'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M0 280L18 181L58 172C52 132 60 80 76 45C88 16 112 0 150 0C200 0 244 12 262 28C280 45 285 75 284 102C282 130 277 145 272 163L300 159L279 253L190 270L183 261L102 278L91 266Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, BROWN)),
      k.layer('Badge',
        k.p('M86 175C78 150 78 110 84 85C90 55 96 36 109 27C125 18 165 17 190 23C225 30 250 42 257 56C266 72 267 95 264 115C262 135 255 158 246 176L209 182L203 170L119 184L112 172Z', k.metal),
        k.rot(12, 93, 137, words(k, { x: 74, y: -4, sx: 0.345, sy: 0.377, ink: BROWN }).join(''))),
      k.layer('Birthday', k.rot(-7.5, 95, 242,
        k.text('75', { x: 29, y: 242, h: 34, w: 40, align: 'left', font: 'arimo-700i', fill: k.metal }) +
        k.text('th', { x: 70, y: 222, h: 14, w: 22, align: 'left', font: 'arimo-700i', fill: k.metal }) +
        k.text('Birthday', { x: 95, y: 242, h: 36, w: 184, align: 'left', font: 'arimo-700i', fill: k.metal, stroke: k.metal, strokeWidth: 0.8 }))),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 11))
    ]
  }
}
