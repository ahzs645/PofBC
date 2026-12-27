import data from './drivingPoints.json' with { type: 'json' }
import { byKey, normalize } from './laws.js'
import { lawLink } from './links.js'

const regulation = '26_58'
const schedule = 'sch14:'
const sections = { lawTab: 'sections' }
export const pointsPage = (lawQuery = '', lawPoints = '') => ({ view: 'laws', lawScope: 'points', lawQuery, lawPoints })
export const pointsRule = lawLink(regulation, 'body:28.01', sections)
export const fullTable = lawLink(regulation, schedule, sections)
export const pointCounts = ['2', '3', '4', '6', '10']

// Table and item numbers restart under each Act. A physical address
// identifies the row even in the parts with more than one heading.
export const offences = data.map(([number, points, block, row, item, key, printed, offence, target, note]) => {
  const federal = key === 'C-46'
  const authority = federal ? 'Criminal Code' : byKey.get(key).title
  const table = 'Table ' + number
  const where = table + ' · Item ' + item
  const section = 'body:' + printed.split('(')[0]
  const address = [block, row, 4].join('.')
  const to = { ...fullTable, lawLine: address }
  const entry = typeof target === 'number' && lawLink(key, section, {
    ...sections, ...(target && { lawLine: String(target) })
  })
  const aliases = key === '96318' && printed.startsWith('214.2(') ? 'phone cellphone cell phone distracted driving' : ''
  const words = normalize([authority, 'section', printed, where, offence, points + ' points', aliases].join(' '))
  return {
    key, block, row, printed, points, offence, authority, table, item, where, note, words, address, to, entry,
    lawCode: federal && target
  }
})
/** The BC laws whose offences carry points, and the regulation that lists them. */
export const drivingActs = [...new Set(offences.map(row => row.key).filter(key => key && byKey.has(key))), regulation]

export function drivingPoints(query, value) {
  const search = query.trim().replace(/^(?:s\.?|section)\s+(?=\d)/i, '')
  const citation = /^\d[\da-z.]*(?:\(\w+\))*$/i.test(search) ? search.toLowerCase() : ''
  const terms = normalize(search).replace(/\bspeeding\b/g, 'speed').replace(/\btexting\b/g, 'text').split(' ').filter(Boolean)
  const count = pointCounts.includes(value) ? Number(value) : 0
  return offences.filter(row => (!count || count === row.points) && (citation
    ? row.printed.toLowerCase().startsWith(citation) : terms.every(term => row.words.includes(term))))
}

const pointTopics = new Set(['speeding', 'excessive speed', 'school zone', 'playground zone', 'stop sign',
  'electronic device', 'cell phone', 'distracted driving', 'texting', 'careless driving', 'red light', 'impaired'])
export function pointsTopic(query) {
  const phrase = normalize(query)
  if (/^(?:(?:driver |drivers )?(?:driving |licence |penalty |demerit )?)points$/.test(phrase)) return pointsPage()
  if (/^(2|3|4|6|10) points$/.test(phrase)) return pointsPage('', phrase.split(' ')[0])
  const term = phrase.replace(/^(?:driving )?points (?:for )?/, '').replace(/ points$/, '')
  return pointTopics.has(term) ? pointsPage(term) : null
}

const byAddress = new Map(offences.map(row => [row.address, row]))
const atRule = new Map()
for (const item of offences) {
  if (!item.entry) continue
  const id = item.entry.law + '/' + item.entry.section
  if (!atRule.has(id)) atRule.set(id, [])
  atRule.get(id).push(item)
}

export const isPointTable = (key, site) => key === regulation && site === schedule

export function pointsHere(key, site, line, code) {
  if (isPointTable(key, site)) {
    return { selected: code ? offences.find(row => row.lawCode === code) : byAddress.get(line), rows: [] }
  }
  const rows = atRule.get(key + '/' + site) || []
  const selected = line && rows.filter(row => row.entry.lawLine === line)
  return { rows: selected?.length ? selected : rows }
}

export function pointPosition(key, site, line) {
  if (!line) return null
  if (isPointTable(key, site)) {
    const target = byAddress.get(line)
    return target ? { block: target.block, row: target.row, cell: 4 } : null
  }
  return atRule.get(key + '/' + site)?.some(row => row.entry.lawLine === line) ? { block: Number(line) } : null
}
// Make only a verified BC citation clickable. Do not infer a successor
// from an offence description when the printed number has changed.
export function pointEntry(key, site, entry) {
  if (!isPointTable(key, site) || !Array.isArray(entry?.[1])) return entry
  const blocks = entry[1].map((block, index) => {
    if (block[3] !== 'table') return block
    const grid = block[2]
    const rows = grid.rows.map((row, i) => {
      const item = byAddress.get([index + 1, i + 1, 4].join('.'))
      if (!item?.entry) return row
      const cell = row[1]
      const raw = cell[4]
      if (raw.length !== 1 || typeof raw[0] !== 'string') return row
      const [text, suffix] = [raw[0].trimEnd(), raw[0].slice(raw[0].trimEnd().length)]
      if (text.replace(/\s/g, '') !== 'Section' + item.printed) return row
      const cells = row.slice()
      cells[1] = cell.slice()
      cells[1][4] = [['sectionref', text, item.entry], suffix]
      return cells
    })
    const copy = block.slice()
    copy[2] = { ...grid, rows }
    return copy
  })
  return [entry[0], blocks, ...entry.slice(2)]
}
