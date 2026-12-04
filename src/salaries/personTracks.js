// One disclosed name can be several people. A name page groups records by the name alone, so when a
// year holds more than one record under it, the page also offers them split into people: the fewest
// people that can hold every record (a person has at most one record a year), each record placed
// with the records it best continues, by employer and job title. This is an inference from
// continuity, never a disclosed identity: the people found are a minimum, two records in one year
// can also be one person's job change, and a person's records with no overlap could still be
// someone else's.

import { positionKey } from './people.js'

/** More records than this in one year are not split: the name is too common to place them. */
export const MAX_PEOPLE = 4

const STOP = new Set(['of', 'and', 'the', 'a', 'an', 'to', 'for', 'in', 'on'])
const SAME = { sr: 'senior', snr: 'senior', jr: 'junior', mgr: 'manager', coord: 'coordinator', asst: 'assistant', eng: 'engineer', tech: 'technician', dir: 'director' }
const words = (title) => new Set(positionKey(title).split(/[^a-z0-9]+/).filter((word) => word && !STOP.has(word)).map((word) => SAME[word] ?? word))

/** How alike two titles are, from 0 (no word shared) to 1 (the same words). */
export const titleLikeness = (a, b) => {
  const x = words(a)
  const y = words(b)
  if (!x.size || !y.size) return 0
  let shared = 0
  for (const word of x) if (y.has(word)) shared += 1
  return shared / (x.size + y.size - shared)
}

/**
 * How well a record continues a person's latest record: the same employer counts most, then the
 * likeness of the titles, then the same title outright.
 */
export const continuity = (row, last, layout) => {
  if (!last) return 0
  const { position, employer } = layout
  return (row[employer] === last[employer] ? 3 : 0)
    + 2 * titleLikeness(row[position], last[position])
    + (row[position] && positionKey(row[position]) === positionKey(last[position]) ? 1 : 0)
}

// Every way of giving n records to distinct people among k, as arrays of person indexes.
const placements = (n, k) => {
  const out = []
  const walk = (chosen) => {
    if (chosen.length === n) { out.push(chosen); return }
    for (let person = 0; person < k; person += 1) if (!chosen.includes(person)) walk([...chosen, person])
  }
  walk([])
  return out
}

/**
 * A name's records as people: [{ rows }], one entry a person, in the order their first records
 * appear, or null when no year holds more than one record (or more than MAX_PEOPLE). `rows` are the
 * name's records with repeats already left out; `layout` gives the year, employer and position
 * columns (the people index's by default).
 */
export const personTracks = (rows, { layout = { position: 1, pay: 2, employer: 4, year: 5 } } = {}) => {
  const byYear = new Map()
  for (const row of rows) {
    if (!byYear.has(row[layout.year])) byYear.set(row[layout.year], [])
    byYear.get(row[layout.year]).push(row)
  }
  const people = Math.max(0, ...[...byYear.values()].map((each) => each.length))
  if (people < 2 || people > MAX_PEOPLE) return null
  const tracks = Array.from({ length: people }, () => ({ rows: [] }))
  const lastOf = (track) => track.rows.at(-1)
  for (const year of [...byYear.keys()].sort((a, b) => a - b)) {
    // Highest payment first, so a tie between equally good placements is settled the same way each time.
    const records = byYear.get(year).sort((a, b) => (b[layout.pay] ?? 0) - (a[layout.pay] ?? 0))
    let best = null
    for (const placement of placements(records.length, people)) {
      // An empty person scores nothing, so records go first to the people they continue; between
      // placements that score the same, a record that continues no one starts a person not yet seen
      // rather than breaking into the run of one it does not continue.
      const score = placement.reduce((sum, person, at) => sum + continuity(records[at], lastOf(tracks[person]), layout), 0)
      const opened = placement.filter((person) => !tracks[person].rows.length).length
      if (!best || score > best.score || (score === best.score && opened > best.opened)) best = { placement, score, opened }
    }
    best.placement.forEach((person, at) => tracks[person].rows.push(records[at]))
  }
  return tracks.filter((track) => track.rows.length)
    .sort((a, b) => a.rows[0][layout.year] - b.rows[0][layout.year] || (b.rows[0][layout.pay] ?? 0) - (a.rows[0][layout.pay] ?? 0))
}

/** The years in which a name holds more than one record: what shows it is more than one person. */
export const sharedYears = (rows, { year = 5 } = {}) => {
  const counts = new Map()
  for (const row of rows) counts.set(row[year], (counts.get(row[year]) ?? 0) + 1)
  return [...counts].filter(([, n]) => n > 1).map(([at]) => at).sort((a, b) => a - b)
}
