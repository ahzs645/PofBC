// Shared by the collection panels. Keep the index and the document shards out
// of their initial downloads. The public body ids refer to the dated diagram.
import { formatDate } from '../site/dates.js'
import { bodyOf, whatGoverns } from './publicBodies.js'
import { storyLink } from './lawStories.js'
import connections from './connections.generated.json' with { type: 'json' }

export const { regions, portfolios } = connections
export const province = 'https://www.bclaws.gov.bc.ca/civix/document/id/'
export const originalOrder = province + 'lc/bcgaz2/v44n25_293-2001'
export const maps = 'https://pgmaps.ahmadjalil.com/'
export const roadPlates = ['1920', '1921-tab', '1922-tab']
export const fundPlates = ['parks-kermode', 'parks-purcell', 'parks-porteau']
export const lawLink = (law, section, extra) => ({ view: 'laws', law, section, ...extra })
export const payLink = lawLink('371_93', 'sch1:6')
export const parksLink = lawLink('96436', 'body:9.6')
export const healthLink = (body) => lawLink('293_2001', 'body:2', { body })
export const portfolioLink = (portfolio) => ({ view: 'laws', portfolio })
export const governmentLink = (node, year = 2026) => ({ view: 'government', node, year })

export function healthPair(id) {
  const region = regions.find(r => r.id === id || r.members.some(m => m.id === id))
  if (!region) return null
  const member = region.members.find(m => m.id === id) ??
    region.members.find(m => m.id === 'northern-interior-regional-health-board') ?? region.members[0]
  return { region, member }
}

export const connectedBodies = [
  ['sub-employment-standards-branch', 'Employment Standards Branch', '96113', 'body:40', 'Employment Standards Act, s. 40 · Overtime'],
  ['sub-park-enhancement-fund', 'Park Enhancement Fund', '96436', 'body:9.6', 'Special Accounts Appropriation and Control Act, s. 9.6'],
  ['sub-bc-parks', 'BC Parks', '96344', 'body:3', 'Park Act, s. 3 · Minister’s duties'],
  ['icbc', 'ICBC', '96318', 'body:12', 'Motor Vehicle Act, s. 12 · Number plates'],
  ['sub-passenger-transportation-board', 'Passenger Transportation Board', '04039', 'body:6', 'Passenger Transportation Act, s. 6'],
  ['ministry-of-forests-2022', 'Ministry of Forests', '137_2014', 'body:4', 'Forest districts in the Omineca region'],
  ['sub-bc-timber-sales', 'BC Timber Sales', '137_2014', 'body:10', 'BC Timber Sales business areas'],
  ['forest-practices-board', 'Forest Practices Board', '02069', 'body:136', 'Forest and Range Practices Act, s. 136'],
  ['sub-forest-appeals-commission', 'Forest Appeals Commission', '02069', 'body:140.1', 'Forest and Range Practices Act, s. 140.1'],
  ['sub-office-of-the-chief-forester', 'Office of the Chief Forester', '96157', 'body:8', 'Forest Act, s. 8 · Allowable annual cut'],
  ['agricultural-land-commission', 'Agricultural Land Commission', '02036', 'body:4', 'Agricultural Land Commission Act, s. 4'],
  ['sub-managed-forest-council', 'Managed Forest Council', '03080', 'body:4', 'Private Managed Forest Land Act, s. 4']
]

export function lawsForBody(id) {
  const links = []
  const portfolio = portfolios.find(p => p.node === id)
  if (portfolio) links.push({ label: portfolio.title + ' · Acts assigned on ' + formatDate('2026-11-20'), to: portfolioLink(portfolio.code) })
  if (healthPair(id)) links.push({ label: 'How BC formed five health regions', to: healthLink(id) })
  for (const [node, , key, section, label] of connectedBodies) {
    if (node === id) links.push({ label, to: lawLink(key, section) })
  }
  if (['science-council-of-bc', 'bc-innovation-council', 'innovate-bc'].includes(id)) {
    const first = { 'science-council-of-bc': '96415tca', 'bc-innovation-council': '96415a', 'innovate-bc': '96415' }
    links.push({ label: 'From Science Council to Innovate BC', to: id === 'innovate-bc' ? storyLink('96415') : lawLink(first[id]) })
  }
  if (id === 'chief-electoral-officer') links.push({ label: 'Find an electoral district', to: storyLink('23015') })
  if (id === 'agricultural-land-commission') links.push({ label: 'Gravel removal at Wells', to: lawLink('30_2019', 'body:26') })
  if (id === 'forest-practices-board') links.push({ label: 'Cutblock size limits at Dry Creek', to: lawLink('14_2004', 'body:64') })
  if (id === 'icbc' || id === 'sub-bc-parks') links.push({ label: 'How licence plates help parks', to: parksLink })
  const body = bodyOf(regions.some(region => region.id === id) ? 'health-authority' : id)
  if (body) links.push({ label: whatGoverns(body), to: { view: 'laws', lawFor: body.id } })
  return links
}

export function lawsForPlate(id) {
  if (roadPlates.includes(id)) return { to: lawLink('96318', 'body:150', { plate: id }), label: 'When did BC switch sides?' }
  if (fundPlates.includes(id)) return { to: { ...parksLink, plate: id }, label: 'How licence plates help parks' }
  if (id === 'prototype-dogwood') return { to: lawLink('96380', 'body:3'), label: 'The dogwood as a provincial emblem' }
  return null
}
