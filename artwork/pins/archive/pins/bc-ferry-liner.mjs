const BLACK = '#202426'
const MUSTARD = '#a48c37'
const BLUE = '#3a3f8c'
const RED = '#7c3426'
const GREY = '#57534b'

export default {
  id: 'bc-ferry-liner',
  title: 'B.C. Ferry with two funnels', place: 'British Columbia',
  topic: 'transit',
  listings: ['366727597553'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 124], mm: 32, sizeFrom: 'usual', ground: BLACK,
  blurb: 'It says B.C. FERRY, but the ship above the words looks ready to cross an ocean.',
  about: [
    'This long low pin follows the profile of a grand old passenger ship, with two funnels, tall masts and rigging running down to the bow.',
    'It looks far more like an ocean liner than a car ferry, which is half its charm. The name is set in fine letters on the black panel below.'
  ],
  details: [
    { part: 'Ship', label: 'The ship', words: 'Rows of windows, a lifeboat and two stout funnels line the golden decks.' },
    { part: 'Rigging', label: 'Masts and rigging', words: 'A blue sail-like shape fills the space between the foremast and the bow.' },
    { part: 'Name', label: 'B.C. FERRY.', words: 'Thin raised capitals with a full stop at the end.' }
  ],
  links: [{ label: 'BC Ferries identity', to: { view: 'gallery', logos: 'bc-ferries' } }],
  backing: { pattern: 'waffle', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M0 56Q1 50 8 49L20 45L50 43Q58 40 60 30L61 12Q63.500 6 66 12Q70 28 78 40Q82 43 88 42L108 43L112 40Q117 37 120 41L124 43H130Q135 42 135 34V27Q137 21 145 21Q153 21 153 28V34Q154 42 162 42H168Q173 42 173 34V24Q176 18 183 18Q191 19 192 25V34Q193 41 202 41H213Q219 38 222 30L231 3Q234 -1.500 238 2L241 9L290 45L298 47Q301 48 300 53L290 86L287 120Q286.500 124 282 124H6Q2 124 2 120L1 88L0 70Z',
  draw(k) {
    const dark = (d) => k.p(d, BLACK)
    const row = (n, x, y, w, h, step) => k.repeat(n, (i) => dark(k.rect(w, h, 0, +(x + i * step).toFixed(1), y)))
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Rigging', k.p('M63.500 14Q67 30 76 47H60Q63 34 63.500 14Z', GREY), k.p('M236 8L284 47L262 50L236 48L221 43Q229 28 236 8Z', BLUE), k.l('M236 10L250 49M236 10L268 49M224 38L236 40', k.metal, 1.8), k.p('M237 48L239 41H255L260 49V54H242Z', MUSTARD, k.metal, 2)),
      k.layer('Ship',
        k.p('M4 54L22 48H56L60 50H234L262 55L296 51L293 65Q240 76 160 80.500Q80 83 3 80Z', MUSTARD),
        dark('M3 83Q80 86 160 84Q240 79 292 69L288 85Q220 90 150 90Q60 90 3 86Z'),
        k.l('M5 52Q120 53 238 52M4 60.500Q110 62 222 60L296 53M4 68.500H150', k.metal, 1.8),
        row(16, 5, 63, 7, 4, 9.2), dark(k.rect(27, 6, 0, 54, 53.500)), dark(k.rect(28, 6, 0, 114, 53.500)), dark('M4 71.500H34L30 74H4Z'), k.repeat(6, (i) => k.l(`M${85 + i * 5} 53V60`, BLACK, 1.8)), k.repeat(4, (i) => k.l(`M${161 + i * 22} 53V60`, k.metal, 2)),
        k.repeat(6, (i) => dark(k.rect(4, 1.6, 0, 158 + i * 11, 64))), dark('M112 48V45Q115 42 119 45V48Z'),
        k.p('M139 29Q145 26 150 29V34H139ZM177 26Q183 23 188 26V32H177Z', BLACK), k.p('M139 37H150L152 48H138ZM177 35H188L190 48H176Z', RED), k.l('M139 45L149 38M177 44L188 36', k.metal, 1.6), k.c(114, 75, 1.4, BLACK), k.c(232, 71, 1.4, BLACK)),
      k.layer('Name', dark('M5 90Q60 93.500 140 93.500Q220 93 286 88.500L283.500 119.500H5.500Z'), k.text('B.C. FERRY.', { x: 149, y: 111, h: 13.500, w: 148, font: 'arimo-400', track: 0.35, fill: k.metal }))
    ]
  }
}
