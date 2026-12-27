import sharp from 'sharp'
import { contour } from '../contours.mjs'
import { held } from './native.mjs'
import { place } from './layers.mjs'

// The earlier screened report preserves the fine incisions. Average its
// halftone dots before separating the cuts. The 2011 reproduction gives
// the finished edges of the block and the placement of the white areas.
async function linocut() {
  const key = 'legislative-library-1985-report'
  const { bytes, sha } = held(key)
  const scan = await sharp(bytes).blur(1.43).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  if (scan.info.width !== 1060 || scan.info.height !== 1665) throw Error('Review the Library block')
  const cuts = await contour(scan, (r,g,b,x,y) => x > 48 && x < 956 && y > 57 && y < 1589 ? r / 165 : 0, {
    id: 'incisions', fill: '#ffffff', scale: 2, dust: 8, corner: .87, tolerance: .64,
    component: ({ area, w, h }) => area > 18 || (area > 7 && Math.max(w,h) > 4),
  })
  return `<path id="block" fill="#000000" d="M0 0H275V413H0Z"/>
<g data-source="${key}" data-sha256="${sha}">
${place(cuts, [-6.61447, -12.8724, .290826, .266616, -.001582, .000636])}
</g>`
}

export const libraryBlock = {
  'legislative-library-entrance': {
    notes: 'The Library’s 1985 annual report preserves the fine cuts over the arch, the word LIBRARY and the figures on the steps. The block follows the 2011 reproduction.',
    fidelityNote: 'The scan’s halftone dots have been reduced. The small cuts in the sky and the mark at lower right remain approximate. The Assembly credits an unknown artist.',
    body: linocut,
  },
}
