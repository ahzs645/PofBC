import { TRANSIT, transitFlag } from './bc-transit-stacked.mjs'

const CREAM = '#f1efe6'
const BLUE = '#1b30bd'

export default {
  id: 'bc-transit-logo-bar',
  title: 'BC Transit name bar', place: 'British Columbia',
  topic: 'transit',
  listings: ['297877364110'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 121], mm: 28, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'The transit system’s name and waving flag on a slim gold-edged bar.',
  about: ['BC Transit’s name runs in one bright blue line across this bar, with the provincial flag fluttering at the end of it.', 'It is as plain and clear as the lettering on the side of a bus.'],
  details: [
    { part: 'Name', label: 'BC Transit', words: 'Close-set blue letters, with hardly a space between the two words.' },
    { part: 'Flag', label: 'The waving flag', words: 'British Columbia’s flag in orange-red, blue and gold, reduced to a few quick shapes.' }
  ],
  links: [TRANSIT],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M11 0H289Q300 0 300 11V110Q300 121 289 121H11Q0 121 0 110V11Q0 0 11 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 13)),
      k.layer('Name', k.text('BC', { x: 18, y: 77.500, h: 32.500, w: 60, align: 'left', font: 'arimo-700', fill: BLUE, stroke: BLUE, strokeWidth: 0.8 }), k.text('Transit', { x: 81.500, y: 77.500, h: 32.500, w: 128, align: 'left', font: 'arimo-700', fill: BLUE, stroke: BLUE, strokeWidth: 0.8 })),
      k.layer('Flag', transitFlag(k, { x: 219, y: 36, w: 64, h: 46, red: '#ee4f33', blue: BLUE, sun: '#f6b01e' }))
    ]
  }
}
