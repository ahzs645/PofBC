import { readFileSync } from 'node:fs'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import catalogue from '../../../research/identity/arms-variants-2026-11-14/catalogue.json' with { type: 'json' }
import { capitals } from '../gallery/lettering.mjs'
import { hash } from '../contours.mjs'
import { print } from './printing.mjs'

// The transfer bends across the dish. Register each group to the photograph
// independently and keep the small facial details attached to their owners.
const fits = {
  lion: [.15592,.00075,.00769,.15819,5.03,1.09],
  crown: [.15305,.00038,.01518,.15262,4.05,2.78],
  stag: [.16383,.00079,.00359,.16439,-1.35,-1.37],
  ram: [.16002,.00471,-.00058,.16087,7.84,-4.27],
  shield: [.16928,-.00054,.00489,.17194,-4.45,-6.56],
  scroll: [.17007,-.00073,.00591,.15738,-6.12,5.69]
}
const paint = {
  '#fbd24a': '#d3ae53', '#fbd04c': '#c6a353', '#f4c143': '#af8b44',
  '#003ac0': '#19458b', '#fd1c01': '#e13b11', '#0191e3': '#52b0cb',
  '#f5f2f0': '#e2e4db', '#f4a144': '#cc7941',
  '#e7dcc7': '#b6b1a7', '#eee5d3': '#bfbab0', '#f3eee1': '#c5c0b2',
  '#e89834': '#ba6a39', '#ffd322': '#f1c939', '#ffb944': '#e69754'
}
export function foley(input) {
  const template = catalogue.entries.find(item => item.catalogueNumber === 36)
  if (template.id !== 'reconstruction-beanlands-colour') throw Error('Check No. 36')
  const svg = readFileSync(new URL('../../../research/identity/arms-variants-2026-11-14/' + template.imagePath, import.meta.url), 'utf8')
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
  const byId = name => doc.getElementById(name)
  const xml = new XMLSerializer()
  const groups = node => Array.from(node.childNodes).filter(n => n.tagName === 'g')
  for (const detail of groups(byId('layer-face-details'))) {
    const name = detail.getAttribute('id').split('-')[0]
    byId('layer-' + name).appendChild(detail)
  }
  // Expand the three uses of the shield to make the SVG self-contained in
  // editors that discard SVG 2 href attributes.
  for (const use of Array.from(doc.getElementsByTagName('use'))) {
    if (use.getAttribute('href') !== '#shield-silhouette') throw Error('Unknown template')
    const path = byId('shield-silhouette').cloneNode(false)
    path.removeAttribute('id')
    for (const { name, value } of Array.from(use.attributes)) if (name !== 'href') path.setAttribute(name, value)
    use.parentNode.replaceChild(path, use)
  }
  const body = groups(doc.documentElement).filter(n => n !== byId('layer-face-details')).map(node => {
    const key = node.getAttribute('id').slice('layer-'.length)
    node.setAttribute('transform', 'matrix(' + fits[key].join(' ') + ')')
    return xml.serializeToString(node).replace(/#[a-f\d]{6}/gi, c => paint[c.toLowerCase()] ?? c)
  }).join('\n')
  return print(input,
    'Foley China. The artwork from No. 36 is adapted to the proportions and colours of the transfer. Facial details and the fine shading are interpretive. The capitals below the scroll use fitted Arimo Bold.',
    `<g data-specimen="${template.id}" data-sha256="${hash(svg)}">${body}</g>
    <g id="caption" aria-label="BRITISH COLUMBIA" fill="#252527" stroke="#252527" stroke-width=".17">
    ${capitals('BRITISH COLUMBIA', 173.1, 5.85, '76-80.8 82.25-87.1 89-90.45 92.1-97.1 99.3-100.75 102.5-107.3 109.5-114.7 122.1-127.1 128.65-134.3 135.9-140.2 141.85-146.9 149-155.35 158.1-163.15 165-166.55 169-175.65', 'arimo-700')}
    </g>`)
}
