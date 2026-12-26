import { head, letters, spruce, stump } from '../shared/mr-pg.mjs'

const RED = '#c41f2b'
const YELLOW = '#f2d521'
const GREEN = '#1c6b43'
const LOG = '#2f1a16'
const WHITE = '#e8e9f0'

export default {
  id: 'prince-george-mr-pg-joe-marshall',
  title: 'Mr. PG for M.E.C. Joe Marshall',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['227581173535'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [187, 300], mm: 20, sizeFrom: 'usual', ground: RED,
  blurb: 'Mr. PG holds up a spruce beside a Royal Arch emblem, on a red map of British Columbia.',
  about: ['Mr. PG takes his usual stand on a stump, this time in dark logs with a pale face and a whole spruce in his raised hand.', 'The yellow hexagon at his shoulder carries the triple tau, the mark of the Royal Arch Masons, and the pin is named for M.E.C. Joe Marshall.'],
  details: [
    { part: 'Mr. PG', label: 'Mr. PG', words: 'Gold lines run down every log like wood grain, round the big gold P and G.' },
    { part: 'Triple tau', label: 'The triple tau', words: 'Three red T shapes meet at the foot. The Royal Arch, a branch of Freemasonry, wears this sign.' },
    { part: 'Spruce', label: 'A spruce in hand', words: 'Three green tiers of branches lean over his head, as if he had just pulled the tree up.' },
    { part: 'Joe Marshall', label: 'M.E.C. Joe Marshall', words: 'The name runs in thin gold capitals along the foot of the map.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M122 0L149 7L148 12L169 14L168 19L187 26L172 38L179 41L187 57L181 63L173 62L155 98L129 105L126 136H138L139 149L149 162L142 174L143 220L148 231Q162 252 170 281L175 293Q175 297 170 297.500Q140 300 110 300Q85 298 63 294.500L56 292Q42 285 32 262Q29 246 34 240L41 232L42 218Q30 212 23 188Q22 174 40 171L38 156L30 148V129L13 123L0 82L28 46L74 51L84 53Q88 38 104 31Q117 27 130 29L131 24Z',
  draw(k) {
    const log = (d) => k.p(d, LOG, k.metal, 2.6)
    const grain = (d) => k.p(d, 'none', k.metal, 1.5)
    const tau = 'M30 58L67 63.500M48.500 61L43 92M24 71L16 108M67 77L58 114M20 90L64 97'
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('British Columbia',
        k.p('M36 129L62 127L75 164L125 137H136V151L146 163L140 175V222L146 233Q160 253 168 283L170 292Q110 297 67 289L45 243L42 224L44 210L42 165L44 142L36 148Z', RED),
        k.p('M28.500 182L36 185L41 214Q30 204 28.500 182Z', RED), k.p('M37 249L45 263L56 279L59 290L45 279L38 263Z', RED)),
      k.layer('Trees', spruce(k, 110.5, 171, 32, k.metal), spruce(k, 138.500, 181, 28, k.metal)),
      k.layer('Triple tau', k.p('M30 49.500L73 54L84.500 89L61 118L61.500 126L14 119.500L3.500 82Z', YELLOW, k.metal, 2.6), k.p(tau, 'none', k.metal, 8.4), k.p(tau, 'none', RED, 5).replaceAll('stroke-width', 'stroke-linecap="butt" stroke-width')),
      k.layer('Spruce', k.p('M125 4L146 9L139 14Q138 20 135 28L130 19Z', GREEN, k.metal, 2.4), k.p('M140.500 14L164 17L159 22L160 31Q155 38 149 39L145 48Q139 40 137.500 28Z', GREEN, k.metal, 2.4), k.p('M160.500 21L184 26L160 49L150 63Q147 53 148 40.500Q160 38 161 31Z', GREEN, k.metal, 2.4)),
      k.layer('Axe', k.p('M69 164L76 163L62 209L56 207Z', WHITE, k.metal, 2.4), k.p('M50 196L55.500 205L65 212Q66 223 58 238Q52 225 44 221Q42 205 50 196Z', WHITE, k.metal, 2.4)),
      k.layer('Mr. PG',
        log('M78 163H98L77 231H62L68 219L71 196Z'), grain('M88 166L73 219L63 226M82 167L74 208'),
        k.move(17, 4, stump(k, { front: k.metal, bark: k.metal, side: LOG, w: 2.6 }), 0.815, 0.985),
        log('M119 150L138 152.500L148 162.500L145 169H88V162H119Z'), grain('M120 156H140M119 162.500H146'),
        log('M122 169H141L120 201L134 203.500L139 210Q126 217.500 107 214L103 208L110 204Z'), grain('M133 170L113 206L137 210'),
        log('M119 90L144 88L163 56L161.500 48L170 42L179 42L186 56L181 62L173 60L153 97L128 103Z'), grain('M124 97L148 92.500L168 59M157 77L149 90M171 47Q175 55 181 58'),
        log('M98 97L127 96L121 162L93 163Z'), log('M97 98L92 163L82 163L79 146L84 120L92 106Z'), log('M87 94L100 90H114L128 94.500L98 98Z'), grain('M102 90.500Q108 97 114 90.500'),
        grain('M102 101L98 159M121.500 101L117 158M92 113L87 158M87 126L85 144'),
        log('M87 95L97 99L96 107L72 119L58 116Z'), grain('M91 100L66 115'), log('M59 117L71 121L81 146L85 157L81 163Q69 167 63 160Q62 153 69 147Z'), grain('M65 120L76 147L69 158'),
        k.move(17.5, 14, letters(k, k.metal), 1, 0.93), k.move(41, 28.500, head(k, { face: WHITE, cap: LOG, nose: LOG, ink: LOG, w: 3 }), 0.78, 0.78)),
      k.layer('Joe Marshall', k.text('M.E.C.', { x: 109, y: 263, h: 10, w: 36, turn: 3, font: 'jost-700', fill: k.metal }), k.text('JOE MARSHALL', { x: 113, y: 278, h: 9.500, w: 91, turn: 3, font: 'jost-700', fill: k.metal })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
