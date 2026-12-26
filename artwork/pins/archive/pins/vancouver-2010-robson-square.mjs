import { games2010 } from './vancouver-2010-british-columbia.mjs'

const WHITE = '#f5f6fa'
const INK = '#17171b'
const NAVY = '#1c2550'

export default {
  id: 'vancouver-2010-robson-square',
  title: 'Robson Square, Vancouver 2010',
  place: 'Vancouver',
  topic: 'games',
  listings: ['366904585107'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 246], mm: 32, sizeFrom: 'usual', ground: WHITE, when: '2010', maker: 'Artiss Aminco',
  blurb: 'Blue mountains rise over the province’s downtown home at the 2010 Winter Games.',
  about: [
    'Robson Square was the province’s celebration site in the middle of downtown Vancouver during the 2010 Winter Games. Its pin sets the mark of the Games and the mark of British Columbia side by side.',
    'The range along the top decides the outline of the pin. Snowy peaks fade from pale blue to navy as they come closer.'
  ],
  details: [
    { part: 'Mountains', label: 'The mountains', words: 'Five blues, from haze to deep shade, with the highest peak on the right.' },
    { part: 'British Columbia', label: 'The provincial mark', words: 'The sun sits half risen behind dark mountains, over the name of the province.' },
    { part: 'Robson Square', label: 'Robson Square', words: 'The place gets the biggest letters, in thin wide capitals across the foot.' }
  ],
  links: [
    { label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } },
    { label: 'On the BC mark identity', to: { view: 'gallery', logos: 'bc-mark' } }
  ],
  backing: { pattern: 'brushed', fitting: 'butterfly-clutch', text: [{ lines: ['TM', 'MC © 2009,', 'VANOC', 'COVAN', 'ARTISS AMINCO®'], x: 0, y: -0.26, style: 'printed' }] }, backSeen: true,
  cut: 'M18 57L25 46Q29 41 35 41L46 31L62 29L78 18Q86 14 93 18L98 21Q106 14 114 19L121 23Q129 15 136 20L141 22Q149 15 157 20L163 22L181 16L188 7Q194 0 199 7L205 14L213 4Q220 -4 226 5L238 22L250 37Q258 46 262 60L275 88C288 125 298 170 300 222Q299 238 280 241C200 247 90 248 24 241Q5 239 1 215C-1 165 6 115 14 84Z',
  draw(k) {
    const at = (name) => k.traced(this.id, name)
    const mark = games2010(k, { x: 76, y: 98, s: 0.65, ringSize: 0.92, bold: 0.3, colours: { head: '#2f9a5c', arms: NAVY, body: '#6d9ad6', left: '#c9302c', right: '#eba33a' }, ink: INK, rings: NAVY })
    const serif = { font: 'tinos-400', align: 'left', fill: NAVY, stroke: NAVY, strokeWidth: 0.300 }
    const rays = Array.from({ length: 19 }, (_, i) => -Math.PI * (i + 0.5) / 19)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Mountains',
        k.p(at('pale'), '#bfdaf2'), k.p(at('mid'), '#6fb2e6'),
        k.p('M19 64L31 59L36 67L42 60L48 68L60 66L74 73L71 61L103 72L130 64L160 56L176 57L186 48L198 46L208 40L262 50L276 90Q265 84 250 83Q150 79 50 83Q24 84 8 98Z', '#3d7fca'),
        k.p('M196 62L200 46L207 33L213 42L221 28L230 41L238 31L250 40L264 70L255 72L246 66L236 74L224 67L214 72L206 65L196 66Z', '#1f3f85')),
      k.layer('Panel', k.p('M9 98Q24 85 50 84Q150 80 250 84Q266 85 277 94L304 180V250H-4V180Z', WHITE)),
      k.layer('Vancouver 2010', mark.figure, mark.name, mark.rings),
      k.layer('Divider', k.l('M144.500 93V200', INK, 2.500)),
      k.layer('British Columbia', k.p('M176.500 124C174 110 190 93.500 213 93.500C236 93.500 251 108 249 124Z', '#f0ac3c'),
        k.p(rays.map((a) => { const [c, s] = [Math.cos(a), Math.sin(a)]; const r = 25 + 4 * Math.cos(2 * a); return `M${(213 - s * 0.7).toFixed(2)} ${(124 + c * 0.7).toFixed(2)}L${(213 + c * r).toFixed(2)} ${(124 + s * r).toFixed(2)}L${(213 + s * 1.600).toFixed(2)} ${(124 - c * 1.600).toFixed(2)}Z` }).join('') + 'M196 126A17 11 0 0 1 230 126Z', WHITE),
        k.p('M174 137.500V123L183 118L193 125L201 121L213 126L224 121L230 125L243 117L249 122V137Q239 146 222 142Q198 133 174 137.500Z', NAVY),
        k.text('B', { x: 177, y: 160, h: 12, ...serif }), k.text('RITISH', { x: 186, y: 160, h: 9.500, w: 63.500, ...serif }), k.text('C', { x: 164, y: 176.500, h: 12, ...serif }), k.text('OLUMBIA', { x: 174.500, y: 176.500, h: 9.500, w: 86, ...serif }),
        k.l('M177 181.700H249', '#d8c79a', 0.900), k.text('C', { x: 181.500, y: 198, h: 10.500, ...serif }), k.text('ANADA', { x: 190.500, y: 198, h: 8.300, w: 54, ...serif })),
      k.layer('Robson Square', k.text('ROBSON SQUARE', { x: 149, y: 232, h: 17, w: 200, font: 'saira-500', fill: INK })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 3))
    ]
  }
}
