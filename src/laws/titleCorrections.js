import { byKey, federalActs, plainWords } from './laws.js'
import { federalCorrections, federalEntry } from './federalTitles.js'
import { gridEntry } from './gridTitles.js'

// A handful of printed titles were linked to a different Act, or to a
// notice under the Act. Match the exact document, section, block, title
// and old target. Leave former names for the same chapter alone.
export const titleCorrections = [
  ['18029', 'body:27', 6, '18028', '96338'],
  ['96250', 'body:40', 3, 'mt_notic', '96292'],
  ['96250', 'body:107', 7, 'mt_notic', '96292'],
  ['375_96', 'body:1', 49, 'mt_notic', '96292'],
  ['375_96', 'body:22', 9, 'mt_notic', '96292'],
  ['180_90', 'body:53', 11, 'mt_notic', '96292'],
  ['r15001', 'body:715.1', 1, '96200', '96202'],
  ['96361', 'body:122.1', 46, '96140', '96138'],
  ['235_2023', 'sch1:1', 1, '04039', '04044'],
  // Three chapters share the same name. Show the dates before choosing.
  ['274_2010', 'body:7.1', 4, '03053', null, 'Environmental Assessment Act'],
  // The words “(Canada)” follow the title. This is already in Canada's list.
  ['71_2015', 'sch1:6', 1, '96352', 'I-3.3']
]

export const correctedCitations = titleCorrections.filter(([, , , , to]) => byKey.has(to))
  .map(([law, site, , , to]) => [law, site, to])

// These titles are identical to a BC title, but the surrounding words
// identify Canada or another province. Token numbers are zero-based.
// Section 2A.6 refers to BC and New Brunswick in the very same sentence.
export const otherJurisdictions = [
  ['226a_2009', 'body:10.1', 6, 1, '96418', null],
  ['226a_2009', 'body:13.2', 1, 1, '96418', null],
  ['426_2000', 'body:2A.4', 5, 1, '96418', null],
  ['426_2000', 'body:2A.6', 10, 3, '96418', null, true],
  ['235_2012', 'body:1', 25, 1, '96418', null],
  ...federalCorrections
]
// Statute-level destinations only. For example Newfoundland and Labrador
// has since repealed the numbered section mentioned in the fee provision.
const provincial = [
  ['226a_2009', 'body:10.1', 'Newfoundland and Labrador', 'RSNL 1990 c S-13',
    'https://www.assembly.nl.ca/legislation/sr/statutes/s13.htm'],
  ['426_2000', 'body:2A.4', 'Alberta', 'RSA 2000 c S-4', 'https://open.alberta.ca/publications/s04'],
  ['426_2000', 'body:2A.6', 'New Brunswick', 'SNB 2004 c S-5.5', 'https://laws.gnb.ca/en/document/cs/S-5.5'],
  ['235_2012', 'body:1', 'Québec', 'CQLR c V-1.1', 'https://www.legisquebec.gouv.qc.ca/en/pdf/cs/V-1.1.pdf']
].map(([law, site, province, key, source]) => ({ law, site, province, key, source }))

export const provincialMentions = law => law.provinces.concat(provincial.filter(row => row.law === law.key))

export const canadianMentions = law => law.canada

const replacements = [
  ...titleCorrections,
  ...otherJurisdictions.map(([key, site, line, token, old, federal]) => [key, site, line, old, federal, null, token])
]
const removed = replacements.filter(([key, site]) =>
  !otherJurisdictions.some(([k, s, , , , , keep]) => keep && k === key && s === site))

// Remove each old address from both views of the same index.
export function removeMistitled(law, original, incoming) {
  let result = original
  for (const [from, site, , old] of removed) {
    if (law !== (incoming ? old : from)) continue
    result = result.filter(([x, y]) => incoming
      ? x !== from || y !== site : x !== site || y !== old)
  }
  return result
}

export const actChoices = title => ({ view: 'laws', lawScope: 'laws', lawKind: 'Act', lawQuery: title })

export function correctedEntry(law, site, entry) {
  const corrected = correctTitle(law, site, entry)
  return gridEntry(law, site, federalEntry(law, site, corrected, plainWords))
}

function correctTitle(law, site, entry) {
  const match = replacements.find(([key, section]) => law === key && site === section)
  if (!match) return entry
  const [, , line, old, to, shared, token] = match
  const block = entry?.[1]?.[line - 1]
  if (!Array.isArray(block?.[2])) return entry
  const federal = federalActs.get(to)
  const expected = shared || federal?.en || byKey.get(to || old).title
  const replace = (item, index) => {
    if (token !== undefined && token !== index) return item
    if (item[0] !== 'law' || item[2] !== old || plainWords(item[1]) !== expected) return item
    if (shared) return ['choices', item[1], shared]
    if (!to) {
      const destination = provincial.find(row => row.law === law && row.site === site)
      return destination ? ['provincial', item[1], destination] : ['doc', expected]
    }
    return [federal ? 'canada' : 'law', item[1], to]
  }
  const blocks = entry[1].slice()
  blocks[line - 1] = block.slice()
  blocks[line - 1][2] = block[2].map(replace)
  return [entry[0], blocks, ...entry.slice(2)]
}
