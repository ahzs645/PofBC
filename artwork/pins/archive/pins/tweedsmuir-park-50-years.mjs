import { BADGE, badge } from './bc-parks-flag.mjs'
const PIN = 'tweedsmuir-park-50-years'
const CREAM = '#efe3b6'
const NAVY = '#17405c'
const ORANGE = '#e07b2c'

export default {
  id: PIN,
  title: 'Tweedsmuir Park, 50 years',
  place: 'Tweedsmuir Park',
  topic: 'parks',
  listings: ['257763312566'],
  kind: 'round', size: [300, 300], mm: 44, sizeFrom: 'ruler', ground: CREAM, maker: 'Creative Incentives Ltd., Burnaby',
  blurb: 'Two travellers on the Mackenzie Heritage Trail, one in an old hat and one with a modern pack.',
  about: ['Tweedsmuir Park was created in 1938, and this button is for its fiftieth birthday. It shows the Mackenzie Heritage Trail, the old route to the sea that Alexander Mackenzie took in 1793.', 'Two dark figures stand for two ages of travel. One wears a cocked hat and rests a foot on a rock; behind comes a hiker bent under a tall frame pack.'],
  details: [
    { part: 'Travellers', label: 'Then and now', words: 'The figure in the hat looks out over the land while today’s backpacker climbs up behind.' },
    { part: 'Hills', label: 'The hills', words: 'Orange pen strokes shade the slopes, thick in the folds and open on the ridges.' },
    { part: 'Lettering', label: 'The lettering', words: 'The park and its years in blue, the trail’s name underneath in orange.' },
    { part: 'Badge', label: 'BC Parks', words: 'The flag badge is tucked into the rock at the foot.' }
  ],
  uses: [BADGE],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  edgeText: { text: 'Creative Incentives Ltd, Burnaby, BC', at: 180, cap: 1.05 }, backing: {}, backSeen: true,
  draw(k) {
    const at = (...parts) => k.move(3.5, 1.5, parts.join(''))
    return [
      k.layer('Ground', k.p(k.rect(300, 300), CREAM)),
      k.layer('Hills', at(k.p(k.traced(PIN, 'orange'), ORANGE))),
      k.layer('Travellers', k.p('M69 254A132 132 0 0 0 231 254Z', NAVY), at(k.p(k.traced(PIN, 'navy'), NAVY))),
      k.layer('Ring', k.c(150, 150, 132, 'none', NAVY, 1.5)),
      k.layer('Lettering',
        k.arcText('TWEEDSMUIR PARK', { cx: 150, cy: 150, r: 108.5, h: 16, at: -27.5, span: 83, font: 'archivo-narrow-400', fill: NAVY }),
        k.c(186.2, 40, 1.7, 'none', NAVY, 1),
        k.arcText('50 YEARS', { cx: 150, cy: 150, r: 108.5, h: 16, at: 40.5, span: 38, font: 'archivo-narrow-400', fill: NAVY }),
        k.arcText('MACKENZIE HERITAGE TRAIL', { cx: 150, cy: 150, r: 91, h: 10.5, at: -1, span: 103, font: 'archivo-narrow-700', fill: ORANGE })),
      k.layer('Badge', ...badge(k, { x: 125.5, y: 255.5, w: 23, ink: CREAM }))
    ]
  }
}
