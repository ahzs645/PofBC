import targets from './form-targets.generated.json' with { type: 'json' }
import { byKey, normalize, siteName } from './laws.js'
import { displayTitle, recordKind } from './directory.js'
import { lawLink } from './links.js'

// Address each form by its printed code, law and position. Forms with the
// same code can occur in two schedules of a single law.
const codes = new Set(targets.map(row => row[3]))
const inRepealedGroup = code => /^(?:9\d|10[0-7])$/.test(code)

const printed = /\b(?:(?:b\.?\s*c\.?\s*)?reg(?:ulation)?\.?\s*)?(\d{1,3}[a-z]?)\s*\/\s*(\d{4}|\d{2})\b/i
const named = /\bform\s+(?:no\.?\s*)?([a-z]\s+\d+(?:\.\d+)?|[a-z0-9]+(?:[-.][a-z0-9]+)*)(?=$|[\s,;:.()])/i
const standalone = /^([fp]\s*\d+(?:\.\d+)?)$/i
const names = new Intl.Collator('en-CA', { numeric: true })

// The printed copy stays unchanged. Set capitalized captions like the
// other form titles when showing a list of results.
function caption(name) {
  if (name !== name.toUpperCase()) return name
  return name.replace(/[A-Z]+(?:'[A-Z]+)?/g, (word, index) => {
    if (['AIF', 'IPO', 'RTO', 'NOBO'].includes(word)) return word
    if (index && /^(A|AN|AND|BY|FOR|IN|OF|ON|OR|THE|TO)$/.test(word)) return word.toLowerCase()
    return word[0] + word.slice(1).toLowerCase()
  })
}

// Use the descriptions in section 8 for a consistent list of certificates.
// Longer printed subtitles, where available, remain searchable.
const purposes = {
  'N.1': 'Speeding in a construction zone',
  'N.2': 'Speeding in a municipality',
  'N.3': 'Speeding outside a municipality',
  'N.4': 'Speeding against a highway sign',
  'N.4.1': 'Speeding against a highway sign',
  'N.5': 'Speeding against a municipal sign',
  'N.6': 'Speeding in a school zone',
  'N.7': 'Speeding in a playground zone'
}

export function formResult([key, site, line, code, name, repealed]) {
  const law = byKey.get(key)
  const title = displayTitle(law)
  const groupNotice = key === '168_2009' && repealed && code === '90-107'
  const form = groupNotice ? 'Forms 90 to 107' : 'Form ' + code
  const where = siteName(site, law)
  const location = where.startsWith(form + ' · ') ? where.slice(form.length + 3) :
    (where === form || where === 'Forms' || where.startsWith(form + ' ')) ? '' : where
  const agreement = key === '07039' || key === '13002'
  const purpose = key === '422_90' && purposes[code]
  const label = [title, law.printed && title === law.title && recordKind(law),
    purpose ? 'Certificate of Evidence' : location, agreement && 'Land Title Act form']
  const result = {
    law, key, site, line, code, repealed, agreement, groupNotice,
    heading: [form, purpose || caption(name), repealed && 'Repealed'].filter(Boolean).join(' · '),
    label: label.filter(Boolean).join(' · '),
    to: lawLink(key, site, { lawTab: 'sections', ...(line && { lawLine: String(line) }) })
  }
  const terms = purpose ? [result.label, result.heading, location, name] : [result.label, result.heading]
  return { ...result, words: normalize(terms.join(' ')).split(' ') }
}

let forms
function allForms() {
  if (!forms) forms = targets.map(formResult).sort((a, b) =>
    Number(a.repealed) - Number(b.repealed) || names.compare(a.label, b.label) || names.compare(a.code, b.code))
  return forms
}

// Return null for unrelated searches, including ordinary section numbers.
// Preserve punctuation in codes like P20.1, 51-102F6V and N.4.1.
export function findForms(query, browse = false) {
  let text = query.trim().replace(/[–—‑]/g, '-')
  text = text.replace(/\bforms?\s+90\s*(?:to|-)\s*107\b/i, 'Form 90-107')
  if (browse && !text) return allForms()
  const reference = named.exec(text) || standalone.exec(text) ||
    (browse && (codes.has(text.toUpperCase()) || inRepealedGroup(text)) && [text, text])
  const code = reference ? reference[1].replace(/\s/g, '').toUpperCase() : null
  if (codes.has(code) || inRepealedGroup(code)) text = text.replace(reference[0], ' ')
  else if (!browse) return null
  if (!browse && /\b(?:s|sec|section|rule|subrule)\.?\s*\d|§/i.test(text)) return null
  const regulation = printed.exec(text)
  if (regulation) text = text.replace(regulation[0], ' ')
  const scope = normalize(text).replace(/^(?:in|under|of|to) (?:the )?/, '')
  const terms = scope.split(' ').filter(Boolean)
  return allForms().filter(row => {
    if (inRepealedGroup(code)) {
      if (!row.groupNotice && row.code !== code) return false
    } else if (codes.has(code) && row.code !== code) return false
    if (regulation && row.law.printed?.toLowerCase() !== regulation[1].toLowerCase() + '/' + regulation[2]) return false
    if (!terms.length) return true
    return terms.every(term => row.words.some(word => browse && !/\d/.test(term) ? word.startsWith(term) : word === term))
  })
}
