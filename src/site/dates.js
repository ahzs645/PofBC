/**
 * How the site writes a date. Every view formats through this module, so changing DATE_ORDER here
 * changes every date on the site: 'day-first' is "2 December 1996", 'month-first' is
 * "December 2, 1996". Dates are stored in the data as YYYY, YYYY-MM or YYYY-MM-DD.
 */
export const DATE_ORDER = 'day-first'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const MONTHS_SHORT = MONTHS.map((name) => name.slice(0, 3))

/** The month's name from its number, 1 to 12. */
export const monthName = (month, { short = false } = {}) => (short ? MONTHS_SHORT : MONTHS)[month - 1]

const inOrder = (day, month, year, order) => order === 'month-first'
  ? `${month} ${day}${year ? `, ${year}` : ''}`
  : `${day} ${month}${year ? ` ${year}` : ''}`

/** The parts of a stored date, or null for text that is not one. */
const partsOf = (date) => {
  const match = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?(?:T.*)?$/.exec(String(date ?? ''))
  if (!match) return null
  const [year, month, day] = match.slice(1).map((value) => value ? Number(value) : null)
  return month && (month < 1 || month > 12) ? null : { year, month, day }
}

/**
 * A stored date as precisely as it is known, and no more precisely: "1957", "March 1911",
 * "2 December 1996". Text that is not a stored date is returned as it is; nothing gives `missing`.
 */
export const formatDate = (date, { short = false, missing = null, order = DATE_ORDER } = {}) => {
  if (date == null || date === '') return missing
  const parts = partsOf(date)
  if (!parts) return String(date)
  const { year, month, day } = parts
  if (!month) return String(year)
  const name = monthName(month, { short })
  return day ? inOrder(day, name, year, order) : `${name} ${year}`
}

/** A span in as few words as it needs: "16–21 October 2026", "March–June 1990", "1957 – March 1961". */
export const formatDateRange = (start, end, { order = DATE_ORDER } = {}) => {
  if (!end || end === start) return formatDate(start, { order })
  const a = partsOf(start)
  const b = partsOf(end)
  if (a && b && a.year === b.year && a.month) {
    if (a.month === b.month && a.day && b.day) return inOrder(`${a.day}–${b.day}`, monthName(a.month), a.year, order)
    if (b.month && !a.day && !b.day) return `${monthName(a.month)}–${monthName(b.month)} ${a.year}`
  }
  return `${formatDate(start, { order })} – ${formatDate(end, { order })}`
}

const MONTH = `(${MONTHS.join('|')})`
const DAYS = '(\\d{1,2}(?:\\s?[–-]\\s?\\d{1,2})?)'
const MONTH_FIRST = new RegExp(`\\b${MONTH} ${DAYS}, (\\d{4})\\b`, 'g')
// "March 3 to April 5, 2004": the first day belongs to the same date as the second.
const MONTH_FIRST_PAIR = new RegExp(`\\b${MONTH} (\\d{1,2})( to | and | or |\\s?[–-]\\s?)(?=${MONTH} \\d{1,2}, \\d{4}\\b)`, 'g')
const DAY_FIRST = new RegExp(`\\b${DAYS} ${MONTH} (\\d{4})\\b`, 'g')
// Not part of a file name, a path or an identifier.
const ISO_DAY = /(?<![\w/.=-])(\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01]))(?![\w/=-]|\.\w)/g

const QUOTED = /(“[^”]*”|"[^"]*"|(?<=^|[\s(])'[^']+'(?=$|[\s.,;:)]))/

/**
 * A written note with its dates in the site's order. The notes were written over years in both
 * orders, and some quote a stored date as it is; the wording around the date is not touched. A
 * publication's own title keeps the date as published, so titles are not passed through this, and
 * neither is anything inside quotation marks.
 */
export const datesInText = (text, { order = DATE_ORDER } = {}) => {
  if (typeof text !== 'string' || !/\d{4}/.test(text)) return text
  return text.split(QUOTED).map((piece, index) => index % 2 ? piece : reorder(piece, order)).join('')
}

const reorder = (text, order) => {
  const isoed = text.replace(ISO_DAY, (date) => formatDate(date, { order }))
  if (order === 'month-first') return isoed.replace(DAY_FIRST, (all, days, month, year) => inOrder(days, month, year, order))
  return isoed
    .replace(MONTH_FIRST_PAIR, (all, month, day, joint) => `${day} ${month}${joint}`)
    .replace(MONTH_FIRST, (all, month, days, year) => inOrder(days, month, year, order))
}
