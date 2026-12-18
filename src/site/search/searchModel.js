// Matching and ranking for the site-wide search (CommandPalette.jsx). Pure: it takes records and a
// query and returns ranked groups, so node:test can check it without a browser.
//
// A record is { type, id, title, subtitle?, keywords?, to | href | generator }. `to` is a place
// (navigation.jsx), `href` an outside page, `generator` a ministry to open in the generator.

/** Text as it is compared: no accents, case, apostrophes or punctuation. */
export const fold = (text) => String(text ?? '')
  .normalize('NFD').replace(/\p{M}/gu, '')
  .toLocaleLowerCase('en-CA')
  .replace(/[’'‘`]/g, '')
  .replace(/&/g, ' and ')
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim()

export const wordsOf = (query) => fold(query).split(' ').filter(Boolean)

/** A record with its searchable text folded once, when its source loads. */
export const prepareRecord = (record) => {
  const title = fold(record.title)
  const more = fold([record.subtitle, ...(record.keywords ?? [])].filter((text) => typeof text === 'string' && text).join(' '))
  return { ...record, key: `${record.type}:${record.id}`, search: { title, titleWords: title.split(' '), more, moreWords: more ? more.split(' ') : [] } }
}

const startsAWord = (words, word) => words.some((candidate) => candidate.startsWith(word))

/**
 * How well a record answers the query, or 0 when a word of the query is nowhere in it. Every word
 * must be found. The title outranks the other text, a whole title outranks its beginning, and the
 * start of a word outranks its middle ("ubc" finds UBC before "subcommittee").
 */
export const scoreRecord = (record, words, phrase = words.join(' ')) => {
  const { title, titleWords, more, moreWords } = record.search
  if (!words.length) return 0
  if (title === phrase) return 100
  let inTitle = 0
  let beginsTitleWord = 0
  let beginsAnyWord = 0
  for (const word of words) {
    const titleStart = startsAWord(titleWords, word)
    const titleHas = titleStart || title.includes(word)
    const moreStart = !titleStart && startsAWord(moreWords, word)
    if (!titleHas && !moreStart && !more.includes(word)) return 0
    if (titleHas) inTitle += 1
    if (titleStart) beginsTitleWord += 1
    if (titleStart || moreStart) beginsAnyWord += 1
  }
  const all = words.length
  let score
  if (title.startsWith(phrase)) score = 82
  else if (beginsTitleWord === all) score = title.includes(phrase) ? 70 : 60
  // An alias or another name, typed whole: "UBC" for the University of British Columbia.
  else if (more === phrase) score = 50
  else if (` ${more} `.includes(` ${phrase} `)) score = 44
  else score = 20 + 16 * (beginsTitleWord / all) + 6 * (inTitle / all)
  // Words found only inside other words are a weaker match than words begun.
  score -= 8 * (1 - beginsAnyWord / all)
  // A short title that matches says more than a long one that happens to contain the words.
  return score + Math.max(0, 6 - title.length / 12)
}

const byScore = (a, b) => b.score - a.score || a.record.title.length - b.record.title.length || a.record.title.localeCompare(b.record.title, 'en-CA')

/**
 * The records matching `query`, grouped by type, best group first. With no `type`, each group shows
 * its best few and says how many it has; with one, that group is given up to `limit`.
 */
export const searchRecords = (records, query, { type = null, perGroup = 5, limit = 60, typeOrder = [] } = {}) => {
  const words = wordsOf(query)
  if (!words.length) return { words, total: 0, counts: {}, groups: [] }
  const phrase = words.join(' ')
  const found = new Map()
  for (const record of records) {
    const score = scoreRecord(record, words, phrase)
    if (!score) continue
    if (!found.has(record.type)) found.set(record.type, [])
    found.get(record.type).push({ record, score })
  }
  const counts = Object.fromEntries([...found].map(([id, hits]) => [id, hits.length]))
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0)
  const rank = (id) => { const at = typeOrder.indexOf(id); return at < 0 ? typeOrder.length : at }
  const groups = [...found]
    .filter(([id]) => !type || id === type)
    .map(([id, hits]) => {
      hits.sort(byScore)
      return { type: id, total: hits.length, best: hits[0].score, records: hits.slice(0, type ? limit : perGroup).map(({ record }) => record) }
    })
    // A group led by a strong match comes first; among equals, the site's own order of types.
    .sort((a, b) => Math.round(b.best / 10) - Math.round(a.best / 10) || rank(a.type) - rank(b.type))
  return { words, total, counts, groups }
}

/** Whether a key event is the search shortcut: Cmd-K on a Mac, Ctrl-K elsewhere. */
export const isSearchShortcut = (event) =>
  (event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && String(event.key).toLowerCase() === 'k'
