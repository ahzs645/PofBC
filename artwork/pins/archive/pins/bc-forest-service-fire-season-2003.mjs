import { EMBLEM } from './bc-forest-service-15-years-accident-free.mjs'
const NIGHT = '#17171b'
const RED = '#cf3a35'
const ORANGE = '#ea8330'
const YELLOW = '#e9b53c'
const GREEN = '#1f5443'

export default {
  id: 'bc-forest-service-fire-season-2003',
  title: 'BC Forest Service, Fire Season 2003',
  place: 'British Columbia',
  topic: 'public',
  listings: ['138013371300'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 272], mm: 25, sizeFrom: 'usual', ground: NIGHT, when: '2003',
  blurb: 'The province itself in flames, for the fire season of 2003.',
  about: ['The Forest Service marked its 2003 fire season with a map of the province that burns from red in the north to yellow in the south.', 'The year stands across the flames in forest green, and the service’s own oval shines beside it.'],
  details: [
    { part: 'Province', label: 'The burning province', words: 'British Columbia is the fire: red in the north, orange in the middle, and yellow along the south.' },
    { part: 'Year', label: '2003', words: 'Tall forest green figures crowd right across the map.' },
    { part: 'Emblem', label: 'The Forest Service oval', words: 'The service’s tree and mountains in gold line on black.' },
    { part: 'Ribbon', label: 'The ribbon', words: 'Crossed fire tools sit at one end and the numeral XIV at the other.' }
  ],
  uses: [EMBLEM],
  links: [{ label: 'BC Forest Service identity', to: { view: 'gallery', logos: 'collected-sub-bc-forest-service' } }, { label: 'BC Forest Service · flame header', to: { view: 'signs', sign: 'bcfs-flame' } }],
  backing: { pattern: 'pebbled' }, backSeen: true,
  cut: 'M158 0.500C238 0.500 300 56 300 127C300 148 295 166 287 182H296.500Q300 183 298 187L284 209L297 232Q298 237 292 236L243 232V248Q243 264 228 267Q150 277 74 267Q54 261 52 240V215L5 213Q-4 213 3 207L22 188L4 167Q2 162 8 163L31 167C20 150 15 135 15 116C17 52 82 0.500 158 0.500Z',
  draw(k) {
    const line = [k.metal, 2.4]
    const year = { x: 97, y: 137, h: 72, w: 150, font: 'anton-400', turn: 3 }
    return [
      k.layer('Ground', k.p(this.cut, NIGHT)),
      k.layer('Season', k.text('FIRE SEASON', { x: 164, y: 41.500, h: 16.500, w: 147, turn: 1.500, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.7 })),
      k.layer('Province',
        k.p('M58 41L80 45L104 50L140 54L171 56V150H88L70 100L72 66L68 59L62 61Z', RED, ...line),
        k.p('M66 140L71 142L79 157L74 159L68 150Z', RED, ...line),
        k.p('M86 118H168L170 139L172 146L181 152L204 172L200 190H105L101 172L99 156L93 152L92 143L86 140Z', ORANGE, ...line),
        k.p('M105 178L104 163L114 161L126 178L128 172L134 179L131 161L143 172L131 148.500L146.500 163L159 183.500L150.500 154.500L161 159L176 184.500L175 173L189 183.500L188.500 172L194 178L200 170L238 209L146 210L131 198L127 189L115 184Z', YELLOW, ...line),
        k.p('M97 182L107 187L111 184L121 191L128 195L136 208L137 216L121 210L106 197Z', YELLOW, ...line)),
      k.layer('Year', k.text('2003', { ...year, fill: GREEN, stroke: k.metal, strokeWidth: 5 })),
      k.layer('Emblem', k.reuse(EMBLEM, { x: 182.500, y: 51, w: 111, h: 132, colours: { '#000000': k.metal, '#ffffff': NIGHT } })),
      k.layer('Ribbon',
        k.p('M4 163Q32 166 56 171Q62 173 62 181V201Q64 206 72 209Q150 230 226 209Q236 206 238 199Q240 182 252 181H296.500Q300 183 298 187L284 209L297 232Q298 237 292 236L243 232V248Q243 264 228 267Q150 277 74 267Q54 261 52 240V215L5 213Q-4 213 3 207L22 188Z', RED, k.metal, 3),
        k.pathText('BRITISH COLUMBIA', { along: 'M60 239Q147 264 231 239', h: 21, fit: true, font: 'oswald-400', fill: NIGHT, stroke: NIGHT, strokeWidth: 0.6 }),
        k.text('XIV', { x: 38, y: 202, h: 20, w: 33, font: 'tinos-400', fill: NIGHT, stroke: NIGHT, strokeWidth: 0.7 }),
        k.l('M247 226L268 192M273 226L250 194', NIGHT, 3.200), k.p('M261 188L272 184L276 191L270 197ZM243 196L252 188L257 193L251 202Q246 203 243 196Z', NIGHT)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
