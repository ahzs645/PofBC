import data from './treatyMaps.json' with { type: 'json' }
import { normalize } from './laws.js'
import { lawLink, province } from './links.js'

export const agreements = new Map([
  ['07043', 'Maa‑nulth'],
  ['99002', 'Nisg̱a’a'],
  ['07039', 'Tsawwassen'],
  ['13002', 'Tla’amin']
])
export const mapSubjects = [...new Set(data.map(row => row[10]))].sort()

const joined = (...parts) => parts.filter(Boolean).join(' · ')
// A plan number belongs to a specific part. Keep the spelling on the
// sheet even where its contents entry uses another spelling.
const sheetWords = text => normalize(text)
  .replace(/\bmaa nulth\b/g, 'maanulth')
  .replace(/\btla amin\b/g, 'tlaamin')
  .replace(/\bnisga a\b/g, 'nisgaa')
  .replace(/\bhuu ay aht\b/g, 'huuayaht')
  .replace(/\bka yu kth\b/g, 'kayukth')
  .replace(/\bche ktles7eth\b/g, 'chektles7eth')
  .replace(/\b(maanulth|nisgaa|tsawwassen|tlaamin)(?: first nations?)? (?:final )?agreement(?: act)?\b/g, '$1')
  .replace(/\b(\d{3}[a-z]) (\d{3})\b/g, '$1$2')
  .replace(/\b([a-z]) (\d+)\b/g, '$1$2')
  .replace(/\b(\d+) ([ab])\b/g, '$1$2')
  .replace(/\b(maps|plans|sheets|sketches)\b/g, word => word === 'sketches' ? 'sketch' : word.slice(0, -1))
  .replace(/\b(plan|sheet|map|sketch|part) 0+(\d+[ab]?)\b/g, '$1 $2')

export const treatyMaps = data.map(([key, site, block, heading, appendix, part, number, title, context, file, subject]) => {
  const agreement = agreements.get(key)
  const place = joined(appendix ? 'Appendix ' + appendix : 'Agreement', part && 'Part ' + part)
  const name = joined(title, context, agreement, place, number)
  const alias = key === '13002' && appendix === 'R' ? 'Theodosia' : ''
  const words = sheetWords(joined(name, subject, alias))
  const url = province + 'complete/statreg/' + file
  const action = number.startsWith('Sketch ') ? 'Open sketch' : 'Open map'
  return { key, site, block, heading, appendix, part, number, title, context, subject, agreement, place, name, words, url, action,
    id: [key, site.slice(3, -1), block].join('-') }
})

const position = (key, site, block) => [key, site, block].join('/')
const byBlock = new Map(treatyMaps.map(item => [position(item.key, item.site, item.block), item]))
const byFile = new Map(treatyMaps.map(item => [item.url, item]))
export const mapAt = (key, site, line) => byBlock.get(position(key, site, line))
export const mapForFile = url => byFile.get(url)

// A search for Appendix C includes C-1 and C-1-2. C-1-2 on its own
// must not include maps from Part 2 of C-1.
function appendixCode(query) {
  const text = query.trim().replace(/[‐‑‒–—]/g, '-')
  const code = text.match(/\bappendix\s+([a-z])(?:[- ]?(\d+)(?:-(\d+))?)?\b/i) ||
    text.match(/^(?:maps?\s+)?([a-z])-?(\d+)(?:-(\d+))?$/i)
  return code ? code.slice(1).filter(Boolean).join('-').toUpperCase() : ''
}

export function findMaps(query = '', agreement = '', subject = '') {
  const appendix = appendixCode(query)
  const normalized = sheetWords(query)
  const phrase = normalized.replace(/\b(treaty|agreement|map|of|the|for|in)\b/g, ' ').trim()
  const parts = phrase.split(/ +/).filter(Boolean)
  const series = normalized.match(/\b(plan|sheet|map|sketch|part) (\d+[ab]?)\b/g) || []
  return treatyMaps.filter(item => {
    if (agreement && item.key !== agreement) return false
    if (subject && item.subject !== subject) return false
    if (appendix && item.appendix !== appendix && !item.appendix.startsWith(appendix + '-')) return false
    const text = ' ' + item.words + ' '
    return series.every(s => text.includes(' ' + s + ' ')) &&
      parts.every(part => text.includes(' ' + part + (/\d/.test(part) && !/^\d{3}[a-z]$/.test(part) ? ' ' : '')))
  })
}

const filters = (lawQuery, lawPlace, lawKind) => ({ lawQuery, lawPlace, lawKind })
export const mapsPage = (query = '', key = '', subject = '', selected = '') => ({
  view: 'laws', lawScope: 'maps', ...filters(query, key, subject), lawListing: selected
})

export const mapPassage = (item, query = '', key = '', subject = '') =>
  lawLink(item.key, item.site, { lawTab: 'sections', lawLine: String(item.block), lawFrom: 'maps',
    ...filters(query, key, subject) })

export function mapReturn(params, key, site) {
  if (params.get('lawFrom') !== 'maps') return null
  const item = mapAt(key, site, params.get('lawLine'))
  if (!item) return null
  const text = (params.get('lawQuery') || '').slice(0, 200)
  const filter = params.get('lawPlace') || ''
  const subject = params.get('lawKind') || ''
  return findMaps(text, filter, subject).includes(item)
    ? mapsPage(text, filter, subject, item.id)
    : mapsPage('', key, '', item.id)
}

// The ordinary topic search also recognises a place or a numbered plan.
// It should leave partial and very common words to the ordinary directory.
export function mapTopic(query) {
  const words = normalize(query)
  if (['map', 'maps', 'treaty', 'treaties', 'treaty map', 'treaty maps'].includes(words)) return mapsPage()
  if (words.length < 4 || /^(?:agreement|first|form|forms|land|lands|area|areas|part|park|plan|plans)$/.test(words)) return null
  const hits = findMaps(query)
  return hits.length ? mapsPage(query) : null
}
