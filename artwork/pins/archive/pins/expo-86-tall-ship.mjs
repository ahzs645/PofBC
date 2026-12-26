const BLUE = '#0a4fa3'
const GREEN = '#2f8240'
const WHITE = '#eef1f6'
const ID = 'expo-86-tall-ship'
export const WORDMARK = 'public/identity-collected/expo-86-corporation/expo86-1986-wordmark-rebuilt.svg'

/** The fair's wordmark as an enamel pin carries it: coloured letters in a metal line, with metal in the counters named and a thin cut edge. */
export function wordmark(k, { x, y, w, h, fill, line = 3, metal = k.metal, wells = 'EP86', edge = 0.7 }) {
  const at = (sx, sy) => [x + (sx - 42.88) * w / 658.5, y + (sy - 33) * h / 138.5]
  const well = { E: [90, 102, 46, 48], P: [306, 84, 24, 22], 8: [559, 98, 30, 50], 6: [650, 120, 27, 25] }
  const back = [...wells].map((name) => { const [cx, cy, rx, ry] = well[name]; const [a, b] = at(cx, cy); return k.e(+a.toFixed(1), +b.toFixed(1), +(rx * w / 658.5).toFixed(1), +(ry * h / 138.5).toFixed(1), metal) })
  const letters = (all) => k.reuse(WORDMARK, { x, y, w, h, all })
  return [`<g stroke="${metal}" stroke-width="${(2 * line * 658.5 / w).toFixed(1)}">${letters(metal)}</g>`, back.join(''), `<g stroke="${k.struck}" stroke-width="${(2 * edge * 658.5 / w).toFixed(1)}">${letters(k.struck)}</g>`, letters(fill)]
}

export default {
  id: ID,
  title: 'Expo 86 tall ship', place: 'Vancouver', topic: 'expo-pne',
  listings: ['385641015893'],
  kind: 'enamel', enamel: 'hard', metal: 'silver', size: [300, 263], mm: 27, sizeFrom: 'ruler', ground: GREEN, when: '1986',
  cut: 'M0 152L13 146L19 140V74L30 67L41 61L55 65L70 61L79 58L89 62L98 54L112 39L130 23L141 14L137 8L140 4L160 1L172 0L195 12L214 21L226 31L235 42L239 52L251 53L256 60L266 60L279 65L291 60L299 58L300 62V250Q300 263 287 263H33Q19 263 19 249V167L2 160Z',
  blurb: 'A square-rigged ship under full sail breaks out of its frame.',
  about: [
    'Transportation was the theme of Expo 86, and this pin gives it a sailing ship. Her masts rise through the top of the badge and her bowsprit pokes out past the left side.',
    'She sails on a band of blue that carries the fair’s name in white.'
  ],
  details: [
    { part: 'Sails', label: 'The sails', words: 'Every sail is its own cell of white enamel, with short metal lines for the reef points and rigging.' },
    { part: 'Hull', label: 'The hull', words: 'A dark brown side sits over a strip of red.' },
    { part: 'Mountains', label: 'Sunlit ridge', words: 'A thin gold line runs along the tops of the green hills behind.' },
    { part: 'Expo 86', label: 'Expo 86', words: 'The rounded wordmark fills the water, white inside silver outlines.' }
  ],
  uses: [WORDMARK],
  links: [{ label: 'Expo 86', to: { view: 'events', event: 'expo-86' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.24, h: 0.14 }], text: [{ lines: ['TM'], style: 'raised' }] }, backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Mountains', t('green', GREEN), k.l('M24 75.500L40 69L59 73L83 65M90 67.500L101 63M258 66L264 64L280 70L294 66', '#d39a2d', 4)),
      k.layer('Water', k.p('M22.500 181H57L65 190H259L268 179H296.500V248Q296.500 259.500 285 259.500H34Q22.500 259.500 22.500 248Z', BLUE)),
      k.layer('Sails', k.p(k.traced(ID, 'white'), WHITE, k.struck, 0.9)),
      k.layer('Hull', k.p(k.traced(ID, 'hull'), '#43211a', k.struck, 0.7), k.p('M58 178.500L100 180.500Q170 182 210 178L266 169.500L259 185H66Z', '#b3201f'), k.p('M147 6L169 3L167.500 9.500L153 8.500Z', '#b3201f')),
      k.layer('Expo 86', wordmark(k, { x: 39.500, y: 199, w: 244, h: 49.500, fill: WHITE, line: 3.2 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
