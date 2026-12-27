// Visual Standards Guide, City of Vancouver, 2018-02, PDF p. 7.
// Retain the 278 badge shapes from the gallery's original 316-path
// MuPDF extract. The two lines of type below the ribbon are separate.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import { Resvg } from '@resvg/resvg-js'

export function policeBadge() {
  const original = new URL('../../public/identity-recovered/municipalities/vancouver/partners/vancouver-police-department.svg', import.meta.url)
  const data = readFileSync(original)
  const hash = createHash('sha256').update(data).digest('hex')
  if (hash !== 'a67156c86009040544e09eef6e5495846a8489668b94c1a208b0d80919ab5b9a') throw Error('Check the Vancouver Police signature')
  const doc = new DOMParser().parseFromString(data.toString(), 'image/svg+xml')
  const root = doc.documentElement
  root.setAttribute('viewBox', '440 306 31 35.8')
  root.setAttribute('width', '620')
  root.setAttribute('height', '716')
  root.setAttribute('data-source', 'vancouver-police-department-2018')
  root.setAttribute('data-sha256', hash)
  const serialise = () => new XMLSerializer().serializeToString(root)
  const pixels = () => new Resvg(serialise(), { fitTo: { mode: 'width', value: 1240 } }).render().pixels
  const before = pixels()
  const paths = Array.from(root.getElementsByTagName('path'))
  if (paths.length !== 326) throw Error('Check the ten clipping paths')
  for (const node of paths.slice(288)) node.parentNode.removeChild(node)
  for (const group of Array.from(root.getElementsByTagName('g'))) {
    if (!group.getElementsByTagName('path').length) group.parentNode.removeChild(group)
  }
  const clip = doc.getElementById('clip_17')
  clip.parentNode.removeChild(clip)
  if (!before.equals(pixels())) throw Error('Vancouver Police badge was altered')
  return serialise().trimEnd() + '\n'
}
