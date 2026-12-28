import { contour } from '../contours.mjs'

// The compass is drawn on the perspective of the printed card. It has
// twelve short openings in four quadrants, with a short point between
// the split points at N, E, S and W.
function rose() {
  const tick = angle => `<path transform="rotate(${angle})" d="M-1.3-50.03H1.3v4.76h-2.6Z"/>`
  const split = '<path d="M-9.4-14.2L-.38-49.6-1.49-16.68Q-5.8-16.34-9.4-14.2ZM9.4-14.2.38-49.6 1.49-16.68Q5.8-16.34 9.4-14.2Z"/>'
  const small = '<path transform="rotate(45)" d="M-5.9-15.7-5.54-20.5-.33-36.6-1.18-16.75ZM5.9-15.7 5.54-20.5.33-36.6 1.18-16.75Z"/>'
  const quadrant = '<path d="M2.53-53.94A54 54 0 0 1 53.94-2.53L43.3-2.17A43.35 43.35 0 0 0 2.17-43.3Z"/>'
  const slots = [0, 90, 180, 270].map(turn => `<g transform="rotate(${turn})">${[24.5, 45, 65.5].map(tick).join('')}</g>`).join('')
  const compass = [0, 90, 180, 270].map(angle =>
    `<g transform="rotate(${angle})">${quadrant}${split}${small}</g>`).join('')
  const cardinal = [
    ['north', 590.3, 66.14, 'M-6-5.9h3.52l4.96 6.37v-6.37H6V5.9H2.61L-2.5-.6v6.5H-6Z'],
    ['east', 639.9, 149.08, 'M-5.18-5.7H5.05v2.89H-1.67v1.26H4.6v2.82H-1.67V2.9H5.26V5.85H-5.18Z'],
    ['south', 558.27, 196.9, 'M-5.55 1.75H-2C-1.74 3.47 1.74 3.54 1.74 2.29 1.74 .95-5.23 1.65-5.23-2.6-5.23-7.57 4.73-7.35 5-2.23H1.51C1.31-3.69-1.53-3.8-1.53-2.72-1.53-1.46 5.38-1.72 5.38 2.28 5.38 7.65-5.4 7.31-5.55 1.75Z'],
    ['west', 506.93, 114.97, 'M-7.54-5.69H-4L-2.82.71-1.57-5.69H1.58L2.9.71 4.1-5.69H7.63L4.56 5.69H1.1L.01-.17-1.18 5.69H-4.69Z'],
  ].map(([id, x, y, d]) => `<path id="${id}" transform="translate(${x} ${y}) rotate(14)" d="${d}"/>`).join('')
  return `<g id="cardinal-letters" fill="#392c16">${cardinal}</g>
<g id="compass" fill="#392c16" transform="translate(573.97 131.94) scale(1 .976) rotate(13.6)">
<defs><mask id="open-ticks" x="-55" y="-55" width="110" height="110" maskUnits="userSpaceOnUse" style="mask-type:luminance">
<rect x="-55" y="-55" width="110" height="110" fill="#ffffff"/>
<g fill="#000000">${slots}</g></mask></defs>
<g mask="url(#open-ticks)">${compass}</g>
<circle r="14.55"/>
</g>`
}

const comoxInk = '#002b54'
const compassInk = '#392c16'
const hudsonInk = '#565340'
export const visitorLettering = {
  'fort-st-john-compass-2013': {
    notes: 'The guide’s sign reads Point your compass north to Fort St. John. The four split points, shorter diagonal points, twelve rim marks and cardinal letters follow the angled card on page 36.',
    fidelityNote: 'The ink is separated from the paper, sky and map. The compass is constructed from its repeated sectors. The tiny cardinal letters and the wear on the serif edges are approximate.',
    async body({ drawing: { native } }) {
      const letters = await contour(native, (r, g, b, x, y) =>
        (y < 32 || x < 32 || y > 212 || x > 649 || Math.hypot(x - 574, y - 132) < 58 || (x > 497 && y > 96) || (x > 569 && y > 48)) ? 0 : (210 - g) / 160,
      { id: 'directions-and-town', fill: compassInk, scale: 4, corner: .87, dust: 36, tolerance: .6 })
      return letters + '\n' + rose()
    },
  },
  'hudsons-hope-peace-outline-2013': {
    notes: 'The 2013 guide uses small capitals for Playground of the Peace. The name above has a curled apostrophe, short serifs and a white edge around the letters and their counters.',
    fidelityNote: 'The two lines follow the guide impression. The white outline is fitted to the print. The blurred shadow, scenery and top of the border remain in the source.',
    async body({ drawing: { native } }) {
      const name = await contour(native, (r, g, b, x, y) => y > 55 && y < 176 && (x < 636 || x > 645) && (x < 1202 || x > 1214) && x < 1429 ?
        (168 - g) / 110 : 0, { id: 'hudsons-hope', fill: hudsonInk, scale: 2, dust: 60, corner: .81, tolerance: .66,
          component: ({ area }) => area > 420 })
      const edge = name.replace('id="hudsons-hope"', 'id="white-edge" stroke="#ffffff" stroke-width="133" stroke-linejoin="round"').replace(hudsonInk, '#ffffff')
      const line = await contour(native, (r, g, b, x, y) => y > 191 && x > 270 ? (235 - g) / 145 : 0,
        { id: 'playground-of-the-peace', fill: hudsonInk, scale: 3, dust: 22, corner: .79, tolerance: .64 })
      return [edge, name, line].join('\n')
    },
  },
  'source-recovered-municipal-comox-website-logo': {
    notes: 'The website uses a pennant, a single mast and two curling waves. The ship in the town’s 2021 annual report has a second mast, rigging, a different hull and narrower waves.',
    fidelityNote: 'The sails and both lines follow the website GIF. The open C has horizontal ends and the Os are rounder than in the report. Small corners and the tips of the waves are approximate.',
    async body({ drawing: { native } }) {
      const segment = (id, include) => contour(native, (r, g, b, x, y) => include(x, y) ? (253 - g) / 210 : 0,
        { id, fill: comoxInk, scale: 4, dust: 15, corner: .77, tolerance: .74 })
      return (await Promise.all([segment('sailboat', x => x < 200),
        segment('town-of', (x, y) => x >= 200 && y < 80), segment('comox', (x, y) => x >= 200 && y >= 80)])).join('\n')
    },
  },
}
