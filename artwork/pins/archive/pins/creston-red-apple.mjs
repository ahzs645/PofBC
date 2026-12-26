const RED = '#b0121f'
const DARK = '#8a0d19'
const GREEN = '#0f7440'
const TEAL = '#0e4f43'
const BROWN = '#7a2e1c'
const AMBER = '#b06a10'

export default {
  id: 'creston-red-apple',
  title: 'Creston’s red apple', place: 'Creston',
  topic: 'towns',
  listings: ['277471086079'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [232, 300], mm: 25, sizeFrom: 'usual', ground: RED,
  blurb: 'A plump red apple with the town’s name on a glittering gold band.',
  about: ['Creston grows apples, and this pin is one: deep red enamel, two green leaves and a stubby stem.', 'The gold band wraps round the fruit in a curve, so the flat pin looks as round as the real thing.'],
  details: [
    { part: 'Apple', label: 'The apple', words: 'Clear red enamel lies over ridged metal, darker where the skin folds in at the bottom.' },
    { part: 'Leaves', label: 'Leaves and stem', words: 'Two leaves spread like wings, each split by a gold vein.' },
    { part: 'Band', label: 'Creston', words: 'Raised capitals stand on a pebbled gold band.' }
  ],
  links: [{ label: 'Creston identity', to: { view: 'gallery', logos: 'collected-municipality-creston' } }],
  cut: 'M56 30Q60 24 80 23Q106 24 121 42Q128 41 134 32Q142 12 157 1Q160 -1 163 1L181 12Q185 15 183 20Q198 14 216 15Q224 16 222 25Q216 46 199 56Q228 68 232 106Q234 160 210 214Q190 256 164 284Q158 294 148 291Q136 285 126 293Q113 305 101 295Q92 287 80 296Q66 305 52 294Q26 274 10 238Q-1 206 0 172Q2 134 20 105Q38 78 72 64Q68 46 57 36Q54 33 56 30Z',
  draw(k) {
    const M = k.metal
    const inside = (id, d, s) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`
    const band = 'M-6 172Q50 149 112 148Q178 149 238 170L212 221Q160 201 106 201Q50 202 0 220Z'
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Apple', k.p('M3 190Q2 136 24 106Q44 80 76 67Q104 70 124 79Q150 58 184 58Q226 62 229 108Q230 160 207 212Q188 253 162 281Q152 285 142 280Q130 277 120 286Q110 293 102 286Q92 277 80 286Q66 296 55 287Q30 268 13 236Q4 212 3 190Z', RED, M, 3),
        k.p('M66 205H74Q82 250 74 283L64 288Q74 246 66 205ZM124 203H131Q136 244 126 280L116 287Q130 246 124 203ZM178 206H185Q180 244 162 276L156 282Q176 246 178 206Z', DARK)),
      k.layer('Leaves',
        k.p('M59 30Q100 18 124 78Q100 66 76 63Q73 44 59 30Z', TEAL, M, 3.4), k.p('M72 36Q104 42 122 74Q100 66 78 62Q77 48 72 36Z', GREEN, M, 2.8), k.l('M80 45L94 51M81 52L102 60', M, 2.5),
        k.p('M126 78Q142 26 218 19Q210 46 190 53Q152 58 126 78Z', TEAL, M, 3.4), k.p('M129 74Q156 38 214 22Q204 44 188 50Q154 55 129 74Z', GREEN, M, 2.8),
        k.p('M125 76Q130 28 160 3L178 14Q144 40 125 76Z', BROWN, M, 3.4), k.l('M168 9Q138 34 126 70', M, 2.6)),
      k.layer('Band', k.p(band, AMBER, M, 4.500), inside('band', band, k.l(k.repeat(13, (r) => `M${r % 2 ? -4 : 0} ${148 + r * 6}H236`), M, 2.5).replace('<path', '<path stroke-dasharray="0 7.500"')),
        k.pathText('CRESTON', { along: 'M12 199Q108 173 206 199', h: 23, w: 180, font: 'varela-round-400', fill: M, stroke: '#7a430a', strokeWidth: 6 }), k.pathText('CRESTON', { along: 'M12 199Q108 173 206 199', h: 23, w: 180, font: 'varela-round-400', fill: M, stroke: M, strokeWidth: 1.2 })),
      k.layer('Rim', k.p(this.cut, 'none', M, 7))
    ]
  }
}
