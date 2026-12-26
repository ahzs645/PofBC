import links from './criminalCode.generated.json' with { type: 'json' }
import { byKey, siteName } from './laws.js'

export const codeSites = law => links.index[law.key]

export function codeNumbers(law, site, range) {
  const numbers = codeSites(law)?.[site]?.numbers || []
  if (!range) return numbers
  return numbers.filter(([number]) => codeLocations(law, site, number, range).length)
}

// Older section references have no finer position. A schedule can name
// the same provision twice, sometimes in two cells of a single table.
export function codeLocations(law, site, number, range) {
  const entries = links.positions?.[law.key]?.[site]?.[number]
  if (!Array.isArray(entries)) return []
  return entries.map(([block, row, cell, , label], index) => ({
    block, row, cell, label, lawCode: index ? number + ':' + (index + 1) : number
  })).filter(({ block }) => !range || (block >= range.start && block < range.end))
}

export function codeLocation(law, site, id) {
  if (!id) return null
  return codeLocations(law, site, id.split(':')[0]).find(item => item.lawCode === id) || null
}

const english = 'https://laws-lois.justice.gc.ca/eng/acts/C-46/FullText.html#'
const french = 'https://laws-lois.justice.gc.ca/fra/lois/C-46/TexteComplet.html#'

export function codeLinks(number) {
  const { en, fr } = links.articles[number]
  return { title: en[1], frenchTitle: fr[1], en: english + en[0], fr: french + fr[0] }
}

// Only treat an explicit Code reference as a federal search. A bare section
// number still searches the BC index. Do not collapse 320.14 into 32014.
export function codeNumber(input) {
  const query = input.trim().toLowerCase().replace(/[–—]/g, '-')
  const name = /^(?:criminal code(?: of canada)?|code criminel|c-46)[ ,]+|[ ,]+(?:(?:of the|du) )?(?:criminal code(?: of canada)?|code criminel|c-46)$/
  const number = query.replace(name, '')
  if (query === number) return ''
  const value = number.match(/^(?:(?:s|sec|section|art|article|§)\.?\s*)?(\d+(?:\.\d+)*(?:\s*\([a-z0-9.]+\))*)\.?$/)
  return value ? value[1].replace(/\s/g, '') : ''
}

export function codeMatches(number, kind = 'All') {
  const rows = []
  for (const [key, sites] of Object.entries(links.index)) {
    const law = byKey.get(key)
    if (!['All', 'Federal', law.kind].includes(kind)) continue
    for (const [site, { heading, numbers }] of Object.entries(sites)) {
      const match = numbers.find(([ref]) => ref === number) || numbers.find(([ref]) => ref.startsWith(number + '('))
      if (match) {
        const position = codeLocations(law, site, match[0])[0]
        rows.push({ key, law, site, label: position?.label || siteName(site, law), heading, lawCode: position?.lawCode })
      }
    }
  }
  return rows.sort((a, b) => a.law.title.localeCompare(b.law.title, 'en-CA'))
}
