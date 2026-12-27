import { contour } from '../contours.mjs'
import { part, page, stencil } from './guide-components.mjs'
import { place } from './layers.mjs'

const comparison = 'The 2012 and 2013 guides use the same paddle wheeler at the same physical size. Its original one-bit stencil measures 797 × 799 pixels in 2012 and 239 × 240 in 2013.'
const boatNote = 'The rails, flags and wheel follow the larger stencil. Each badge retains its own date, border and lettering.'
function boat(year, left, top) {
  return async () => page({
    id: 'badge', left, top,
    body: part('riverboat-' + year) + '\n' + await stencil('boat', year === 2013 ? 'next' : undefined),
  })
}

// The entire 2015 page is one photograph. The shapes and spacing of
// RIVERBOAT, DAYS 201 and the address agree with the 2013 font outlines.
async function latest({ drawing }) {
  const chars = part('riverboat-2013').match(/<path data-text="[^"]+"[^>]*\/>/g)
  const line = (i, j, fit) => place(page({
    id: 'type-' + i, body: chars.slice(i, j).join('\n'), left: 38, top: 246,
  }), fit)
  if (chars.length !== 51 || !chars[17].includes('data-text="3"')) throw Error('Check date')
  const changed = await contour(drawing.native, (r, g, b, x, y) => {
    if (!(x > 305 && x < 350 && y > 265 && y < 312) && !(x > 54 && x < 330 && y > 312 && y < 349)) return 0
    return ((y < 311 ? 218 : 205) - r) / (y < 311 ? 169 : 156)
  }, { id: 'five-and-event-dates', fill: '#323781', corner: .83, tolerance: .4 })
  return `<defs>
  <linearGradient id="white-to-blue" x1="0" y1="0" x2="0" y2="1">
    <stop offset=".26" stop-color="#ffffff"/><stop offset=".48" stop-color="#e8eaf2"/>
    <stop offset=".65" stop-color="#d3d9e9"/><stop offset="1" stop-color="#a5b4d3"/>
  </linearGradient>
</defs>
<path id="frame" fill="#323781" d="M3 1.5H381V434H3Z"/>
<path id="field" fill="url(#white-to-blue)" d="M16.7 15H367.2V419.9H16.7Z"/>
${await stencil('boat', [92.257176, 25.489486, .243671, .244093])}
<g id="heading" fill-rule="nonzero">
  ${line(0, 9, [2.312464, 8.947066, 1.126205, 1.13331])}
  ${line(9, 17, [1.800455, 9.064817, 1.129827, 1.132153])}
  ${changed}
  ${line(31, 51, [1.023013, 33.379938, 1.136685, 1.092184])}
</g>`
}

function championship() {
  return `<defs>
  <radialGradient id="orange" cx=".45" cy=".43" r=".55">
    <stop offset=".76" stop-color="#ec7845"/><stop offset=".88" stop-color="#ea7342"/>
    <stop offset=".98" stop-color="#b4512d"/><stop offset="1" stop-color="#ac4c29"/>
  </radialGradient>
  <linearGradient id="shine" x1="0" y1="0" x2="0" y2="1">
    <stop stop-color="#ffdbc4" stop-opacity=".8"/><stop offset=".17" stop-color="#ffcfb3" stop-opacity=".4"/>
    <stop offset=".18" stop-color="#ffcfae" stop-opacity=".02"/><stop offset=".78" stop-color="#ffd1bb" stop-opacity=".04"/>
    <stop offset="1" stop-color="#8f3411" stop-opacity=".16"/>
  </linearGradient>
</defs>
<ellipse cx="81" cy="81" rx="74" ry="73" fill="url(#orange)"/>
<ellipse cx="81" cy="81" rx="74" ry="73" fill="url(#shine)"/>
${page({ id: 'printed', left: 14, top: 377, body: part('championship') })}`
}

export const guideBadges = {
  'riverboat-days-2012': {
    notes: comparison + ' The grey panel, blue frame, title and address are original PDF paths.',
    fidelityNote: boatNote, body: boat(2012, 45, 243),
  },
  'riverboat-days-2013': {
    notes: comparison + ' The blue frame, shaded panel and four lines of type come from the 2013 page.',
    fidelityNote: boatNote, body: boat(2013, 38, 246),
  },
  'riverboat-days-2015': {
    notes: 'The 2015 badge reuses the 2012 ship stencil, with the title, first three year digits and web address from the 2013 printing. The dates here read JULY 31 - AUG 9.',
    fidelityNote: 'The final 5, event dates, gradient and frame follow the 2015 page image. The small date letters are approximate.',
    body: latest,
  },
  'go-chetwynd-2015': {
    notes: 'The printed Visitor Centre badge combines the original rounded panel and www.gochetwynd.com lettering with a pointer in a white circle.',
    fidelityNote: 'The pointer follows the separate 600-pixel stencil placed on the page.',
    body: async () => `<path id="strip" fill="#323580" d="M0 0H585V84H0Z"/>
${page({ id: 'address', left: 351, top: 727, body: part('go-chetwynd') + await stencil('pointer') })}`,
  },
  'chetwynd-carving-11th-2015': {
    notes: 'The full guide page shows 11th annual. All the lettering, including the white edging, comes from the original PDF. The second line gives the dates 11–14 June 2015.',
    fidelityNote: 'The orange button and pale highlight are reconstructed. The soft shadow stays in the printed comparison.',
    body: championship,
  },
}
