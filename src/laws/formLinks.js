import targets from './form-targets.generated.json' with { type: 'json' }
import connections from './formConnections.json' with { type: 'json' }
import pairs from './formPairs.json' with { type: 'json' }
import { formResult } from './forms.js'
import { byKey, siteName } from './laws.js'
import { lawLink } from './links.js'

// Index a particular heading and paragraph, never a form code on its own.
// One law can reuse a code in several different schedules.
const keyOf = (law, site) => law + '/' + site
const at = (law, site, line) => keyOf(law, site) + '/' + (line || '')
const link = (key, site, line) => lawLink(key, site, {
  lawTab: 'sections', ...(line && { lawLine: String(line) })
})

const headings = new Map()
const sections = new Map()
const addresses = new Set()
const printed = new Map()
const uses = new Map()

// The warning as printed in Form 5 differs from the corresponding Act.
// Keep its own copy and the Act's paragraph separately addressable.
export const lienWarning = link('1_98', 'sch1:forms', 64)
export const lienPenalty = link('97045', 'body:45', 2)
for (const to of [lienWarning, lienPenalty]) addresses.add(at(to.law, to.section, to.lawLine))

function push(map, key, value) {
  if (!map.has(key)) map.set(key, [])
  map.get(key).push(value)
}

for (const row of targets) {
  const [key, site, line] = row
  const address = at(key, site, line)
  headings.set(address, { row, references: [], companions: [] })
  if (line) addresses.add(address)
  push(sections, keyOf(key, site), address)
}

// The final field is the number of explicit printed mentions. A related
// provision can refer to the subject without naming the form at all.
for (const [key, site, line, code, references] of connections) {
  const form = at(key, site, line)
  const heading = headings.get(form)
  if (heading?.row[3] !== code || heading.row[5]) continue
  for (const [law, section, block, paragraph, count] of references) {
    const address = at(law, section, block)
    const use = { law, section, block, paragraph }
    if (block) addresses.add(address)
    heading.references.push(use)
    push(uses, keyOf(law, section), { form, use })
    if (count) push(printed, address, { code, count, key, site, line })
  }
}
// Where a form names another form, link the exact printed mention and
// provide the reverse route too. Some pairs span different appendices.
for (const [key, page, heading, site, line, mentions] of pairs) {
  const from = at(key, page, heading)
  const to = at(key, site, line)
  if (!headings.get(from).companions.includes(to)) {
    headings.get(from).companions.push(to)
    headings.get(to).companions.push(from)
  }
  const code = headings.get(to).row[3]
  for (const [block, count] of mentions) push(printed, at(key, page, block), { code, count, key, site, line })
}

const signKey = '26_58'
const signSite = 'sch7:'
const school = ['body:147', 1, '147(1)']
const playground = ['body:147', 3, '147(2)']
const signs = [
  ['13.7.1', 'School area', [school]],
  ['13.9.1', 'Playground area', [playground]],
  ['13.10.2', '30 km/h tabs', [school, playground]],
  ['3.6.1', 'Maximum speed', [['body:146', 3, '146(3)']]]
]
for (const [line, , rules] of signs) {
  addresses.add(at(signKey, signSite, line))
  for (const [site, block] of rules) addresses.add(at('96318', site, block))
}

export function formPosition(key, site, line) {
  if (!line || !addresses.has(at(key, site, line))) return null
  const [block, row, cell] = String(line).split('.').map(Number)
  return row ? { block, row, cell } : { block }
}

export function formParts(law, site) {
  const [schedule] = site.split(':')
  const intro = schedule + ':preface'
  if (!headings.has(at(law.key, intro))) return []
  const first = law.supplements[intro][1]
  const end = schedule + ':signature'
  const places = [[intro, 'Start of form'], [first, 'First item']]
  if (law.supplements[end]) places.push([end, siteName(end, law).split(' · ').at(-1)])
  return places.filter(([destination]) => site !== destination)
    .map(([section, label]) => ({ label, to: link(law.key, section) }))
}

// Limit material alongside a selected form to that form. For example,
// the reference to arrest powers in F54.2 does not belong to F102.
export function formRange(key, site, line) {
  const address = at(key, site, line)
  const start = headings.get(address)?.row[2]
  if (!Number.isInteger(start)) return null
  const forms = sections.get(keyOf(key, site))
  const next = forms[forms.indexOf(address) + 1]
  const end = next ? parseInt(headings.get(next).row[2], 10) : Infinity
  return { start, end }
}
export function signLinks(key, site, line) {
  if (key === signKey && site === signSite) {
    return signs.filter(([pos]) => !line || line === pos).flatMap(([pos, name, rules]) =>
      rules.map(([lawSite, block, paragraph]) => ({
        label: name + ' · Motor Vehicle Act s. ' + paragraph,
        to: link('96318', lawSite, block)
      })))
  }
  if (key !== '96318') return []
  return signs.filter(([, , rules]) => rules.some(([section, block]) =>
    site === section && (!line || String(block) === line))).map(([pos, label]) =>
    ({ label, to: link(signKey, signSite, pos) }))
}

function result(address) {
  const item = headings.get(address)
  if (!item.result) item.result = formResult(item.row)
  return item.result
}

function reference({ law, section, block, paragraph }) {
  const record = byKey.get(law)
  const base = siteName(section, record)
  const suffix = paragraph.replace(/^[^\s(]+/, '').replace(/ \[([^\]]+)\]/, ' · $1')
  return { law: record, label: base + suffix, to: link(law, section, block) }
}

export function formsAt(key, site, line) {
  const page = keyOf(key, site)
  const warning = key === lienWarning.law && site === lienWarning.section && String(line) === lienWarning.lawLine
  const address = at(key, site, warning ? 48 : line)
  const item = headings.get(address)
  const forms = sections.get(page) || []
  const related = new Map()
  for (const { form, use } of uses.get(page) || []) {
    if (line && use.block && String(use.block) !== line) continue
    if (!related.has(form)) related.set(form, { form: result(form), references: [] })
    related.get(form).references.push(reference(use))
  }
  return {
    selected: item && result(address),
    references: item?.references.map(reference) || [],
    companions: item?.companions.map(result) || [],
    forms: item ? [] : forms.map(result),
    related: [...related.values()]
  }
}
// Split only the words approved for this paragraph. Preserve existing
// links, attachments and defined terms. Check the number of matches.
const first = /\b(?:(?:[Ff]orms?|FORMS?)\s+(?:[Nn][Oo]\.?\s*)?|(?=P\d+\/P\d))([A-Z]\s+\d+(?:\.\d+)?|[A-Z0-9]+(?:[-.][A-Z0-9]+)*)(?!\w|[.-]\w)/g
const next = /(?:,\s+|\s+(?:and|or)\s+|\/(?=P\d))([A-Z0-9]+(?:[-.][A-Z0-9]+)*)(?!\w|[.-]\w)/y
const protectedTags = new Set(['law', 'choices', 'canada', 'provincial', 'agency', 'formref', 'formlink', 'sectionref', 'address', 'figure', 'term', 'grid'])

function linkWords(value, entries) {
  const left = new Map(entries.map(item => [item.code, { ...item }]))
  function split(words) {
    const parts = []
    let index = 0
    function append(match, start) {
      const target = left.get(match[1].replace(/\s/g, ''))
      if (!target) return false
      target.count--
      if (start > index) parts.push(words.slice(index, start))
      const end = match.index + match[0].length
      parts.push(['formlink', words.slice(start, end), target.key, target.site, target.line])
      index = end
      return true
    }
    // Include printed alternatives like “Form 1, 1A, 2 or 7”.
    for (const match of words.matchAll(first)) {
      if (match.index < index || !append(match, match.index)) continue
      next.lastIndex = index
      let more
      while ((more = next.exec(words))) {
        if (!append(more, next.lastIndex - more[1].length)) break
      }
    }
    if (!index) return words
    if (index < words.length) parts.push(words.slice(index))
    return parts
  }
  function walk(text) {
    if (typeof text === 'string') return split(text)
    if (!Array.isArray(text)) return text
    return text.flatMap(token => {
      if (typeof token === 'string') return split(token)
      if (protectedTags.has(token[0])) return [token]
      return [[token[0], walk(token[1]), ...token.slice(2)]]
    })
  }
  const linked = value?.rows ? { ...value, rows: value.rows.map(cells => cells.map(cell => {
    const linkedCell = cell.slice()
    linkedCell[4] = walk(cell[4])
    return linkedCell
  })) } : walk(value)
  return [...left.values()].every(item => !item.count) ? linked : value
}

export function formEntry(key, site, entry) {
  if (!Array.isArray(entry?.[1])) return entry
  const [heading, blocks, ...rest] = entry
  let result = blocks
  for (let i = 0; i < blocks.length; i++) {
    const entries = printed.get(at(key, site, i + 1))
    if (!entries) continue
    const [depth, number, text, ...info] = blocks[i]
    const linked = linkWords(text, entries)
    if (linked === text) continue
    if (result === blocks) result = blocks.slice()
    result[i] = [depth, number, linked, ...info]
  }
  return result === blocks ? entry : [heading, result, ...rest]
}
