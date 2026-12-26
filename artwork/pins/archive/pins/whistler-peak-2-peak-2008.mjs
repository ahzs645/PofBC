const RED = '#8e1c22'
const BLACK = '#1c1a1c'
const WHITE = '#e9e9f1'
const SAND = '#e2bf7c'

export default {
  id: 'whistler-peak-2-peak-2008',
  title: 'Peak 2 Peak opening day, 12.12.08',
  place: 'Whistler',
  topic: 'games',
  listings: ['325664547450'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 81], mm: 35, sizeFrom: 'ruler', ground: '#d6aa51', when: '2008',
  blurb: 'A gold bar for the day a gondola joined two mountains.',
  about: [
    'On December 12, 2008, the Peak 2 Peak Gondola began to carry skiers through the air between Whistler and Blackcomb. This bar marks opening day.',
    'Only 2,008 were made, one for each year on the calendar, and the back says so.'
  ],
  details: [
    { part: 'Signpost', label: 'The signpost', words: 'A pointed trail sign turns from red to black to gold as it runs from one peak to the other.' },
    { part: 'Whistler Blackcomb', label: 'Whistler Blackcomb', words: 'The two mountains share a line, one name in heavy letters and the other in light ones.' },
    { part: 'Opening day', label: 'Opening day', words: 'The date reads the same in either order of day and month: 12, 12, 08.' }
  ],
  links: [{ label: 'Whistler identity', to: { view: 'gallery', logos: 'collected-municipality-whistler' } }, { label: 'Tourism Whistler identity', to: { view: 'gallery', logos: 'collected-tourism-whistler' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', text: [{ lines: ['Limited Edition - 2,008 pieces'], x: 0, y: -0.26, style: 'sunk' }] }, backSeen: true,
  cut: 'M4 0H296Q300 0 300 4V77Q300 81 296 81H4Q0 81 0 77V4Q0 0 4 0Z',
  draw(k) {
    const g = k.metal
    const peak = { h: 14.500, font: 'libre-franklin-800', fill: WHITE, stroke: WHITE, strokeWidth: 0.6 }
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Signpost',
        k.p('M6 29.300L20 13.500H132L105.500 45H20Z', RED), k.p('M132 13.500H214L230 29.300L214 45H105.500Z', BLACK),
        k.p('M218 14H279L292.500 30L279 45.500H218L232 29.500Z', SAND, k.struck, 1.400),
        k.p('M233 29.500C239 27 245 25.500 251 25.500Q246 28 245.500 31L255 27.500Q253 30 255 31L262 29C261 24 267 24 274 26C281 28 280 33 270 33Q276 30 270 28C265 27 263 28 264 31L250 34.500Q250 32 251 30.500L240 34Q240 31 243 28.500Q238 28.500 233 29.500Z', g, k.struck, 1.100),
        k.text('PEAK', { x: 66, y: 36.500, w: 75, ...peak }), k.text('2', { x: 118.500, y: 36.500, w: 13, ...peak }), k.text('PEAK', { x: 171.500, y: 36.500, w: 76, ...peak })),
      k.layer('Whistler Blackcomb',
        k.text('WHISTLER', { x: 143.500, y: 59.500, h: 7.600, w: 82, font: 'libre-franklin-800', fill: WHITE, stroke: WHITE, strokeWidth: 0.5 }),
        k.text('BLACKCOMB', { x: 227.500, y: 58.500, h: 7.600, w: 79, font: 'arimo-700', fill: WHITE })),
      k.layer('Opening day', k.text('OPENING DAY 12•12•08', { x: 151.500, y: 76, h: 13, w: 279, font: 'belleza-400', fill: RED, stroke: RED, strokeWidth: 0.9 }))
    ]
  }
}
