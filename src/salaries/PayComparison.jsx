import { useState } from 'react'
import { useEmployerStatistics } from './EmployerInsights.jsx'
import { MIN_EMPLOYER_RECORDS } from './employerStats.js'
import { consecutive, edges, sameWindow, sharedPeriods, valueOf } from './distribution.js'
import { CPI_LATEST } from './inflation.js'
import { formatSummaryMoney as money } from './money.js'
import { Select } from '../site/ui/Select.jsx'
import { Dollars } from './Dollars.jsx'
import { SourceLink, SourceNotes } from './DisclosureEvidence.jsx'
import './comparison.css'

const measures = {
  median: 'Median', mean: 'Average', p10: '10th percentile', p25: '25th percentile',
  p75: '75th percentile', p90: '90th percentile'
}
const palette = ['var(--salaries-ink)', 'var(--ink)', 'var(--sun)']
const colour = (i) => ({ '--series': palette[i] })
const sample = ['fraser-health', 'interior-health']
const displayDate = (date) => new Date(date + 'T00:00Z').toLocaleDateString('en-CA', { month: 'short', year: 'numeric', timeZone: 'UTC' })
const bands = edges.map((edge, i) => i ? '$' + edges[i - 1] / 1000 + '–' + edge / 1000 + 'k' : 'Under $75k').concat('$250k+')
const percent = (v) => v > 0 && v < .001 ? '<0.1%' : (v * 100).toFixed(1) + '%'

const axis = (n) => '$' + +(n / 1000).toFixed(1) + 'k'

// The x-axis uses elapsed years. Neither missing years nor breaks in annual
// coverage get a connecting line. HTML labels stay legible at any chart width.
const Trend = ({ periods, years, metric, real, active, pick, names }) => {
  const start = (p) => Number(p.start.slice(0, 4))
  const first = start(periods[0])
  const span = start(periods.at(-1)) - first
  const x = (i) => span ? 100 * (start(periods[i]) - first) / span : 50
  const series = names.map((_, i) => periods.map((p) => valueOf(p.cells[i], metric, years, real)))
  const low = Math.min(...series.flat())
  const high = Math.max(...series.flat())
  const unit = Math.max(1000, 10 ** Math.floor(Math.log10(Math.max(1, (high - low) / 4))))
  const step = Math.max(unit, Math.ceil((high - low) / (4 * unit)) * unit)
  const min = Math.floor(low / step) * step - (high === low ? 2 * step : 0)
  const rows = Math.max(4, Math.ceil((high - min) / step))
  const y = (pay) => 100 - (pay - min) * 100 / (rows * step)
  return (
    <div className="pay-graph">
      {Array.from({ length: rows + 1 }, (_, at) => (
        <span className="pay-graph__rule" key={at} style={{ bottom: at * 100 / rows + '%' }}><span>{axis(min + step * at)}</span></span>
      ))}
      <div className="pay-graph__cursor" style={{ left: x(active) + '%' }} />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {series.map((values, i) => (
          <path key={i} style={colour(i)} fill="none" stroke="var(--series)" strokeWidth="2.5" vectorEffect="non-scaling-stroke"
            d={values.map((v, j) => (j && consecutive(periods[j - 1], periods[j]) ? 'L' : 'M') + x(j) + ' ' + y(v)).join(' ')} />
        ))}
      </svg>
      {periods.map((period, j) => {
        const left = j ? (x(j - 1) + x(j)) / 2 : 0
        const right = j < periods.length - 1 ? (x(j) + x(j + 1)) / 2 : 100
        const label = years[period.year]
        const title = label + ' · ' + names.map((name, i) => name + ' ' + money(series[i][j])).join(' · ')
        return <div key={period.start}>
          {series.map((values, i) => <span key={i} className="pay-graph__dot" data-active={j === active}
            style={{ ...colour(i), top: y(values[j]) + '%', left: x(j) + '%' }} />)}
          <button type="button" aria-pressed={j === active} aria-label={title} title={title}
            style={{ left: left + '%', width: right - left + '%' }} onClick={() => pick(j)} />
          {(!j || j === periods.length - 1 || (x(j) >= 23 && x(j) <= 77 && j % Math.ceil(periods.length / 4) === 0)) &&
            <span className="pay-graph__date" style={{ left: x(j) + '%' }}>{label}</span>}
        </div>
      })}
    </div>
  )
}

const Histogram = ({ cells, names, real, year }) => {
  const [band, setBand] = useState(null)
  const counts = cells.map((cell) => real ? cell.realBins : cell.bins)
  const shares = counts.map((bins, i) => bins.map((n) => n / cells[i].count))
  const max = Math.max(...shares.flat())
  return (
    <section className="pay-panel pay-hist">
      <h3>Pay distribution</h3>
      <p>{year} · Share of payments in {real ? CPI_LATEST + ' dollars' : 'CAD as paid'}. Select a band for counts.</p>
      <div className="pay-legend">{names.map((name, i) => <span key={i} style={colour(i)}><i className="pay-dot" />{name}</span>)}</div>
      {bands.map((label, at) => (
        <div key={label}>
          <button className="pay-band" type="button" aria-expanded={band === at} onClick={() => setBand(at === band ? null : at)}>
            <span>{label}</span>
            <span className="pay-band__bars">{shares.map((list, i) => (
              <span key={i} style={colour(i)}>
                <span className="visually-hidden">{names[i]} </span>
                <i style={{ width: list[at] * 100 / max + '%' }} />
                <b>{percent(list[at])}</b>
              </span>
            ))}</span>
          </button>
          {band === at && <div className="pay-band__detail">{names.map((name, i) => (
            <div key={i} style={colour(i)}><i className="pay-dot" />{name} · {counts[i][at].toLocaleString('en-CA')} of {cells[i].count.toLocaleString('en-CA')}</div>
          ))}</div>}
        </div>
      ))}
      <p>Each band includes its lower bound. Bar lengths use the largest share as the scale.</p>
    </section>
  )
}

const chooseEmployer = (entry) => ({ value: entry.slug, label: entry.names.at(-1) })
const threshold = (cell) => cell.threshold == null ? 'Threshold unspecified'
  : ({ '>': 'Over ', 'greater-than': 'Over ', '>=': 'At least ' }[cell.comparison] ?? 'Threshold ') + money(cell.threshold) + (cell.comparison === 'reported-conflict' ? ' (wording differs)' : '')

const ComparisonBody = ({ employers, years, data, sources, place, update, onOpen }) => {
  const entries = employers.map((entry) => ({
    ...chooseEmployer(entry), cells: (data[entry.slug] ?? []).filter((cell) => cell.bins && cell.count >= MIN_EMPLOYER_RECORDS)
  })).filter((entry) => entry.cells.length).sort((a, b) => a.label.localeCompare(b.label, 'en-CA'))
  const slugs = place.compare === 'none' ? [] : place.compare?.split(',') ?? sample
  const chosen = slugs.map((slug) => entries.find((entry) => entry.value === slug)).filter(Boolean)
  const periods = sharedPeriods(chosen.map((item) => item.cells))
  const names = chosen.map((item) => item.label)
  const real = place.dollars === 'real'
  const metric = place.payStat ?? 'median'
  const wanted = periods.findIndex((p) => years[p.year] === place.payYear)
  const active = wanted >= 0 ? wanted : periods.length - 1
  const period = periods[active]
  const setEmployers = (next) => {
    const keepPeriod = period && next.length && next.every((slug) => data[slug]?.some((cell) => cell.bins && sameWindow(cell, period)))
    update({ compare: next.join(',') || 'none', payYear: keepPeriod ? years[period.year] : null })
  }
  const pick = (at) => update({ payYear: years[periods[at].year] })
  const selected = chosen.map((item) => item.value)
  const selector = (item, i) => {
    const others = chosen.filter((_, at) => i !== at)
    // A replacement may start a new time series. An addition needs at least one exact overlap.
    const options = entries.filter((e) => !others.includes(e) && (!others.length ||
      sharedPeriods([e.cells, ...others.map((other) => other.cells)]).length))
    return <div key={i} className="pay-pick" style={colour(i)}>
      {item && <i className="pay-dot" />}
      <Select searchable aria-label={item ? 'Employer ' + (i + 1) : 'Add employer'} value={item?.value ?? ''}
        placeholder={options.length ? '+ Add employer' : 'No shared periods'} disabled={!options.length}
        onChange={(slug) => { const next = [...selected]; next[i] = slug; setEmployers(next) }}>
        {options.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </Select>
      {item && <button type="button" aria-label={'Remove ' + item.label}
        onClick={() => setEmployers(selected.filter((slug) => slug !== item.value))}>×</button>}
    </div>
  }
  if (!entries.length) return <p role="alert">No distribution data available. Reload to check for updated employer statistics.</p>
  const incomplete = selected.length !== slugs.length
  return <>
    <div className="pay-selection">
      <span>{!place.compare ? 'Example · Choose up to three employers' : chosen.length ? 'Only matching reporting dates' : entries.length + ' employers · Choose up to three'}</span>
      <button type="button" className="salaries__link" onClick={() => setEmployers(chosen.length ? [] : sample)}>{chosen.length ? 'Clear employers' : 'Try an example'}</button>
    </div>
    <div className="pay-picks">
      {chosen.map(selector)}
      {chosen.length < palette.length && selector(null, chosen.length)}
    </div>
    {incomplete && <p role="status">An employer in this selection has no eligible annual employee schedule. Select another employer or <button className="salaries__link" type="button" onClick={() => setEmployers(sample)}>try the health authority example</button>.</p>}
    {chosen.length > 0 && !period && <p role="status">No shared reporting dates. Remove an employer or change the selection to see a common period.</p>}
    {period && <>
      <div className="pay-controls">
        <div className="pay-period">
          <button type="button" aria-label="Previous period" disabled={!active} onClick={() => pick(active - 1)}>‹</button>
          <Select aria-label="Comparison period" value={String(active)} onChange={(v) => pick(Number(v))}>
            {periods.map((p, i) => <option key={p.start} value={String(i)}>{years[p.year]}</option>)}
          </Select>
          <button type="button" aria-label="Next period" disabled={active === periods.length - 1} onClick={() => pick(active + 1)}>›</button>
        </div>
        <span>{displayDate(period.start)} – {displayDate(period.end)}</span>
        <Dollars real={real} onChange={(dollars) => update({ dollars })} />
      </div>
      {place.payYear && wanted < 0 && <p role="status">No eligible data for {place.payYear}. Showing the latest available period.</p>}
      <div className="pay-summary" aria-live="polite">
        {period.cells.map((cell, i) => (
          <button type="button" key={selected[i]} style={colour(i)} onClick={() => onOpen(selected[i], years[cell.year])}>
            <span><i className="pay-dot" />{names[i]} <span aria-hidden="true">→</span></span>
            <strong>{money(valueOf(cell, metric, years, real))}</strong>
            <small>{measures[metric]} · {cell.count.toLocaleString('en-CA')} records</small>
          </button>
        ))}
      </div>
      <p className="pay-note">Disclosed employee payments only. {new Set(period.cells.map(threshold)).size > 1 ? 'Disclosure rules differ across these reports.' : threshold(period.cells[0]) + ' as paid.'} {real && 'Adjusted using the B.C. consumer price index.'}</p>
      <div className="pay-layout">
        <div className="pay-main">
          <section className="pay-panel">
            <div className="pay-heading"><h3>Pay over time</h3>
              <Select aria-label="Trend measure" value={metric} onChange={(payStat) => update({ payStat })}>
                {Object.entries(measures).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
              </Select>
            </div>
            {periods.length > 1 ? <>
              <p>Select a year to see its distribution. {real ? CPI_LATEST + ' CAD' : 'CAD as paid'}.</p>
              <Trend {...{ periods, years, metric, real, active, pick, names }} />
            </> : <p>Only one eligible period. A trend needs at least two periods.</p>}
          </section>
          <section className="pay-panel pay-table">
            <h3>Percentiles &amp; average</h3>
            <p>{years[period.year]} · The 25th and 75th percentiles mark the middle half of payments.</p>
            <table aria-label={'Pay percentiles and average for ' + years[period.year] + (real ? ' in ' + CPI_LATEST + ' dollars' : ' as paid')}>
              <thead><tr><th>Pay</th>{names.map((name, i) => <th key={i} style={colour(i)}><i className="pay-dot" />{name}</th>)}</tr></thead>
              <tbody>{['p10', 'p25', 'median', 'p75', 'p90', 'mean'].map((stat) =>
                <tr key={stat} data-chosen={stat === metric}>
                  <th scope="row">{stat.startsWith('p') ? stat.slice(1) + 'th' : measures[stat]}</th>
                  {period.cells.map((cell, i) => <td key={i}>{money(valueOf(cell, stat, years, real))}</td>)}
                </tr>)}</tbody>
            </table>
          </section>
        </div>
        <Histogram year={years[period.year]} cells={period.cells} names={names} real={real} />
      </div>
      <details className="pay-panel pay-notes">
        <summary>Sources, thresholds and calculation methods</summary>
        <p>Official annual employee schedules with at least {MIN_EMPLOYER_RECORDS} CAD payments. Only matching start and end dates appear together. Disclosure thresholds and who gets listed can change. These payments can include overtime and represent only the disclosed portion of the workforce.</p>
        {period.cells.map((cell, i) => <div key={i} style={colour(i)}>
          <i className="pay-dot" /><strong>{names[i]}</strong> · {threshold(cell)} as paid
          {cell.sourceIds.map((id, at) => <span key={id}> · <SourceLink sources={sources} sourceId={id} label={'Report' + (cell.sourceIds.length > 1 ? ' ' + (at + 1) : '')} /></span>)}
          <SourceNotes sourceIds={cell.sourceIds} sources={sources} />
        </div>)}
        <p>Percentiles use linear interpolation. Constant dollars use the <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000501" target="_blank" rel="noreferrer">B.C. all-items CPI</a>. April–March years use 75/25 weights and July–June years use equal weights. Months beyond {CPI_LATEST} use that year’s index.</p>
      </details>
    </>}
  </>
}

export const PayComparison = ({ index, place, update, onOpen, onBack }) => {
  const { data, failed, retry } = useEmployerStatistics(index.years)
  return <section className="salaries salary-explorer pay-compare" aria-labelledby="pay-title">
    <div className="pay-intro">
      <button type="button" className="salaries__link" onClick={onBack}>← Back to salaries</button>
      <h2 className="salaries__heading" id="pay-title">Compare employer pay</h2>
    </div>
    {failed ? <p role="alert">Unable to load pay data. <button type="button" onClick={retry}>Retry</button></p>
      : !data ? <p role="status">Loading distributions…</p>
        : <ComparisonBody {...index} data={data} place={place} update={update} onOpen={onOpen} />}
  </section>
}
