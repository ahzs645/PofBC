import source from '../../research/grants/source.json' with { type: 'json' }
import review from '../../research/grants/federal-check.json' with { type: 'json' }
import { csvRows } from '../export/csv.js'
import { fold, wordsOf } from '../site/search/searchModel.js'
import { RECIPIENTS, bodyFor } from './recipients.js'
import { GRANT_FILTERS } from './grantPlace.js'

export const SOURCE = source
export const CHECKED = review.checked
export const DEPARTMENTS = source.departments
export const KINDS = { G: 'Grant', C: 'Contribution', O: 'Other transfer payment' }
export const SECTORS = {
  S: 'Academia', F: 'For-profit organizations', G: 'Government', A: 'Indigenous recipients',
  I: 'International (non-government)', N: 'Not-for-profits and charities'
}
export const VALUES = {
  '10000': '$10,000 and up', '100000': '$100,000 and up', '1000000': '$1 million and up',
  '10000000': '$10 million and up', zero: 'Zero', negative: 'Negative'
}
export const STATUS = { original: 'Original (0)', amended: 'Amended (1 or higher)' }
export const SOURCE_FILTERS = { multiple: 'Multiple CanOpener records', paired: 'Two federal publishers' }
export const ORDER = { highest: 'Highest value', lowest: 'Lowest value', oldest: 'Oldest start' }
const firstYear = Number(source.firstStart.slice(0, 4))
const lastYear = Number(source.lastStart.slice(0, 4))
export const YEARS = Array.from({ length: lastYear - firstYear + 1 }, (_, at) => String(firstYear + at))

const options = { department: DEPARTMENTS, sector: SECTORS, kind: KINDS, value: VALUES, status: STATUS, sources: SOURCE_FILTERS, order: ORDER }
export const readFilters = (params) => {
  const filters = {}
  for (const key of GRANT_FILTERS) {
    const value = params.get('grant-' + key)
    if (!value || (options[key] && !Object.hasOwn(options[key], value))) continue
    if (key === 'year' && !YEARS.includes(value)) continue
    filters[key] = value.slice(0, 500)
  }
  return filters
}

// The reference is unique within a publishing department. Keep punctuation and spaces verbatim.
export const grantId = row => row.department + ':' + row.ref
export const otherPublisher = row => review.alternateDepartments[grantId(row)]
const publishedBy = (row, code) => row.department === code || otherPublisher(row) === code
export const portalUrl = (row, department = row.department) => 'https://search.open.canada.ca/grants/record/' +
  encodeURIComponent([department, row.ref, 'current'].join(','))

// Preserve the source strings in both exports. In the directory use the program when a
// department filled in the title with the recipient name or agreement number.
export const operatingName = row => /^(n\/a|-)$/i.test(row.operating) ? '' : row.operating
export const projectName = row => {
  const repeats = [row.agreement, row.recipient, row.operating].some(name => name && name.toLowerCase() === row.title.toLowerCase())
  return row.title && !repeats ? row.title : row.program || row.title || KINDS[row.kind]
}

const compare = {
  newest: (a, b) => b.start.localeCompare(a.start) || b.cents - a.cents,
  oldest: (a, b) => a.start.localeCompare(b.start) || b.cents - a.cents,
  highest: (a, b) => b.cents - a.cents,
  lowest: (a, b) => a.cents - b.cents
}

const hasValue = (cents, value) => {
  if (value === 'negative') return cents < 0
  if (value === 'zero') return cents === 0
  return cents >= Number(value) * 100
}

// One in-memory index in the worker. Name filters stay exact even though free text is forgiving.
export function catalogue(rows) {
  rows.sort(compare.newest)
  const byId = new Map(rows.map(row => [grantId(row), row]))
  const references = new Set(rows.map(row => row.ref.toLowerCase()))
  const searchText = new Map()
  const searchable = row => {
    if (!searchText.has(row)) {
      const body = RECIPIENTS[bodyFor(row.recipient)]
      searchText.set(row, fold([row.recipient, row.operating, body?.label, row.city, row.title, row.program,
        row.agreement, row.ref, DEPARTMENTS[row.department], DEPARTMENTS[otherPublisher(row)]].join(' ')))
    }
    return searchText.get(row)
  }

  const search = (filters, query) => {
    const { body, recipient, department, agreement, year, sector, kind, value, status, sources, order } = filters
    const exactName = recipient?.toLowerCase()
    // Pasting a full federal reference means that exact reference across publishers.
    const needle = query.trim().toLowerCase()
    const reference = references.has(needle) ? needle : ''
    const words = reference ? [] : wordsOf(query)
    const counts = Object.fromEntries(YEARS.map(y => [y, 0]))
    const results = []
    if (needle && !reference && !words.length) return { results, counts }
    for (const row of rows) {
      if (reference && row.ref.toLowerCase() !== reference) continue
      if (department && !publishedBy(row, department)) continue
      if (sector && sector !== row.sector) continue
      if (kind && kind !== row.kind) continue
      if (status && (status === 'amended') !== (row.amendment > 0)) continue
      if (sources === 'multiple' && !(row.recordCount > 1)) continue
      if (sources === 'paired' && !otherPublisher(row)) continue
      if (value && !hasValue(row.cents, value)) continue
      if (agreement && agreement !== row.agreement) continue
      if (body && bodyFor(row.recipient) !== body) continue
      if (exactName && exactName !== row.recipient.toLowerCase()) continue
      if (words.length) {
        const text = searchable(row)
        if (!words.every(word => text.includes(word))) continue
      }
      // The year chooser always shows the distribution with the other filters applied.
      const start = row.start.slice(0, 4)
      counts[start]++
      if (!year || year === start) results.push(row)
    }
    if (order) results.sort(compare[order])
    return { results, counts }
  }

  const find = id => {
    const row = byId.get(id)
    if (!row) return null
    const name = row.recipient.toLowerCase()
    const sameName = rows.filter(r => r.recipient.toLowerCase() === name).length
    const numbered = row.agreement && !/^(0+|-+|n\/?a|none|null)$/i.test(row.agreement)
    const sameNumber = numbered ? rows.filter(r => r.agreement === row.agreement && publishedBy(r, row.department)).length : 0
    return { row, sameName, sameNumber }
  }
  return { find, search }
}

export const historyNotes = history => {
  const numbers = new Set(history.map(v => v[0]))
  const notes = []
  if (!numbers.has(0)) notes.push('The original filing is missing from this history.')
  if (numbers.size !== history.length) notes.push('A version number appears more than once. All reported entries are shown.')
  const amendments = numbers.size - Number(numbers.has(0))
  if (amendments < history.at(-1)[0]) notes.push('Some amendment numbers are missing.')
  return notes
}

// Build the file in pieces so exporting an entire search does not create a second giant table.
const csvHeader = ['Department', 'Reference', 'Agreement number', 'Recipient', 'Operating name', 'Reported location',
  'Recipient type', 'Type', 'Title', 'Program', 'Start date', 'Latest reported amendment',
  'Agreement value (CAD)', 'Official record', 'Also reported by', 'Second official record',
  'Snapshot date', 'CanOpener release', 'CanOpener records', 'Licence']
export function grantCsv(rows) {
  const chunks = ['\ufeff', csvRows([csvHeader])]
  for (let i = 0; i < rows.length; i += 1000) {
    const block = rows.slice(i, i + 1000).map(row => [
      DEPARTMENTS[row.department], row.ref, row.agreement, row.recipient, row.operating, row.city,
      SECTORS[row.sector], KINDS[row.kind], row.title, row.program, row.start,
      row.amendment, row.cents / 100, portalUrl(row), DEPARTMENTS[otherPublisher(row)],
      otherPublisher(row) && portalUrl(row, otherPublisher(row)), SOURCE.captured, SOURCE.release, row.recordCount ?? 1, SOURCE.licence
    ])
    chunks.push(csvRows(block))
  }
  return new Blob(chunks, { type: 'text/csv;charset=utf-8' })
}
