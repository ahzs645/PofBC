import { Segmented } from '../site/Segmented.jsx'
import { count } from './common.jsx'
import { formatSummaryMoney } from './money.js'
import { MIN_EMPLOYER_RECORDS } from './employerStats.js'
import { rangeLabel } from './parts.jsx'

const measures = [
  { value: 'records', label: 'Records' },
  { value: 'employers', label: 'Employers' },
  { value: 'median', label: 'Median pay' }
]

export const SectorChart = ({ sectors, years, range, onSector, onOpen, measure, onMeasure, ready, failed }) => {
  const ordered = [...sectors].sort((a, b) => (b[measure] ?? -Infinity) - (a[measure] ?? -Infinity) || a.name.localeCompare(b.name))
  const max = Math.max(1, ordered[0]?.[measure] ?? 0)
  const unit = measures.find((option) => option.value === measure).label
  const pay = measure === 'median'
  return (
    <section className="sector-chart" aria-labelledby="salaries-sectors-heading">
      <div className="sector-chart__head">
        <h3 id="salaries-sectors-heading" className="salaries__title">Employers by sector</h3>
        <Segmented ariaLabel="Compare sectors by" options={measures} value={measure} onChange={onMeasure} />
      </div>
      {(pay || range) && <p className="sector-chart__caption" aria-live="polite">
        {pay && <>Median of employer medians (CAD). Each employer needs {MIN_EMPLOYER_RECORDS}+ records in its latest employee report.</>}
        {range && <> {rangeLabel(years, range)}</>}
      </p>}
      <ul>
        {ordered.map((row) => {
          const value = row[measure]
          const label = pay ? (value == null ? (!ready && !failed ? 'Loading…' : 'N/A') : formatSummaryMoney(value)) : value.toLocaleString('en-CA')
          return (
            <li key={row.name}>
              <button type="button" onClick={() => onSector(row.name)}>
                <span className="sector-chart__name">{row.name}</span>
                <span className="sector-chart__sub">
                  {pay && !ready ? (failed ? 'Unavailable' : '') : pay ? `${row.measured} of ${row.employers} eligible`
                    : measure === 'records' ? count(row.employers, 'employer', 'employers') : count(row.records, 'record', 'records')}
                </span>
                <span className="sector-chart__track" aria-hidden="true">
                  <span style={{ width: Math.max(0, value ?? 0) / max * 100 + '%' }} />
                </span>
                <span className="sector-chart__number">{label}
                  <span className="visually-hidden"> {unit}</span>
                </span>
                <span className="sector-chart__arrow" aria-hidden="true">→</span>
              </button>
            </li>
          )
        })}
      </ul>
      <details className="sector-directory">
        <summary>Largest employers by sector</summary>
        <p>Up to three per sector, by record count in each employer’s latest disclosure in the selected period.</p>
        {ordered.map(({ name, largest }) => (
          <div key={name}>
            <h4>{name}</h4>
            {largest.map(({ entry, name: employer, stats }) => (
              <button type="button" className="salaries__link" key={entry.slug} onClick={() => onOpen(entry.slug, stats ? years[stats.year] : undefined)}>{employer}</button>
            ))}
          </div>
        ))}
      </details>
    </section>
  )
}
