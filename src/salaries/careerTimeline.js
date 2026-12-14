import { titleKey } from './positions.js'
import { isCadPerson } from './recordAnnotations.js'
import { recordPeriodLabel } from './coverage.js'

const day = 86400000
const annual = (source) => {
  const days = (Date.parse(source?.periodEnd) - Date.parse(source?.periodStart)) / day + 1
  return recordPeriodLabel('', source).kind === 'verified' && days >= 350 && days <= 371
}

// Group only adjacent, unambiguous annual observations. The input is the
// currently selected name or possible history, never an inferred identity.
export const careerTimeline = (rows, index) => {
  const sourceOf = (row) => index.sources?.[row[6]]
  const counts = new Map()
  for (const row of rows) counts.set(row[5], (counts.get(row[5]) ?? 0) + 1)
  const steps = []
  const previous = new Map()
  for (const row of [...rows].sort((a, b) => a[5] - b[5])) {
    const prior = steps.at(-1)
    const before = prior?.last
    const source = sourceOf(row)
    const earlier = before && sourceOf(before)
    const multiple = counts.get(row[5]) > 1
    const eligible = !multiple && annual(source) && isCadPerson(row, index) && Number.isFinite(row[2])
    let note = ''
    if (multiple) note = 'Multiple records'
    else if (!annual(source)) note = 'Period unverified'
    else if (!eligible) note = 'Separate payment'
    else if (prior?.eligible) {
      const days = (Date.parse(source.periodStart) - Date.parse(earlier.periodEnd)) / day
      if (days > 1) note = 'Gap in disclosures'
      else if (days !== 1 || source.periodType !== earlier.periodType) note = 'Different reporting dates'
      else if (source.scope !== earlier.scope) note = 'Different reporting scope'
      else {
        previous.set(row[5], before[5])
        const employer = row[4] !== before[4]
        const role = titleKey(row[1]) !== titleKey(before[1])
        if (!employer && !role) {
          prior.last = row
          prior.count++
          continue
        }
        note = employer && role ? 'Employer and title changed' : employer ? 'Employer changed' : 'Reported title changed'
      }
    }
    steps.push({ first: row, last: row, note, count: 1, eligible })
  }
  return { steps, previous }
}
