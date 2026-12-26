import entries from './contentsLinks.json' with { type: 'json' }
import { plainWords } from './laws.js'
import { lawLink } from './links.js'

// The same number can appear more than once, even in a single contents
// table. Index actual cells and headings, never the label on its own.
const page = (key, site) => key + '/' + site
const heading = (key, site, line) => page(key, site) + '/' + (line || '')
const address = ([, , block, row, cell]) => [block, row, cell].join('.')
const origin = entry => 'contents/' + page(entry[0], entry[1]) + '/' + address(entry)
const from = new Map()
const into = new Map()
for (const entry of entries) {
  const [key, site, , , , target, line] = entry
  const here = page(key, site)
  const there = heading(key, target, line)
  if (!from.has(here)) from.set(here, new Map())
  if (!into.has(there)) into.set(there, [])
  from.get(here).set(address(entry), entry)
  into.get(there).push(entry)
}

export function contentsPosition(key, site, line) {
  if (!line) return null
  const item = from.get(page(key, site))?.get(line)
  if (item) return { block: item[2], row: item[3], cell: item[4] }
  return into.has(heading(key, site, line)) ? { block: Number(line) } : null
}

// The same heading may be listed in the main contents and in one or
// more appendices. A direct visit gets the main index, while a visit
// from a table always goes back to the exact cell that was selected.
const mainContents = new Map([
  ['07039', 'sch28:'], ['07043', 'sch32:'], ['99002', 'sch26:'], ['13002', 'sch29:']
])
const sameRow = (a, b) => a[1] === b[1] && a[2] === b[2] && a[3] === b[3]

function defaultRow(key, options) {
  if (options.every(row => sameRow(row, options[0]))) return options[0]
  // In two forms the part opens at Item 1. Its own row names that item.
  if (key === '1_2000') return options.find(row => row[7] === 'Item 1:')
  // For U, V, W and X the appendix name and the map occupy consecutive
  // rows. Use the appendix name on a direct visit.
  const main = mainContents.get(key)
  return options.filter(row => row[1] === main).sort((a, b) => a[3] - b[3])[0]
}

export function inContents(key, site, line, via) {
  const options = into.get(heading(key, site, line))
  if (!options) return null
  const item = via ? options.find(row => origin(row) === via) : defaultRow(key, options)
  if (!item) return null
  return lawLink(key, item[1], { lawTab: 'sections', lawLine: address(item) })
}

function canWrap(value) {
  return typeof value === 'string' || (Array.isArray(value) && value.every(item =>
    typeof item === 'string' || (['strong', 'em', 'doc'].includes(item[0]) && canWrap(item[1]))))
}

function linkCell(cell, entry) {
  const [key, , , , , target, line, label] = entry
  const runs = cell[4]
  if (!canWrap(runs) || plainWords(runs).trim().replace(/\s+/g, ' ') !== label) return cell
  const to = lawLink(key, target, {
    lawTab: 'sections', ...(line && { lawLine: String(line) }), lawFrom: origin(entry)
  })
  const title = into.get(heading(key, target, line)).filter(row => sameRow(row, entry)).map(row => row[7]).join(' · ')
  const copy = cell.slice()
  copy[4] = [['contentsref', runs, to, title]]
  return copy
}

// Keep cached wording and the text index intact when following a link
// further down in the very same section.
export function contentsEntry(key, site, entry) {
  const links = from.get(page(key, site))
  if (!links || !Array.isArray(entry?.[1])) return entry
  const blocks = entry[1].slice()
  const copied = new Set()
  for (const item of links.values()) {
    const [, , block, row, cell] = item
    const part = blocks[block - 1]
    if (part?.[3] !== 'table') continue
    const grid = part[2]
    const current = grid.rows[row - 1]?.[cell - 1]
    if (!current) continue
    if (!copied.has(block)) {
      const copy = part.slice()
      copy[2] = { ...grid, rows: grid.rows.map(line => line.slice()) }
      blocks[block - 1] = copy
      copied.add(block)
    }
    blocks[block - 1][2].rows[row - 1][cell - 1] = linkCell(current, item)
  }
  return [entry[0], blocks, ...entry.slice(2)]
}
