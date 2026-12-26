import listed from './listedEmployers.json' with { type: 'json' }
import { lawLink } from './links.js'
import { organizationByEmployer } from './organizations.js'

// Only the organizations in these particular lists have been matched to
// records here. A name in a schedule says nothing about a specific employee.
const pay = employer => employer ? { view: 'salaries', employer } : null
const at = (key, site, id) => lawLink(key, site, { lawTab: 'sections', lawListing: id })
const groups = [
  {
    law: '96140', site: 'sch2:', label: 'Pay records by organization',
    references: listed.financial.map(([name, block, slug]) => ({
      name, block, salary: pay(slug), to: at('96140', 'sch2:', slug),
      label: 'Financial Information Act · Schedule 2'
    }))
  },
  {
    law: '96382', site: 'sch1:', label: 'School districts in this schedule',
    references: listed.labour.map(([name, row, slug, profile]) => ({
      name, row, cell: 1, block: 2, salary: pay(slug), to: at('96382', 'sch1:', profile || slug),
      district: profile && { view: 'school-districts', district: profile },
      label: 'Public Education Labour Relations Act · Schedule 1'
    }))
  }
]

export const employerGroup = (law, site) =>
  groups.find(group => group.law === law && (!site || group.site === site))

export const employerLocation = (law, site, listing) =>
  listing && employerGroup(law, site)?.references.find(item => item.to.lawListing === listing)

const references = groups.flatMap(group => group.references)
export const schoolLaw = id => references.find(entry => entry.district?.district === id)
export const districtPay = number => pay(listed.schools[number])

export function employerLaws(slug) {
  const links = references.filter(entry => entry.salary?.employer === slug)
  const profile = organizationByEmployer(slug)
  if (profile) links.push({ label: 'Where this employer appears in BC laws', to: profile })
  const district = Object.keys(listed.schools).find(number => listed.schools[number] === slug)
  if (district) {
    links.push(district === '93'
      ? { label: 'Francophone school district · Section 3', to: lawLink('213_99', 'body:3', { lawTab: 'sections' }) }
      : { label: 'Francophone trustee elections · SD ' + district, to: lawLink('213_99', 'body:5', { lawDistrict: district }) })
  }
  return links
}
