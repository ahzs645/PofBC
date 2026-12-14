import { SiteLink } from '../site/navigation.jsx'
import { Select } from '../site/ui/Select.jsx'
import { count, Paged } from './common.jsx'
import { DataTable } from './DataTable.jsx'
import { BackIcon, SalaryDialog } from './SalaryDialog.jsx'
import { CURRENT_WINDOW_DAYS, currentSince, employerRanking, isCurrent, MIN_EMPLOYER_RECORDS, MIN_RANKED_STAYERS } from './employerStats.js'
import { formatSummaryMoney as money } from './money.js'
import { employerRate } from './useEmployerStatistics.js'
import './employerTools.css'

const measures = {
  median: 'Median pay', mean: 'Average pay', raise: 'Typical raise',
  count: 'Employee records', growth: 'Record growth'
}

const amount = (metric, stats) => {
  if (metric === 'count') return stats.count.toLocaleString('en-CA')
  if (metric === 'growth' || metric === 'raise') return employerRate(stats[metric])
  return money(stats[metric])
}

const detail = (metric, stats, years) => {
  const year = years[stats.year]
  if (metric === 'growth') return `${years[stats.from]} → ${year} · ${stats.previousCount.toLocaleString('en-CA')} → ${stats.count.toLocaleString('en-CA')} records`
  if (metric === 'raise') return `${years[stats.raiseFrom]} → ${year} · ${count(stats.stayers, 'name on both lists', 'names on both lists')}`
  if (metric === 'count') return year
  return `${year} · ${count(stats.count, 'employee record', 'employee records')}`
}

const AboutLink = ({ onAbout }) => (
  <SiteLink className="salaries__link" to={{ view: 'salaries', browse: 'about' }} onClick={(event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onAbout()
  }}>About the data and sources</SiteLink>
)

const RankingNote = ({ rows, since }) => {
  const older = rows.filter(({ stats }) => stats && stats.count >= MIN_EMPLOYER_RECORDS && !isCurrent(stats, since)).length
  return <p className="salaries__meta">
    Rankings cover disclosed payments. Each employer needs at least {MIN_EMPLOYER_RECORDS} employee records in its latest official annual report.
    {older > 0 && ` ${count(older, 'employer is', 'employers are')} excluded because their latest report ended more than ${CURRENT_WINDOW_DAYS} days before the newest one.`}
  </p>
}

const Highlights = ({ rows, years, onOpen, onOrder, status }) => (
  <SalaryDialog className="employer-highlights" title="Pay highlights">
    {(close) => {
      if (status) return status
      const since = currentSince(rows)
      return <>
        {['median', 'mean', 'raise'].map((metric) => {
          const ranked = employerRanking(rows, metric, since)
          const winner = ranked[0]
          const label = 'Highest ' + measures[metric].toLowerCase()
          return <div key={metric} className="employer-highlight">
            <div><strong>{label}</strong><strong>{winner ? amount(metric, winner.stats) : '—'}</strong></div>
            {winner ? <>
              <button type="button" className="salaries__link" onClick={() => { close(); onOpen(winner.entry.slug, years[winner.stats.year]) }}>{winner.name}</button>
              <span>{detail(metric, winner.stats, years)}</span>
              {winner.stats.threshold !== 75000 && <span>Reporting threshold {money(winner.stats.threshold, 'unspecified')}</span>}
              <button type="button" className="button" aria-label={`Rank by ${measures[metric].toLowerCase()}`} onClick={() => { close(); onOrder(metric) }}>
                View ranking · {ranked.length} of {rows.length} eligible
              </button>
            </> : <span>No eligible reports for this measure.</span>}
          </div>
        })}
        <RankingNote rows={rows} since={since} />
      </>
    }}
  </SalaryDialog>
)

export const EmployerTools = ({ onAbout, ...props }) => (
  <div className="employer-tools" role="group" aria-label="Explore employers">
    <button type="button" className="button" onClick={() => props.onOrder('largest')} aria-label="Largest employers by sector">Largest<span> employers</span></button>
    <button type="button" className="button" onClick={() => props.onOrder('median')} aria-label="Pay rankings by employer" title="Rank employers by pay or growth"><span>Pay </span>rankings</button>
    <Highlights {...props} />
    <AboutLink onAbout={onAbout} />
  </div>
)

export const LargestEmployers = ({ rows, onSector, onOpen, onBack, onAbout }) => {
  const groups = new Map()
  for (const row of rows) {
    if (!groups.has(row.sector)) groups.set(row.sector, [])
    groups.get(row.sector).push(row)
  }
  return <>
    <div className="employer-tools__heading">
      <BackIcon onClick={onBack} label="Back to employers" />
      <h3 className="salaries__title">Largest employers by sector</h3>
    </div>
    <p className="salaries__meta">Up to three per sector, by records in each employer’s latest disclosure in the selected period. Counts can include multiple payments to one person.</p>
    {!rows.length && <p role="status">No records in this sector and period. Try different filters.</p>}
    <div className="largest-employers">
      {[...groups].sort(([a], [b]) => a.localeCompare(b)).map(([name, list]) => (
        <section key={name}>
          <div>
            <h4>{name}</h4>
            <button type="button" className="button" aria-label={`All ${list.length} employers in ${name}`} onClick={() => onSector(name)}>All {list.length} →</button>
          </div>
          {list.sort((a, b) => b.latestCount - a.latestCount || a.name.localeCompare(b.name)).slice(0, 3).map((row) => (
            <button type="button" key={row.entry.slug} onClick={() => onOpen(row.entry.slug, row.latest)}>
              <span>{row.name}</span><small>{row.latest}</small><b>{row.latestCount.toLocaleString('en-CA')}<span className="visually-hidden"> records</span></b>
            </button>
          ))}
        </section>
      ))}
    </div>
    <div className="employer-tools"><AboutLink onAbout={onAbout} /></div>
  </>
}

export const EmployerRankings = ({ order, layout, columns, range, sector, onBack, onAbout, ...props }) => {
  const { rows, years, onOpen, onOrder, status } = props
  const since = currentSince(rows)
  const ranked = employerRanking(rows, order, since)
  // Use a common scale across pages, including a zero line for negative growth.
  const low = Math.min(0, ranked.at(-1)?.stats[order] ?? 0)
  const high = Math.max(0, ranked[0]?.stats[order] ?? 0)
  const position = (value) => 100 * (value - low) / (high - low || 1)
  return <>
    <div className="employer-tools__heading">
      <BackIcon onClick={onBack} label="Back to employers" />
      <h3 className="salaries__title">Employer rankings</h3>
      <div className="employer-order">
        {!status && <span role="status">{ranked.length} of {rows.length} eligible</span>}
        <Select aria-label="Order employers" value={order} onChange={onOrder} display={<>Order by {measures[order].toLowerCase()}</>}>
          <option value="sector">By sector</option>
          {Object.entries(measures).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </Select>
      </div>
      <Highlights {...props} />
    </div>
    {status || <>
      {order === 'raise' && <p className="salaries__meta">Median pay change for at least {MIN_RANKED_STAYERS} names appearing on both annual lists.</p>}
      {order === 'growth' && <p className="salaries__meta">Percentage change in disclosed records across two comparable years. This can change as pay crosses the reporting threshold.</p>}
      {!ranked.length
        ? <p role="status">No employers qualify. Try a different measure{order === 'growth' ? ' or select a range covering at least two years' : ' or period'}.</p>
        : layout === 'table'
          ? <DataTable key={order} compare data={ranked} columns={columns} sorting={[{ id: order, desc: true }]} label="Employer rankings" />
          : <Paged list={ranked} size={20} reset={`${order}|${range}|${sector}`}>
            {(page) => <ol className="employer-ranking" start={ranked.indexOf(page[0]) + 1}>
              {page.map((row) => <li key={row.entry.slug}>
                <button type="button" onClick={() => onOpen(row.entry.slug, years[row.stats.year])}>
                  <span>{row.name}<small>{detail(order, row.stats, years)}</small></span>
                  <small className="employer-ranking__sector">{row.sector}</small>
                  <span className="employer-ranking__track" aria-hidden="true">
                    <span style={{ left: position(Math.min(0, row.stats[order])) + '%', width: Math.abs(position(row.stats[order]) - position(0)) + '%' }} />
                  </span>
                  <b>{amount(order, row.stats)}</b>
                </button>
              </li>)}
            </ol>}
          </Paged>}
      <RankingNote rows={rows} since={since} />
    </>}
    <div className="employer-tools"><AboutLink onAbout={onAbout} /></div>
  </>
}
