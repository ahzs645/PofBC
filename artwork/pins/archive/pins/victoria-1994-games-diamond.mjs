import { ribbons } from './victoria-1994-games-mark.mjs'

const BLACK = '#1a1a1f'

export default {
  id: 'victoria-1994-games-diamond',
  title: 'XV Commonwealth Games, Victoria 1994, black diamond',
  place: 'Victoria',
  topic: 'games',
  listings: ['960092971634'], lot: true,
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [242, 300], mm: 25, sizeFrom: 'usual', ground: BLACK, when: '1994',
  blurb: 'A black diamond with the Games ribbon bursting out of the top.',
  about: [
    'The V ribbon of the 1994 Commonwealth Games sits on a black diamond and climbs out past its top two sides.',
    'Gold words follow the edges, dipping down one side and up the other. It is one of a boxed set given by Victoria’s Times-Colonist.'
  ],
  details: [
    { part: 'Ribbon', label: 'The Games ribbon', words: 'The long arm in navy and red reaches well beyond the diamond.' },
    { part: 'Lettering', label: 'Round the edge', words: '“XV Commonwealth Games” runs along the two lower sides, with “Victoria” and “1994” on the upper ones.' }
  ],
  links: [
    { label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M45 79Q39 79 43 85L70 123L4 183Q-3 190 4 197L106 295Q114 303 122 295L224 197Q231 190 224 183L171 130Q196 88 240 52Q244 48 240 44L204 2Q200 -2 196 2Q166 32 147 70Q128 57 109 79Z',
  draw(k) {
    const to = (d) => k.shift(k.shift(d, { sx: 0.93, sy: 1.02 }), { x: 22, y: -3 })
    const [short, long, loop] = ribbons(k, { rise: 1, to, line: 2.8 })
    const word = { h: 14, font: 'archivo-narrow-700', fill: k.metal, track: 0.1 }
    const dot = (x, y) => k.c(x, y, 2.8, k.metal)
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Lettering',
        k.pathText('VICTORIA', { ...word, along: 'M25 189L73 144', fit: true }), k.pathText('1994', { ...word, along: 'M170 158L196 184', fit: true }),
        k.pathText('XV COMMONWEALTH GAMES', { ...word, h: 15.5, along: 'M34 206L74 244.500Q114 276 154 244.500L196 202', fit: true }), dot(26, 199), dot(206, 193)),
      k.layer('Ribbon', short, loop, long),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9))
    ]
  }
}
