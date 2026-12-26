import { insuranceEntry } from './insurance.js'
import { scheduleEntry } from './scheduleLinks.js'
import { correctedEntry } from './titleCorrections.js'
import { sectionEntry } from './sectionLinks.js'
import { formEntry } from './formLinks.js'
import { pointEntry } from './drivingPoints.js'
import { contentsEntry } from './contentsLinks.js'
import { tableNotes } from './tableNotes.js'

// Resolve the open passage only. Title corrections precede numbered
// references. Contents and footnotes retain all existing links and styling.
export function passage(law, row) {
  if (!row) return null
  const { site } = row
  const { key } = law
  const body = row.supplement ? scheduleEntry(law, row) : insuranceEntry(law, row)
  const titles = correctedEntry(key, site, body)
  const sections = sectionEntry(key, site, titles)
  const forms = formEntry(key, site, sections)
  const points = pointEntry(key, site, forms)
  const contents = contentsEntry(key, site, points)
  return tableNotes(key, site, contents)
}
