import { count, Paged, RoleIcon } from './common.jsx'
import { formatMoney } from './money.js'
import { matchesCouncilPlace } from './councilSearch.js'

export const CouncilError = ({ retry }) => <p role="alert" className="salaries__hint">
  Council pay could not be loaded. <button type="button" className="salaries__link" onClick={retry}>Retry council pay</button>
</p>

const MunicipalityCard = ({ place, onOpen, payment }) => {
  const latest = place.offices.map(({ role, amount, disagree }) =>
    role + ' ' + formatMoney(amount, 'Not reported') + (disagree ? '*' : '')).join(' · ')
  return <button type="button" className="salaries__card" onClick={() => onOpen(place)}>
    <span className="salaries__lead"><RoleIcon /></span>
    <span className="salaries__text">
      <span className="salaries__name">{place.name}</span>
      {latest && <span className="salaries__line">{latest}</span>}
      {payment && <span className="salaries__line">{payment.name} · {payment.role} · {formatMoney(payment.remuneration, 'Not reported', payment.currency)}</span>}
      {place.payments > 0 && <span className="salaries__line">{count(place.payments, 'named payment', 'named payments')}</span>}
    </span>
    <span className="salaries__aside">{payment?.year ?? place.offices[0]?.year ?? place.last}</span>
  </button>
}

export const CouncilResults = ({ results, query, onOpen, all = false, onShowAll }) => {
  const { places, payments } = results
  const shown = all ? places : places.slice(0, 3)
  const conflict = places.some((place) => place.offices.some((office) => office.disagree))
  return <section aria-labelledby="salaries-council-results">
    <div className="salaries__head">
      <h2 className="salaries__title" id="salaries-council-results">Council pay</h2>
      <span className="salaries__meta">{count(places.length, 'municipality', 'municipalities')}</span>
    </div>
    <Paged list={shown} size={24} reset={query}>
      {(page) => <div className="salaries__grid">{page.map((place) => {
        const payment = !place.offices.length && payments.filter((row) => row.municipality === place.name).sort((a, b) => b.year - a.year)[0]
        return <MunicipalityCard key={place.name} place={place} payment={payment}
          onOpen={() => onOpen(place.name, matchesCouncilPlace(query, place) ? '' : query)} />
      })}</div>}
    </Paged>
    {conflict && <p className="salaries__meta">* Sources differ. The higher figure is shown.</p>}
    {shown.length < places.length && <button type="button" className="salaries__link council-all" onClick={onShowAll}>See all {places.length} municipalities →</button>}
  </section>
}
