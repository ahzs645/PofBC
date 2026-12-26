import { oldGamesMark } from './bc-games-spirit-lives-on.mjs'

const WHITE = '#eceee8'
const BLUE = '#2a62a4'

export default {
  id: 'port-alberni-bc-games-1992-bctv',
  title: 'BCTV at the 1992 BC Games, Port Alberni',
  place: 'Port Alberni',
  topic: 'games',
  listings: ['133192799277'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [235, 300], mm: 22, sizeFrom: 'usual', ground: WHITE, when: '1992',
  blurb: 'BCTV’s rainbow dogwood goes to Port Alberni for the Games.',
  about: [
    'The television station BCTV made its own shield when the BC Games were held in Port Alberni in 1992. A blue sash with the city’s name climbs across clean white enamel.',
    'The station’s letters and dogwood are at the top. The Games torch and flag are at the foot in plain gold.'
  ],
  details: [
    { part: 'Dogwood', label: 'The dogwood', words: 'A white flower divides its circle into yellow, green, blue, plum and red.' },
    { part: 'BCTV', label: 'BCTV', words: 'The four letters are drawn as one ribbon with a blue line running through the gold.' },
    { part: 'Band', label: 'Port Alberni', words: 'The host’s name is in thin gold capitals on blue.' },
    { part: 'Games mark', label: 'BC Games', words: 'The torch and rippling flag of the Games in bare metal.' }
  ],
  links: [
    { label: 'Port Alberni identity', to: { view: 'gallery', logos: 'collected-municipality-port-alberni' } },
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } }
  ],
  backing: { pattern: 'pebbled', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M2 0H233Q235 0 235 2V176C235 250 184 300 117.500 300C51 300 0 250 0 176V2Q0 0 2 0Z',
  draw(k) {
    const m = k.metal
    const mark = oldGamesMark(k, { flag: m, flame: m, torch: m, letters: m, line: k.struck, ring: m, width: 1.8 })
    const outer = 'M82.500 14V50A18 18 0 1 0 100.500 32Q95 32 90.500 34.500M146 32H138A18 18 0 0 0 138 68H148M153.500 14V50Q153.500 68 171 69.500M157 32H182V69.500Q212 67 212.500 28'
    const inner = 'M88.800 14V50A11.700 11.700 0 1 0 92 42M145 38.400H138A11.700 11.700 0 0 0 138 61.700H147M160.500 14V50Q160.500 61 170 62.500M162 38.400H177M190 28V60Q205 55 206 28'
    const [cx, cy, r] = [40, 52, 32]
    const rim = (a) => `${(cx + r * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(cy - r * Math.cos(a * Math.PI / 180)).toFixed(1)}`
    const five = (d) => Array.from({ length: 5 }, (_, i) => k.shift(d, { x: cx, y: cy, turn: 72 * i })).join('')
    const petal = 'M0 0L-10 -11Q-13 -17 -6 -23L0 -26L6 -23Q13 -17 10 -11Z'
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Dogwood',
        ['#2f7a3d', '#3f74bd', '#4b2a3c', '#9c2027', '#e2b41f'].map((fill, i) => k.p(`M${cx} ${cy}L${rim(72 * i)}A${r} ${r} 0 0 1 ${rim(72 * i + 72)}Z`, fill, m, 2.400)).join(''),
        k.p(five(petal), WHITE, m, 5), k.p(five(petal), WHITE), k.l(five('M-4 -13Q0 -23 4 -13'), m, 1.500), k.c(cx, cy, r, 'none', m, 3.600), k.c(cx, cy, 6, '#17130f', m, 1.600)),
      k.layer('BCTV', `<g transform="matrix(1.055 0 0 1.03 -3 5)">${k.l(outer, m, 11.5)}${k.l(inner, m, 5)}${k.l(outer, BLUE, 3.4)}</g>`),
      k.layer('Year', k.text('1992', { x: 38, y: 130, h: 19, w: 52, font: 'rokkitt-500', fill: m, stroke: m, strokeWidth: 0.8 })),
      k.layer('Band', k.p('M0 169L235 77V141L0 236Z', BLUE, m, 4), k.text('PORT ALBERNI', { x: 121, y: 163, h: 24, w: 208, font: 'jost-400', turn: -21.700, slant: -8, fill: m, stroke: m, strokeWidth: 1.2 })),
      k.layer('Games mark', `<g transform="translate(42 195) scale(0.625 0.740)">${mark.flag}${mark.torch}${mark.flame}${mark.letters}</g>`),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}
