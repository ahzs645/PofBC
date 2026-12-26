const OLIVE = '#7a7c43'
const BLACK = '#1d1410'
const BEAR = 'M25 134Q26 120 35 114Q42 104 57 98Q72 87 85 83Q102 76 120 75H177Q210 76 234 83Q246 96 251 111L260.500 137Q262 147 253 148.500Q244 150 234 142L216 138L213 144L230 158Q240 172 240.500 186Q240 194 235 194Q226 194 218 186L207 174L212 189L226 212H193L174 186Q166 178 155 180.500L167 212H137L120 187L125 212H43Q38 206 38 199L36 174Q28 156 25 134Z'

export default {
  id: 'fort-nelson-resourcefull-bear',
  title: 'Resourcefull Fort Nelson', place: 'Fort Nelson',
  topic: 'north',
  listings: ['900093498023'],
  kind: 'enamel', enamel: 'soft', metal: 'copper',
  size: [292, 300], mm: 20, sizeFrom: 'ruler', ground: OLIVE,
  blurb: 'A striped black bear and a pun: Fort Nelson is “Resourcefull”, with two l’s.',
  about: ['Fort Nelson spells its slogan “Resourcefull”. The extra l makes the joke: this is a town full of resources.', 'A black bear strides across the olive ground, cut into bands by fine copper lines.'],
  details: [
    { part: 'Bear', label: 'The bear', words: 'Thin copper stripes run the whole width of the bear, so it shimmers when the pin turns.' },
    { part: 'Resourcefull', label: 'Resourcefull', words: 'The slogan sits over the bear’s back in rounded copper letters.' },
    { part: 'Fort Nelson', label: 'Fort Nelson, B.C.', words: 'The town’s name runs under the bear’s feet.' }
  ],
  links: [
    { label: 'Tourism Northern Rockies identity', to: { view: 'gallery', logos: 'collected-tourism-northern-rockies' } }
  ],
  backing: { pattern: 'waffle', fitting: 'bare-post', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M2 64Q62 0 146 0Q230 0 290 64Q292 66 292 69L262 247Q261 251 258 253Q213 300 146 300Q79 300 34 253Q31 251 30 247L0 69Q0 66 2 64Z',
  draw(k) {
    const M = k.metal
    const words = { font: 'varela-round-400', fill: M, stroke: M, strokeWidth: 1.1 }
    return [
      k.layer('Ground', k.p(this.cut, OLIVE)),
      k.layer('Bear', k.p(BEAR, BLACK), `<clipPath id="bear"><path d="${BEAR}"/></clipPath><g clip-path="url(#bear)">${k.l(k.repeat(15, (i) => `M20 ${(82.500 + 9.150 * i).toFixed(1)}H266`), M, 3)}</g>`, k.p(BEAR, 'none', M, 3)),
      k.layer('Resourcefull', k.text('Resourcefull', { x: 146, y: 69.500, h: 25, w: 226, ...words })),
      k.layer('Fort Nelson', k.text('FORT NELSON', { x: 145, y: 241.500, h: 20.500, w: 211, ...words }), k.text('B.C.', { x: 143, y: 271.500, h: 20.500, w: 76, track: 0.25, ...words })),
      k.layer('Rim', k.p(this.cut, 'none', M, 7))
    ]
  }
}
