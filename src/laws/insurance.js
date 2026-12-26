import { paragraphAt } from './laws.js'
import { lawLink } from './links.js'

// The two lists in section 4 have different scopes. Use the full paragraph
// path for the return journey, including the repeated letters (a) through (k).
export const captiveSections = [
  [3, 4, 5, 7, 9, 10, 11, 19, 25, 26, 27],
  [6, 12, 13, 14, 16, 17, 18, 20, 21, 22, 23, 24]
].flatMap((sections, i) => sections.map((n, j) => ({
  number: n,
  section: 'body:' + n,
  paragraph: '4(' + (i + 1) + ')(' + 'abcdefghijkl'[j] + ')'
})))

export const creditorDefinitions = [
  ['body:37', 'Part 3 · Life insurance', '37'],
  ['body:92', 'Part 4 · Accident and sickness insurance', '92']
].map(([section, label, number]) => ({
  section, label, number,
  to: lawLink('12001', section, { lawTab: 'sections', lawSection: 'creditor’s group insurance', lawMatch: 'text' })
}))

export function insuranceReturn(site) {
  const paragraph = captiveSections.find(row => row.section === site)?.paragraph
  if (paragraph) return lawLink('99_2017', 'body:4', { lawTab: 'sections', lawSection: paragraph })
  if (creditorDefinitions.some(row => row.section === site)) {
    return lawLink('328_90', 'body:2', { lawTab: 'sections', lawSection: '2(2)(a)(iii)' })
  }
}

// Add navigation without changing the printed text or the full-text index.
// If a clause moves or the number changes, keep the text with no link.
export function insuranceEntry(law, row) {
  if (law.key !== '99_2017' || row?.site !== 'body:4' || !Array.isArray(row.entry?.[1])) return row?.entry
  const [heading, original, ...rest] = row.entry
  const blocks = original.slice()
  for (const { number, section, paragraph } of captiveSections) {
    const { index } = paragraphAt(row, paragraph)
    if (index < 0) continue
    const [depth, letter, value, ...extra] = blocks[index]
    const printed = 'section ' + number
    if (!Array.isArray(value) || value[0] !== printed + ' ') continue
    blocks[index] = [depth, letter, [['law', printed, '12001', section], ' ', ...value.slice(1)], ...extra]
  }
  return [heading, blocks, ...rest]
}
