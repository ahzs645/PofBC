import { byKey, lawAsset, plainWords, siteName } from './laws.js'
import { canonical, documents, retired } from './directory.js'

// Load on request, in pairs, so a phone never needs the entire library in
// memory. There is no second copy of the laws or remote search service.
const files = Array.from(new Set(documents.filter(law => (law.count || law.supplements) && !retired(law)).map(law => law.shard)))
  .sort().map(name => lawAsset('reading-' + name + '.json.gz'))

export const phrase = text => text.trim().replace(/^["“](.+)["”]$/, '$1').trim().replace(/\s+/g, ' ')
export const fold = text => text.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—‑]/g, '-')

function excerpt(value, search) {
  const text = value.replace(/\s+/g, ' ').trim()
  const start = fold(text).indexOf(search)
  if (start < 0) return null
  const end = start + search.length
  const before = start < 77 ? text.slice(0, start) : '…' + text.slice(start - 75, start).replace(/^\S{1,20}\s/, '')
  const after = text.length - end < 114 ? text.slice(end) : text.slice(end, end + 112).replace(/\s\S{1,20}$/, '') + '…'
  return [before, text.slice(start, end), after]
}

function inBlock(value, search) {
  if (typeof value === 'string') return excerpt(value, search)
  if (Array.isArray(value)) {
    if (!value.some(token => token?.[0] === 'grid')) return excerpt(plainWords(value), search)
    // A nested table breaks the surrounding text. Don't match across cells.
    for (const token of value) {
      const match = token[0] === 'grid' ? inBlock(token[1], search) : excerpt(plainWords([token]), search)
      if (match) return match
    }
    return null
  }
  const caption = inBlock(value.caption, search)
  if (caption) return caption
  for (const row of [...value.headers, ...value.rows]) {
    for (const cell of row) {
      const match = inBlock(cell[4], search)
      if (match) return match
    }
  }
  return null
}

function passageMatch([heading, body], search) {
  if (!Array.isArray(body)) return null
  for (const [, , value] of body) {
    const match = inBlock(value, search)
    if (match) return match
  }
  return excerpt(heading, search)
}

// Keep a full-text result in the contents list, even for a number like
// “30” in “30 days”. Typing a new number in the reader selects a section.
export function filterPassages(rows, query) {
  const search = fold(phrase(query))
  if (search.length < 2) return rows
  return rows.filter(row => row.entry && passageMatch(row.entry, search))
}

export function matchingPassages(entries, query) {
  const search = fold(phrase(query))
  const results = []
  if (search.length < 2) return results
  for (const [key, sections] of Object.entries(entries)) {
    if (canonical(key) !== key) continue
    const law = byKey.get(key)
    if (!law || retired(law)) continue
    for (const [site, entry] of Object.entries(sections)) {
      const match = passageMatch(entry, search)
      if (match) results.push({ key, law, site, label: siteName(site, law), heading: entry[0], match })
    }
  }
  return results
}

export async function scanPassages(query, load, signal, progress) {
  const rows = []
  let failed = 0
  for (let i = 0; i < files.length; i += 2) {
    signal.throwIfAborted()
    const batch = await Promise.allSettled(files.slice(i, i + 2).map(file => load(file, signal)))
    signal.throwIfAborted()
    for (const entry of batch) {
      if (entry.status === 'rejected' || !entry.value?.laws) failed++
      else rows.push(...matchingPassages(entry.value.laws, query))
    }
    progress({ rows: rows.slice(), done: i + batch.length, total: files.length, failed })
  }
}
