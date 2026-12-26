import { formatDate } from '../site/dates.js'
import { commissioner, organizationLaws, organizationPage, organizationSections } from '../laws/organizations.js'
import { SiteLink } from '../site/navigation.jsx'

export function OrganizationLaws({ id }) {
  const rows = organizationLaws(id)
  if (!rows.length) return null
  const heads = new Set(rows.map(entry => entry.head).filter(Boolean))
  return <section className="gov-card">
    <h2 className="gov-card__heading">Named in BC laws</h2>
    {organizationSections.some(row => row.id === id) && <p className="gov-links">
      <SiteLink to={organizationPage(id)}>View all entries →</SiteLink>
    </p>}
    {heads.size > 1 && <p className="gov-muted">The role named as head depends on the law.</p>}
    {rows.some(entry => entry.also) && <p className="gov-muted">
      The <SiteLink to={commissioner}>commissioner</SiteLink> is also the chief executive officer.
    </p>}
    {rows.map(({ law, subject, to, head, date, item }) => <p key={law} className="gov-links">
      <SiteLink to={to}>{subject}</SiteLink>
      {head ? ' · ' + head : date ? ' · Effective ' + formatDate(date) : item ? ' · Item ' + item : null}
    </p>)}
  </section>
}
