// Some employer-years hold the same payroll twice: the employer's own report, and an older
// compilation of it. Both stay published; a compiled copy of a payment the report discloses is left
// out of counts, totals and averages, so each payment counts once. The build and the pages share
// this rule. A compiled row with no counterpart, such as a board member the report lists elsewhere,
// is still counted.

/** Fields of an employer file's row: [name, position, pay, expenses, year, source, page]. */
const fields = (row) => ({ name: row[0], position: row[1], pay: row[2], year: row[4], source: row[5] })

const words = (name) => String(name ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[-‐,.]/g, ' ').replace(/[^\p{L} ]/gu, '').split(/\s+/).filter(Boolean)

const pairsOf = (text) => {
  const pairs = new Map()
  for (let at = 0; at < text.length - 1; at += 1) pairs.set(text.slice(at, at + 2), (pairs.get(text.slice(at, at + 2)) ?? 0) + 1)
  return pairs
}
/** How alike two spellings are, 0 to 1, by the letter pairs they share. */
const likeness = (a, b) => {
  const [left, right] = [pairsOf(a), pairsOf(b)]
  let shared = 0
  for (const [pair, count] of left) shared += Math.min(count, right.get(pair) ?? 0)
  return (2 * shared) / Math.max(1, a.length + b.length - 2)
}

export const isCompiled = (source) => source?.sourceKind === 'compiled' || source?.scope === 'compiled-unverified'

/**
 * The compiled rows of one employer that repeat an official row of the same year: a Map from each to
 * the official row it repeats. Each official row accounts for at most one copy. Passes, strictest
 * first, on pay to the dollar: the same name in any order; a name in common; a similar spelling; then
 * the same name with another amount (the two editions disagree about one person, and the report is
 * counted). Equal pay alone never joins two records.
 */
export const compiledRepeats = (rows, sources = {}, read = fields) => {
  const years = new Map()
  for (const row of rows) {
    const { name, pay, year, source } = read(row)
    if (!years.has(year)) years.set(year, { official: [], compiled: [] })
    const parts = words(name)
    years.get(year)[isCompiled(sources[source]) ? 'compiled' : 'official'].push({
      row, pay: Math.round(pay), parts, key: [...parts].sort().join(' '), text: parts.join('')
    })
  }
  const repeats = new Map()
  for (const { official, compiled } of years.values()) {
    if (!official.length || !compiled.length) continue
    const used = new Set()
    let left = compiled
    const pass = (keyOf, agrees = () => true) => {
      const byKey = new Map()
      for (const entry of official) {
        if (used.has(entry)) continue
        const key = keyOf(entry)
        if (key === null) continue
        if (!byKey.has(key)) byKey.set(key, [])
        byKey.get(key).push(entry)
      }
      left = left.filter((entry) => {
        const match = (byKey.get(keyOf(entry)) ?? []).find((candidate) => !used.has(candidate) && agrees(entry, candidate))
        if (!match) return true
        used.add(match)
        repeats.set(entry.row, match.row)
        return false
      })
    }
    const payOf = (entry) => (entry.parts.length && entry.pay > 0 ? entry.pay : null)
    pass((entry) => (entry.key ? `${entry.key}|${entry.pay}` : null))
    pass(payOf, (a, b) => a.parts.some((part) => part.length > 1 && b.parts.includes(part)))
    pass(payOf, (a, b) => likeness(a.text, b.text) >= 0.5)
    pass((entry) => entry.key || null)
  }
  return repeats
}

/** One employer's rows with each payment once. */
export const countedRows = (rows, sources) => {
  const repeats = compiledRepeats(rows, sources)
  return repeats.size ? rows.filter((row) => !repeats.has(row)) : rows
}
