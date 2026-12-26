import records from './authorityConnections.json' with { type: 'json' }
import names from './authorityNames.json' with { type: 'json' }
import institutions from './institutionProfiles.json' with { type: 'json' }
import additional from './institutionConnections.json' with { type: 'json' }
import scheduled from './scheduledNames.json' with { type: 'json' }
import listings from './listedEmployers.json' with { type: 'json' }
import employers from './organizationEmployers.json' with { type: 'json' }
import sections from './organizationSections.json' with { type: 'json' }
import { governmentLink, lawLink } from './links.js'

// The listed head, effective date and item number belong to that particular
// schedule. An organization can have a different head under another Act.
export const subjects = {
  '96165': 'Access to information and privacy',
  '109_2016': 'Records management',
  '58_2022': 'Public interest disclosures',
  '105_2022': 'Accessibility',
  '235_2019': 'Lobbying rules',
  '96140': 'Financial reporting'
}

export const organizations = [...records, ...additional, ...scheduled].map(([id, printed, law, site, block, head, row, item, date, cell]) =>
  ({ id, printed, law, site, block, head, row, item, date, cell, subject: subjects[law] }))

export const profiles = new Map(Object.entries(names).map(([id, profile]) =>
  [id, { id, ...profile, to: governmentLink(id) }]))
for (const [id, title, alias, employer, to] of institutions) {
  profiles.set(id, { id, title, aliases: alias ? [alias] : [], employer, to })
}
// The name as printed is useful even when no current directory or employer
// match is known. Only the exact same name shares a page across schedules.
for (const [id, title] of scheduled) {
  if (!id.startsWith('law-') || profiles.has(id)) continue
  const aliases = []
  const short = title.match(/^(.+?) (?:\(|under the |appointed under the )/)
  // Two boards share the label before the parenthesis. Keep their fields.
  if (short && short[1] !== 'Board of Examiners') aliases.push(short[1])
  const trade = title.match(/\(doing business as (.+)\)$/)
  if (trade) aliases.push(trade[1])
  profiles.set(id, { id, title, aliases, listed: true })
}

export const organizationPage = id => ({
  view: 'laws', lawScope: 'laws', lawKind: 'Organizations', lawQuery: profiles.get(id)?.title
})
export const organizationTarget = id => profiles.get(id)?.to || organizationPage(id)
export const galleryOrganization = id => profiles.get(id)?.to?.view === 'gallery' && organizationPage(id)

// Both directions use the same match. For a financial schedule link the
// printed name and the exact position must agree, even for a former name.
const byEmployer = new Map()
for (const [name, position, slug] of listings.financial) {
  const record = organizations.find(item => item.law === '96140' && item.site === 'sch2:' &&
    item.block === position && item.printed === name)
  if (record) profiles.get(record.id).employer = slug
}
for (const profile of profiles.values()) {
  if (employers[profile.id]) profile.employer = employers[profile.id]
  if (profile.employer) byEmployer.set(profile.employer, profile.id)
}

export function organizationByEmployer(slug) {
  const id = byEmployer.get(slug)
  return id ? organizationPage(id) : null
}

export const commissioner = lawLink('08036', 'body:6.1', { lawTab: 'sections' })

export const organizationSections = sections.map(([id, law, site, block, row, cell, text]) => ({
  id, law, site, text, position: { block, row, cell },
  to: lawLink(law, site, { lawTab: 'sections', lawAgency: id })
}))

// Only use verified positions in the requested passage. A schedule link
// elsewhere in the same law should still land on its printed name.
export function organizationPosition(key, site, selection) {
  if (!selection?.startsWith('agency:')) return null
  const id = selection.slice('agency:'.length)
  return organizationSections.find(row => row.id === id && row.law === key && row.site === site)?.position || null
}

export function organizationLaws(id) {
  const entries = new Map()
  for (const entry of organizations) {
    if (entry.id !== id) continue
    const key = entry.law + '/' + entry.site
    const to = lawLink(entry.law, entry.site, { lawTab: 'sections', lawAgency: entry.id })
    if (entries.has(key) && entry.law === '58_2022' && id === 'bc-energy-regulator') {
      entries.set(key, { ...entry, to, also: entries.get(key).head })
    } else entries.set(key, { ...entry, to })
  }
  return [...entries.values()]
}
