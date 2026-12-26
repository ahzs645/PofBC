import connections from './tableConnections.json' with { type: 'json' }
import { lawLink } from './links.js'

// Keep each unique route. Two paragraphs can point at the same row, and
// a single paragraph can name several tables or specific cells.
const pages = new Map()
const page = (key, site) => key + '/' + site

function add(key, site, line, direction, law, section, lawLine, label, kind) {
  const id = page(key, site)
  if (!pages.has(id)) pages.set(id, new Map())
  const lines = pages.get(id)
  if (!lines.has(line)) lines.set(line, [])
  lines.get(line).push({
    direction, label, kind, id: page(law, section) + '/' + lawLine,
    to: lawLink(law, section, { lawTab: 'sections', ...(lawLine && { lawLine }) })
  })
}

for (const [key, site, line, paragraph, law, table, address, caption, kind = 'table'] of connections) {
  add(key, site, line, kind === 'table' ? 'tables' : 'figures', law, table, address, caption, kind)
  add(law, table, address, 'references', key, site, line, paragraph, kind)
}

export function tablePosition(key, site, line) {
  if (!line || !pages.get(page(key, site))?.has(line)) return null
  const [block, row, cell] = line.split('.').map(Number)
  return row ? { block, row, cell } : { block }
}

export function tablesAt(key, site, line) {
  const lines = pages.get(page(key, site))
  // Null denotes an entire schedule. Choosing an individual road sign
  // should never display the references for the signs in the other rows.
  const focus = line ? lines?.get(line) : null
  const specificSign = key === '26_58' && line && ['sch7:', 'sch8:'].includes(site)
  const rows = focus || (specificSign ? [] : Array.from(lines?.values() || []).flat())
  const unique = new Map(rows.map(entry => [entry.id, entry]))
  const values = [...unique.values()]
  return {
    tables: values.filter(row => row.direction === 'tables'),
    figures: values.filter(row => row.direction === 'figures'),
    references: values.filter(row => row.direction === 'references'),
    limited: Boolean(focus && lines.size > 1)
  }
}
