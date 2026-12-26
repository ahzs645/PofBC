import { SiteLink } from '../site/navigation.jsx'
import { employerGroup } from './listedEmployers.js'
import { siteName } from './laws.js'
import { Supplement } from './Publisher.jsx'

export function EmployerLinks({ law, site }) {
  const group = employerGroup(law.key, site)
  if (!group) return null
  const section = siteName(group.site, law)
  return <Supplement label={group.label + ' (' + group.references.length + ')'}>
    <ul className="law-list">{group.references.map(({ name, salary, district, to }) =>
      <li key={to.lawListing}>
        <strong>{name}</strong>
        <div className="law-row">
          {salary && <SiteLink to={salary}>Pay records</SiteLink>}
          {district && <SiteLink to={district}>{salary ? 'School district' : 'Former district'}</SiteLink>}
          <SiteLink to={to}>Find in {section}</SiteLink>
        </div>
      </li>
    )}</ul>
  </Supplement>
}
