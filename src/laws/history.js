import publications from './notices.generated.json' with { type: 'json' }
import notes from './enactment.generated.json' with { type: 'json' }

// The two indexes have different evidence. The first records a change in a
// notice. The second records sections printed in an enactment note, including
// range endpoints only. Neither is inferred from the publisher's folder.
const changes = new Map()
const previous = new Map()
const enactment = new Map()
const mentioned = new Map()
function append(map, key, item) {
  if (!map.has(key)) map.set(key, [])
  map.get(key).push(item)
}

for (const [from, to, kind, note] of publications.links) {
  append(changes, from, { to, kind, note })
  if (kind !== 'federal') append(previous, to, { from, kind, note })
}

const notesById = new Map()
for (const [id, [key, , text]] of Object.entries(notes.notes)) {
  const note = { id, key, text, links: [] }
  append(enactment, key, note)
  notesById.set(id, note)
}
for (const [id, target, site, locator, role] of notes.links) {
  const note = notesById.get(id)
  const link = { target, site, locator, role }
  note.links.push(link)
  append(mentioned, target, { ...link, id, from: note.key })
}

export const gazetteCounts = new Map()
const gaming = publications.gaming
const gamingKeys = new Set(['02014', ...gaming.clauses.map(row => row[2])])
const inNotices = new Map()
for (const [from, sources] of Object.entries(publications.sources)) {
  for (const { printed_reference: ref } of sources.numbers ?? []) {
    gazetteCounts.set(ref, (gazetteCounts.get(ref) ?? 0) + 1)
  }
  for (const item of [...(sources.numbers ?? []), ...(sources.acts ?? [])]) {
    if (!item.target) continue
    append(inNotices, item.target, { from, printed: item.printed_reference, gazette: item.gazette_url, kind: item.kind })
  }
}

export function historyFor(key) {
  const row = publications.rows[key]
  const [label, wording, date, pointInTime] = row ?? []
  return {
    status: row ? { label, wording, date, pointInTime,
      annual: publications.chapters[key], redirect: publications.federal[key] } : null,
    gaming: gamingKeys.has(key) ? gaming : null,
    publications: publications.sources[key],
    inNotices: inNotices.get(key) ?? [],
    changes: changes.get(key) ?? [],
    previous: previous.get(key) ?? [],
    enactment: enactment.get(key) ?? [],
    mentioned: mentioned.get(key) ?? []
  }
}
