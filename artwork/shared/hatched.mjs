// The same long-forked, domed-crown design occurs on covers, orders and
// stationery. Preserve the supplied No. 37. Adapt a copy to the measured
// impression on the 1968 Provincial Museum cover for use in the headings.
import { readFileSync } from 'node:fs'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import catalogue from '../../research/identity/arms-variants-2026-11-14/catalogue.json' with { type: 'json' }

const specimen = catalogue.entries.find(entry => entry.catalogueNumber === 37)
if (specimen.id !== 'reconstruction-hatched-line') throw Error('Check No. 37')
const original = readFileSync(new URL('../../research/identity/arms-variants-2026-11-14/' + specimen.imagePath, import.meta.url), 'utf8')

function impression(weight) {
  const doc = new DOMParser().parseFromString(original, 'image/svg+xml')
  const byId = id => doc.getElementById(id)
  const clip = byId('right-ribbon-tail-clip').getElementsByTagName('path')[0]
  const tail = byId('ribbon-tails').getElementsByTagName('path')[1]
  if (tail.getAttribute('d') !== clip.getAttribute('d')) throw Error('Check clipped fork')
  // The supplied right fork is short, almost horizontal. In the 1968 print
  // it flares out to the right. Both outside edges and the notch are visible.
  const fork = 'M1310 1169 Q1318 1144 1341 1147 C1371 1150 1405 1176 1455 1171 C1512 1176 1584 1152 1656 1161 Q1619 1190 1570 1204 Q1610 1230 1655 1239 C1608 1252 1552 1227 1507 1234 C1466 1241 1427 1242 1395 1232 Q1339 1212 1310 1184 Z'
  for (const part of [tail, clip]) part.setAttribute('d', fork)
  const hatch = byId('right-ribbon-tail-hatching')
  const mark = hatch.getElementsByTagName('path')[0]
  for (const path of Array.from(hatch.getElementsByTagName('path'))) hatch.removeChild(path)
  for (let x = 1462; x < 1640; x += 17) {
    const path = mark.cloneNode(false)
    path.setAttribute('id', 'right-tail-hatch-' + String((x - 1462) / 17 + 1).padStart(2, '0'))
    path.setAttribute('d', 'M' + x + ' 1150 v106')
    hatch.appendChild(path)
  }

  // Thin the relief of the hatch marks and the letters for a light impression.
  // Keep the heraldic charges, supporters, flag crown, waves and scrolls as groups.
  for (const node of Array.from(doc.getElementsByTagName('*'))) {
    if (!node.hasAttribute('stroke-width')) continue
    const width = Number(node.getAttribute('stroke-width'))
    if (width <= 1) continue
    let factor = width < 4 ? .86 : .76
    // In small single-ink impressions the outlines close up first. Give
    // the lettering enough breathing room to preserve small counters.
    if (node.getAttribute('stroke') === 'black') {
      const motto = /^(motto|letter)-/.test(node.parentNode.getAttribute('id'))
      factor += motto ? weight * .17 : weight
    }
    node.setAttribute('stroke-width', String(+(width * factor).toFixed(4)))
  }
  const xml = new XMLSerializer()
  return Array.from(doc.documentElement.childNodes).filter(node => node.tagName === 'g')
    .map(node => xml.serializeToString(node)).join('\n')
}

const impressions = new Map()
export const hatchedRegistration = [13.2053, 10.436, .211191, .210179, -.002771, .002463]

// Use page coordinates for the label and arms so scans with different
// proportions retain their original positions on the overlay.
export function hatched([x, y, sx, sy, skewX, skewY], ink = '#191817', weight = 0) {
  if (!impressions.has(weight)) impressions.set(weight, impression(weight))
  const drawing = impressions.get(weight)
  const m = [sx, skewY, skewX, sy, x, y]
  return `<g id="printed-arms" data-specimen="${specimen.id}" data-reference="museum-1968" transform="matrix(${m.join(' ')}) translate(-285 -250)" fill="${ink}">
${drawing.replaceAll('="black"', '="' + ink + '"')}
</g>`
}
