const EDGE = '#d9d8d3'
const RED = '#b3141b'
const GOLD = '#d98a1e'
const WHITE = '#f3efec'
const [DARK, DEEP, MID, PALE, LIGHT] = ['#5c2a20', '#74392b', '#935343', '#ab6d59', '#c08a74']
const ID = 'beijing-2008-bc-canada-pavilion'

export default {
  id: ID,
  title: 'British Columbia Canada Pavilion, Beijing',
  place: 'British Columbia',
  topic: 'games',
  listings: ['147679712294'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 230], mm: 36, sizeFrom: 'ruler', ground: EDGE,
  blurb: 'A great copper ring you can see right through, stamped Beijing.',
  about: [
    'British Columbia took a pavilion of its own to Beijing, and this pin is its souvenir. A sweeping ring in the colours of copper stands over a red banner, and the middle of the ring is cut right out of the metal.',
    'The pavilion is named in English, and the city in English and Chinese.'
  ],
  details: [
    { part: 'Ring', label: 'The ring', words: 'Bands of brown and copper wind round the opening like the seats of a stadium.' },
    { part: 'Banner', label: 'The banner', words: '“British Columbia Canada Pavilion” runs along a red strip, with Beijing below it.' },
    { part: 'Beijing', label: '北京', words: 'The city’s name in brushed gold characters. The edge of the pin steps out to make room for them.' }
  ],
  links: [],
  backing: { pattern: 'smooth' }, fittingColor: '#d6aa51', backSeen: true,
  cut: 'M150 0C232 0 298 34 298 78C298 90 296 99 292 107L298 110L296 124L300 130V186Q300 188 298 188H288L292 206L252 222L233 229L218 225L184 223L175 214L157 230L131 198L135 188H52Q50 188 50 186V141C22 130 0 106 0 76C0 34 64 0 150 0Z',
  openings: ['M139 39C190 39 230 56 230 77C230 97 190 109 139 109C88 109 49 97 49 77C49 56 88 39 139 39Z'],
  post: { x: 0, y: -0.1 },
  draw(k) {
    const ring = 'M150 4C230 4 293 37 293 78C293 92 290 101 284 111H290L288 124L294 134H56C26 126 5 104 5 77C5 37 70 4 150 4Z'
    return [
      k.layer('Ground', k.p(this.cut, EDGE)),
      k.layer('Ring',
        k.p(ring, DARK), `<clipPath id="ring"><path d="${ring}"/></clipPath><g clip-path="url(#ring)">` +
        k.p('M112 6C54 14 14 42 12 78C12 100 28 122 58 134C36 118 26 100 26 80C28 48 66 18 124 10Z', MID) + k.p('M100 14C58 24 34 48 32 78C32 100 44 120 66 134C52 116 46 98 46 80C46 56 66 34 104 20Z', PALE)
        + k.p('M80 134C50 112 38 96 38 78C38 44 90 20 150 20C206 20 246 46 246 78C246 100 220 120 190 134Z', DEEP) + k.l('M86 24C58 36 42 56 42 80C42 98 50 112 62 124M60 18C34 34 20 54 20 80C20 98 28 112 42 124', DARK, 1.600)
        + k.p('M186 18C214 24 238 46 242 78C243 100 234 112 226 122H262C274 106 276 88 270 72C262 46 230 28 186 18Z', MID) + k.p('M206 24C236 36 252 54 254 78C254 98 246 110 240 120H254C264 104 266 88 260 70C252 50 232 34 206 24Z', LIGHT) + k.l('M200 24C230 36 246 54 248 80C248 98 242 110 234 120M214 24C246 38 262 58 264 82C264 98 258 110 252 120', DEEP, 1.600)
        + k.p('M56 120H190L206 110L214 100H284V111H292V134H54Z', PALE) + k.p('M50 106H72L82 120H48Z', MID) + k.l('M52 109H72M50 114H76', LIGHT, 1.800) + k.p('M206 108H296V114H200ZM196 118H296V125L270 127L200 124Z', LIGHT) + k.l('M206 106L232 112H292M196 117L228 121H290M210 101H244', DARK, 1.800) + '</g>'),
      k.layer('Banner', k.p('M55 135.500H294V181H284L287 202L250 217L232 223L219 219L186 218L175 207L158 223L138 197L142 181H55Z', RED), k.l('M60 156.500H288', '#7d0d13', 1.600),
        k.text('British Columbia Canada Pavilion', { x: 174, y: 150.500, h: 11, w: 226, font: 'arimo-400', fill: WHITE }), k.text('Beijing', { x: 111, y: 174, h: 11.500, w: 47, font: 'arimo-400', fill: WHITE, stroke: WHITE, strokeWidth: 0.4 })),
      k.layer('Beijing', k.p(k.traced(ID, 'beijing'), GOLD)),
      k.layer('Rim', this.openings.map((d) => k.p(d, 'none', EDGE, 3)).join(''))
    ]
  }
}
