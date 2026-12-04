// What a body paid the people it paid most, where it discloses that only as a total (payTotals.js).
// A society's statements give one figure for everyone over the threshold; there are no names to list,
// so this card stands where a Salaries panel would and says why there is no list.

import { payTotalsOf, PAY_RULES } from './payTotals.js'
import { formatMoney } from '../salaries/money.js'

const money = (value) => formatMoney(value, null)
const compact = (value) => (value >= 1e6 ? `$${(value / 1e6).toFixed(2)}M` : money(value))
const yearEnded = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-CA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const peopleOf = (year) => year.people ?? ((year.employees ?? 0) + (year.contractors ?? 0) || null)

export const PayTotals = ({ id }) => {
  const record = payTotalsOf(id)
  if (!record) return null
  const years = [...record.years].sort((a, b) => b.end.localeCompare(a.end))
  const [latest] = years
  const people = latest && peopleOf(latest)
  return (
    <section className="gov-card gov-pay-totals" aria-labelledby={`pay-totals-${id}`}>
      <h2 className="gov-card__heading" id={`pay-totals-${id}`}>Pay disclosure</h2>
      <p className="gov-muted">{record.note ?? PAY_RULES[record.rule]}</p>
      {latest && <>
        <p className="gov-pay-totals__year">Year ended {yearEnded(latest.end)} · paid {money(latest.threshold)} or more</p>
        <dl className="gov-tiles">
          <div><dt>People</dt><dd>{people ?? '—'}</dd></div>
          <div><dt>Total paid</dt><dd>{compact(latest.total)}</dd></div>
          <div><dt>Average</dt><dd>{people ? compact(latest.total / people) : '—'}</dd></div>
        </dl>
      </>}
      {years.length > 0 && <table className="gov-pay-totals__table">
        <caption className="gov-muted">As printed in each year’s audited financial statements</caption>
        <thead><tr><th scope="col">Year ended</th><th scope="col">People</th><th scope="col">Total</th><th scope="col">Source</th></tr></thead>
        <tbody>
          {years.map((year) => <tr key={year.end}>
            <th scope="row">{yearEnded(year.end)}</th>
            <td>{peopleOf(year) ?? '—'}{year.employees != null && year.contractors != null && <span className="gov-muted"> ({year.employees} staff, {year.contractors} contractors)</span>}</td>
            <td>{money(year.total)}</td>
            <td><a href={year.source.url} target="_blank" rel="noreferrer">{year.source.title}</a>{year.locator && <span className="gov-muted">, {year.locator}</span>}</td>
          </tr>)}
        </tbody>
      </table>}
      {record.directors && <p className="gov-muted">{record.directors}</p>}
      {record.named && <p className="gov-muted">It also publishes a list by name: <a href={record.named.url} target="_blank" rel="noreferrer">{record.named.title}</a>.</p>}
    </section>
  )
}
