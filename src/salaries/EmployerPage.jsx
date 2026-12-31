// An employer's records, set out three ways: its positions for a year, each with how many records it
// has and what they paid on average, and each opening onto its own page; its people for a year,
// highest paid first; or everyone under a name across every year, as a table.
//
// A position is a title however the employer spelled it (positions.js): "Teacher", "TEACHERS" and
// "Teacher · Elementary" are one, and its page lists the spellings it gathers.

import { useEffect, useMemo, useState } from 'react'
import { Segmented } from '../site/Segmented.jsx'
import { grantsFor } from '../grants/recipients.js'
import { employerLaws } from '../laws/listedEmployers.js'
import { SiteLink } from '../site/navigation.jsx'
import { employerGovernment } from './employerGovernment.js'
import { formatDate } from '../site/dates.js'
import { displayName, EMPLOYER_LAYOUT, personKey, withoutCompiledRepeats } from './people.js'
import { employerNameKeys } from './nameLinks.js'
import { meanMoney, titleKey, titleLabel, titleRecords } from './positions.js'
import { countedRows } from './repeats.js'
import { categoryCoverage, coverageAt, expenseLabel, openingYear, scopeLabel } from './coverage.js'
import { DisclosureSummary } from './DisclosureEvidence.jsx'
import { formatMoney as money, formatSummaryMoney as summary, medianMoney as median } from './money.js'
import { PayChart, YearPicker, shortYear } from './parts.jsx'
import { count, LAYOUTS, loadJson, Paged, RecordRow, RoleIcon, SalaryPageHeading, seenYears, wordsOf } from './common.jsx'
import { DataTable } from './DataTable.jsx'
import { GrowthTiles, rateColumn } from './Growth.jsx'
import { peopleOverTime, Trends } from './Trends.jsx'
import { employerCsv, rankOf, saveText } from './exportCsv.js'
import { seriesGrowth, stayerRaises, typicalRaise, yearNumber } from './growth.js'
import { SourceLink } from './DisclosureEvidence.jsx'
import { employerCategoryFor, filterPositionGroups, matchesRecordQuery } from './viewState.js'
import { councilRatesLink, councilReturnLink } from './councilReturns.js'
import { isCadEmployer } from './recordAnnotations.js'
import { ForeignObservations } from './RecordAnnotation.jsx'
import { councilForEmployer, MUNICIPAL_PROFILE_BY_EMPLOYER } from './municipalProfiles.js'
import { MunicipalPayTabs } from './MunicipalPayTabs.jsx'
import { useEmployerStatistics } from './useEmployerStatistics.js'
import { Select } from '../site/ui/Select.jsx'

const SHOWS = ['positions', 'people', 'everyone', 'trends']

/** Rows grouped into titles: each with its commonest spelling, its spellings and what it paid. */
const groupTitles = (rows) => {
  const groups = new Map()
  for (const row of rows) {
    const key = row[1] ? titleKey(row[1]) : ''
    if (!groups.has(key)) groups.set(key, { key, spellings: new Map(), rows: [] })
    const group = groups.get(key)
    group.rows.push(row)
    if (row[1]) group.spellings.set(row[1], (group.spellings.get(row[1]) ?? 0) + 1)
  }
  return [...groups.values()].map((group) => {
    const pay = group.rows.map((row) => row[2])
    const spellings = [...group.spellings].sort((a, b) => b[1] - a[1])
    return { ...group, label: group.key ? titleLabel(spellings[0]?.[0]) : null, spellings, mean: meanMoney(pay), median: median(pay), low: Math.min(...pay), high: Math.max(...pay) }
  })
}

const POSITION_ORDER = {
  records: (a, b) => b.rows.length - a.rows.length || b.mean - a.mean,
  average: (a, b) => b.mean - a.mean || b.rows.length - a.rows.length,
  name: (a, b) => a.label.localeCompare(b.label)
}

/**
 * @param {object} props
 * @param {string|null} props.show   'positions', 'people' or 'everyone'; null for the default.
 * @param {string|null} props.role   A title key: that position's page.
 */
/** Where an amount typed would fall among this year's records. */
const RankAmount = ({ pay, label }) => {
  const [text, setText] = useState('')
  const amount = Number(text.replace(/[^0-9.]/g, ''))
  const place = text.trim() ? rankOf(amount, pay) : null
  return (
    <label className="salaries__rank">
      <span className="salaries__line">Where would an amount rank?</span>
      <input type="text" inputMode="decimal" value={text} placeholder="$95,000" aria-label={`An amount to rank among ${label}`} onChange={(event) => setText(event.target.value)} />
      {place && <span className="salaries__line" role="status">No. {place.rank.toLocaleString('en-CA')} of {place.of.toLocaleString('en-CA')}: more than {Math.round(place.share * 100)}% of these records{amount <= 75000 ? ' (amounts at or below $75,000 are not usually listed)' : ''}.</span>}
    </label>
  )
}

export const EmployerPage = ({ entry, onCompare, onCouncil, years, sources, year: wantedYear, show, role, category, layout = 'cards', back, onYear, onShow, onLayout, onRole, onTitle, onPerson, onOpenGovernment, remember }) => {
  const seen = seenYears(entry)
  const { data: employerStats } = useEmployerStatistics(years)
  const [sourceRows, setRows] = useState(null)
  // The employer's reviewed name joins (nameLinks.js): until they arrive, only identical names count.
  const [nameLinks, setNameLinks] = useState(null)
  useEffect(() => {
    let live = true
    setNameLinks(null)
    loadJson(`salaries/links/employers/${entry.slug}.json.gzip`).then((published) => live && setNameLinks(employerNameKeys(published, entry.slug)), () => live && setNameLinks(new Map()))
    return () => { live = false }
  }, [entry.slug])
  const cadRows = useMemo(() => sourceRows?.filter((row) => isCadEmployer(row, entry.slug, years, sources)) ?? null, [sourceRows, entry.slug, years, sources])
  const nameKey = useMemo(() => (row) => {
    const key = personKey(row[0] ?? '')
    return nameLinks?.get(key) ?? key
  }, [nameLinks])
  // A compiled copy of a payment the employer's own report discloses is listed once: the report's
  // record stays, and the year's count is the published one (repeats.js).
  const rows = useMemo(() => {
    if (!cadRows) return null
    return withoutCompiledRepeats(countedRows(cadRows, sources), sources, undefined, { layout: EMPLOYER_LAYOUT, nameKey })
  }, [cadRows, sources, nameKey])
  const foreignRows = useMemo(() => sourceRows?.filter((row) => !isCadEmployer(row, entry.slug, years, sources)) ?? [], [sourceRows, entry.slug, years, sources])
  const [failed, setFailed] = useState(false)
  const [loadVersion, setLoadVersion] = useState(0)
  const [filter, setFilter] = useState('')
  const [order, setOrder] = useState('records')

  useEffect(() => {
    let live = true
    setFailed(false)
    setRows(null)
    loadJson(`salaries/employers/${entry.slug}.json.gzip`).then((list) => live && setRows(list), () => live && setFailed(true))
    return () => { live = false }
  }, [entry.slug, loadVersion])

  const year = wantedYear ?? openingYear(entry, sources) ?? 0
  const name = entry.names.at(-1)
  const grants = grantsFor('employer:' + entry.slug)
  const government = onOpenGovernment && employerGovernment(entry.body, years[year])
  remember?.(name)
  // Keep employee statistics apart from council, board and appointee schedules in the same period.
  // Employees are shown by default, and each category can be chosen on its own.
  const wholeCoverage = coverageAt({ ...entry, years }, year)
  const periodRows = useMemo(() => (rows ? rows.filter((row) => row[4] === year) : []), [rows, year])
  const categories = [...new Set(periodRows.map((row) => sources?.[row[5]]?.scope ?? 'compiled-unverified'))]
  const chosenCategory = employerCategoryFor(categories, category)
  const elected = chosenCategory === 'elected-officials' || (categories.length === 1 && categories[0] === 'elected-officials')
  const rates = elected && councilRatesLink(entry.slug, years[year])
  const people = useMemo(() => periodRows.filter((row) => chosenCategory === 'all' || sources?.[row[5]]?.scope === chosenCategory), [periodRows, chosenCategory, sources])
  const coverage = categoryCoverage(wholeCoverage, chosenCategory, sources, people)
  // Whether the year's disclosure names positions: some employers give them one year and not the next.
  const withPositions = people.length > 0 && people.filter((row) => row[1]).length / people.length >= 0.5
  const view = SHOWS.includes(show) ? (show === 'positions' && !withPositions ? 'people' : show) : (withPositions ? 'positions' : 'people')
  // A source shown once for the year is not repeated on every row.
  const oneSource = new Set(people.map((row) => row[5])).size <= 1
  const positions = useMemo(() => groupTitles(people), [people])

  const words = wordsOf(filter)
  const named = positions.filter((position) => position.label)
  // A search in positions finds a position by its title or by the people in it: "Jane Smith" finds
  // her position, with one of its records matching.
  const matchingPositions = filterPositionGroups(named, filter).sort(POSITION_ORDER[order])
  const unpositioned = positions.find((position) => !position.label)
  const ranked = useMemo(() => [...people].sort((a, b) => b[2] - a[2]), [people])
  const matchingPeople = ranked.filter((row) => matchesRecordQuery(row, filter))
  const positionedRecords = people.filter((row) => row[1]).length
  const pay = people.map((row) => row[2])
  // Trends follow employees alone where the employer discloses any: council, board and appointee
  // schedules have no threshold and would pull its median and pay bands down.
  const trendRows = useMemo(() => {
    if (!rows) return []
    const employees = rows.filter((row) => sources?.[row[5]]?.scope === 'employee-remuneration')
    return employees.length ? employees : rows
  }, [rows, sources])
  const leftOut = rows ? rows.length - trendRows.length : 0

  // Everyone under a name across the years: one row a name, one column a year with records.
  const everyone = useMemo(() => {
    if (view !== 'everyone' || !rows) return []
    const groups = new Map()
    for (const row of rows) {
      if (!row[0]) continue
      const key = personKey(row[0])
      if (!groups.has(key)) groups.set(key, { key, name: row[0], latest: row, pay: new Map(), records: new Map() })
      const group = groups.get(key)
      if (row[4] > group.latest[4]) { group.latest = row; group.name = row[0] }
      group.pay.set(row[4], Math.max(group.pay.get(row[4]) ?? 0, row[2]))
      group.records.set(row[4], (group.records.get(row[4]) ?? 0) + 1)
    }
    return [...groups.values()]
  }, [rows, view])
  const matchingEveryone = useMemo(() => everyone.filter((group) => matchesRecordQuery([group.name, group.latest[1]], filter)), [everyone, filter])
  const unnamed = rows ? rows.filter((row) => !row[0]).length : 0

  // The same records as tables: each column sorts from its header and filters under it.
  const positionColumns = useMemo(() => [
    { id: 'label', header: 'Position', accessorKey: 'label', cell: ({ row, getValue }) => <button type="button" className="salaries__link salaries-row__name" onClick={() => onRole(row.original.key)}>{getValue()}</button> },
    { id: 'records', header: 'Records', accessorFn: (position) => position.totalRows, meta: { kind: 'number' } },
    { id: 'mean', header: 'Average', accessorKey: 'mean', meta: { kind: 'money' }, cell: ({ getValue }) => summary(getValue()) },
    { id: 'median', header: 'Median', accessorKey: 'median', meta: { kind: 'money' }, cell: ({ getValue }) => summary(getValue()) },
    { id: 'low', header: 'Lowest', accessorKey: 'low', meta: { kind: 'money' }, cell: ({ getValue }) => money(getValue()) },
    { id: 'high', header: 'Highest', accessorKey: 'high', meta: { kind: 'money' }, cell: ({ getValue }) => money(getValue()) }
  ], [onRole])
  const peopleColumns = useMemo(() => [
    { id: 'name', header: 'Name', accessorFn: (row) => (row[0] ? displayName(row[0], sources?.[row[5]]?.nameDisclosure) : 'Name unavailable'), cell: ({ row, getValue }) => (row.original[0] ? <button type="button" className="salaries__link salaries-row__name" onClick={() => onPerson(row.original[0])}>{getValue()}</button> : <span className="salaries__line">{getValue()}</span>) },
    { id: 'position', header: 'Position', accessorFn: (row) => row[1] ?? '' },
    { id: 'pay', header: 'Pay', accessorFn: (row) => row[2], meta: { kind: 'money' }, cell: ({ getValue }) => money(getValue()) },
    { id: 'expenses', header: expenseLabel(people[0]?.[5], sources), accessorFn: (row) => row[3], meta: { kind: 'money' }, cell: ({ getValue }) => money(getValue()) },
    { id: 'source', header: 'Source', accessorFn: (row) => row[6] ?? '', meta: { filter: false }, cell: ({ row }) => <SourceLink sourceId={row.original[5]} sources={sources} pdfPage={row.original[6]} /> }
  ], [sources, onPerson, people])
  const everyoneColumns = useMemo(() => [
    { id: 'name', header: 'Name', accessorFn: (group) => displayName(group.name, sources?.[group.latest[5]]?.nameDisclosure), cell: ({ row, getValue }) => <button type="button" className="salaries__link salaries-row__name" onClick={() => onPerson(row.original.name)}>{getValue()}</button> },
    { id: 'position', header: 'Latest position', accessorFn: (group) => group.latest[1] ?? '' },
    ...seen.map((at) => ({
      id: `y${at}`, header: shortYear(years[at]), accessorFn: (group) => group.pay.get(at), meta: { kind: 'money' }, sortUndefined: 'last',
      cell: ({ row, getValue }) => {
        const extra = (row.original.records.get(at) ?? 0) - 1
        return getValue() == null ? <span className="salaries__line" aria-label="No record">·</span> : <span title={extra > 0 ? `${extra + 1} records in ${years[at]}; the highest is shown` : undefined}>{money(getValue())}{extra > 0 && <sup>+{extra}</sup>}</span>
      }
    }))
  ], [seen.join(','), years, sources, onPerson]) // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (at) => onYear(at, elected && councilReturnLink(entry.slug, years[at]) ? 'elected-officials' : null)
  const switchTo = (next) => onShow(next)

  if (role) {
    return (
      <>
      <RolePage
        entry={entry} years={years} sources={sources} rows={cadRows} nameKey={nameKey} failed={failed} roleKey={role} wantedYear={wantedYear} back={back}
        onRetry={() => setLoadVersion((value) => value + 1)} onYear={pick} onTitle={onTitle} onPerson={onPerson} remember={remember}
      />
      <ForeignObservations rows={foreignRows.filter((row) => titleKey(row[1] ?? '') === role)} employer={entry.slug} years={years} sources={sources} onPerson={onPerson} />
      </>
    )
  }

  const list = { positions: matchingPositions, people: matchingPeople, everyone: matchingEveryone }[view]

  return (
    <div className="salaries">
      <section className="salaries__person" aria-labelledby="salaries-employer">
        <SalaryPageHeading id="salaries-employer" back={back} current={name}>
          {government?.kind === 'body' || government?.kind === 'profile' ? (
            <SiteLink
              className="salaries__heading-link"
              to={government.to}
              title={government.kind === 'profile' ? `View the current profile of ${name}` : `View ${name} in Government`}
            >{name}</SiteLink>
          ) : name}
        </SalaryPageHeading>
        <p className="salaries__note">
          {entry.sector}
          {entry.names.length > 1 ? ` · also filed as ${entry.names.slice(0, -1).map((each) => `“${each}”`).join(', ')}` : ''}
          {government?.kind === 'overview' && <> · The public service is reported across ministries.{' '}
            <SiteLink className="salaries__link" to={government.to}>Government overview for {formatDate(government.to.year)} →</SiteLink></>}
          {government?.kind === 'comparison' && <> · This name is missing from the diagram for {formatDate(yearNumber(years[year]))}.{' '}
            <SiteLink className="salaries__link" to={government.to}>Compare {name} in {formatDate(government.to.year)} →</SiteLink></>}
          {/* A municipality is not a provincial body, so its profile is in the collection register. */}
          {!entry.body && MUNICIPAL_PROFILE_BY_EMPLOYER[entry.slug] && <> · <SiteLink className="salaries__link" to={{ view: 'gallery', subject: MUNICIPAL_PROFILE_BY_EMPLOYER[entry.slug] }}>Municipal profile in the register →</SiteLink></>}
        </p>
        {grants && <p className="salaries__note">
          <SiteLink className="salaries__link" to={grants}>Federal grants and contributions under matching names →</SiteLink>
        </p>}
        {employerLaws(entry.slug).map(({ label, to }) =>
          <p className="salaries__note" key={to.law || to.lawKind}>
            <SiteLink className="salaries__link" to={to}>{label} →</SiteLink>
          </p>)}
        {!rates && onCouncil && councilForEmployer(entry.slug) && <MunicipalPayTabs value="employees" onSwitch={() => onCouncil(councilForEmployer(entry.slug))} />}
        {rates && <p className="salaries__note">
          {categories.length === 1 && <>{scopeLabel('elected-officials')} · </>}
          <SiteLink className="salaries__link" to={rates}>View council rates for {rates['council-municipality']} →</SiteLink>
        </p>}
        {onCompare && employerStats?.[entry.slug]?.some((cell) => cell.bins) && <button type="button" className="button button--primary pay-launch" onClick={() => onCompare(year)}>Compare pay</button>}
        <YearPicker years={years} counts={entry.counts} coverage={entry.coverage} value={year} onChange={pick} />
        {foreignRows.length > 0 && <p className="salaries__hint salaries__hint--small">Comparisons use CAD observations. Other currencies remain available below with their original amounts and evidence.</p>}
        {categories.length > 1 && (
          <label className="salaries__note salaries__category">
            Disclosure category{' '}
            <Select value={chosenCategory} onChange={(choice) => onYear(year, choice)}>
              <option value="all">All disclosed categories</option>
              {categories.map((scope) => <option key={scope} value={scope}>{scopeLabel(scope)}</option>)}
            </Select>
          </label>
        )}
        <DisclosureSummary coverage={coverage} sources={sources} className="salaries-disclosure--mobile-notes" />
        {!entry.counts[year] && <p className="salaries__hint">{coverage.status === 'aggregate-only' ? 'The verified report publishes aggregate payroll without named employee records.' : coverage.status === 'excluded' ? 'These records are held for review because source checks have not passed.' : coverage.status === 'source-found' ? 'A report has been located, but its employee records have not yet passed extraction and validation.' : 'No records have been imported for this employer in this year.'} That does not mean it had no staff or made no payments.</p>}
        {rows && entry.counts[year] > 0 && (
          <dl className="salaries__tiles">
            <div><dt>Records</dt><dd>{people.length.toLocaleString('en-CA')}</dd></div>
            <div><dt>Average</dt><dd>{pay.length ? summary(meanMoney(pay)) : '—'}</dd></div>
            <div><dt>Median</dt><dd>{pay.length ? summary(median(pay)) : '—'}</dd></div>
            <div><dt>{named.length ? 'Positions' : 'Highest'}</dt><dd>{named.length ? named.length.toLocaleString('en-CA') : money(Math.max(...pay))}</dd></div>
          </dl>
        )}
        {rows && entry.counts[year] > 0 && (
          <div className="salaries__year-tools">
            <RankAmount pay={pay} label={`${name}, ${years[year]}`} />
            <span className="salaries__line">
              Download as CSV:{' '}
              <button type="button" className="salaries__link" onClick={() => saveText(employerCsv(people, { employer: name, years, sources }), `${entry.slug}-${years[year].replace('/', '-')}.csv`)}>{years[year]}</button>
              {' · '}
              <button type="button" className="salaries__link" onClick={() => saveText(employerCsv(rows, { employer: name, years, sources }), `${entry.slug}-all-years.csv`)}>every year</button>
            </span>
          </div>
        )}
      </section>

      {failed && <p className="salaries__hint" role="alert">The employer’s records could not be loaded. <button type="button" onClick={() => setLoadVersion((value) => value + 1)}>Retry</button></p>}
      {!rows && !failed && <p className="salaries__hint" role="status">Loading its records…</p>}
      {rows && rows.length > 0 && (
        <section aria-labelledby="salaries-records" className="salaries__records">
          <Segmented
            ariaLabel="Show records"
            value={view}
            onChange={switchTo}
            options={[
              { value: 'positions', label: 'Positions', disabled: !withPositions, title: withPositions ? 'Each position this year, with its average pay' : 'This year’s records do not name positions' },
              { value: 'people', label: 'People', title: 'This year’s records, highest paid first' },
              { value: 'everyone', label: 'All years', title: 'Everyone under a name, with their pay in every year' },
              { value: 'trends', label: 'Trends', title: 'Records, pay and raises over the years, and positions by how fast their pay grew' }
            ]}
          />
          {view === 'trends' && leftOut > 0 && <p className="salaries__hint salaries__hint--small">Trends use the employee schedules. {count(leftOut, 'record', 'records')} from council, board, appointee or other schedules {leftOut === 1 ? 'is' : 'are'} left out; choose them under Disclosure category in a year.</p>}
          {view === 'trends' && <Trends rows={trendRows} years={years} year={year} onRole={onRole} onYear={pick} />}
          {view !== 'trends' && <>
          <div className="salaries__search salaries__search--one">
            <input type="search" value={filter} placeholder={view === 'positions' ? 'Find a position' : 'Find a name or a position'} aria-label="Find a name or a position" onChange={(event) => setFilter(event.target.value)} />
          </div>
          <div className="salaries__head">
            <h2 id="salaries-records" className="salaries__title">
              {{ positions: `Positions in ${years[year]}`, people: `Highest paid in ${years[year]}`, everyone: 'Everyone, every year' }[view]}
            </h2>
            <div className="salaries__head-tools">
              {/* A year's records and positions are counted in the tiles above; here only what a search leaves. */}
              <p className="salaries__meta">
                {view === 'positions' && words.length > 0 && count(matchingPositions.length, 'position', 'positions')}
                {view === 'people' && words.length > 0 && count(matchingPeople.length, 'record', 'records')}
                {view === 'everyone' && count(matchingEveryone.length, 'name', 'names')}
              </p>
              {view !== 'everyone' && <Segmented compact ariaLabel="Layout" value={layout} onChange={onLayout} options={LAYOUTS} />}
            </div>
          </div>
          {view === 'positions' && layout === 'cards' && (
            <div className="salaries__browse-bar">
              <Segmented compact ariaLabel="Order positions" value={order} onChange={setOrder} options={[{ value: 'records', label: 'Most records' }, { value: 'average', label: 'Highest average' }, { value: 'name', label: 'A–Z' }]} />
            </div>
          )}
          {/* With none named, the disabled Positions tab already says so. */}
          {view === 'people' && !withPositions && positionedRecords > 0 && (
            <p className="salaries__hint salaries__hint--small">
              {`${positionedRecords.toLocaleString('en-CA')} of this year’s ${people.length.toLocaleString('en-CA')} records name positions; they are shown where supplied.`}
            </p>
          )}
          {view !== 'everyone' && !people.length && <p className="salaries__hint">No records in {years[year]}. Choose a year with records above, or see all years.</p>}
          {words.length > 0 && list.length === 0 && <p className="salaries__hint">Nothing {view === 'everyone' ? '' : `in ${years[year]} `}matches “{filter.trim()}”.</p>}

          {view === 'positions' && layout === 'table' && <DataTable data={matchingPositions} columns={positionColumns} sorting={[{ id: 'records', desc: true }]} label={`Positions in ${years[year]}`} />}
          {view === 'positions' && layout === 'cards' && (
            <Paged list={matchingPositions} size={24} reset={`${year}|${filter}|${order}|${chosenCategory}`}>
              {(page) => (
                <div className="salaries__grid">
                  {page.map((position) => (
                    <button key={position.key} type="button" className="salaries__card" onClick={() => onRole(position.key)}>
                      <span className="salaries__lead"><RoleIcon /></span>
                      <span className="salaries__text">
                        <span className="salaries__name">{position.label}</span>
                        <span className="salaries__line">
                          {count(position.rows.length, 'record', 'records')}
                          {position.rows.length < position.totalRows ? ` of ${position.totalRows.toLocaleString('en-CA')} match` : ''}
                          {position.totalRows > 1 ? ` · ${money(position.low)}–${money(position.high)}` : ''}
                        </span>
                        {position.totalRows > 1 && <span className="salaries__line">Median {summary(position.median)}</span>}
                      </span>
                      <span className="salaries__aside">{position.totalRows > 1 ? summary(position.mean) : money(position.mean)}<span className="salaries__line">{position.totalRows > 1 ? 'average' : 'paid'}</span></span>
                    </button>
                  ))}
                </div>
              )}
            </Paged>
          )}
          {view === 'positions' && unpositioned && !words.length && (
            <p className="salaries__hint salaries__hint--small">
              {count(unpositioned.rows.length, 'record does', 'records do')} not name a position (average {summary(unpositioned.mean)}); they are under People.
            </p>
          )}

          {view === 'people' && layout === 'table' && <DataTable data={matchingPeople} columns={peopleColumns} sorting={[{ id: 'pay', desc: true }]} label={`Records in ${years[year]}`} />}
          {view === 'people' && layout === 'cards' && (
            <Paged list={matchingPeople} size={50} reset={`${year}|${filter}|${chosenCategory}`}>
              {(page) => (
                <ol className="salaries__grid salaries__grid--list">
                  {page.map((row) => (
                    <RecordRow
                      key={`${row[0]}-${row[2]}-${ranked.indexOf(row)}`}
                      rank={ranked.indexOf(row) + 1}
                      name={row[0]}
                      position={row[1]}
                      pay={row[2]}
                      expenses={row[3]}
                      expenseText={expenseLabel(row[5], sources)}
                      sourceId={oneSource && !row[6] ? null : row[5]}
                      sources={sources}
                      pdfPage={row[6]}
                      nameDisclosure={sources?.[row[5]]?.nameDisclosure}
                      onPerson={onPerson}
                    />
                  ))}
                </ol>
              )}
            </Paged>
          )}

          {view === 'everyone' && (
            <>
              <DataTable key={year} data={matchingEveryone} columns={everyoneColumns} sorting={[{ id: `y${year}`, desc: true }]} label="Pay by name and period" />
              <p className="salaries__hint salaries__hint--small">
                The highest record is shown where a name has more than one in a year (marked +). Names are grouped as disclosed, so a row may
                not be one person{unnamed ? `; ${count(unnamed, 'record without a name is', 'records without a name are')} left out` : ''}.
              </p>
            </>
          )}
          </>}

        </section>
      )}
      <ForeignObservations rows={foreignRows} employer={entry.slug} years={years} sources={sources} onPerson={onPerson} />
    </div>
  )
}

/**
 * One position at one employer: its average by year as a chart and a list, and the people in the
 * year chosen. The same title at other employers is a link away.
 */
const RolePage = ({ entry, years, sources, rows, nameKey, failed, roleKey, wantedYear, back, onRetry, onYear, onTitle, onPerson, remember }) => {
  // Title discovery can retain a compiled title even when the matching official payment omits
  // positions. Filter first, then fold repeated payments within that title, retaining provenance.
  const matching = useMemo(() => (rows ? titleRecords(rows, roleKey, sources, { nameKey }) : []), [rows, roleKey, sources, nameKey])
  const fromCompilation = (row) => sources?.[row[5]]?.sourceKind === 'compiled' || sources?.[row[5]]?.scope === 'compiled-unverified'
  const byYear = useMemo(() => years.map((_, at) => matching.filter((row) => row[4] === at)), [matching, years])
  const [group] = useMemo(() => groupTitles(matching), [matching])
  const label = group?.label ?? roleKey
  remember?.(`${label} · ${entry.names.at(-1)}`)
  const counts = byYear.map((list) => list.length)
  const year = wantedYear ?? counts.findLastIndex((value) => value > 0)
  const stats = byYear.map((list) => (list.length ? { mean: meanMoney(list.map((row) => row[2])), median: median(list.map((row) => row[2])), low: Math.min(...list.map((row) => row[2])), high: Math.max(...list.map((row) => row[2])) } : null))
  const points = stats.map((stat, at) => (stat ? { year: at, pay: stat.mean } : null)).filter(Boolean)
  const growth = useMemo(() => seriesGrowth(stats.map((stat, at) => (stat ? { year: at, count: byYear[at].length, mean: stat.mean } : null)).filter(Boolean), years), [stats, byYear, years]) // eslint-disable-line react-hooks/exhaustive-deps
  const raise = useMemo(() => typicalRaise(stayerRaises(matching.map((row) => ({ name: row[0], group: '', pay: row[2], year: row[4] })), years)), [matching, years])
  const held = useMemo(() => peopleOverTime(matching, years), [matching, years])
  const heldYears = years.map((_, at) => at).filter((at) => counts[at] > 0).sort((a, b) => yearNumber(years[a]) - yearNumber(years[b]))
  const heldColumns = useMemo(() => [
    { id: 'name', header: 'Name', accessorFn: (person) => displayName(person.name, sources?.[person.latest[5]]?.nameDisclosure), cell: ({ row, getValue }) => <button type="button" className="salaries__link salaries-row__name" onClick={() => onPerson(row.original.name)}>{getValue()}</button> },
    { id: 'years', header: 'Periods', accessorFn: (person) => person.held.length, meta: { kind: 'number' } },
    { id: 'from', header: 'First', accessorFn: (person) => years[person.from], sortingFn: (a, b) => yearNumber(years[a.original.from]) - yearNumber(years[b.original.from]) },
    rateColumn('rate', 'Change', (person) => person.rate),
    ...heldYears.map((at) => ({
      id: `y${at}`, header: shortYear(years[at]), accessorFn: (person) => person.pay.get(at), meta: { kind: 'money' }, sortUndefined: 'last',
      cell: ({ row, getValue }) => {
        const extra = (row.original.records.get(at) ?? 0) - 1
        return getValue() == null ? <span className="salaries__line" aria-label="No record">·</span> : <span title={extra > 0 ? `${extra + 1} records in ${years[at]}; the highest is shown` : undefined}>{money(getValue())}{extra > 0 && <sup>+{extra}</sup>}</span>
      }
    }))
  ], [heldYears.join(','), years, sources, onPerson]) // eslint-disable-line react-hooks/exhaustive-deps
  const chosen = byYear[year] ?? []
  const ranked = [...chosen].sort((a, b) => b[2] - a[2])
  const oneSource = new Set(chosen.map((row) => row[5])).size <= 1

  return (
    <div className="salaries">
      <section className="salaries__person" aria-labelledby="salaries-role">
        <SalaryPageHeading id="salaries-role" back={back}>{label}</SalaryPageHeading>
        <p className="salaries__note">
          {entry.names.at(-1)}
          {group && ` · ${count(points.length, 'year', 'years')} with records`}
          {' · '}<button type="button" className="salaries__link" onClick={() => onTitle(roleKey)}>This title at every employer</button>
        </p>
        {group?.spellings.length > 1 && (
          <p className="salaries__hint salaries__hint--small">Written as {group.spellings.slice(0, 6).map(([text]) => `“${text}”`).join(', ')}{group.spellings.length > 6 ? ` and ${group.spellings.length - 6} more ways` : ''}.</p>
        )}
        {matching.some(fromCompilation) && <p className="salaries__hint salaries__hint--small">Rows labelled “Compiled position” come from the imported compilation. Their job titles have not been independently verified against an employer report.</p>}
        {failed && <p className="salaries__hint" role="alert">The employer’s records could not be loaded. <button type="button" onClick={onRetry}>Retry</button></p>}
        {!rows && !failed && <p className="salaries__hint" role="status">Loading its records…</p>}
        {rows && !group && <p className="salaries__hint">No records under this position at {entry.names.at(-1)}.</p>}
        {group && (
          <>
            <YearPicker years={years} counts={counts} value={year} onChange={onYear} label="Year of this position’s records" />
            {stats[year]
              ? (
                <dl className="salaries__tiles">
                  <div><dt>Records</dt><dd>{chosen.length.toLocaleString('en-CA')}</dd></div>
                  <div><dt>Average</dt><dd>{summary(stats[year].mean)}</dd></div>
                  <div><dt>Median</dt><dd>{summary(stats[year].median)}</dd></div>
                  <div><dt>Range</dt><dd className="salaries__range">{chosen.length > 1 ? `${money(stats[year].low)}–${money(stats[year].high)}` : money(stats[year].low)}</dd></div>
                </dl>
              )
              : <p className="salaries__hint">No records under this position in {years[year]}; the bars above show the years with them.</p>}
            {points.length > 1 && <PayChart years={years} points={points} label="Average pay by year" />}
            <GrowthTiles
              id="salaries-role-growth" growth={growth} raise={raise} years={years}
              extra={<div><dt>Names</dt><dd>{held.length.toLocaleString('en-CA')}</dd><dd className="salaries__line">{count(held.filter((person) => person.held.length > 1).length, 'in two or more periods', 'in two or more periods')}</dd></div>}
            />
          </>
        )}
      </section>

      {held.length > 0 && heldYears.length > 1 && (
        <section aria-labelledby="salaries-role-held" className="salaries__records">
          <div className="salaries__head">
            <h3 id="salaries-role-held" className="salaries__title">Everyone in this position over the years</h3>
            <p className="salaries__meta">{count(held.length, 'name', 'names')}</p>
          </div>
          <DataTable key={year} data={held} columns={heldColumns} sorting={[heldYears.includes(year) ? { id: `y${year}`, desc: true } : { id: 'years', desc: true }]} label="Pay in this position by name and period" />
          <p className="salaries__hint salaries__hint--small">
            Change is a name’s first year in the position to its last, a year. The highest record is shown where a name has more than one in a
            year (marked +). Names are grouped as disclosed, so a row may not be one person.
          </p>
        </section>
      )}

      {group && (
        <section aria-labelledby="salaries-role-years" className="salaries__person">
          <h3 id="salaries-role-years" className="salaries__title">Year by year</h3>
          <ol className="salaries-years">
            {stats.map((stat, at) => ({ stat, at })).filter(({ stat }) => stat).reverse().map(({ stat, at }) => (
              <li key={at} className="salaries-years__year">
                <span className="salaries-years__label">
                  <button type="button" className="salaries__link" aria-pressed={at === year} onClick={() => onYear(at)}>{years[at]}</button>
                </span>
                <span className="salaries-record">
                  <span className="salaries-record__what">
                    <span className="salaries__name">{count(counts[at], 'record', 'records')}</span>
                    <span className="salaries__line">{counts[at] > 1 ? `Median ${summary(stat.median)} · ${money(stat.low)}–${money(stat.high)}` : 'One record'}</span>
                  </span>
                  <span className="salaries-row__pay">{counts[at] > 1 ? summary(stat.mean) : money(stat.mean)}<span className="salaries__line">{counts[at] > 1 ? 'average' : 'paid'}</span></span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {chosen.length > 0 && (
        <section aria-labelledby="salaries-role-people">
          <div className="salaries__head">
            <h3 id="salaries-role-people" className="salaries__title">People in {years[year]}</h3>
            <p className="salaries__meta">{count(chosen.length, 'record', 'records')}</p>
          </div>
          <Paged list={ranked} size={50} reset={year}>
            {(page) => (
              <ol className="salaries__grid salaries__grid--list">
                {page.map((row) => (
                  <RecordRow
                    key={`${row[0]}-${row[2]}-${ranked.indexOf(row)}`}
                    rank={ranked.indexOf(row) + 1}
                    name={row[0]}
                    position={[group.spellings.length > 1 ? row[1] : null, fromCompilation(row) ? 'Compiled position · not independently verified' : null].filter(Boolean).join(' · ') || null}
                    pay={row[2]}
                    expenses={row[3]}
                    expenseText={expenseLabel(row[5], sources)}
                    sourceId={oneSource && !row[6] ? null : row[5]}
                    sources={sources}
                    pdfPage={row[6]}
                    nameDisclosure={sources?.[row[5]]?.nameDisclosure}
                    onPerson={onPerson}
                  />
                ))}
              </ol>
            )}
          </Paged>
        </section>
      )}
    </div>
  )
}
