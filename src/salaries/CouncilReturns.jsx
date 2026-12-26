import { SiteLink } from '../site/navigation.jsx'
import { formatDate } from '../site/dates.js'
import { councilReturnLink, councilReturns } from './councilReturns.js'

// Independent of the rates table. A return may cover a year with no recorded office rate.
export const CouncilReturns = ({ slug }) => {
  const returns = councilReturns(slug)
  if (!returns) return null
  return <section className="council-returns" aria-labelledby="council-returns-title">
    <h3 id="council-returns-title" className="salaries__title">Payments to elected officials</h3>
    <p>Choose a year to see what the mayor and councillors received. Payments can differ from annual rates.</p>
    <nav aria-label="Annual council returns">
      {returns.years.map((year) => (
        <SiteLink key={year} to={councilReturnLink(slug, year)}>
          {formatDate(year)}{returns.byOffice?.includes(year) && ' · By office only'}
        </SiteLink>
      ))}
    </nav>
  </section>
}
