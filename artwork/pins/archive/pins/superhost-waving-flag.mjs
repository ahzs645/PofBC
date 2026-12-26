const FLAG = 'artwork/flag/spirit-of-bc-flag.svg'
const LOGO = 'public/identity-collected/superhost/superhost-cipo-colour.svg'
const WHITE = '#eef1f3'

export default {
  id: 'superhost-waving-flag',
  title: 'SuperHost, waving flag', place: 'British Columbia', topic: 'public',
  listings: ['296872248255'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 212], mm: 15, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'The province’s waving flag throws up a shower of stars.',
  about: [
    'SuperHost taught British Columbians in hotels, shops and restaurants how to look after visitors. People who finished the course wore the name on a small pin like this one.',
    'The rippling flag with its bursting sun belonged to the whole province. Here it gives off a spray of little stars.'
  ],
  details: [
    { part: 'Flag', label: 'The waving flag', words: 'Navy, red and yellow pieces, each held in its own thin silver line.' },
    { part: 'Stars', label: 'The stars', words: 'Two dozen tiny stars arc over the flag from one side to the other.' },
    { part: 'SuperHost', label: 'SuperHost', words: 'Thin plain capitals, with a tall S to start.' }
  ],
  uses: [LOGO, FLAG],
  links: [{ label: 'SuperHost identity', to: { view: 'gallery', logos: 'superhost' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M18 0H282Q300 0 300 18V194Q300 212 282 212H18Q0 212 0 194V18Q0 0 18 0Z',
  draw(k) {
    const box = { x: 64, y: 57, w: 157, h: 113 }
    const stars = [[53, 41], [71, 40], [92, 38], [112, 42], [122, 22], [135, 31], [151, 21], [141, 43], [154, 50], [158, 35], [171, 22], [171, 34], [186, 35], [193, 22], [207, 35], [212, 22], [231, 23], [222, 42], [233, 52], [243, 65], [97, 54], [110, 51], [127, 53], [78, 63], [60, 76], [45, 88]]
    const ink = { font: 'jost-400', fill: k.struck, stroke: k.struck, strokeWidth: 0.300 }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Stars', stars.map(([x, y], i) => k.p(k.star(x, y, 4.600, 2, 5, i * 17), k.struck))),
      k.layer('Flag', k.reuse(FLAG, { ...box, all: k.struck }).replace(/ stroke="none"/g, '').replace(/<path /g, `<path stroke="${k.struck}" stroke-width="38" `), k.reuse(FLAG, { ...box, all: k.metal }).replace(/ stroke="none"/g, '').replace(/<path /g, `<path stroke="${k.metal}" stroke-width="22" `), k.reuse(FLAG, { ...box, colours: { '#013366': '#191c3a', '#ad0000': '#a01c26', '#fcba19': '#ecd573' } })),
      k.layer('SuperHost', k.text('S', { x: 85, y: 188, h: 28, font: ink.font, fill: k.struck, stroke: k.struck, strokeWidth: 0.300, align: 'left' }), k.text('UPERHOST', { x: 108, y: 187, h: 18.500, w: 139, align: 'left', ...ink })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 22))
    ]
  }
}
