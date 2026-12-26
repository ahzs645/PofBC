import { findHeadings, laws, normalize, numberOf, printedLabel, printedNumber } from './laws.js'
import { schoolNumber } from './discover.js'

// Parse the printed reference before normalizing words. Dropping punctuation
// would turn section 9.6 into 96, a very common part of an internal file ID.
const printed = /\b(?:(?:b\.?\s*c\.?\s*)?reg(?:ulation)?\.?\s*)?(\d{1,3}[a-z]?)\s*\/\s*(\d{4}|\d{2})\b/i
const unit = /(?:\b(subsection|section|sec|s|rule|subrule)\.?\s*|§\s*)([a-z]?\d[\da-z.]*(?:(?:-|, | to | and (?:rule )?)[a-z]?\d[\da-z.]*)*)((?:\s*\([a-z0-9.]+\))*)(?=$|[\s.,;:])/gi
// A letter on its own needs a section marker so ordinary words remain searchable.
const letterUnit = /(?:\b(section|subsection|sec|s)(?:\.\s*|\s+)|§\s*)([a-z](?:(?:\.\d+)+|-[a-z])?)((?:\s*\([a-z0-9.]+\))*)(?=$|[.,;:]|\s+(?:of|in)\s)/i
const schedule = /\b(schedule|sched|sch|appendix|table|form)(?:\.\s*|\s+)([a-z](?:\.\d+)?|\d+[\da-z.-]*)\b/i
const bare = /(?:^|\s)((?:[a-z]\.?)?\d+[a-z]*(?:\.\d+[a-z]*)*(?:(?:-| to | and )\d+[a-z]*(?:\.\d+[a-z]*)*)?)((?:\s*\([a-z0-9.]+\))*)(?=$|[\s.,;:])/i
const cleanNumber = text => printedNumber(text).replace(/\bsubrule\s*\((\d+)\)/g, 'subrule $1')
const exactTitles = new Set(laws.map(law => normalize(law.title)))

// Read explicit references directly from the opening search. Keep years,
// regulation numbers on their own and constitutional cross-references in
// the document directory, where they have a different meaning.
export function sectionQuery(query) {
  const text = cleanNumber(query.trim())
  // SD57 names a district. The leading S does not introduce section D57.
  if (!text || schoolNumber(text) || /^sd\d+\b/.test(text) || /^(?:canadian )?(?:charter|constitution)\b/.test(text)) return false
  // Some entire titles contain the words “Section 700” or “Rule 45-501”.
  if (exactTitles.has(normalize(text))) return false
  if (/\b(?:s|sec|section|subsection|rule|subrule)\.?\s*[a-z]?\d|§\s*[a-z]?\d/.test(text)) return true
  if (schedule.test(text) || letterUnit.test(text)) return true
  // "93/2013 5 and 6" names a single grouped provision. A regulation
  // number without a provision still belongs in the title directory.
  const reg = printed.exec(text)
  if (reg?.index === 0) {
    const suffix = text.slice(reg[0].length).replace(/^[\s,]+/, '')
    const match = bare.exec(suffix)
    if ((match?.[0] === suffix && !/^\d{4}$/.test(match[1])) ||
      /^[a-z](?:-[a-z])?(?:\s*\([a-z0-9.]+\))*$/.test(suffix)) return true
  }
  if (/\bp\d+(?:\s*\([a-z0-9.]+\))*$/.test(text) && (printed.test(text) || /\bregulation\b|\(/.test(text))) return true
  return /(?:\b(?:act|charter|regulation|rules)\s*,?\s+|^)\d{1,3}(?:\.\d+)*[a-z]*(?:\s*\([\w.]+\))*$/.test(text)
    && !/^\d+$/.test(text)
}

function parse(query) {
  let text = cleanNumber(query.trim())
  const reg = printed.exec(text)
  if (reg) text = text.replace(reg[0], ' ')
  if (reg && /^\s*[a-z](?:-[a-z])?(?:\s*\([a-z0-9.]+\))*$/.test(text)) text = 'section ' + text.trim()
  if (/^\s*\d+-\d+ and rule \d+-\d+$/.test(text)) text = 'rule ' + text.trim()
  // A title can itself contain a number, such as “Rule 45-501 (BC): Mortgages”.
  const ref = [...text.matchAll(unit)].at(-1) || letterUnit.exec(text)
  if (ref) {
    text = text.slice(0, ref.index) + ' ' + text.slice(ref.index + ref[0].length)
    if (!ref.index) text = text.replace(/^\s*(?:in|of)\s+(?:the\s+)?/, '')
  }
  const part = schedule.exec(text)
  if (part) {
    text = text.replace(part[0], ' ')
    if (!part.index) text = text.replace(/^\s*(?:in|of|to)\s+(?:the\s+)?/, '')
  }
  // Several divisions of a regulation can each have a "Schedule 2".
  const division = part && /\bdiv(?:ision)?\.?\s*(\d+[a-z]?)\b/.exec(text)
  if (division) text = text.replace(division[0], ' ')
  const number = !ref && bare.exec(text)
  // Keep a year or the number in a title such as National Instrument 81-101.
  const plain = number && !/^\d{4}$/.test(number[1]) &&
    !/\b(?:instrument|no\.)\s*$/.test(text.slice(0, number.index))
  if (plain) text = text.replace(number[0], ' ')
  return {
    text: normalize(text),
    reg: reg && reg[1] + '/' + reg[2],
    rule: ref ? ref[1] === 'rule' : null,
    subrule: ref?.[1] === 'subrule',
    division: division?.[1],
    // S4.4 can be a literal number, unlike the abbreviation “s. 4.4”.
    compact: ref && /^s\d/.test(ref[0]) ? 's' + cleanNumber(ref[2]) : null,
    number: ref ? cleanNumber(ref[2]) : plain && number[1],
    paragraphs: ref ? ref[3] : plain && number[2],
    part: part && (part[1].startsWith('sch') ? 'schedule' : part[1]) + ' ' + part[2]
  }
}

export function subsectionQuery(query) {
  const para = /·\s*para\.\s*(\d+)((?:\s*\([a-z0-9.]+\))+)[.,;:]?$/i.exec(query.trim())
  if (para) return para[1] + para[2].replace(/\s/g, '')
  const { compact, number, paragraphs } = parse(query)
  return number && paragraphs ? (compact || number) + paragraphs.replace(/\s/g, '') : null
}

const titles = new WeakMap()
function titleOf(law) {
  if (!titles.has(law)) titles.set(law, normalize(law.title))
  return titles.get(law)
}

export function searchHeadings(index, query) {
  if (!query.trim()) return index
  // A copied caption can distinguish the same number in two parts,
  // articles or schedules. Compare whole labels before splitting words.
  if (query.includes('·')) {
    const value = printedLabel(query.trim().replace(/(?:\s*\([a-z0-9.]+\))+[.,;:]?$/i, ''))
    const exact = index.filter(item => {
      if (!item.label.includes('·')) return false
      const label = printedLabel(item.label)
      if (value === label) return true
      if (!value.endsWith(' ' + label)) return false
      const prefix = value.slice(0, -label.length).trim()
      const reg = printed.exec(prefix)
      return prefix === printedLabel(item.law.title) ||
        (reg?.[0] === prefix && reg[1] + '/' + reg[2] === item.law.printed?.toLowerCase())
    })
    if (exact.length) return exact
  }
  const { text, reg, rule, subrule, division, number, compact, part } = parse(query)
  if (!text && !reg && !number && !part) return []
  const terms = text.split(' ')
  const literal = cleanNumber(query.trim())
  const whole = normalize(literal)
  const titleMatches = []
  const headingMatches = []
  let namedLaw = false
  // Keep the existing heading-first ranking. Check words against the visible
  // title, heading and label so a match on a hidden identifier cannot leak in.
  const results = findHeadings(index, text).filter(item => {
    const title = text && titleOf(item.law)
    if (text && title === text) namedLaw = true
    // A number can be part of a name ("Treaty 8") or a heading ("under 19").
    if (whole !== text && title === whole && cleanNumber(item.law.title) === literal) titleMatches.push(item)
    if (whole !== text && item.words === whole && cleanNumber(item.heading) === literal) {
      if (part && !number && !text) return true
      headingMatches.push(item)
    }
    if (reg && item.law.printed?.toLowerCase() !== reg) return false
    if (division && cleanNumber(item.label).match(/\bdivision (\d+[a-z]?)\b/)?.[1] !== division) return false
    if (number) {
      const value = numberOf(item.site)
      if (value !== number && value !== compact) return false
    }
    if (rule !== null && (item.site.startsWith('subrule:') !== subrule || /(?:^| · )Rule /.test(item.label) !== rule)) return false
    // Tables may be in the body or nested in a printed schedule.
    if (part?.startsWith('table ') && item.law.supplements?.[item.site]) {
      if (!item.label.split(' · ').some(label => cleanNumber(label.split(' — ')[0]) === part)) return false
    } else if (part && (!item.site.startsWith('sch') || cleanNumber(item.label.split(' · ')[0].split(' — ')[0]) !== part)) return false
    if (!text) return true
    return terms.every(t => item.words.includes(t) || title.includes(t) || (item.site.startsWith('sch') && normalize(item.label).includes(t)))
  })
  // A section absent from a named Act must never silently open another Act.
  if (titleMatches.length) return titleMatches
  const scoped = namedLaw ? results.filter(item => titleOf(item.law) === text) : results
  if (compact) {
    const literal = scoped.filter(item => numberOf(item.site) === compact)
    if (literal.length) return literal
  }
  return namedLaw || scoped.length ? scoped : headingMatches
}
