const SYMBOL = 'artwork/worksafebc/wcb-1983-symbol-reconstruction.svg'
const WHITE = '#efebe6'
const GREEN = '#1f6044'
const BLUE = '#2b66c4'

export default {
  id: 'wcb-focusing-on-ability',
  title: 'Focusing on Ability, WCB', place: 'British Columbia', topic: 'public',
  listings: ['227464261123'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 264], mm: 22, sizeFrom: 'usual', ground: WHITE, maker: 'Kelbert, Vancouver',
  blurb: 'The province shelters a worker between two hands.',
  about: [
    'The Workers’ Compensation Board looked after people hurt on the job in British Columbia. It is now WorkSafeBC. “Focusing on Ability” puts the weight on what a worker can still do.',
    'The board’s symbol is a clever one. The map of the province folds into one protective hand and a second hand closes in from the right, and between them stands a person.'
  ],
  details: [
    { part: 'Symbol', label: 'Province, hands and worker', words: 'The pin gives the 1983 symbol two colours, green for the province and blue for the worker’s head and the second hand.' },
    { part: 'Slogan', label: 'Focusing on Ability', words: 'Rounded gold letters lean forward across the top.' },
    { part: 'WCB', label: 'WCB', words: 'The board’s initials sit in the ocean, off the coast.' }
  ],
  uses: [SYMBOL],
  links: [{ label: 'WorkSafeBC identity', to: { view: 'gallery', logos: 'worksafebc' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['KELBERT', 'VANCOUVER B.C.', 'TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M20 0H280Q300 0 300 20V244Q300 264 280 264H20Q0 264 0 244V20Q0 0 20 0Z',
  draw(k) {
    const ink = { font: 'varela-round-400', slant: 12, fill: k.metal, stroke: k.metal, strokeWidth: 1.500 }
    const edged = (markup) => markup.replace(/ stroke="none"/g, '').replace(/<path /g, `<path stroke="${k.metal}" stroke-width="3.6" stroke-linejoin="round" `)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Slogan', k.text('FOCUSING', { x: 154, y: 46, h: 26, w: 174, ...ink }), k.text('ON ABILITY', { x: 151, y: 83, h: 26, w: 210, ...ink })),
      k.layer('Symbol', edged(k.reuse(SYMBOL, { x: 41, y: 93, w: 241, h: 155.600, all: GREEN })), edged(k.reuse(SYMBOL, { crop: [137.2, 0, 69.825, 127.8], x: 200.700, y: 93, w: 81.300, h: 148.700, all: BLUE })),
        k.p('M72 158L88 155L96 157L95 168L100 180L94 195L86 189L80 175L73 169ZM108 221L120 219L126 226L139 231L145 240L153 246L151 251L138 248L126 239L113 233Z', GREEN, k.metal, 3.200), k.l('M81 164L88 170M88 181L93 184M122 229L132 238', k.metal, 2.600)),
      k.layer('WCB', k.text('WCB', { x: 61, y: 238, h: 31, w: 88, ...ink, slant: 0 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
