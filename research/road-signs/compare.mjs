// Export all unordered street-icon pairs, as drawn and with B reflected.
// Uses the exact same masks and scoring functions as the comparison panel.
// Usage from the project root: node research/road-signs/compare.mjs > comparisons.csv
import { readFileSync } from 'node:fs'
import { compare, edgeAgreement, unpack } from '../../src/road-signs/streets/icons/overlap.js'

const masks = JSON.parse(readFileSync(new URL('../../src/road-signs/streets/icons/outlines.json', import.meta.url)))
const entries = ['reference', 'vector'].flatMap((type) =>
  Object.entries(masks[type]).map(([id, bytes]) => ({ type, id, pixels: unpack(bytes) }))
)
const cell = (x) => '"' + String(x).replaceAll('"', '""') + '"'
const score = (a, b, mirror) => {
  const { regions, overlap } = compare(a.pixels, b.pixels, mirror)
  return [overlap.toFixed(1), edgeAgreement(regions).toFixed(1)]
}

console.log('type_a,id_a,type_b,id_b,overlap_pct,mirror_overlap_pct,edge_f1_pct,mirror_edge_f1_pct')
for (const [i, a] of entries.entries()) {
  for (const b of entries.slice(i + 1)) {
    const [area, edge] = score(a, b, false)
    const [reflectedArea, reflectedEdge] = score(a, b, true)
    const pair = [a.type, a.id, b.type, b.id].map(cell)
    console.log([...pair, area, reflectedArea, edge, reflectedEdge].join(','))
  }
}
