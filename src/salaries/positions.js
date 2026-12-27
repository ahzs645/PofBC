// Reading a disclosed position, so one title can be found across employers and years.
//
// Employers write the same title many ways: "Teacher", "TEACHERS", "Sr. Policy Analyst", "Senior
// Policy Analyst", "Mayor (Jan–Oct) · City Council". A title is the position before any department
// the compiled records add after a " · ", without a note in brackets, read as words, each in one
// spelling: capitals, stops and spacing set aside (positionKey), a handful of common abbreviations
// written out, and a plural read as its singular. Titles whose words agree are one title; the
// spellings, departments and notes are kept with it. Nothing else is assumed: "Teacher" and "Teacher
// Elementary" stay two titles, and the search offers the second as a related one rather than merging it.

import { EMPLOYER_LAYOUT, personKey, positionKey, withoutCompiledRepeats } from './people.js'
import { countedRows } from './repeats.js'

// Only abbreviations that cannot be read another way in a job title.
const ABBREVIATIONS = {
  sr: ['senior'], snr: ['senior'], jr: ['junior'], asst: ['assistant'], assoc: ['associate'],
  mgr: ['manager'], mngr: ['manager'], dir: ['director'], coord: ['coordinator'], supv: ['supervisor'],
  supvr: ['supervisor'], exec: ['executive'], dept: ['department'], govt: ['government'],
  vp: ['vice', 'president'], rn: ['registered', 'nurse'], lpn: ['licensed', 'practical', 'nurse'], '&': ['and']
}

/** A word's singular, where its plural is the regular one: "analysts" → "analyst", "deputies" → "deputy". */
const singular = (word) => {
  if (word.length > 4 && word.endsWith('ies')) return `${word.slice(0, -3)}y`
  if (word.length > 3 && word.endsWith('s') && !/(ss|us|is)$/.test(word)) return word.slice(0, -1)
  return word
}

/** A position's words, each in one spelling. */
export const titleWords = (position) => positionKey(String(position ?? '').split(' · ')[0].replace(/\([^)]*\)/g, ' ')).split(/[\s/+]+/)
  .flatMap((word) => ABBREVIATIONS[word] ?? [word]).filter(Boolean).map(singular)

/** The key one title is grouped under, however its employer spelled it. */
export const titleKey = (position) => titleWords(position).join(' ')

/**
 * Original CAD employer rows for one title, with compiled repeats folded only within that title.
 * Filter first: an official payment with no disclosed position must not erase the compiled row
 * that supplies this title. Returned rows keep their original spelling, source and other fields;
 * no compiled title is copied onto an official record. The position index counts the same way. `nameKey` may supply the employer's
 * reviewed name joins; without it, only identical normalized disclosed names can be folded.
 */
export const titleRecords = (rows, key, sources = {}, { nameKey = null } = {}) => {
  if (!rows || !key) return []
  const matching = rows.filter((row) => row[1] && titleKey(row[1]) === key)
  return withoutCompiledRepeats(countedRows(matching, sources), sources, undefined, {
    layout: EMPLOYER_LAYOUT,
    nameKey: nameKey ?? ((row) => personKey(row[0] ?? ''))
  })
}

/** The slice of the position index a title is filed under: its key's first two letters or digits. */
export const titleShard = (key) => String(key ?? '').replace(/[^a-z0-9]/g, '').slice(0, 2).padEnd(2, '_')

/** The department the compiled records add after a position's " · ", as published, or null. */
export const titleDepartment = (position) => String(position ?? '').split(' · ').slice(1).join(' · ').trim() || null

// How a word typed fits a word of a title: 2 it begins the title's word, 1 the title's word is a
// shortening of it of at least three letters ("clin" for "clinical", "info" for "informatics"), 0 neither.
const wordFit = (part, word) => (word.startsWith(part) ? 2 : word.length >= 3 && part.startsWith(word) ? 1 : 0)

/**
 * A test of how closely a title's key answers what was typed, best first: 0 the same title, 1 a title
 * that begins with it ("teacher" → "teacher elementary", "teach" → "teaching staff"), 2 one with every
 * word typed beginning one of its words, in any order ("analyst policy" → "senior policy analyst"),
 * 3 one whose words begin or shorten every word typed ("clinical informatics" → "clin informatics
 * analyst"), 4 one that answers only with the words of its department, given as a second argument in
 * the form `titleWords` reads it ("clinical informatics" → "proj mgr · CST Prj Clinical Informatics").
 * null where it does not answer. A word typed is read as titles are, so "teachers" finds "teacher".
 * Keys are never changed by this: shortened words are matched here, not written out in the key.
 */
export const titleMatcher = (query) => {
  const wanted = titleWords(query)
  const typed = wanted.join(' ')
  return (key, department = '') => {
    if (!wanted.length || !key) return null
    if (key === typed) return 0
    if (key.startsWith(typed)) return 1
    const words = key.split(' ')
    const fits = wanted.map((part) => Math.max(...words.map((word) => wordFit(part, word))))
    if (fits.every((fit) => fit === 2)) return 2
    if (fits.every((fit) => fit > 0)) return 3
    if (!department) return null
    const more = department.split(' ')
    return wanted.every((part, at) => fits[at] > 0 || more.some((word) => wordFit(part, word) > 0)) ? 4 : null
  }
}

// Short words written in lower case inside a title once its capitals are relaxed.
const MINOR = new Set(['a', 'an', 'and', 'at', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'with', 'de', 'des', 'du', 'la', 'le', 'et'])
const ROMAN = /^(i{1,3}|iv|v|vi{0,3}|ix|x{1,3})$/i

/**
 * A position in ordinary capitals where it was published in capitals throughout ("TEACHER", "TRADES II
 * - CARPENTER" → "Teacher", "Trades II - Carpenter"). Words of up to three letters that are not
 * ordinary words (CEO, HR, RN, BC) and Roman numerals stay in capitals. Mixed-case
 * text is returned exactly as published, so an abbreviation an employer chose is never rewritten.
 * Display only: keys, search and the published records are unchanged.
 */
export const displayTitle = (text) => {
  // A damaged apostrophe in the compiled TransLink department. Keep the source
  // string untouched for matching, grouping and exports.
  const value = String(text ?? '').replaceAll('Mayors\uFFFD\u06EA Council', 'Mayors’ Council')
  // Mixed case is kept, except an acronym an employer's title-casing flattened ("Ceo/Cio").
  if (/[a-z]/.test(value)) return value.replace(/\b[A-Z][a-z]{1,3}\b/g, (word) => (FLATTENED.has(word.toLowerCase()) ? word.toUpperCase() : word))
  if (!/[A-Z]{2}/.test(value)) return value
  let first = true
  return value.replace(/[A-Z][A-Z'’]*/g, (word) => {
    const lower = word.toLowerCase()
    const wasFirst = first
    first = false
    if (ROMAN.test(word)) return word
    if (!wasFirst && MINOR.has(lower)) return lower
    // Short words are acronyms unless they are ordinary words ("Art", "Bus").
    if (word.length <= 3 && !COMMON.has(lower)) return word
    return word[0] + lower.slice(1)
  })
}
// Acronyms that are never ordinary words, so "Ceo" or "Rn" in a mixed-case title can only be them.
const FLATTENED = new Set(['ceo', 'cio', 'cfo', 'coo', 'cao', 'cto', 'cno', 'cmo', 'hr', 'rn', 'lpn', 'rcmp', 'bc', 'vp'])
// Three-letter-or-shorter words that are ordinary words in titles, not acronyms.
const COMMON = new Set(['aid', 'air', 'all', 'art', 'bus', 'car', 'day', 'dog', 'fit', 'gas', 'ice', 'key', 'lab', 'law', 'log', 'man', 'map', 'net', 'new', 'off', 'oil', 'old', 'one', 'out', 'own', 'pay', 'pre', 'pro', 'sea', 'set', 'sub', 'tax', 'two', 'use', 'vet', 'way', 'web'])

/**
 * A title as it is shown for every spelling it gathers: the commonest spelling, without the department
 * or bracketed note that the key sets aside ("Nurse 4 (C) · Ward 3" is shown as "Nurse 4").
 */
export const titleLabel = (spelling) => displayTitle(String(spelling ?? '').split(' · ')[0].replace(/\s*\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim() || String(spelling ?? ''))

/** An average of pay, to the dollar: it is worked out here, not disclosed, so its cents would mislead. */
export const meanMoney = (values) => (values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : null)

const keyed = new WeakMap()

/**
 * The position index's titles, each with its key: { key, label, department, departmentKey, rows,
 * employers, first, last, mean, growth, raise }, in the index's order (most records first); `department`
 * is the commonest spelling's department as published (or null) and `departmentKey` its words as
 * `titleMatcher` reads them (or ''); `mean` is the average in its last
 * period, `growth` how that average moved and `raise` the typical raise of a name kept under it
 * (growth.js), each null where it could not be measured. Worked out once an index.
 */
export const keyedTitles = (index) => {
  if (!keyed.has(index)) {
    keyed.set(index, index.titles.map(([spelling, rows, employers, first, last, mean = null, growth = null, weight = 0, growthEmployers = 0, from = null, to = null, raise = null, pairs = 0, people = 0]) => ({
      key: titleKey(spelling), label: titleLabel(spelling), department: titleDepartment(spelling),
      departmentKey: titleDepartment(spelling) ? titleDepartment(spelling).split(' · ').map(titleKey).join(' ') : '', rows, employers, first, last, mean,
      growth: growth === null ? null : { rate: growth, weight, employers: growthEmployers, from, to },
      raise: raise === null ? null : { rate: raise, pairs, people }
    })))
  }
  return keyed.get(index)
}

/**
 * Titles near a title: those that add to it ("teacher" → "teacher elementary school"), then those it
 * adds to ("senior policy analyst" → "policy analyst"); within each, the most widely used first.
 */
export const relatedTitles = (titles, key) => {
  const adds = titleMatcher(key)
  const words = new Set(key.split(' '))
  // Only the titles holding every word: a title that merely shortens one ("sr pol analyst") is not narrower.
  const narrower = titles.filter((title) => { const tier = title.key !== key ? adds(title.key) : null; return tier !== null && tier <= 2 })
  const broader = titles.filter((title) => title.key !== key && title.key.split(' ').every((word) => words.has(word)))
  const order = (a, b) => b.employers - a.employers || b.rows - a.rows
  return { narrower: narrower.sort(order), broader: broader.sort(order) }
}

/** A disclosed title without a department it already names: "VP, Private Equity · Private Equity". */
export const shortTitle = (title) => String(title ?? '').split(' · ').reduce((kept, part) => (
  kept.some((earlier) => earlier.toLowerCase().includes(part.trim().toLowerCase())) ? kept : [...kept, displayTitle(part.trim())]
), []).join(' · ')
