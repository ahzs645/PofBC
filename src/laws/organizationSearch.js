import { normalize } from './laws.js'
import { organizationLaws, organizationSections, profiles } from './organizations.js'
import formerNames from './organizationFormerNames.json' with { type: 'json' }

// These short forms work on Topics as well as in the organization directory.
const shortNames = {
  'vancouver-island-university': ['Malaspina'],
  'innovate-bc': ['BC Innovation Council'],
  'infrastructure-bc': ['Partnerships British Columbia', 'Partnerships BC'],
  'law-translink-security-management-ltd': ['TSML']
}

// A public name can differ from a printed one. Match one whole name at a
// time, without joining unrelated words from different rows or guessing
// initials. Standalone acronyms can also be names of other organizations.
export const organizationIndex = [...profiles.values()].map(profile => {
  const entries = organizationLaws(profile.id)
  const aliases = [...profile.aliases, formerNames[profile.id], ...(shortNames[profile.id] || [])].filter(Boolean)
  const labels = [profile.title, ...aliases, ...entries.map(row => row.printed)]
  const names = [...new Set(labels.map(normalize))]
  const sections = organizationSections.filter(entry => entry.id === profile.id)
  const total = new Set([...entries, ...sections].map(item => item.law)).size
  return { ...profile, aliases, entries, names, sections, total }
}).sort((a, b) => a.title.localeCompare(b.title, 'en-CA'))

export function searchOrganizations(query, exactOnly = false) {
  const term = normalize(query)
  if (!term) return exactOnly || query.trim() ? [] : organizationIndex
  const exact = organizationIndex.filter(profile => profile.names.includes(term))
  if (exact.length || exactOnly) return exact
  const terms = term.split(' ')
  return organizationIndex.filter(profile =>
    profile.names.some(name => terms.every(word => name.split(' ').some(part => part.startsWith(word)))))
}
