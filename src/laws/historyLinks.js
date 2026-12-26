import indexes from './historyIndexes.json' with { type: 'json' }
import { byKey } from './laws.js'
import { lawLink } from './links.js'

// The number in the left column identifies an amending clause. It is
// neither the text of that clause nor a section in the affected Act.
const incoming = new Map()
const nearby = new Map()
const scheduleReturns = new Map()

function add(map, id, value) {
  if (!map.has(id)) map.set(id, [])
  map.get(id).push(value)
}

const page = (law, site) => law + '/' + site
export const rowId = (key, number, index = 0) => [key, number, index].join('.')

function historyLink(key, address) {
  const law = byKey.get(key)
  // An entry without readable sections opens on History.
  return lawLink(key, null, {
    lawTab: (law.count || law.supplements) ? 'references' : 'sections', lawHistory: address
  })
}

for (const [key, tables] of Object.entries(indexes)) {
  for (const table of tables) {
    const { number, previous, next, rows } = table
    const address = rowId(key, number)
    // When no preceding section exists the first surviving section leads back here.
    if (previous || next) add(nearby, page(key, previous || next), {
      table, to: historyLink(key, address)
    })
    rows.forEach(([section, names], i) => {
      const id = rowId(key, number, i + 1)
      for (const [name, target, site] of names) {
        if (!target) continue
        const entry = { id, key, name, section, table, to: historyLink(key, id) }
        if (site) add(scheduleReturns, page(target, site), entry)
        else add(incoming, target, entry)
      }
    })
  }
}
const collator = new Intl.Collator('en-CA', { numeric: true })
for (const refs of incoming.values()) {
  refs.sort((a, b) => collator.compare(byKey.get(a.key).title, byKey.get(b.key).title) ||
    collator.compare(a.section, b.section))
}

export function hasIndexes(law) {
  return Object.hasOwn(indexes, law.key) || incoming.has(law.key)
}

export function indexesFor(key) {
  return {
    lists: Object.hasOwn(indexes, key) ? indexes[key] : [],
    mentions: incoming.get(key) || []
  }
}

export function nearbyChanges(key, site) {
  return {
    lists: nearby.get(page(key, site)) || [],
    schedules: scheduleReturns.get(page(key, site)) || []
  }
}

export function affectedLaw(key, number, index, target, site) {
  return site ? lawLink(target, site, { lawTab: 'sections' }) : historyLink(target, rowId(key, number, index))
}

export function changeCaption({ heading, context, sections }) {
  const name = heading || context.split(' / ').at(-1) || 'Changes'
  if (!sections) return name
  const unit = /[-–,]/.test(sections) ? 'Sections ' : 'Section '
  return name + ' · ' + unit + sections.replace(/(\d)-(?=\d)/g, '$1–')
}
