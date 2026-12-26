import { BADGE, badge } from './bc-parks-flag.mjs'
const PIN = 'coquihalla-canyon-1987'
const CREAM = '#efe3cf'
const GREEN = '#1f3f30'

export default {
  id: PIN,
  title: 'Coquihalla Canyon, official opening 1987',
  place: 'Hope',
  topic: 'parks',
  listings: ['336385112932'],
  kind: 'round', size: [300, 300], mm: 38, sizeFrom: 'ruler', ground: CREAM, when: '1987',
  blurb: 'A railway tunnel in a sheer canyon, drawn in dark green ink for opening day.',
  about: ['Coquihalla Canyon Recreation Area, near Hope, was officially opened in 1987. The button shows what people come for: an old railway tunnel, the Othello Tunnels, bored through the wall of the canyon.', 'It is printed in one colour only. Fine pen hatching does the work of shadow on the cliffs, and the trees and boulders are left in the cream of the button.'],
  details: [
    { part: 'Canyon', label: 'The canyon', words: 'A square portal frames the tunnel on the left. The cliff drops into black shadow in the middle, with a lone conifer on the right.' },
    { part: 'Lettering', label: 'The name and the date', words: 'Heavy capitals go right round the rim, with the opening date at the foot.' },
    { part: 'Badge', label: 'BC Parks', words: 'The parks’ flag badge sits among the boulders.' }
  ],
  uses: [BADGE],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: {}, backSeen: true,
  draw(k) {
    return [
      k.layer('Ground', k.p(k.rect(300, 300), CREAM)),
      k.layer('Canyon', k.g('translate(150 150) scale(0.96) rotate(-14) translate(-140.5 -148.5)', k.p(k.traced(PIN, 'ink'), GREEN) + k.p('M104 234Q110 226 130 226Q150 226 156 234V277H104Z', GREEN))),
      k.layer('Badge', k.g('translate(150 150) scale(0.96) rotate(-14) translate(-140.5 -148.5) rotate(9 129 254)', badge(k, { x: 108.5, y: 233.5, w: 41, ink: CREAM, paper: GREEN }).join(''))),
      k.layer('Ring', k.c(150, 150, 125, 'none', GREEN, 2.6)),
      k.layer('Lettering',
        k.arcText('COQUIHALLA CANYON RECREATION AREA', { cx: 150, cy: 150, r: 130, h: 12.5, at: 0, span: 186, font: 'arimo-700', fill: GREEN, stroke: GREEN, strokeWidth: 1.4 }),
        k.arcText('OFFICIAL OPENING 1987', { cx: 150, cy: 150, r: 142.5, h: 12.5, inside: true, span: 104, font: 'arimo-700', fill: GREEN, stroke: GREEN, strokeWidth: 1.4 }))
    ]
  }
}
