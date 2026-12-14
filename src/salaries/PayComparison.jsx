import { useEffect, useMemo, useState } from 'react'
import { Segmented } from '../site/Segmented.jsx'
import { Checkbox } from '../site/ui/Checkbox.jsx'
import { EmployerPicker } from './EmployerPicker.jsx'
import { loadJson } from './common.jsx'
import { combinePeriods } from './combinedPay.js'
import { useEmployerStatistics } from './useEmployerStatistics.js'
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
    <section className="pay-hist" aria-label="Pay distribution">
      <p>{year} · Share of payments in {real ? CPI_LATEST + ' dollars' : 'CAD as paid'}. Select a band for counts.</p>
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

const threshold = (cell) => cell.threshold == null ? 'Threshold unspecified'
  : ({ '>': 'Over ', 'greater-than': 'Over ', '>=': 'At least ' }[cell.comparison] ?? 'Threshold ') + money(cell.threshold) + (cell.comparison === 'reported-conflict' ? ' (wording differs)' : '')

const views = [
  { value: 'trend', label: 'Trend' },
  { value: 'distribution', label: 'Distribution' },
  { value: 'percentiles', label: 'Percentiles' }
]

// The ordinary comparison is small. Fetch original amounts only when the user
// explicitly asks for the combined distribution, once per employer selection.
const useCombined = (enabled, periods, chosen, years, sources) => {
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (!enabled || !periods.length) return
    let live = true
    const slugs = chosen.map((entry) => entry.slug)
    Promise.all(slugs.map((slug) => loadJson('salaries/employers/' + slug + '.json.gzip', { reload: attempt > 0 })))
      .then((files) => {
        if (live) setResult({ periods, data: combinePeriods(periods, slugs, files, years, sources) })
      }).catch(() => { if (live) setResult({ periods, failed: true }) })
    return () => { live = false }
  }, [enabled, periods, chosen, years, sources, attempt])
  return {
    data: result?.periods === periods ? result.data : null,
    failed: result?.periods === periods && result.failed,
    retry: () => { setResult(null); setAttempt((n) => n + 1) }
  }
}

const ComparisonBody = ({ employers, years, data, sources, place, update, onOpen }) => {
  const [editing, setEditing] = useState(false)
  const entries = useMemo(() => employers.map((entry) => ({
    ...entry, label: entry.names.at(-1),
    cells: (data[entry.slug] ?? []).filter((cell) => cell.bins && cell.count >= MIN_EMPLOYER_RECORDS)
  })).filter((entry) => entry.cells.length).sort((a, b) => a.label.localeCompare(b.label, 'en-CA')), [data, employers])
  const slugs = useMemo(() => place.compare === 'none' ? [] : place.compare?.split(',') ?? sample, [place.compare])
  const chosen = useMemo(() => slugs.map((slug) => entries.find((entry) => entry.slug === slug)).filter(Boolean), [entries, slugs])
  const shared = useMemo(() => sharedPeriods(chosen.map((item) => item.cells)), [chosen])
  const together = chosen.length > 1 && place.payTogether === 'yes'
  const combined = useCombined(together, shared, chosen, years, sources)
  const periods = together ? combined.data : shared
  const names = together ? ['Combined'] : chosen.map((item) => item.label)
  const real = place.dollars === 'real'
  const metric = place.payStat ?? 'median'
  const wanted = shared.findIndex((p) => years[p.year] === place.payYear)
  const active = wanted >= 0 ? wanted : shared.length - 1
  const individual = shared[active]
  const period = periods?.[active]
  const availableViews = shared.length > 1 ? views : views.filter(({ value }) => value !== 'trend')
  const view = place.payView ?? availableViews[0].value
  const setEmployers = (next) => {
    const keepPeriod = individual && next.every((slug) => data[slug].some((cell) => cell.bins && sameWindow(cell, individual)))
    update({ compare: next.join(','), payYear: keepPeriod ? years[individual.year] : null, payTogether: next.length > 1 ? place.payTogether : null })
    setEditing(false)
  }
  const pick = (at) => update({ payYear: years[shared[at].year] })
  if (!entries.length) return <p role="alert">No distribution data available. Reload to check for updated employer statistics.</p>
  return <div className="pay-panel">
    <div className="pay-row pay-selection">
      <div>
        <h2 id="pay-title" className="salaries__heading">Compare pay</h2>
        <p>{!place.compare ? 'Example · ' : ''}{together || !individual ? chosen.map((entry) => entry.label).join(' · ') || 'Select up to three employers' : shared.length + (shared.length === 1 ? ' matching period' : ' matching periods')}</p>
      </div>
      <button type="button" className="button" onClick={() => setEditing(true)}>
        {chosen.length ? 'Edit employers' : 'Choose employers'}
      </button>
    </div>
    {editing && <EmployerPicker entries={entries} selected={chosen.map((entry) => entry.slug)}
      limit={palette.length} onApply={setEmployers} onCancel={() => setEditing(false)} />}
    {chosen.length !== slugs.length && <p role="status">An employer has no eligible annual employee schedule. Choose another employer to compare.</p>}
    {chosen.length > 0 && !individual && <p role="status">No shared reporting dates. Change your selection to see a common period.</p>}
    {individual && <>
      <div className="pay-controls">
        <div className="pay-period">
          <button type="button" aria-label="Previous period" disabled={!active} onClick={() => pick(active - 1)}>‹</button>
          <Select aria-label="Comparison period" value={String(active)} onChange={(v) => pick(Number(v))}>
            {shared.map((p, i) => <option key={p.start} value={String(i)}>{years[p.year]}</option>)}
          </Select>
          <button type="button" aria-label="Next period" disabled={active === shared.length - 1} onClick={() => pick(active + 1)}>›</button>
        </div>
        <span>{displayDate(individual.start)} – {displayDate(individual.end)}</span>
        <Dollars real={real} onChange={(dollars) => update({ dollars })} />
        {chosen.length > 1 && <label className="pay-combine"><Checkbox checked={together} onChange={(value) => update({ payTogether: value ? 'yes' : null })} />Combine payments</label>}
      </div>
      {place.payYear && wanted < 0 && <p role="status">No eligible data for {place.payYear}. Showing the latest available period.</p>}
      {together && !period && (combined.failed
        ? <p role="alert">The payments could not be reconciled with the summaries. <button type="button" className="salaries__link" onClick={combined.retry}>Retry</button></p>
        : <p role="status">Combining disclosed payments…</p>)}
      {period && <>
        <div className="pay-row pay-heading">
          <Segmented ariaLabel="Comparison view" value={view} options={availableViews} onChange={(payView) => update({ payView })} />
          <Select aria-label="Pay measure" value={metric} onChange={(payStat) => update({ payStat })}>
            {Object.entries(measures).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </Select>
        </div>
        <div className="pay-summary" aria-live="polite">
          {period.cells.map((cell, i) => (
            <div key={i} style={colour(i)}>
              <span><i className="pay-dot" />{together ? names[i] :
                <button type="button" className="salaries__link" onClick={() => onOpen(chosen[i].slug, years[cell.year])}>{names[i]}</button>}</span>
              <strong>{money(valueOf(cell, metric, years, real))}</strong>
              <small>{measures[metric]} · {cell.count.toLocaleString('en-CA')} records</small>
            </div>
          ))}
        </div>
        {view === 'trend' && <>
          <Trend {...{ periods, years, metric, real, active, pick, names }} />
          <p>Select a year on the chart to update the figures.</p>
        </>}
        {view === 'percentiles' && (
          <section className="pay-table" aria-label="Percentiles and average">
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
        )}
        {view === 'distribution' && <Histogram year={years[period.year]} cells={period.cells} names={names} real={real} />}
        <p className="pay-note">Disclosed employee payments only. {new Set(individual.cells.map(threshold)).size > 1 ? 'Disclosure rules differ across reports.' : threshold(individual.cells[0]) + ' as paid.'} {real && 'Adjusted using the B.C. consumer price index.'}</p>
      </>}
      <details className="pay-notes">
        <summary>Sources, thresholds and calculation methods</summary>
        <p>Official annual employee schedules with at least {MIN_EMPLOYER_RECORDS} CAD payments. Only matching start and end dates appear together. Disclosure thresholds and who gets listed can change. These payments can include overtime and represent only the disclosed portion of the workforce.</p>
        {individual.cells.map((cell, i) => <div key={i} style={colour(i)}>
          <i className="pay-dot" /><strong>{chosen[i].label}</strong> · {threshold(cell)} as paid
          {cell.sourceIds.map((id, at) => <span key={id}> · <SourceLink sources={sources} sourceId={id} label={'Report' + (cell.sourceIds.length > 1 ? ' ' + (at + 1) : '')} /></span>)}
          <SourceNotes sourceIds={cell.sourceIds} sources={sources} />
        </div>)}
        <p>Combined statistics count each disclosed payment once and use the pooled amounts for percentiles. Percentiles use linear interpolation. Constant dollars use the <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000501" target="_blank" rel="noreferrer">B.C. all-items CPI</a>. April–March years use 75/25 weights and July–June years use equal weights. Months beyond {CPI_LATEST} use that year’s index.</p>
      </details>
    </>}
  </div>
}

export const PayComparison = ({ index, place, update, onOpen, onBack, backLabel }) => {
  const { data, failed, retry } = useEmployerStatistics(index.years)
  return <section className="salaries salary-explorer pay-compare" aria-label="Compare pay">
    <button type="button" className="salaries__link pay-back" onClick={onBack}>← Back to {backLabel && backLabel !== 'Salaries' ? backLabel : 'salaries'}</button>
    {failed ? <p role="alert">Unable to load pay data. <button type="button" onClick={retry}>Retry</button></p>
      : !data ? <p role="status">Loading distributions…</p>
        : <ComparisonBody {...index} data={data} place={place} update={update} onOpen={onOpen} />}
  </section>
}
