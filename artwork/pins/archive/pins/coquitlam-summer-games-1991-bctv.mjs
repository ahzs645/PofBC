import { oldGamesMark } from './bc-games-spirit-lives-on.mjs'

const DARK = '#2b2c31'

export default {
  id: 'coquitlam-summer-games-1991-bctv',
  title: 'BCTV at the 1991 BC Games, Coquitlam',
  place: 'Coquitlam',
  topic: 'games',
  listings: ['133192804819'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [238, 300], mm: 22, sizeFrom: 'usual', ground: DARK, when: '1991',
  blurb: 'A television station’s shield for the 1991 Summer Games.',
  about: [
    'BCTV put its own dogwood on this shield when the BC Games came to Coquitlam in 1991. The station’s ribbon letters share the top, and the Games torch has the foot.',
    'The metal is bright brass against a dark speckled ground, with the host city across the middle on a slanting band.'
  ],
  details: [
    { part: 'BCTV', label: 'BCTV', words: 'Each letter is a double line that turns without a corner, beside a dogwood inside a circle.' },
    { part: 'Band', label: 'Coquitlam 1991', words: 'The host and year climb from left to right, cut into the brass.' },
    { part: 'Games mark', label: 'BC Games', words: 'The torch and rippling flag of the Games, small enough to hide under a fingertip.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Coquitlam identity', to: { view: 'gallery', logos: 'collected-municipality-coquitlam' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M2 0H236Q238 0 238 2V190C238 252 188 300 119 300C50 300 0 252 0 190V2Q0 0 2 0Z',
  draw(k) {
    const m = k.metal
    const mark = oldGamesMark(k, { flag: m, flame: m, torch: m, letters: m, line: DARK, ring: DARK, width: 3 })
    const outer = 'M82.500 14V50A18 18 0 1 0 100.500 32Q95 32 90.500 34.500M146 32H138A18 18 0 0 0 138 68H148M153.500 14V50Q153.500 68 171 69.500M157 32H182V69.500Q212 67 212.500 28'
    const inner = 'M88.800 14V50A11.700 11.700 0 1 0 92 42M145 38.400H138A11.700 11.700 0 0 0 138 61.700H147M160.500 14V50Q160.500 61 170 62.500M162 38.400H177M190 28V60Q205 55 206 28'
    return [
      k.layer('Ground', k.p(this.cut, DARK)),
      k.layer('BCTV',
        k.l(outer, m, 6.600), k.l(inner, m, 3.200),
        k.move(41, 44, Array.from({ length: 5 }, (_, i) => k.p(k.shift('M-17 -20C-10 -26 10 -26 17 -20C10 -17 4 -13 0 -13C-4 -13 -10 -17 -17 -20Z', { turn: 180 + 72 * i, scale: 1.12 }), m) + k.l(k.shift('M-3.600 -10V-16Q0 -21 3.600 -16V-10', { turn: 72 * i }), m, 3.400) + k.l(k.shift('M0 -21V-31', { turn: 72 * i }), DARK, 3.200)).join(''))),
      k.layer('Band', k.p('M0 166L238 78V131L0 220Z', m), k.text('COQUITLAM 1991', { x: 120, y: 161, h: 32, w: 216, font: 'saira-500', turn: -20.3, slant: 24, fill: DARK, stroke: DARK, strokeWidth: 1.8 })),
      k.layer('Games mark', `<g transform="translate(30.500 192.500) scale(0.62)">${mark.flag}${mark.torch}${mark.flame}${mark.letters}</g>`),
      k.layer('Rim', k.p(this.cut, 'none', m, 12))
    ]
  }
}
