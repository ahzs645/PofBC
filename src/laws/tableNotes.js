import entries from './tableNotes.json' with { type: 'json' }

const byPage = new Map()
for (const row of entries) {
  const id = row[0] + '/' + row[1]
  if (!byPage.has(id)) byPage.set(id, [])
  byPage.get(id).push(row)
}

export function notePosition(key, site, line) {
  if (!line) return null
  for (const [, , block, [group, row, cell]] of byPage.get(key + '/' + site) || []) {
    if (group === 'rows' && line === [block, row + 1, cell + 1].join('.')) {
      return { block, row: row + 1, cell: cell + 1 }
    }
  }
  return null
}

// One-based block numbers and zero-based token paths. A note can be
// inside the enclosing table, in another grid or in the following text.
function at(blocks, block, path) {
  return path.reduce((item, index) => item?.[index], blocks[block - 1]?.[2])
}

// Copy only the branches containing a marker. The complete note stays in
// its printed position and never gets rewritten as a reference to itself.
function replace(value, [index, ...rest], token) {
  const copy = Array.isArray(value) ? value.slice() : { ...value }
  copy[index] = rest.length ? replace(value[index], rest, token) : token
  return copy
}

export function tableNotes(key, site, entry) {
  const notes = byPage.get(key + '/' + site)
  const original = entry?.[1]
  if (!notes || !Array.isArray(original)) return entry
  const blocks = original.slice()
  for (const [, , block, path, marker, destination, within, start, end] of notes) {
    const ref = at(original, block, path)
    if (ref?.[0] !== 'sup' || ref[1] !== marker) continue
    const value = at(original, destination, within)
    if (!Array.isArray(value) || value.length < end) continue
    const note = value.slice(start, end)
    const first = note[0]
    const number = typeof first === 'string' ? first.split(/\s+/)[0] : first?.[0] === 'sup' && first[1]
    if (number !== marker && number !== marker + '.') continue
    const part = blocks[block - 1].slice()
    part[2] = replace(part[2], path, ['noteref', marker, note])
    blocks[block - 1] = part
  }
  return [entry[0], blocks, ...entry.slice(2)]
}
