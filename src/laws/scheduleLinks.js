import titles from './scheduleTitles.json' with { type: 'json' }
import { organizations } from './organizations.js'
import { byKey, plainWords } from './laws.js'
import { lawLink } from './links.js'
import { gridCitations } from './gridTitles.js'

// These are individual, reviewed references. A word can be identical in a
// provincial and a federal title in the very same schedule. Never link a
// substring or turn a form index link into a nested link.
const placements = new Map()
const mentions = new Set(gridCitations.map(row => row.join('/')))
const nameOf = title => title.trim().replace(/\s+/g, ' ').replaceAll('’', "'").toLowerCase()

function placement(key, site, line) {
  const location = key + '/' + site
  if (!placements.has(location)) placements.set(location, new Map())
  const rows = placements.get(location)
  if (!rows.has(line)) rows.set(line, { titles: new Map(), bodies: [] })
  return rows.get(line)
}

export const scheduleCitations = titles.map(([key, site, target, lines]) => {
  const title = nameOf(byKey.get(target).title)
  if (lines.length) mentions.add([key, site, target].join('/'))
  for (const line of lines) {
    const matches = placement(key, site, line).titles
    matches.set(title, { target, count: (matches.get(title)?.count || 0) + 1 })
  }
  return [key, site, target]
})

for (const entry of organizations) placement(entry.law, entry.site, entry.block).bodies.push(entry)

export function mentionLink(key, site, target) {
  const selected = mentions.has([key, site, target].join('/')) ? { lawMention: target } : {}
  return lawLink(key, site, { lawTab: 'sections', ...selected })
}

function newCell(cell, value) {
  const next = cell.slice()
  next[4] = value
  return next
}

function linkTitles(value, matches) {
  const counts = new Map()
  function walk(text) {
    if (typeof text === 'string') return text
    if (!Array.isArray(text)) {
      const rows = items => items.map(row => row.map(cell => newCell(cell, walk(cell[4]))))
      return { ...text, caption: walk(text.caption), headers: rows(text.headers), rows: rows(text.rows) }
    }
    return text.map(token => {
      if (typeof token === 'string') return token
      const [tag, body] = token
      if (['law', 'figure', 'address', 'formref', 'agency'].includes(tag)) return token
      if (typeof body === 'string' && ['doc', 'em', 'strong', 'u'].includes(tag)) {
        const title = nameOf(body)
        const match = matches.get(title)
        if (!match) return token
        counts.set(title, (counts.get(title) || 0) + 1)
        return [tag, [['law', body, match.target]]]
      }
      const result = token.slice()
      result[1] = walk(body)
      return result
    })
  }
  const linked = walk(value)
  for (const [title, { count }] of matches) if (count !== counts.get(title)) return value
  return linked
}

// Government names often share words, and some law tables list the same
// person in a neighbouring role. Require the whole printed name at the
// checked row, column and block before adding a link in either direction.
function linkOrganizations(value, bodies) {
  const label = (text, { id, printed }) => {
    if (plainWords(text).trim() !== printed) return text
    if (typeof text === 'string' || text.every(child => typeof child === 'string' ||
      (child[0] === 'em' && typeof child[1] === 'string'))) return [['agency', text, id]]
    // A qualifying Act after a name has its own link. Keep the two anchors
    // separate and leave the qualification and original punctuation intact.
    if (typeof text[0] !== 'string' || text[1]?.[0] !== 'doc') return text
    const match = /^(.+?)( (?:\(|(?:appointed )?under the ))$/.exec(text[0])
    return match ? [['agency', match[1], id], match[2], ...text.slice(1)] : text
  }
  if (!bodies[0].row) return label(value, bodies[0])
  if (!value?.rows) return value
  const rows = value.rows.slice()
  for (const entry of bodies) {
    const row = entry.row - 1
    const col = entry.cell - 1
    const cell = rows[row]?.[col]
    if (!cell) continue
    const text = label(cell[4], entry)
    if (text === cell[4]) continue
    rows[row] = rows[row].slice()
    rows[row][col] = newCell(cell, text)
  }
  return { ...value, rows }
}

export function scheduleEntry(law, row) {
  const targets = placements.get(law.key + '/' + row?.site)
  if (!targets || !Array.isArray(row.entry?.[1])) return row?.entry
  const entry = row.entry.slice()
  const blocks = entry[1] = entry[1].slice()
  for (const [line, { titles, bodies }] of targets) {
    const block = blocks[line - 1]
    if (!block) continue
    const next = block.slice()
    if (titles.size) next[2] = linkTitles(next[2], titles)
    if (bodies.length) next[2] = linkOrganizations(next[2], bodies)
    blocks[line - 1] = next
  }
  return entry
}
