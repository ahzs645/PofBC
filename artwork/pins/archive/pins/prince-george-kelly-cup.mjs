import { rings } from '../shared/pg-golf-curling.mjs'

const NAVY = '#20277f'
const WHITE = '#f1ede2'

export default {
  id: 'prince-george-kelly-cup',
  title: 'Kelly Cup, Prince George Golf & Curling Club',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['198353708422'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 248], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'A big silver trophy beside the club’s curling rings and golf tee.',
  about: ['The Kelly Cup was played for at the Prince George Golf & Curling Club, and the trophy itself takes up a third of this pin.', 'Next to it are the club’s rings, where the button of a curling sheet doubles as a golf ball on a tee.'],
  details: [
    { part: 'Trophy', label: 'The Kelly Cup', words: 'Curled handles, a chased bowl and a tall engraved plinth, all in bare silver metal.' },
    { part: 'Rings', label: 'Rings and tee', words: 'Blue, white and red rings with a golf tee cutting through the lower edge.' },
    { part: 'Club', label: 'The club’s name', words: 'PRINCE GEORGE is spaced wide over GOLF & CURLING CLUB, each line set to the same length.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'woven', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M0 43Q0 39 4 39H24Q25 26 39 26L54 24V18Q51 10 60 8L65 5V0H75V5L81 8Q88 11 84 18V24L99 26Q113 26 113.500 40L118.500 42A100 100 0 0 1 299 101L300 243Q300 248 295 248H5Q0 248 0 243Z',
  draw(k) {
    const m = k.metal
    const mirror = (d) => d + k.shift(d, { sx: -1, x: 138 })
    // Chasing on the bowl and the plinth.
    const marks = (x, y, w, h, n, seed) => k.l(Array.from({ length: n }, (_, i) => {
      const a = (i * 0.618 + seed) % 1, b = (i * 0.382 * 1.7 + seed) % 1
      return `M${(x + a * w).toFixed(1)} ${(y + b * h).toFixed(1)}q${i % 2 ? 3 : -2} 2 ${i % 3 ? 1 : 4} 5`
    }).join(''), k.struck, 1.500)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Rim', k.p(this.cut, 'none', m, 7), k.p(k.rect(300, 8, 0, 0, 243), m)),
      k.layer('Rings', k.move(199, 101, rings(k, { navy: NAVY, white: WHITE, ball: 27, w: 3 }))),
      k.layer('Trophy',
        k.p(mirror('M44 30Q29 24 26 39Q25 55 41 69Q53 79 57 88M44 30Q36 31 38 38Q43 40 42 34M49 71Q44 73 43 67Q46 62 49 67M57 88Q50 93 49 87Q52 83 55 87'), 'none', m, 2.800),
        k.p('M54 24V18Q51 10 60 8L65 6V1H75V6L80 8Q88 11 84 18V24Z', m), k.p('M41 27Q55 22 69 24Q84 22 97 27L94 50Q89 74 80 90Q74 102 73 110V119L77 125Q79 132 75 138H63Q59 132 61 125L65 119V110Q64 102 58 90Q49 74 44 50Z', m),
        k.p(mirror('M37 138L36 128Q38 123 41 127Q41 132 46 138Z'), m), k.p('M27 138H111V149H104V188L112 199H26L34 188V149H27Z', m), k.p('M24 199H114V232L122 245H14L24 232Z', m),
        marks(49, 32, 40, 6, 26, 0.1), marks(58, 48, 20, 22, 26, 0.4), marks(39, 152, 58, 32, 70, 0.2), k.l('M58 13H80M57 19H81M65 110H73M62 125H76M29 143.500H109M36 150.500H102M31 193H107', k.struck, 1.200)),
      k.layer('Plate', k.p(k.rect(86, 32, 0, 26, 199.500), NAVY), k.text('KELLY CUP', { x: 69, y: 224.500, h: 18, w: 79, font: 'jost-500', fill: m, stroke: m, strokeWidth: 0.900 })),
      k.layer('Club', k.text('PRINCE GEORGE', { x: 205, y: 222, h: 14, w: 157, font: 'jost-500', track: 0.18, fill: k.struck, stroke: k.struck, strokeWidth: 0.700 }), k.text('GOLF & CURLING CLUB', { x: 206, y: 239, h: 12, w: 168, font: 'jost-500', track: 0.06, fill: k.struck, stroke: k.struck, strokeWidth: 0.700 }))
    ]
  }
}
