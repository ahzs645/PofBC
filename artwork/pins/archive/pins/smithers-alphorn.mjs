const ID = 'smithers-alphorn'
const [SAND, NAVY, BLACK] = ['#ab9a5b', '#1b3f63', '#191919']

export default {
  id: ID,
  title: 'Smithers alphorn player', place: 'Smithers', topic: 'north',
  listings: ['357350745051'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 180], mm: 28, sizeFrom: 'ruler', ground: SAND,
  blurb: 'An alphorn player sounds a very long horn below the town’s mountain.',
  about: ['Smithers gave itself an alpine look, and the figure that goes with it plays an alphorn. Here the horn sweeps most of the way across the pin.', 'The player’s head sticks up past the skyline, so the top edge follows the mountain and then the hat.'],
  details: [
    { part: 'Player', label: 'The alphorn player', words: 'A black figure lit from one side, with the bright half left as bare gold.' },
    { part: 'Mountain', label: 'The mountain', words: 'A strip of dark blue ridge with snow gullies picked out in fine gold lines.' },
    { part: 'Name', label: 'Smithers, B.C.', words: 'Chunky dark letters on a band of polished gold, with Canada spaced out below.' }
  ],
  links: [{ label: 'Smithers identity', to: { view: 'gallery', logos: 'collected-municipality-smithers' } }, { label: 'Smithers Regional Airport identity', to: { view: 'gallery', logos: 'collected-airport-cyyd' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M6 86Q6 81 11 79L78 51Q112 39 134 22Q150 10 166 11Q178 13 187 20Q193 22 195 14Q196 0 208 0Q219 1 220 13Q223 17 230 17Q250 17 262 28Q270 34 273 42Q282 47 290 55Q294 58 294 63L300 172Q300 180 292 180H8Q0 180 0 172Z',
  draw(k) {
    const line = (d, w = 1.800) => k.l(d, k.metal, w)
    return [
      k.layer('Ground', k.p(this.cut, SAND)),
      k.layer('Mountain',
        k.p('M6 82L78 48Q112 36 134 20Q150 6 166 9Q180 11 190 22L181 25Q172 20 165 20L161 25Q150 22 149 29Q151 41 141 43L134 35L130 44L119 42Q112 50 106 56L95 60L82 60L100 48L60 69L54 70Q60 63 66 61L22 78Z', NAVY, k.metal, 2),
        k.p('M221 14Q250 15 264 27Q271 34 274 41Q284 47 295 57V63Q282 56 270 45L262 36L252 28L248 37L238 31L224 33Z', NAVY, k.metal, 2),
        line('M118 41L128 33M155 14L172 21M160 18L150 24M88 57L104 50M240 22L252 27M243 27L250 31M259 40L272 55', 1.500)),
      k.layer('Horn', k.p('M22 98Q28 97 28 105Q48 111 78 100Q130 78 184 22L189 25Q140 82 90 106Q60 117 30 112Q15 112 16 105Q17 99 22 98Z', k.metal, k.struck, 1.500), k.e(21.500, 105, 4.500, 6, BLACK)),
      k.layer('Player', k.p('M187 22L193 24L197 18L196 11Q198 2 208 2Q218 4 219 13L222 17L224 34L225 52L227 62L224 84L221 101L219 108Q216 113 200 112L197 108L203 97L204 82L196 67L197 40L190 34Z', k.metal, k.metal, 1.500), k.p(k.traced(ID, 'player'), BLACK)),
      k.layer('Name', k.p('M3 124H297L299 152H1Z', k.metal), k.p(k.traced(ID, 'name'), '#15393f'), k.text('CANADA', { x: 150, y: 170, h: 11, w: 268, track: 2.400, font: 'jost-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.6 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
