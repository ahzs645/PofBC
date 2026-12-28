// Measure each imprint separately. The one-ink print has a cut-out tree and
// two islands. The screened print puts a solid tree over a three-island map.
import { readFileSync } from 'node:fs'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import { contour } from '../contours.mjs'

function master(path, ...ids) {
  const file = readFileSync(new URL(path, import.meta.url), 'utf8')
  const doc = new DOMParser().parseFromString(file, 'image/svg+xml')
  const parts = ids.length ? ids.map(id => doc.getElementById(id)) : Array.from(doc.documentElement.childNodes)
  return parts.map(part => new XMLSerializer().serializeToString(part))
    .join('\n').replaceAll(/\s(?:xmlns(?::inkscape)?|inkscape:[\w-]+)="[^"]*"/g, '')
}

export const forests = {
  'bcfs-tree-oval-2002': {
    notes: 'The tree, ridge, lower shore, diamonds, lettering and rules use the same outlined Forest Oval artwork as the forest closure signs. The position follows the stencil on the Nadina cover.',
    fidelityNote: 'The stencil is only 150 by 190 pixels. Branch tips and letter edges follow the shared drawing. The cover has slightly heavier ink.',
    body: () => `<g id="sign-oval" transform="translate(2.29 2.1) scale(.21724 .22104)" fill-rule="nonzero">
${master('../../signs/adaptations/forest-service-tree-oval.svg')}
</g>`,
  },
  'bcfs-evergreen-emblem-government-lockup': {
    notes: 'The two-island drawing on the Forests page supplies the frame, map and open tree. The two lines of lettering come from the back panel of Protect Your Summer Home.',
    fidelityNote: 'The type retains the spacing of the printed heading. Wear, paper flecks and small breaks in the serif edges are approximate.',
    async body({ drawing: { native } }) {
      const parts = master('../../../src/internal/forest-service-emblem-one-ink.svg', 'frame', 'silhouette', 'islands')
      const letters = (id, low, high) => contour(native, (r, g, b, x, y) =>
        x > 71 && y > low && y < high ? (245 - g) / 203 : 0,
      { id, fill: '#111111', scale: 6, corner: .85, tolerance: .95, component: ({ area }) => area > 20 })
      return `<g id="two-island-emblem" transform="matrix(.59116 -.00416 .00454 .58762 266.798 29.774) translate(-24 4)">
${parts}
</g>
${await letters('government-of-british-columbia', 193, 222)}
${await letters('forest-service', 229, 283)}`
    },
  },
  'bcfs-evergreen-emblem-1973': {
    notes: 'The three islands, mainland and conifer come from the colour evergreen drawing on the Forests page. The thin, bowed frame and the tone of the map follow the career publication.',
    fidelityNote: 'Solid greys stand for the screened areas of the scan. The map and the trunk are fitted separately where the two colours overlap.',
    body() {
      const shapes = (...ids) => master('../../../src/internal/forest-service-emblem.svg', ...ids)
      return `<g id="print" transform="rotate(.86 207 224)">
<path id="bowed-frame" d="M46 62Q207 29 367 62Q402 224 367 385Q207 420 46 385Q11 224 46 62Z M65 81Q207 53 348 81Q377 224 348 366Q207 394 65 366Q37 224 65 81Z" fill="#171717"/>
<g transform="translate(99 137) scale(.37 .35) translate(-315.5 -354.5)" fill="#b4b4b4">
${shapes('mainland', 'island-north', 'island-middle', 'island-south')}
</g>
<g transform="translate(269 111) scale(.321 .348) translate(-781.5 -285)" fill="#171717">
${shapes('tree-trunk', 'tree-crown')}
</g></g>`
    },
  },
}
