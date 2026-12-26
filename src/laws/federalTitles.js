import titles from './federalTitles.json' with { type: 'json' }

export const additionalFederalActs = titles.acts

// A BC and a Canadian Act share the same name in each of these cases.
// Keep the original BC target and exact token number for the correction.
export const federalCorrections = [
  ['96135', 'body:1', 1, 1, '96443', 'S-26'],
  ['262_2023', 'body:2', 5, 1, '96439', 'S-19'],
  ['268_2023', 'body:2', 18, 1, '96215', 'I-3.3'],
  ['196_2020', 'body:17', 1, 3, '96439', 'S-19']
]

// Each row names one printed occurrence. A location in the list of laws
// may contain more than one occurrence, even in the same table cell.
const mentions = new Map()
for (const row of titles.mentions) {
  const [key, site] = row
  if (!mentions.has(key)) mentions.set(key, new Map())
  const sites = mentions.get(key)
  if (!sites.has(site)) sites.set(site, [])
  sites.get(site).push(row)
}

// The published addresses at these two locations point to different Acts.
// Keep the original addresses in federal.json for the publication checks.
const replaced = [
  ['274_2010', 'body:7.1', 'N-7', 'C-15.1'],
  ['506_2004', 'body:2.12', 'R-4.2', 'E-21']
]

export function federalSites(key, published) {
  const sites = mentions.get(key)
  const corrections = federalCorrections.filter(row => row[0] === key)
  if (!sites && !corrections.length) return published
  const entries = published.filter(([site, id, count]) => !replaced.some(([law, at, old, chapter]) =>
    key === law && site === at && id === old && count === 1 && sites?.get(site)?.some(row => row[6] === chapter)))
  for (const [, site, , , , id] of corrections) entries.push([site, id, 1])
  for (const [site, rows] of sites || []) {
    const counts = new Map()
    for (const row of rows) counts.set(row[6], (counts.get(row[6]) || 0) + 1)
    for (const [id, count] of counts) entries.push([site, id, count])
  }
  return entries
}

// Only plain text and these styles may be wrapped. Never descend into
// other links. Keep any italics, boldface and surrounding words in place.
function wrap(value, start, length, id, words) {
  const items = typeof value === 'string' ? [value] : value
  const link = content => ['canada', content, id]
  for (let index = 0; index < items.length; index++) {
    const item = items[index]
    const text = typeof item === 'string'
    const size = text ? item.length : words([item]).length
    if (start >= size) {
      start -= size
      continue
    }
    const result = items.slice()
    const end = start + length
    if (text) {
      if (end > size) return value
      const parts = [item.slice(0, start), link(item.slice(start, end)), item.slice(end)]
      result.splice(index, 1, ...parts.filter(Boolean))
    } else if (!['doc', 'em', 'strong', 'desc'].includes(item[0])) return value
    else if (!start && size === length && typeof item[1] === 'string') result[index] = link([item])
    else if (end <= size) {
      const inside = wrap(item[1], start, length, id, words)
      if (inside === item[1]) return value
      result[index] = [item[0], inside, ...item.slice(2)]
    } else {
      // Two titles put the year outside the italicized part.
      const next = items[index + 1]
      if (start || item[0] !== 'doc' || typeof item[1] !== 'string' || typeof next !== 'string') return value
      const year = next.slice(0, length - size)
      if (!/^,? (1985|1994)$/.test(year)) return value
      const rest = next.slice(year.length)
      result.splice(index, 2, link([item, year]), ...(rest ? [rest] : []))
    }
    return result
  }
  return value
}

export function federalEntry(key, site, entry, words) {
  const rows = mentions.get(key)?.get(site)
  if (!rows || !entry?.[1]) return entry
  let blocks = entry[1]
  // Block, row and cell are one-based. Zero means ordinary prose. The
  // offset counts characters within a single block or cell before styling.
  for (const [, , line, row, cell, start, id, title, after = ' (Canada)', before = ''] of rows) {
    const block = blocks[line - 1]
    const body = block?.[2]
    const target = row ? body?.rows?.[row - 1]?.[cell - 1] : null
    const value = row ? target?.[4] : body
    if (typeof value !== 'string' && !Array.isArray(value)) continue
    const text = words(value)
    if (start < before.length || !text.startsWith(before + title + after, start - before.length)) continue
    if (!before && !after && text.trim() !== title) continue
    const marked = wrap(value, start, title.length, id, words)
    if (marked === value) continue
    if (blocks === entry[1]) blocks = blocks.slice()
    const updated = block.slice()
    if (row) {
      const table = body.rows.slice()
      table[row - 1] = table[row - 1].slice()
      table[row - 1][cell - 1] = target.slice()
      table[row - 1][cell - 1][4] = marked
      updated[2] = { ...body, rows: table }
    } else updated[2] = marked
    blocks[line - 1] = updated
  }
  return blocks === entry[1] ? entry : [entry[0], blocks, ...entry.slice(2)]
}
