// What a body the Province funds discloses of its pay, where it publishes no named list (payTotals.js):
// the total its statements give for everyone paid $75,000 or more, or, failing that, its charity
// return's ranges or its one line for all salaries, and in every case why there is no list.

import { Fragment } from 'react'
import { PAY_LAW, PAY_RULES, payTotalsOf } from './payTotals.js'
import { formatMoney } from '../salaries/money.js'

const money = (value) => formatMoney(value, null)
const compact = (value) => (value >= 1e6 ? `$${(value / 1e6).toFixed(2)}M` : `$${Math.round(value).toLocaleString('en-CA')}`)
const thousands = (value) => `$${Math.round(value / 1000)}k`
const yearEnded = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-CA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const peopleOf = (year) => year.people ?? (year.employees != null ? year.employees + (year.contractors ?? 0) : null)
/** A T3010 range key ('120000-159999', '350000-') as the form prints it. */
const range = (key) => {
  const [from, to] = key.split('-').map(Number)
  return to ? `${thousands(from)}–${thousands(to + 1)}` : `${thousands(from)} or more`
}

const Cited = ({ row }) => <><a href={row.source.url} target="_blank" rel="noreferrer">{row.source.title}</a>{row.locator && <span className="gov-muted">, {row.locator}</span>}</>

export const PayTotals = ({ id }) => {
  const record = payTotalsOf(id)
  if (!record) return null
  const years = [...(record.years ?? [])].sort((a, b) => b.end.localeCompare(a.end))
  const [latest] = years
  const people = latest && peopleOf(latest)
  const law = record.rule.startsWith('societ') ? [PAY_LAW.act, PAY_LAW.regulation, PAY_LAW.fia] : [PAY_LAW.fia]
  return (
    <section className="gov-card gov-pay-totals" aria-labelledby={`pay-totals-${id}`}>
      <h2 className="gov-card__heading" id={`pay-totals-${id}`}>Pay disclosure</h2>
      <p className="gov-muted">{PAY_RULES[record.rule]}</p>

      {latest && <>
        <p className="gov-pay-totals__year">Year ended {yearEnded(latest.end)} · each paid {money(latest.threshold)} or more</p>
        <dl className="gov-tiles">
          <div><dt>People</dt><dd>{people ?? '—'}</dd></div>
          <div><dt>Total paid</dt><dd>{compact(latest.total)}</dd></div>
          <div><dt>Average</dt><dd>{people ? compact(latest.total / people) : '—'}</dd></div>
        </dl>
        <table className="gov-pay-totals__table">
          <caption className="gov-muted">Paid $75,000 or more, as each year’s audited statements print it. A dash: the note gives a total without a count.</caption>
          <thead><tr><th scope="col">Year ended</th><th scope="col">People</th><th scope="col">Total</th><th scope="col">Source</th></tr></thead>
          <tbody>
            {years.map((year) => <tr key={year.end}>
              <th scope="row">{yearEnded(year.end)}</th>
              <td>{peopleOf(year) ?? '—'}{year.employees != null && year.contractors != null && <span className="gov-muted gov-pay-totals__split">{year.employees} staff, {year.contractors} {year.contractors === 1 ? 'contractor' : 'contractors'}</span>}</td>
              <td>{money(year.total)}</td>
              <td><Cited row={year} /></td>
            </tr>)}
          </tbody>
        </table>
      </>}

      {record.staffCosts?.length > 0 && <table className="gov-pay-totals__table">
        <caption className="gov-muted">All salaries and benefits, as the audited statements print them: the finest figure they give.</caption>
        <thead><tr><th scope="col">Year ended</th><th scope="col">Salaries and benefits</th><th scope="col">Source</th></tr></thead>
        <tbody>
          {record.staffCosts.map((row) => <tr key={row.end}>
            <th scope="row">{yearEnded(row.end)}</th>
            <td>{money(row.amount)}</td>
            <td><Cited row={row} /></td>
          </tr>)}
        </tbody>
      </table>}

      {record.charity?.length > 0 && <>
        <h3 className="gov-pay-totals__subhead">From its charity return</h3>
        <p className="gov-muted">A registered charity reports to the Canada Revenue Agency how many full-time positions it had, what it paid them in all, and in ranges what its ten best-paid positions were paid. These are not the Societies Act figures.</p>
        <table className="gov-pay-totals__table">
          <thead><tr><th scope="col">Year ended</th><th scope="col">Full-time</th><th scope="col">Total compensation</th><th scope="col">Ten best-paid</th></tr></thead>
          <tbody>
            {record.charity.map((row) => <tr key={row.end}>
              <th scope="row">{yearEnded(row.end)}</th>
              <td>{row.fullTime}</td>
              <td>{money(row.total)}</td>
              <td>{Object.entries(row.top).map(([key, count], at) => <Fragment key={key}>{at > 0 && ', '}{count} at {range(key)}</Fragment>)}</td>
            </tr>)}
          </tbody>
        </table>
        <p className="gov-muted gov-pay-totals__sources">{[...new Map(record.charity.map((row) => [row.source.url, row.source])).values()].map((item, at) => <Fragment key={item.url}>{at > 0 && ' · '}<a href={item.url} target="_blank" rel="noreferrer">{item.title}</a></Fragment>)}</p>
      </>}

      {record.directors && <p className="gov-muted">{record.directors}</p>}
      <p className="gov-muted gov-pay-totals__sources">{law.map((item, at) => <Fragment key={item.url}>{at > 0 && ' · '}<a href={item.url} target="_blank" rel="noreferrer">{item.title}</a></Fragment>)}</p>
    </section>
  )
}
