import { railName } from './bc-rail-wordmark.mjs'

const WHITE = '#eceef2'
const BLUE = '#16205a'
const RED = '#c02028'

export default {
  id: 'bc-rail-police-arch',
  title: 'BC Rail Police in red and blue', place: 'British Columbia',
  topic: 'transit',
  listings: ['820231110887'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 155], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'POLICE in big blue letters under the railway’s name, on a white half-round.',
  about: [
    'This BC Rail Police pin puts the words first. POLICE fills the half-round in heavy blue capitals, so close together that they nearly lock.',
    'Above it stands the railway’s own red and blue name, on its line of track. Every letter is walled in gold.'
  ],
  details: [
    { part: 'Name', label: 'BC RAIL', words: 'BC in red and RAIL in blue, leaning forward the way the railway always drew them.' },
    { part: 'Police', label: 'POLICE', words: 'Round, heavy capitals, with solid gold inside the P, the O and the C.' }
  ],
  links: [{ label: 'BC Rail identity', to: { view: 'gallery', logos: 'collected-bc-railway-company' } }, { label: 'BC Rail Police patch', to: { view: 'patches', patch: 'BCR-police-arch' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 146A150 146 0 0 1 300 146V148Q300 155 293 155H7Q0 155 0 148Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9)),
      k.layer('Name', railName(k, { x: 68, y: 42, sx: 0.66, sy: 0.72, lean: 6, red: RED, blue: BLUE, width: 5 })),
      k.layer('Police', k.p('M46 88H68V106H46Z', k.metal), k.e(102, 111, 17, 18, k.metal), k.e(216, 111, 18, 18, k.metal),
        k.text('POLICE', { x: 149.500, y: 139.500, h: 55, w: 220, font: 'league-spartan-800', fill: BLUE, stroke: k.metal, strokeWidth: 5 }))
    ]
  }
}
