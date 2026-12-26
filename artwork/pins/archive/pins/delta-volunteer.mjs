const GREEN = '#0f5233'
const WHITE = '#f1eee4'
const BLACK = '#1d1c1a'

export default {
  id: 'delta-volunteer',
  title: 'Delta volunteer', place: 'Delta',
  topic: 'towns',
  listings: ['325231720713'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 290], mm: 25, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'A gold V for volunteer stands behind Delta’s triangle, with a star bursting out of the top.',
  about: ['Delta thanked its volunteers with a pin built from two letters: a tall gold V, and the triangle of the Greek letter delta that gives the city its emblem.', 'The arms of the V rise at the top and its point drops out below the ribbon.'],
  details: [
    { part: 'Emblem', label: 'The Delta triangle', words: 'Broad green bands fold round a triangle, the emblem Delta also wears on its shield.' },
    { part: 'V', label: 'V for volunteer', words: 'The polished gold V runs behind everything, from its two square arms to its point.' },
    { part: 'Star', label: 'The star', words: 'A little burst of gold rays shoots from the top of the triangle.' },
    { part: 'Ribbon', label: 'Volunteer', words: 'The word curves across a white ribbon with folded ends.' }
  ],
  links: [
    { label: 'Delta identity', to: { view: 'gallery', logos: 'collected-municipality-delta' } },
    { label: 'Flag of Delta', to: { view: 'flags', flag: 'commons-flag-of-delta-british-columbia' } }
  ],
  backing: { pattern: 'waffle' }, backSeen: true,
  cut: 'M75 4L101 66L139 64L120 39.500L132 33L119 28L120 23L133 22L130 10L134 7L142 17L144 0H150L152 17L161 7L165 10L160 22L174 25L181 31L200 69L225 4L263 46L230 122L254 165L236 200L262 192L267 202L284 196L288 214L300 226L286 240L256 252L250 245Q210 254 168 254L153 290H145L129 254Q88 254 50 245L44 252L14 240L0 226L12 214L16 196L33 202L38 192L66 200L48 165L70 122L37 46Z',
  draw(k) {
    const M = k.metal
    const S = k.struck
    const front = 'M38 193Q150 230 262 193L279 236Q150 270 21 236Z'
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('V', k.p('M75 5L100 66L70 122L38 46ZM225 5L262 46L230 122L200 69Z', M, S, 2.6), k.p('M129 252H168L149 291Z', M, S, 2.6)),
      k.layer('Emblem',
        k.p('M101 65.500L142 64L147 68L174 38L181 32L200 69L230 122L254 165L234 202H68L48 165Z', GREEN, M, 5),
        k.p('M147 70L207 166H88Z', S, M, 3),
        k.p('M147 78L160 104M147 78L134 104', 'none', M, 3),
        k.p('M121 120L138 163H161L176 120', 'none', M, 5),
        k.c(148, 124.500, 23, S, M, 5)),
      k.layer('Star', k.p('M120 39.500L146 33L173 39L147 67Z', M, S, 2), k.l([[147, 2], [132, 9], [121, 25.500], [163, 9], [173, 28]].map(([x, y]) => `M147 29L${x} ${y}`).join(''), M, 6), k.c(147, 29, 8, M)),
      k.layer('Delta', k.text('DELTA', { x: 150, y: 195, h: 23.500, w: 118, font: 'arimo-400', fill: M, stroke: M, strokeWidth: 0.7 })),
      k.layer('Ribbon',
        k.p('M36 200L16 197L13 215L1 226L14 240L44 251L50 243ZM264 200L284 197L287 215L299 226L286 240L256 251L250 243Z', WHITE, M, 4),
        k.p(front, WHITE, M, 4.500),
        k.pathText('VOLUNTEER', { along: 'M36 229.500Q150 263 264 229.500', h: 23.500, w: 232, font: 'arimo-400', fill: BLACK, stroke: BLACK, strokeWidth: 1.3 })),
      k.layer('Rim', k.p(this.cut, 'none', M, 5))
    ]
  }
}
