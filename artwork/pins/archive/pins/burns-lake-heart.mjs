const ID = 'burns-lake-heart'
const [BLUE, BLACK] = ['#1b2a8c', '#1c1b1f']

export default {
  id: ID,
  title: 'Burns Lake, Heart of the Lakes District',
  place: 'Burns Lake',
  topic: 'north',
  listings: ['257716937017'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 275], mm: 28, sizeFrom: 'usual', ground: '#c3c8cc',
  blurb: 'A leaping fish and a loon share one deep blue heart.',
  about: [
    'Burns Lake calls itself the Heart of the Lakes District, and its pin takes the words at face value. The whole picture sits inside a blue heart.',
    'A fish arches out of the water on the left. A loon glides past in front of it, and its bill reaches right out to the edge of the metal.'
  ],
  details: [
    { part: 'Fish', label: 'The fish', words: 'Its body is a pattern of bars, ovals and curved lines, dark against the silver.' },
    { part: 'Loon', label: 'The loon', words: 'The chequered back, the banded neck and the long straight bill are all there.' },
    { part: 'Name', label: 'Burns Lake', words: 'Typewriter letters sit in the dip of the heart, with “Heart of the Lakes District” in italics below the water.' }
  ],
  links: [
    { label: 'Burns Lake identity', to: { view: 'gallery', logos: 'collected-municipality-burns-lake' } },
    { label: 'Burns Lake Airport identity', to: { view: 'gallery', logos: 'collected-airport-cypz' } }
  ],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M66 0H231Q232 20 233.500 32Q236 37 244 40Q268 50 282 72Q296 96 297.500 134Q300 137 300 141Q300 145 296.500 148Q286 184 268 206Q257 218 250.500 230V275H25V230Q26 218 32 211Q22 186 11 160Q0 134 0 112Q2 74 32 49Q46 38 66 32Z',
  draw(k) {
    const m = k.metal
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Heart', k.p(k.traced(ID, 'blue'), BLUE)),
      k.layer('Fish', k.p(k.traced(ID, 'fish'), BLACK)),
      k.layer('Loon', k.p(k.traced(ID, 'loon'), BLACK), k.p('M249 144Q258 139.500 284 139.500V141Q262 142 250.500 147Z', BLACK)),
      k.layer('Water', k.p('M36 221.500Q62 219.500 98 222.500Q122 224.500 146 226.500Q188 227.500 238 224Q236 233.500 229 235.500Q212 236 200 234Q176 234 154 233Q134 228 112 225.500Q74 223 36 224Z', BLUE),
        k.l('M154 230.500H164M173 229.500H182M190 230L199 229M208 229L215 227.500M209 232.500H214M223 229L231 226.500', m, 2.400)),
      k.layer('Name', k.text('Burns Lake', { x: 148, y: 27, h: 14.500, w: 143, font: 'courier-prime-700', fill: BLUE, stroke: BLUE, strokeWidth: 0.800 }),
        k.text('Heart of the Lakes District', { x: 139, y: 256.500, h: 13, w: 204, font: 'tinos-700i', fill: BLUE })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
