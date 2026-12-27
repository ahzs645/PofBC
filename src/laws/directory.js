import { formatDate as date } from '../site/dates.js'
// Multiple listings of the same instrument share a row. Repeals and other
// versions stay separate even if the title or regulation number is reused.
import { schoolNumber, topicChoice, topicNames } from './discover.js'
import { codeSites } from './criminalCode.js'
import { pointsPage } from './drivingPoints.js'
import { mapReturn } from './treatyMaps.js'
import { scheduleCitations } from './scheduleLinks.js'
import { gridCitations } from './gridTitles.js'
import { correctedCitations, otherJurisdictions, provincialMentions, removeMistitled } from './titleCorrections.js'
import editions from './editions.generated.json' with { type: 'json' }
import groups from './groups.generated.json' with { type: 'json' }
import reading from './reading.generated.json' with { type: 'json' }
import { byKey, federalActs, findLaws, laws, normalize, readLawPlace, reviewedActs } from './laws.js'

const first = new Map(groups.flatMap(keys => keys.map(key => [key, keys[0]])))
export const canonical = key => first.get(key) || key
export const documents = laws.filter(law => canonical(law.key) === law.key)
export const visibleHeadings = rows => rows.filter(([key]) => canonical(key) === key)
export const retired = law => law.key === '234_2012' && law.flag === 'Repealed'
/** In force as published, so it has a page of its own (LawPage.jsx). Others open in the reader. */
export const isCurrent = law => (!law.status || law.status.label === 'Outside the outline') && !retired(law)

// Keep the printed index intact. A reviewed BC title can supplement the
// reader in both directions. Two mentions in a section share one location.
const extraCitations = laws.flatMap(law => law.reviewed
  .filter(([, , , id]) => byKey.has(id))
  .map(([site, , , id]) => [law.key, site, id])).concat(reading.scheduleLinks, scheduleCitations, correctedCitations, gridCitations)

export function readerCitations(law, data, incoming = false) {
  const original = incoming ? data.citedBy : data.cites
  let result = removeMistitled(law.key, original, incoming)
  for (const [from, site, to, oldSite] of extraCitations) {
    if (law.key !== (incoming ? to : from)) continue
    if (result === original) result = original.slice()
    // A schedule title can be identified more precisely than "front matter".
    if (oldSite) result = result.filter(([x,y]) => !(incoming
      ? x === from && y === oldSite : x === oldSite && y === to))
    const [a, b] = incoming ? [from, site] : [site, to]
    if (!result.some(([x, y]) => a === x && b === y)) result.push([a, b])
  }
  if (result === original) return original
  return result.sort(([a, b], [x, y]) =>
    a.localeCompare(x, 'en', { numeric: true }) || b.localeCompare(y, 'en', { numeric: true }))
}

// A bookmarked duplicate should open with the same incoming links and
// collections as the main listing. Keep any archives filed under an alias.
const readingCopies = new Map()
for (const [key, ...others] of groups) {
  const main = byKey.get(key)
  const records = others.map(id => byKey.get(id).records).find(Boolean)
  readingCopies.set(key, !main.records && records ? { ...main, records } : main)
}
export function readerPlace(search) {
  const place = readLawPlace(search)
  const law = readingCopies.get(canonical(place.law.key)) || place.law
  const params = new URLSearchParams(search)
  const selection = params.has('lawAgency') ? 'agency:' + params.get('lawAgency') :
    params.has('lawMention') ? 'law:' + params.get('lawMention') : null
  return {
    ...place, law, selection, line: params.get('lawLine'), history: params.get('lawHistory'), via: params.get('lawFrom'),
    returnTo: params.get('lawFrom') === 'points' ? pointsPage(params.get('lawQuery') || '', params.get('lawPoints') || '')
      : mapReturn(params, law.key, place.section),
    code: params.get('lawCode'), listing: params.get('lawListing')
  }
}

const titleCounts = new Map()
for (const { title } of documents) titleCounts.set(title, (titleCounts.get(title) || 0) + 1)

const missingDates = { '98_00': '2021-05-17', '433_99': '2020-02-19', '393_81': '2018-11-27' }

export function changeDate(law) {
  if (law.publications?.dates?.length) return null
  return law.status?.date || missingDates[law.key]
}

const labels = {
  'Title Change': 'Renamed', 'Replaced': 'Revised', 'Expired': 'Expired',
  'Repealed': 'Repealed', 'Not included': 'Act text unavailable',
  'Federal reference': 'Federal law', 'Outside the outline': 'No numbered sections'
}

export function statusOf(law) {
  const { label, wording } = law.status
  if (law.key === '435_98') return 'No longer in effect'
  if (label !== 'See Regulations Point in Time') return labels[label] || label
  if (/^AUTHORITY REPEALED/.test(wording)) return 'Power to make this regulation repealed'
  if (/^REPEALED/.test(wording)) return 'Repealed'
  if (/^REPLACED/.test(wording)) return 'Replaced'
  return 'Historical version'
}

export function statusText(law) {
  if (law.supplements && law.status?.label === 'Outside the outline') return ''
  if (retired(law)) return 'Repealed ' + date('2026-12-18')
  if (!law.status) return law.flag || ''
  const status = statusOf(law)
  const when = changeDate(law)
  return when ? status + ' ' + date(when) : status
}

export function editionYear(law) {
  return editions[law.key]?.[0]
}

function chapterName([year, number, , supplement]) {
  return year + ', chapter ' + number + (supplement ? ' · Supplement' : '')
}

export function recordKind(law) {
  const edition = editions[law.key]
  const printed = edition ? chapterName(edition)
    : law.printed ? 'B.C. Reg. ' + law.printed
      : law.parent ? byKey.get(law.parent).title : law.kind
  return [printed, law.key === '99027rep' && 'Never in force', statusText(law)].filter(Boolean).join(' · ')
}

// Show which entry a link opens when the same title has been used for
// several instruments. Two listings of one instrument do not count twice.
export function displayTitle(law) {
  return titleCounts.get(law.title) > 1 ? law.title + ' · ' + recordKind(law) : law.title
}

// A printed year and chapter describe an edition. In particular, the year
// in an Act's heading is different from the day it changed or was repealed.
const chapter = /^(?:(r\.?s\.?b\.?c\.?|s\.?b\.?c\.?|r\.?s\.?c\.?)\s*)?(?:(\d{4})[,\s]+)?(?:chapter|chap\.?|ch\.?|c\.?)\s*((?:[a-z]-)?\d{1,4})$/i
function isChapter(law, [, prefix, year, number]) {
  const edition = editions[law.key]
  if (!edition || edition[1] !== number.toUpperCase() || (year && year !== edition[0])) return false
  const series = prefix?.replaceAll('.', '').toUpperCase()
  if (!series || edition[2]) return !series || edition[2] === series
  if (series === 'RSC') return false
  // BC's 1996 general revision is filed alongside a separate annual statute.
  if (edition[0] === '1996') return series === 'RSBC'
  return series === 'SBC' || (edition[0] < '1996' && series === 'RSBC')
}

// Search visible names, dates and connected objects, with no matches on
// filenames or other internal bookkeeping that a visitor can't see.
const directoryWords = new Map(laws.map(law => [law.key, normalize([
  law.title, law.kind, recordKind(law), topicNames(law.key), law.printed, law.feature?.label, law.feature?.keywords,
  changeDate(law), law.status?.date, law.status?.pointInTime,
  ...(law.publications?.dates || []).flatMap(r => [r.review_date, date(r.review_date), r.xml_effective, date(r.xml_effective)]),
  ...law.constitution.map(([, , , name, ids]) => name + ' ' + ids),
  ...law.reviewed.map(([, , , id]) => [reviewedActs[id]?.english_title, reviewedActs[id]?.french_title].join(' ')),
  ...provincialMentions(law).map(row => row.province + ' ' + row.key), ...law.offices.map(r => r.portfolio.title),
  ...law.bodies.map(row => row[1]), ...(law.records?.links.map(row => row.label) || []),
  ...law.trails.map(t => t.title), ...law.notices.map(([id]) => 'ICBC bulletin ' + id)
].join(' '))]))

const federal = law => law.reviewed.some(r => r[3] !== '12001')
export function findDocuments(term = '', kind = 'All') {
  if (!term.trim() && kind === 'All') return documents
  const matches = new Map()
  const add = law => {
    if (kind === 'History' && law.supplements && law.status?.label === 'Outside the outline' &&
        !law.previous.length && !law.inNotices.length && !law.changes.length) return
    const key = canonical(law.key)
    if (!matches.has(key) || key === law.key) matches.set(key, law)
  }
  const q = term.trim()
  if (schoolNumber(q)) {
    const wardLaw = byKey.get('213_99')
    return topicChoice(wardLaw.key, q) && findLaws('', kind).includes(wardLaw) ? [wardLaw] : []
  }
  const reference = chapter.exec(q)
  const search = filter => findLaws(reference ? '' : q, filter, directoryWords)
  search(kind).forEach(add)
  if (/^V-1\.1$/i.test(q) && ['Regulation', 'All'].includes(kind)) add(byKey.get('235_2012'))
  if (kind === 'Federal') search('Reviewed').filter(federal).forEach(add)
  for (const [key, , , , , target] of otherJurisdictions) {
    const act = federalActs.get(target)
    const law = byKey.get(key)
    if (!act || !['Federal', 'All', law.kind].includes(kind)) continue
    if (q.toUpperCase() === target || (kind === 'Federal' && (!q ||
      [act.en, act.fr, law.title, law.printed].some(name => name && normalize(name).includes(normalize(q)))))) add(law)
  }
  if (kind === 'Federal' || ['All', 'Act', 'Regulation'].includes(kind) && /^C-46$/i.test(q)) {
    const code = /^(?:c-46|criminal code|code criminel)$/i.test(q)
    for (const law of code ? documents : search('All')) {
      if (codeSites(law) && ['All', 'Federal', law.kind].includes(kind)) add(law)
    }
  }
  if (kind === 'History') {
    const law = byKey.get('234_2012')
    if (retired(law) && search('Regulation').includes(law)) add(law)
  }
  const found = [...matches.values()]
  return reference ? found.filter(law => isChapter(law, reference)) : found
}
