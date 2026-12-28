// Each entry below has a second printing. Fit every part separately where the
// publications differ. The native copies stay available in their original spacing.
import { readFileSync } from 'node:fs'
import { DOMParser } from '@xmldom/xmldom'
import svgpath from 'svgpath'
import { contour } from '../contours.mjs'
import { capitals } from './lettering.mjs'

const report = id => new DOMParser().parseFromString(readFileSync(
  new URL('../../../public/identity-archival-reports/' + id + '.svg', import.meta.url), 'utf8'
), 'image/svg+xml')
const clean = node => node.toString().replaceAll(' xmlns="http://www.w3.org/2000/svg"', '')
const fit = (x, y, sx, sy, ox, oy) =>
  `translate(${x} ${y}) scale(${sx} ${sy}) translate(${-ox} ${-oy})`
const place = (matrix, body) => `<g transform="${matrix}">\n${body}\n</g>`

function council() {
  const doc = report('multicultural-council-outline-2008')
  const group = id => clean(doc.getElementById(id))
  const line = (id, y, x = 4.5) => place(fit(x, y, 2.0045, 2.005, 674.339, 289.125), group(id))
  return `<defs>${group('clip_37')}</defs>
${place(fit(4.51, 4.56, 2.0043, 2.0049, 674.339, 289.125),
    '<g clip-path="url(#clip_37)">' + group('coastline') + '</g>')}
${line('british-columbia', 4.56)}
${line('multicultural', -2.05)}
${line('advisory-council', -8.72)}`
}

// The FuturaT Bold outlines in the earlier business plan have vertical
// and horizontal extrema at control points. Fit them to the later ink boxes.
function planLine(node, top, boxes) {
  const letters = Array.from(node.getElementsByTagName('path'))
  if (letters.length !== boxes.length) throw Error('Check business plan lettering')
  return letters.map((path, i) => {
    const d = path.getAttribute('d')
    const xs = [], ys = []
    svgpath(d).abs().unshort().iterate(([command, ...coords]) => {
      if (command === 'H') xs.push(...coords)
      else if (command === 'V') ys.push(...coords)
      else for (let p = 0; p < coords.length; p += 2) {
        xs.push(coords[p])
        ys.push(coords[p + 1])
      }
    })
    const [left, right, overshoot = 0] = boxes[i]
    const sx = (right - left) / (Math.max(...xs) - Math.min(...xs))
    const sy = -(51 + overshoot * 2) / (Math.max(...ys) - Math.min(...ys))
    return `  <path transform="${fit(left, top - overshoot, +sx.toFixed(5), +sy.toFixed(5), Math.min(...xs), Math.max(...ys))}" d="${d}"/>`
  }).join('\n')
}

function fishBlack() {
  const doc = report('fisheries-renewal-black-1998')
  const glyphs = id => doc.getElementById(id)
  const heading = planLine(glyphs('fisheries'), 51, [
    [37,66], [94,107], [134,171,1], [198,243], [272,301], [330,372], [396,409], [438,467], [493,531,1]
  ])
  const foot = planLine(glyphs('renewal-bc'), 690, [
    [37,79], [89,118], [132,182], [197,226], [235,311], [311,363], [374,403], [442,481], [491,530,1]
  ])
  return `<path d="M0 0H566V785H0Z"/>
<g fill="#ffffff" fill-rule="nonzero">
<g id="fisheries">
${heading}
</g>
${place(fit(.06, -.05, 5.54143, 5.53769, 268.445, 96.647), clean(glyphs('fish-and-reflection')))}
<g id="renewal-bc">
${foot}
</g>
</g>`
}

function fishColour() {
  const pieces = JSON.parse(readFileSync(new URL('./report-parts.json', import.meta.url), 'utf8'))
  const curves = pieces.fish.d.map(d => `  <path d="${d}"/>`).join('\n')
  return `<defs><linearGradient id="sea" x1="0" x2="0" y1="0" y2="1">
  <stop stop-color="#00846b"/><stop offset=".4" stop-color="#00737b"/>
  <stop offset=".76" stop-color="#00638c"/><stop offset="1" stop-color="#00638c"/>
</linearGradient></defs>
<path fill="url(#sea)" d="M0 0H75V104H0Z"/>
<g fill="#ffffff">
<g id="fisheries">
${capitals('FISHERIES', 9, 7, '7-11 15-16 19-24 27-32 35-40 43-48 51-52 55-60 63-68', 'arimo-400')}
</g>
<g id="fish-and-reflection" fill-rule="nonzero" transform="translate(0 33) scale(.582 -.566) translate(-234.9 -571.695)">
${curves}
</g>
<g id="renewal-bc">
${capitals('RENEWAL BC', 90, 7, '6-11 13-18 20-25 27-32 33-42 42-49 50-54 60-65 67-72', 'arimo-400')}
</g>
</g>`
}

async function centre({ drawing: { native } }) {
  const pieces = JSON.parse(readFileSync(new URL('./report-parts.json', import.meta.url), 'utf8'))
  // The report supplies all five curves as one compound path. Trace only
  // the two full lines below them from the larger 690 dpi stencil.
  if (native.info.width !== 1500) throw Error('Expected the 2000 C2T2 stencil')
  const line = (id, min, max) => contour(native, (r, g, b, x, y) =>
    y >= min && y < max ? 1 - r / 255 : 0, { id, fill: '#000000', scale: 1, tolerance: .88, corner: 1.08 })
  return `<path id="arches-and-waves" transform="translate(-29.53 -26.034) scale(15.94135 -15.97028) translate(-390 -750)" d="${pieces.centre.d}"/>
${await line('centre-for-curriculum', 440, 545)}
${await line('transfer-and-technology', 555, 636)}`
}

export const printedComponents = {
  'multicultural-council-outline': {
    notes: 'The council’s 2008 Nesika Awards brochure supplies the map and all three lines of type. The 2009 programme sets the lines closer together.',
    fidelityNote: 'The coastline and the three inscriptions use the published outlines. Their placement follows the smaller 2009 image. Fine islands are faint at that size.',
    body: council
  },
  'fisheries-renewal-black': {
    notes: 'The 1998/99 business plan supplies the fish, its reflection and the FuturaT Bold letters. The later cover uses wider lettering.',
    fidelityNote: 'The 2001/02 cover determines each letter’s position and size. The panel dimensions and the four white curves follow that printing.',
    body: fishBlack
  },
  'fisheries-renewal-colour': {
    notes: 'The colour report has a different upper fin from the black business plan. The two white paths come from the 1998/99 colour report.',
    fidelityNote: 'The 75 × 104 pixel print supplies the colours and lighter letter spacing. Its lettering is approximated with outlined Arimo. The larger report does not embed its display font.',
    body: fishColour
  },
  'c2t2-wave': {
    notes: 'The centre’s 2001/02 annual report supplies the two long strokes and three arches. Its 2000 publication Towards a Learning Province preserves the lettering in a 1,500-pixel stencil.',
    fidelityNote: 'The two traced lines retain the printed comma and ampersand. The 2003 handbook repeats this arrangement at a smaller size.',
    body: centre
  }
}
