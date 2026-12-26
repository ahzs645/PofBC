import { formatDate } from '../site/dates.js'
import { SiteLink } from '../site/navigation.jsx'
import { byKey, siteName } from './laws.js'
import { commissioner, organizationPage } from './organizations.js'
import { lawLink } from './links.js'
import { Supplement } from './Publisher.jsx'
import board from './councilBoard.json' with { type: 'json' }

const zeroPay = lawLink('371_93', 'sch1:6', { payKind: 'board', payCents: -7500000 })
const dollars = value => '$' + value.toLocaleString('en-CA')

function CouncilBoard() {
  const [, pay, expenses] = board[0]
  return <div className="law-board">
    <p className="law-note">In the year ending {formatDate('2026-03')}, the eight board members received {dollars(pay)} in pay and {dollars(expenses)} in expenses.{' '}
      <SiteLink to={zeroPay}>Why was a director with no pay listed?</SiteLink>
    </p>
    <Supplement label="Board pay by year">
      <p className="law-note">Each year ends in March. A dash means the board’s expenses were not shown separately. The $8,700 total is calculated from eight fees.</p>
      <table aria-label="First Peoples’ Cultural Council board pay and expenses">
        <thead><tr><th scope="col">Year</th><th scope="col">Pay</th><th scope="col">Expenses</th></tr></thead>
        <tbody>{board.map(([year, remuneration, costs]) =>
          <tr key={year}>
            <th scope="row">{formatDate(year)}</th>
            <td>{dollars(remuneration)}</td>
            <td>{costs == null ? '—' : dollars(costs)}</td>
          </tr>)}</tbody>
      </table>
    </Supplement>
  </div>
}

function detail({ head, date, item }) {
  if (head) return 'Head · ' + head
  if (date) return 'Effective ' + formatDate(date)
  if (item) return 'Item ' + item
  return 'Find in schedule'
}

export function OrganizationResult({ profile }) {
  const { title, employer, to, entries, sections } = profile
  const heads = new Set(entries.map(row => row.head).filter(Boolean))
  return <section className="law-shelf law-named">
    <div className="law-shelf__head">
      <h2>{title}</h2>
      <div className="law-row">
        {to && <SiteLink to={to}>{to.view === 'gallery' ? 'View logos' : 'View organization'} →</SiteLink>}
        {employer && <SiteLink to={{ view: 'salaries', employer }}>
          {employer === 'bc-family-maintenance-agency' ? 'Board pay' : 'Pay records'} →
        </SiteLink>}
        <SiteLink to={organizationPage()}>All organizations →</SiteLink>
      </div>
    </div>
    {profile.id === 'first-peoples-cultural-council' && <CouncilBoard />}
    {profile.id === 'metro-vancouver-transit-police' && <p className="law-note">
      <SiteLink to={organizationPage('law-translink-security-management-ltd')}>TransLink Security Management Ltd.</SiteLink> employs the members of this police service.
    </p>}
    {profile.id === 'law-translink-security-management-ltd' && <p className="law-note">
      This company employs the members of <SiteLink to={organizationPage('metro-vancouver-transit-police')}>Metro Vancouver Transit Police</SiteLink>.
    </p>}
    {sections.map(({ text, law, site, position, to }) => {
      const document = byKey.get(law)
      const label = law === '220_2008' ? 'Table · Item ' + position.row : siteName(site, document)
      return <p className="law-note" key={law + site}>
        {text} <SiteLink to={to}>{document.title} · {label}</SiteLink>
      </p>
    })}
    {heads.size > 1 && <p className="law-note">The laws use different titles for the head of this organization.</p>}
    {entries.some(entry => entry.also) && <p className="law-note">
      The <SiteLink to={commissioner}>commissioner</SiteLink> is also the chief executive officer. The disclosure rules list both titles.
    </p>}
    <ul className="law-list law-results">{entries.map(entry => {
      const law = byKey.get(entry.law)
      return <li key={entry.law}>
        <SiteLink to={entry.to}>
          <div>
            <strong>{entry.subject}</strong>
            <p>{law.title} · {siteName(entry.site, law)}</p>
            {entry.printed !== title && !profile.aliases.includes(entry.printed) && <p>Listed as {entry.printed}</p>}
          </div>
          <span>{detail(entry)}</span>
        </SiteLink>
      </li>
    })}</ul>
  </section>
}

export function OrganizationList({ page }) {
  if (!page.total) return <section className="law-shelf law-empty">
    <h2>No matching organization</h2>
    <p>Try a shorter name or initials such as ICBC.</p>
  </section>
  if (page.total === 1) return <OrganizationResult profile={page.shown[0]} />
  return <section className="law-shelf">
    <h2>Organizations named in BC laws</h2>
    <p className="law-note">Search by a current or former name. Choose an organization to see the laws that mention it and any position listed as head.</p>
    <ul className="law-list law-results" ref={page.list}>
      {page.shown.map(({ id, title, total }) =>
        <li key={id}>
          <SiteLink to={organizationPage(id)}>
            <strong>{title}</strong>
            <span>{total} {total === 1 ? 'law' : 'laws'} →</span>
          </SiteLink>
        </li>)}
    </ul>
  </section>
}
