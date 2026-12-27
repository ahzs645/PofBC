// Isolate the two emblems in the City of Vancouver Visual Standards Guide.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import { Resvg } from '@resvg/resvg-js'

function isolate(original, expected, id, frame, width, remove) {
  const data = readFileSync(original)
  const hash = createHash('sha256').update(data).digest('hex')
  if (hash !== expected) throw Error('Check the City guide extract for ' + id)
  const doc = new DOMParser().parseFromString(data.toString(), 'image/svg+xml')
  const root = doc.documentElement
  root.setAttribute('viewBox', frame.join(' '))
  root.setAttribute('width', String(width))
  root.setAttribute('height', String(+(width * frame[3] / frame[2]).toFixed(5)))
  root.setAttribute('data-source', id)
  root.setAttribute('data-sha256', hash)
  const serialise = () => new XMLSerializer().serializeToString(root)
  // The City signature has a page clip outside the new viewBox. Compare
  // its paths directly so a change in the size of resvg’s intermediate
  // clipping surface cannot introduce small rounding changes. Keep the
  // original clip and coordinates in the downloaded file.
  const pixels = () => {
    const art = id === 'vancouver-arms-visual-standards-2018'
      ? serialise().replace('clip-path="url(#clip_3)"', '') : serialise()
    return new Resvg(art, { fitTo: { mode: 'width', value: 1240 } }).render().pixels
  }
  const before = pixels()
  const paths = Array.from(root.getElementsByTagName('path'))
  remove(doc, paths)
  if (!before.equals(pixels())) throw Error('The emblem was altered for ' + id)
  return serialise().trimEnd() + '\n'
}

// Page 7. Retain the 278 badge shapes above the two lines of text.
export function policeBadge() {
  const original = new URL('../../public/identity-recovered/municipalities/vancouver/partners/vancouver-police-department.svg', import.meta.url)
  return isolate(original, 'a67156c86009040544e09eef6e5495846a8489668b94c1a208b0d80919ab5b9a',
    'vancouver-police-department-2018', [440, 306, 31, 35.8], 620, (doc, paths) => {
      if (paths.length !== 326) throw Error('Check the ten clipping paths')
      for (const node of paths.slice(288)) node.parentNode.removeChild(node)
      for (const group of Array.from(doc.getElementsByTagName('g'))) {
        if (!group.getElementsByTagName('path').length) group.parentNode.removeChild(group)
      }
      const clip = doc.getElementById('clip_17')
      clip.parentNode.removeChild(clip)
    })
}

// Page 4. The ship, supporters, shield and motto are 306 paths. In the
// extract the clipping path is #0, the main silhouette #1 and the fifteen
// letters of the separate CITY OF VANCOUVER line occupy #2 through #16.
export function cityArms() {
  const original = new URL('../../src/arms/artwork/vancouver-arms-visual-standards-2018.svg', import.meta.url)
  return isolate(original, 'c08552442a9f584344c619a00bacd9493ce581a4ff46fedf2c7515918e85ac3f',
    'vancouver-arms-visual-standards-2018', [65.15, 435.6, 46.45, 51.1], 929, (doc, paths) => {
      if (paths.length !== 322) throw Error('Check the city signature')
      for (const node of paths.slice(2, 17)) node.parentNode.removeChild(node)
    })
}
