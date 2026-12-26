const YELLOW = '#f4b11c'
const ID = 'penticton-follow-me'
const SOLE = 'M3 55Q4 28 26 16Q46 8 70 11Q92 16 110 25Q132 33 155 28Q180 22 202 12Q222 4 240 5Q252 8 256 28Q264 58 254 84Q248 104 239 118Q210 126 165 125Q118 123 78 110Q38 96 18 80Q3 68 3 55Z'

export default {
  id: ID,
  title: 'Follow me to Penticton', place: 'Penticton', topic: 'towns',
  listings: ['336926585936'],
  kind: 'enamel', enamel: 'soft', metal: 'silver', size: [300, 128], mm: 25, sizeFrom: 'ruler', ground: YELLOW,
  cut: 'M0 55Q0 26 25 13Q46 5 72 8Q94 13 111 22Q132 30 154 25Q180 19 200 9Q222 0 246 4Q256 0 272 0Q300 1 300 23Q300 36 289 41Q294 47 291 57Q289 62 286 64Q290 74 285 82Q283 85 280 87Q282 98 275 104Q278 112 273 119Q267 128 254 128Q244 128 238 122Q206 129 164 128Q116 126 76 113Q36 99 15 82Q0 70 0 55Z',
  blurb: 'A sunny yellow foot with an invitation written along the sole.',
  about: ['One bare foot, five round toes and five words. Penticton lies between two lakes with a beach at each end, and this pin invites you to come barefoot.', 'The sole is a single pool of bright yellow enamel, and every toe has its own little silver ring.'],
  details: [
    { part: 'Toes', label: 'The toes', words: 'The big toe sits at the top right, and the other four step down beside it.' },
    { part: 'Slogan', label: 'Follow me to Penticton', words: 'The words are raised silver capitals, set in two lines along the foot.' }
  ],
  links: [
    { label: 'Penticton identity', to: { view: 'gallery', logos: 'collected-municipality-penticton' } },
    { label: 'Tourism Penticton identity', to: { view: 'gallery', logos: 'collected-tourism-penticton' } }
  ],
  draw(k) {
    const words = (line, box) => k.text(line, { font: 'arimo-400', stroke: k.struck, strokeWidth: 3.600, fill: k.struck, ...box }) + k.text(line, { font: 'arimo-400', stroke: k.metal, strokeWidth: 1.300, fill: k.metal, ...box })
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Sole', k.p(SOLE, YELLOW)),
      k.layer('Toes', k.p('M262 9Q276 2 289 8Q299 17 294 28Q288 37 276 37Q265 35 261 22Q259 13 262 9Z', YELLOW), ...[[276, 51.500, 13, 9], [272.500, 73, 12.500, 8.500], [265.500, 94, 12, 8.500], [257, 115.500, 13, 8]].map(([x, y, rx, ry]) => k.e(x, y, rx, ry, YELLOW))),
      k.layer('Slogan', words('FOLLOW ME', { x: 132, y: 65, h: 28, w: 199, turn: 1 }), words('TO PENTICTON', { x: 134, y: 97, h: 22, w: 186, turn: 1 }))
    ]
  }
}
