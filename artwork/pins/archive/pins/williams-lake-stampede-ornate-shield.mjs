import ornate from './prince-george-mr-pg-ornate-shield.mjs'

const [BRONZE, BLUE, BROWN, WHITE] = ['#ad8439', '#2b6ea8', '#4a1f1a', '#f1ede2']

export default {
  id: 'williams-lake-stampede-ornate-shield',
  title: 'Williams Lake Stampede shield',
  place: 'Williams Lake',
  topic: 'festivals',
  listings: ['366769904278'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: ornate.size, mm: ornate.mm, sizeFrom: 'usual', ground: BRONZE,
  blurb: 'A bronc rider waves his hat from inside a parlour-mirror frame.',
  about: [
    'The Williams Lake Stampede gets the full souvenir treatment here: a curly silver frame around a bronze shield, and in the middle a bucking horse with its head down.',
    'The rider is only a few dabs of white and blue, but the thrown-up arm and the hat say everything. Mr. PG of Prince George has a pin in the very same frame.'
  ],
  details: [
    { part: 'Rider', label: 'The rider', words: 'White shirt, blue chaps and one arm in the air, as the rules of the ride ask.' },
    { part: 'Horse', label: 'The bronc', words: 'A dark horse comes down on stiff front legs with its nose almost at its knees.' },
    { part: 'Banner', label: 'Williams Lake Stampede', words: 'The name is left in bare bronze on a blue band across the top of the shield.' },
    { part: 'Frame', label: 'The frame', words: 'Cast silver scrolls run round the shield and end in two leaves at the foot.' }
  ],
  links: [{ label: 'Williams Lake identity', to: { view: 'gallery', logos: 'collected-municipality-williams-lake' } }],
  backing: { pattern: 'smooth', fitting: 'locking-clutch', text: [{ lines: ['JAPAN'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: ornate.cut,
  draw(k) {
    const inset = 'M78 75H154Q158 100 193 109Q197 150 185 185Q168 238 116 272Q64 238 47 185Q35 150 39 109Q74 100 78 75Z'
    const placed = (...art) => `<g transform="matrix(.922 0 0 1.026 3.96 5.2)">${art.join('')}</g>`
    const word = { font: 'archivo-narrow-700', fill: BRONZE }
    const [, frame] = ornate.draw(k)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      frame,
      k.layer('Shield', k.p(inset, k.struck, k.struck, 9), k.p(inset, BRONZE, k.metal, 3)),
      k.layer('Banner', placed(k.p('M82 76H160Q167 103 194 112V128H48V111Q76 103 82 76Z', BLUE), k.text('WILLIAMS LAKE', { x: 121, y: 106, h: 12, w: 84, ...word }), k.text('STAMPEDE', { x: 121, y: 122.500, h: 12, w: 66, ...word }))),
      k.layer('Horse', placed(k.p('M84 195Q88 191 90 189Q98 186 96 180Q104 173 110 178Q113 183 125 184Q131 187 136 180Q134 172 140 172Q148 178 151 188L154 196L148 202Q144 216 137 219Q134 215 138 209L139 197Q132 195 129 201Q124 214 120 224L117.500 222.500Q120 214 123 207L125 201Q120 210 115 220.500L112.500 218.500Q118 208 124 198Q118 197 112 196L109 201Q113 202 114 206L113 211Q110 208 108 207Q102 208 99 206Q102 200 104 194Q98 190 95 188Q92 190 90 192Q92 200 89 207.500L86.500 206Q88 200 84 195Z', BROWN), k.l('M137 176Q145 181 148 194M112 194.500Q119 197 124 194Q126 187 121 183', BRONZE, 1.300)),
        placed(k.text('B.C.', { x: 119, y: 238, h: 11.500, w: 21, font: 'arimo-700', fill: BROWN }))),
      k.layer('Rider', placed(k.p('M110 172L115 166Q121 164 126 168L130 172L132 180Q134 184 130 186Q124 180 118 178Q113 178 110 172Z', BLUE), k.p('M96.500 136.500Q98 130.500 106 130.500Q107 133 98 137.500Z', WHITE), k.l('M102.500 136L108 149', WHITE, 3), k.l('M112 149L103.500 160M121 157L127 166', WHITE, 2.200), k.p('M107 148L114 148L120 154L119 164.500H112L113.500 156Z', WHITE), k.e(119, 147.500, 3, 3.900, WHITE))),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 4))
    ]
  }
}
