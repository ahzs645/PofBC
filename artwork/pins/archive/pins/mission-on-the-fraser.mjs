const BLACK = '#17161a'
const GREEN = '#1f8a35'
const BLUE = '#5fa9b8'

export default {
  id: 'mission-on-the-fraser',
  title: 'District of Mission, On the Fraser', place: 'Mission', topic: 'towns',
  listings: ['297823261932'],
  kind: 'enamel', enamel: 'soft', metal: 'brass', size: [300, 138], mm: 27, sizeFrom: 'ruler', ground: '#b39459', maker: 'Polar Pin',
  cut: 'M9 0H291Q300 0 300 9V129Q300 138 291 138H9Q0 138 0 129V9Q0 0 9 0Z',
  blurb: 'A green tower stands over a bend of the river, beside the district’s name in black.',
  about: ['Mission puts its landmark and its river into one quick sketch. A slim green tower rises from the bank, and the Fraser sweeps past in a few blue strokes.', 'Everything else is left as bare pale gold.'],
  details: [
    { part: 'Tower and river', label: 'Tower and river', words: 'Green strokes make the tower and the hillside. Below them four blue ones bend with the current.' },
    { part: 'Mission', label: 'Mission', words: 'A tall M leads the name. The dots of the i’s are gone to make room for “District of” above.' },
    { part: 'On the Fraser', label: 'On the Fraser', words: 'The river gets its own line, in smaller capitals under the name.' }
  ],
  links: [{ label: 'Mission identity', to: { view: 'gallery', logos: 'collected-municipality-mission' } }],
  backing: { pattern: 'waffle', fitting: 'bare-post', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['POLARPIN.COM', 'CHINA'], style: 'raised' }] }, backSeen: true,
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Tower and river',
        k.p('M226 22Q229 14 230 14Q232 14 233 22L235 27L234 42L236 49Q250 54 262 53Q274 50 281 45Q276 56 262 63Q246 69 231 73Q210 82 191 99Q201 80 220 70Q234 63 240 60Q230 53 218 51Q211 50 206 48Q216 48 225 47L227 40L225 27Z', GREEN),
        k.p('M192 112Q200 94 218 82Q240 73 260 69Q274 64 281 55Q278 69 264 76Q246 81 226 88Q206 96 192 112Z', BLUE),
        k.p('M206 112Q214 99 230 92Q250 87 266 81Q277 76 282 67Q281 80 268 87Q250 94 234 98Q218 103 206 112Z', BLUE),
        k.p('M206 125Q216 111 234 104Q254 98 270 91Q284 84 290 70Q289 85 274 95Q258 104 238 109Q220 114 206 125Z', BLUE)),
      k.layer('Mission', k.text('DISTRICT OF', { x: 127, y: 46.500, h: 9, track: 0.36, font: 'jost-500', fill: BLACK, stroke: BLACK, strokeWidth: 0.700 }), k.text('M', { x: 34, y: 83, h: 46, w: 56, font: 'eb-garamond-700', fill: BLACK }), k.text('ıssıon', { x: 129, y: 83, h: 48, w: 131, font: 'eb-garamond-400', fill: BLACK, stroke: BLACK, strokeWidth: 1.3 })),
      k.layer('On the Fraser', k.text('ON THE FRASER', { x: 103, y: 108, h: 18, w: 168, font: 'eb-garamond-400', fill: BLACK, stroke: BLACK, strokeWidth: 0.8 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
