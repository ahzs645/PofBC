import titles from './gridTitles.json' with { type: 'json' }
import { byKey, plainWords } from './laws.js'

// A table can repeat an Act in several cells. Each printed name is a
// separate link, but the list of related laws needs only one location.
const placements = new Map()
const citations = new Map()
for (const item of titles) {
  const [key, site, , , , , target] = item
  const id = key + '/' + site
  if (!placements.has(id)) placements.set(id, [])
  placements.get(id).push(item)
  citations.set(id + '/' + target, [key, site, target])
}
export const gridCitations = [...citations.values()]

function mark(cell, token, target, label) {
  const runs = cell[4]
  if (!Array.isArray(runs)) return
  const item = runs[token - 1]
  if (!Array.isArray(item) || item[0] !== 'doc') return
  const body = item[1]
  if (typeof body !== 'string' && !(Array.isArray(body) && body.every(x => typeof x === 'string'))) return
  const text = plainWords(body)
  // The 1956 Act gives its short title in section 1. In two other
  // cells the publisher includes an edition after the printed title.
  const name = target === '56059' ? 'Greater Vancouver Sewerage and Drainage District Act' : byKey.get(target)?.title
  if (!name || (label !== name && !label.startsWith(name + ', R.S.B.C.'))) return
  if (text.trim() !== name && text.trim() !== label) return
  const start = text.indexOf(name)
  const parts = [text.slice(0, start), ['law', name, target], text.slice(start + name.length)]
  const result = cell.slice()
  result[4] = runs.slice()
  result[4][token - 1] = ['doc', parts.filter(Boolean)]
  return result
}

// Count blocks, body rows, cells and tokens from one. The first column
// of a change table identifies the amending clause, not a destination.
export function gridEntry(key, site, entry) {
  const items = placements.get(key + '/' + site)
  if (!items || !Array.isArray(entry?.[1])) return entry
  const blocks = entry[1].slice()
  for (const [, , line, row, column, token, target, label, clause] of items) {
    const block = blocks[line - 1]
    if (block?.[3] !== 'table') continue
    const table = block[2]
    const cells = table.rows[row - 1]
    const cell = cells?.[column - 1]
    if (!cell || (clause && (plainWords(cells[0][4]).trim() !== clause || plainWords(cell[4]).trim() !== label))) continue
    const updated = mark(cell, token, target, label)
    if (!updated) continue
    if (block === entry[1][line - 1]) {
      blocks[line - 1] = block.slice()
      blocks[line - 1][2] = { ...table, rows: table.rows.slice() }
    }
    const rows = blocks[line - 1][2].rows
    rows[row - 1] = cells.slice()
    rows[row - 1][column - 1] = updated
  }
  return [entry[0], blocks, ...entry.slice(2)]
}
