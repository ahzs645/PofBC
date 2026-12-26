const ID = 'langley-township-crest'
const BLUE = '#1f4f94'
const WHITE = '#e2ebe6'
const GREEN = '#24602c'

export default {
  id: ID,
  title: 'Township of Langley crest', place: 'Langley', topic: 'towns',
  listings: ['298467410538'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 20, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'A rooster, a plough, a dairy cow and two sheaves of grain for a farming township.',
  about: [
    'The Township of Langley was incorporated in 1873, and its old crest is all farm. A rooster crows on top at sunrise, a plough and a dairy cow share the green shield, and sheaves of grain lean in from both sides.',
    'The Latin on the scroll reads “Nihil sine Cerere”, nothing without Ceres, the Roman goddess of the harvest.'
  ],
  details: [
    { part: 'Crest', label: 'The crest', words: 'The shield holds a plough above and a cow below, with the date of incorporation on the bar between them.' },
    { part: 'Motto', label: 'Nihil sine Cerere', words: 'The motto is broken over three folds of a white scroll.' },
    { part: 'Name', label: 'Township of Langley', words: 'Raised gold capitals run round a pale enamel ring.' }
  ],
  links: [{ label: 'Langley (Township) identity', to: { view: 'gallery', logos: 'collected-municipality-langley-township' } }, { label: 'Flag of the Township of Langley', to: { view: 'flags', flag: 'cha-748-flag-2' } }],
  backing: { pattern: 'lettered', repeat: 'TAIWAN', fitting: 'butterfly-clutch' }, backSeen: true,
  draw(k) {
    const M = k.metal
    const small = { font: 'arimo-700', fill: M, stroke: M, strokeWidth: 0.3 }
    const at = (body) => `<g transform="translate(-2.5 0)">${body}</g>`
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), WHITE)),
      k.layer('Rim', k.c(150, 150, 150, 'none', M, 17)),
      k.layer('Name', k.arcText('TOWNSHIP OF', { cx: 150, cy: 150, r: 113.5, h: 19.5, at: 0, span: 142, font: 'arimo-700', fill: M }), k.arcText('LANGLEY', { cx: 150, cy: 150, r: 133, h: 19.5, inside: true, span: 98, font: 'arimo-700', fill: M }), k.c(28, 176, 5.200, M), k.c(272, 176, 5.200, M)),
      k.layer('Disc', k.c(150, 150, 105, BLUE, M, 5)),
      k.layer('Crest', at(k.p(k.traced(ID, 'metal'), M) + k.p(k.traced(ID, 'white'), WHITE) + k.p(k.traced(ID, 'green'), GREEN) + k.text('INCORPORATED 1873', { x: 152.500, y: 139.500, h: 6, w: 80, ...small }) +
        k.text('TOWNSHIP OF', { x: 102.500, y: 140, h: 5.200, w: 62, turn: -90, ...small }) + k.text('LANGLEY', { x: 202, y: 135, h: 5.500, w: 44, turn: 90, ...small }))),
      k.layer('Motto', at(k.text('NIHIL', { x: 105, y: 213.500, h: 7.500, w: 27, turn: 2, ...small }) + k.text('SINE', { x: 152.500, y: 236.500, h: 7.500, w: 22, ...small }) + k.text('CERERE', { x: 199, y: 212.500, h: 7.500, w: 41, turn: -2, ...small })))
    ]
  }
}
