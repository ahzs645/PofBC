const YELLOW = '#dfe73c'
const DARK = '#2b2624'
const MOSS = '#4c5a33'
const LAWN = '#6f9a4a'
const PATH = '#d9cac2'
const EARTH = '#43342d'

export default {
  id: 'butchart-gardens-path',
  title: 'The Butchart Gardens path', place: 'Victoria',
  topic: 'parks',
  listings: ['880184466446'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: DARK,
  blurb: 'A pale path winds down through lawns and flower beds.',
  about: ['The Butchart Gardens grew from a worked-out limestone quarry near Victoria. Jennie Butchart began planting it early in the last century.', 'This button takes the view down a garden path, past tall dark cypresses and beds of red and gold. The name climbs across it in big easy brushstrokes.'],
  details: [
    { part: 'Path', label: 'The path', words: 'It bends out of the trees, crosses the lawn and leaves at the right.' },
    { part: 'Garden', label: 'The beds', words: 'Red and gold flowers glow against dark hedges and layered evergreens.' },
    { part: 'Name', label: 'The name', words: 'Bright yellow brush lettering, each line set a little further along than the last.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'smooth', fitting: 'safety-pin' },
  draw(k) {
    const t = (name, fill) => k.p(k.traced('butchart-gardens-path', name), fill)
    const small = (s, x, y, w, turn) => k.rot(turn, x, y, k.text(s, { x, y, h: 8.6, w, font: 'jost-700', fill: YELLOW }))
    // loose clumps of leaves for the beds at the front
    const clump = (x, y, s, fill) => k.p(k.shift('M0 6Q4 0 10 3Q14 -4 20 1Q28 -2 30 5Q38 6 34 11Q28 10 25 15Q18 11 13 14Q8 10 2 13Q-3 10 0 6Z', { x, y, scale: s }), fill)
    return [
      k.layer('Ground', k.c(150, 150, 151, DARK), k.p('M0 196Q40 186 70 200L96 240L130 290L100 300H0Z', EARTH), k.p('M8 206Q30 196 48 206Q62 222 58 236Q40 240 26 228ZM44 246Q62 238 78 250Q92 262 88 274Q66 274 50 260ZM246 250Q262 238 280 240L262 266Q246 266 246 250Z', MOSS), k.p('M16 214Q28 206 40 214Q36 224 24 222ZM60 254Q70 250 78 260Q72 266 62 262ZM96 282Q112 276 130 284Q120 294 104 292Z', LAWN), [[10, 226, 0.7], [34, 240, 0.8], [52, 224, 0.6], [30, 204, 0.6], [66, 270, 0.8], [84, 278, 0.7]].map(([x, y, s]) => clump(x, y, s, LAWN)), [[44, 230, 0.5], [22, 234, 0.45], [58, 262, 0.5], [74, 280, 0.5]].map(([x, y, s]) => clump(x, y, s, '#a3b545')), [[30, 222, 0.45], [50, 244, 0.45], [80, 266, 0.4]].map(([x, y, s]) => clump(x, y, s, '#b8352c'))),
      k.layer('Garden', t('s-dark', DARK), t('s-brown', EARTH), t('s-moss', MOSS), t('s-green', LAWN), t('s-lime', '#a3b545'), t('s-red', '#b8352c'), t('s-gold', '#d0a035'), t('s-path', PATH)),
      k.layer('Lawn',
        k.p('M58 122H104L150 138Q200 150 240 146L262 184L290 208L270 236Q240 262 226 282Q190 296 150 296Q116 292 98 278Q70 250 64 214Q44 200 46 186Z', EARTH),
        k.p('M126 138Q150 130 176 142Q206 140 232 146Q250 158 256 180Q226 188 200 176Q168 172 140 154Z', MOSS), k.p('M150 146Q162 138 176 146Q170 154 156 154ZM186 154Q202 146 216 156Q208 166 192 164ZM226 164Q238 158 248 170Q240 178 228 174Z', LAWN), k.p('M128 128Q134 122 142 125Q150 120 158 124Q168 122 174 128Q166 132 162 137Q152 134 146 138Q138 136 134 137ZM184 142Q190 136 198 139Q206 134 214 138Q224 136 228 142Q220 145 216 149Q206 146 200 150Q192 146 184 142Z', '#b8352c'),
        k.p('M76 122H98Q100 134 114 150L150 180L190 206L228 226L262 240Q244 262 220 280Q182 294 146 292Q112 286 98 268Q82 246 74 220Q92 216 92 200Q78 170 84 150Q76 136 76 122Z', LAWN), k.p('M190 176Q222 184 262 190L286 210L276 222Q236 206 190 184Z', LAWN),
        k.p('M66 200Q86 192 98 206Q100 222 84 226Q70 220 66 200ZM62 150Q78 144 82 158Q82 176 68 184Q56 170 62 150Z', MOSS), k.p('M66 236Q82 228 94 238Q96 252 82 258Q70 252 66 236Z', EARTH), [[66, 206, 0.6], [62, 160, 0.4], [150, 144, 0.6], [200, 158, 0.7], [224, 150, 0.6], [180, 166, 0.5]].map(([x, y, s]) => clump(x, y, s, LAWN)), [[70, 214, 0.4], [70, 240, 0.4], [166, 140, 0.4], [214, 170, 0.45]].map(([x, y, s]) => clump(x, y, s, '#a3b545')),
        k.p('M136 291L140 270L137 262L143 250L141 240L146 222L150 240L148 250L154 260L151 272L156 291ZM166 292L168 276L164 268L171 254L169 244L174 230L179 246L177 256L184 268L180 278L185 291ZM196 288L198 276L195 268L202 256L208 268L205 276L210 286ZM214 283Q210 272 216 266Q214 256 224 256Q230 248 238 254Q248 254 246 262Q236 276 214 283Z', '#577c40')),
      k.layer('Path', k.p('M97 121H117Q116 132 124 142Q146 160 170 174Q204 196 236 204Q262 212 284 224L274 238Q246 228 222 220Q186 206 160 186Q130 164 108 146Q97 136 97 121Z', PATH), k.l('M108 146Q130 164 160 186Q186 206 222 220L274 238', '#a99a92', 1.6)),
      k.layer('Name', t('title', YELLOW), k.l('M225.500 200V218M225.500 206Q232 197 235.500 203L237.500 217', YELLOW, 6.2)),
      k.layer('Place', small('VICTORIA', 172, 256.500, 42, -15), k.c(197.5, 245.5, 2.5, YELLOW), small('CANADA', 230, 241.500, 37, -15))
    ]
  }
}
