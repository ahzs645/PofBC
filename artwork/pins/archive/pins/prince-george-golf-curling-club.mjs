import { rings } from '../shared/pg-golf-curling.mjs'

const NAVY = '#2b2a45'

export default {
  id: 'prince-george-golf-curling-club',
  title: 'Prince George Golf & Curling Club',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['307275239657'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 19, sizeFrom: 'usual', ground: NAVY,
  blurb: 'Curling rings and a golf ball on its tee, folded into one mark.',
  about: ['The Prince George Golf & Curling Club found one picture for both of its games.', 'Seen from above it is the house on a curling sheet, ring inside ring. Look at the foot and the button in the middle becomes a golf ball sitting on a tee.'],
  details: [
    { part: 'Rings', label: 'Rings and tee', words: 'The rings are the target every curling stone is aimed at. The white wedge at the foot is a golf tee, cutting right through them.' },
    { part: 'Name', label: 'The club', words: 'The full name runs once round the dark band in slim gold capitals.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  draw(k) {
    return [
      k.layer('Ground', k.c(150, 150, 150, NAVY)),
      k.layer('Rings', k.move(150, 150, rings(k, { navy: NAVY, red: '#873c35', white: '#e9e2da', inner: 56, ball: 27, up: 2, w: 2 }), 1.5)),
      k.layer('Name', k.arcText('PRINCE GEORGE GOLF & CURLING CLUB', { cx: 150, cy: 150, r: 104, h: 25, at: 0, span: 304, font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 0.8 })),
      k.layer('Rim', k.c(150, 150, 150, 'none', k.metal, 8))
    ]
  }
}
