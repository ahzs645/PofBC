import directory from '../government/organizationLinks.json' with { type: 'json' }
import { withOrganizationLinks } from '../government/organizationLinks.js'
import { postingLinks } from './postingLinks.js'

export const CAREERS_CHECKED = directory.careersChecked

const compare = (a, b) => a.localeCompare(b, 'en-CA', { numeric: true, sensitivity: 'base' })
const fold = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const pages = new Map()
const searches = []

for (const [id, { name }] of Object.entries(directory.organizations)) {
  const { careers, careersSearch } = withOrganizationLinks({ id })
  const organization = { id, name }
  if (careersSearch) searches.push({ title: name, label: careersSearch.label, url: careersSearch.url, organizations: [organization] })
  if (!careers) continue

  const key = careers.url.replace(/\/$/, '')
  const page = pages.get(key) ?? { url: careers.url, links: postingLinks(careers), organizations: [] }
  page.organizations.push(organization)
  if (careers.kind === 'shared') page.recruiter = careers.employer
  if (careers.kind === 'direct') page.directName ??= name
  if (careers.label) organization.label = careers.label
  pages.set(key, page)
}

const prepare = (entries) => entries.map((entry) => ({
  ...entry,
  terms: fold([entry.title, entry.label, ...(entry.links ?? []).map((link) => link.label), ...entry.organizations.flatMap(({ name, id, label }) => [name, id, label])].filter(Boolean).join(' '))
})).sort((a, b) => compare(a.title, b.title))

export const CAREER_PAGES = prepare([...pages.values()].map((page) => {
  page.organizations.sort((a, b) => compare(a.name, b.name))
  const first = page.organizations[0]
  // A named program can recruit for multiple employers, as the judicial law clerk program does.
  const program = page.organizations.length > 1 ? first.label : null
  return { ...page, title: page.recruiter ?? page.directName ?? program ?? first.name }
}))
export const JOB_SEARCHES = prepare(searches)
export const matchingPages = (entries, query) => {
  const words = fold(query).split(/\s+/).filter(Boolean)
  return entries.filter(({ terms }) => words.every((word) => terms.includes(word)))
}
