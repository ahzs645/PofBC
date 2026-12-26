import { gamesV } from './victoria-1994-volunteer.mjs'

const ORANGE = '#bf622a'
const RED = '#a92338'
const PALE = '#93bcd8'
const MID = '#2f7db5'
const DEEP = '#1a568d'

export default {
  id: 'victoria-1994-cbc-host-broadcaster',
  title: 'CBC, host broadcaster of the 1994 Commonwealth Games',
  place: 'Victoria',
  topic: 'games',
  listings: ['257754056463'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [228, 300], mm: 20, sizeFrom: 'usual', ground: DEEP, when: '1994',
  blurb: 'The CBC’s gem sets like a sun over three blue waves.',
  about: [
    'CBC/Radio-Canada was the host broadcaster of the Commonwealth Games in Victoria. Its red gem hangs in an orange sky and the sea rolls in beneath it.',
    'The words under the waves are in English and in French: “Host Broadcaster” and “Diffuseur-Hôte”.'
  ],
  details: [
    { part: 'Gem', label: 'The CBC gem', words: 'A full circle in the middle breaks into slices as it spreads, twelve pieces in all around it.' },
    { part: 'Waves', label: 'The waves', words: 'Three bands of blue get deeper toward the bottom, each one parted by a gold line.' },
    { part: 'Ribbon', label: 'The Games ribbon', words: 'The striped V of Victoria 1994 stands in the darkest water.' },
    { part: 'Lettering', label: 'Two languages', words: 'Small raised capitals say the same thing twice.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M2 0H226Q228 0 228 2V298Q228 300 226 300H2Q0 300 0 298V2Q0 0 2 0Z',
  draw(k) {
    const g = k.metal
    const wave = (d, fill) => k.p(`${d}V300H0Z`, fill, g, 2.200)
    const [x, y] = [144, 82.500]
    // One slice and its mirror images.
    const four = (d) => [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([sx, sy]) => k.shift(d, { x, y, sx, sy })).join('')
    const round = (d) => [0, 90, 180, 270].map((turn) => k.shift(d, { x, y, turn })).join('')
    const mark = gamesV(k, { navy: '#27327a', gold: g, line: 1.8, close: true, to: (d) => k.shift(d, { x: -8.800, y: 194.500, sx: 0.432, sy: 0.399, turn: -4.5 }) })
    const word = { h: 7.800, font: 'arimo-700', fill: g, stroke: g, strokeWidth: 0.3 }
    return [
      k.layer('Ground', k.p(this.cut, ORANGE)),
      k.layer('Waves', wave('M0 78C62 76 88 148 155 148C188 148 208 133 228 114', PALE), wave('M0 92C62 90 76 152 108 173C146 203 196 192 228 165', MID), wave('M0 142C58 142 94 219 153 219C186 219 208 202 228 182', DEEP)),
      k.layer('Gem', k.p(k.ellipse(x, y, 19) + round('M-18 -23.500H18A18 17.500 0 0 0 -18 -23.500Z') + round('M-15 -45H15A17 17 0 0 0 -15 -45Z') + four('M23.500 -23.500H40A24 24 0 0 0 23.500 -39.500Z'), RED, g, 2.200)),
      k.layer('Ribbon', k.p('M35 266C32 278 34 289 41 291C48 290 51 278 47 263Z', g), mark.short, mark.loop, mark.long,
        k.p('M41.500 272.500C38.500 277 37.500 284 39.500 287Q41.500 289 43.500 287C45 284 44 277 41.500 272.500Z', '#27327a'), k.c(52.500, 288.500, 2.300, 'none', g, 1.300)),
      k.layer('Lettering', k.text('HOST BROADCASTER', { x: 143.500, y: 250, w: 139, ...word }), k.text('DIFFUSEUR-HÔTE', { x: 130, y: 274.500, w: 112, ...word })),
      k.layer('Rim', k.p(this.cut, 'none', g, 13))
    ]
  }
}
