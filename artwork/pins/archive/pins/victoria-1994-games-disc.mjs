import { ribbons } from './victoria-1994-games-mark.mjs'

const BLACK = '#1a1a1f'

export default {
  id: 'victoria-1994-games-disc',
  title: 'XV Commonwealth Games, Victoria 94, gold disc',
  place: 'Victoria',
  topic: 'games',
  listings: ['960092971634'], lot: true,
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [252, 300], mm: 25, sizeFrom: 'usual', ground: BLACK, when: '1994',
  blurb: 'The Games ribbon breaks out of a gold medal with a black ring.',
  about: [
    'The ribbon of the 1994 Commonwealth Games lies across a gold disc, like a medal with its ribbon thrown over the front.',
    'The long arm runs clear past the edge at the top. It is one of a boxed set given by Victoria’s Times-Colonist.'
  ],
  details: [
    { part: 'Ribbon', label: 'The Games ribbon', words: 'Two striped arms cross as a V for Victoria, in navy, gold and red.' },
    { part: 'Disc', label: 'The gold disc', words: 'Plain satin gold in the middle makes the ribbon stand out.' },
    { part: 'Lettering', label: 'The ring', words: 'It reads “XV Commonwealth Games • Victoria 94” in raised gold on black.' }
  ],
  links: [
    { label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M38 57Q32 57 36 62L50 75.800A125.500 125.500 0 1 0 214 86.200L250 50Q254 46 250 42L212 2Q208 -2 204 2Q176 28 154 58Q128 52 104 57Z',
  draw(k) {
    const to = (d) => k.shift(k.shift(d, { sx: 0.93, sy: 1.02 }), { x: 32, y: -3 })
    const [short, long, loop] = ribbons(k, { rise: 19, to, line: 2.8 })
    const [cx, cy] = [126, 174.500]
    const word = { cx, cy, r: 114, h: 16, inside: true, font: 'archivo-narrow-700', fill: k.metal, track: 0.1 }
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Disc', k.c(cx, cy, 86, k.metal)),
      k.layer('Lettering',
        k.arcText('XV COMMONWEALTH GAMES', { ...word, at: 236, span: 142 }),
        k.arcText('VICTORIA 94', { ...word, at: 97, span: 72 }),
        k.c(cx + 107 * Math.sin(149 * Math.PI / 180), cy - 107 * Math.cos(149 * Math.PI / 180), 3.2, k.metal)),
      k.layer('Ribbon', short, loop, long),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9))
    ]
  }
}
