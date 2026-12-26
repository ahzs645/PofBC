import { payLink } from '../laws/links.js'
// Council pay by municipality, like the employers elsewhere: every municipality as a card with its
// latest mayor and councillor figures; opening one sets out its figures year by year, with the same
// amount from several sources shown once, and any payments to named officials. Where the data come
// from, what is held back and the full source list are on the About page.

import { useMemo, useRef } from 'react'
import { BrowseBar } from './CompanionShell.jsx'
import { SalarySearchField } from './MobileFilters.jsx'
import { MunicipalPayTabs } from './MunicipalPayTabs.jsx'
import { CouncilReturns } from './CouncilReturns.jsx'
import { CouncilResults, CouncilError } from './CouncilResults.jsx'
import { matchesCouncilPlace } from './councilSearch.js'
import { useCouncilSearch } from './useCouncilSearch.js'
import { Segmented } from '../site/Segmented.jsx'
import { DataTable } from './DataTable.jsx'
import { count, LAYOUTS, Paged, SalaryPageHeading } from './common.jsx'
import { councilCsv, councilFiguresByYear, councilMeasure, councilMunicipalities, councilNotes, councilSourceMap, councilSourceUrl, describeCouncilYears } from './councilPay.js'
import { formatMoney } from './money.js'
import { saveText } from './exportCsv.js'
import { SiteLink } from '../site/navigation.jsx'
import { hasCouncilEmployer, MUNICIPAL_PROFILE_BY_COUNCIL } from './municipalProfiles.js'
import './councilPay.css'

const money = (value, currency = 'CAD') => formatMoney(value, 'Not reported', currency)

/** A source as a short link, with its page; its notes are the link's tooltip. */
export const CouncilSource = ({ source, page, compact }) => {
  const href = councilSourceUrl(source?.url)
  const label = `${source?.title ?? 'Source unavailable'}${page ? ` · p. ${page}` : ''}`
  const notes = councilNotes(source?.notes).join(' ')
  return href ? <a href={href} target="_blank" rel="noreferrer" aria-label={compact ? label : undefined} title={compact ? [label, notes].filter(Boolean).join(' · ') : notes || undefined}>{compact ?? label}</a> : <span title={notes || undefined}>{label}</span>
}

/** One municipality: its office figures by year, then any payments to named officials. */
const Municipality = ({ data, place, sources, layout }) => {
  const namedHeading = useRef(null)
  const figures = useMemo(() => data.observations.filter((row) => row.municipality === place.name), [data, place])
  const payments = useMemo(() => data.payments.filter((row) => row.municipality === place.name).sort((a, b) => b.year - a.year || (b.remuneration ?? 0) - (a.remuneration ?? 0)), [data, place])
  const byYear = useMemo(() => councilFiguresByYear(figures), [figures])
  const flat = useMemo(() => byYear.flatMap(({ year, roles }) => roles.flatMap(({ role, figures: list }) => list.map((figure) => ({ year, role, ...figure })))), [byYear])
  const figureColumns = useMemo(() => [
    { id: 'year', header: 'Year', accessorKey: 'year', meta: { kind: 'number' } },
    { id: 'role', header: 'Office', accessorKey: 'role' },
    { id: 'amount', header: 'Amount', accessorFn: (row) => row.amount ?? undefined, sortUndefined: 'last', meta: { kind: 'money' }, cell: ({ row }) => money(row.original.amount, row.original.currency) },
    { id: 'measure', header: 'Type of figure', accessorFn: (row) => row.measures.map(councilMeasure).join(', ') },
    { id: 'source', header: 'Sources', accessorFn: (row) => row.rows.map((each) => sources.get(each.sourceId)?.title ?? '').join('; '), cell: ({ row }) => row.original.rows.map((each, at) => <span key={each.id}>{at > 0 ? '; ' : ''}<CouncilSource source={sources.get(each.sourceId)} page={each.pdfPage} /></span>) }
  ], [sources])
  const paymentColumns = useMemo(() => [
    { id: 'year', header: 'Year', accessorKey: 'year', meta: { kind: 'number' } },
    { id: 'name', header: 'Official', accessorKey: 'name' },
    { id: 'role', header: 'Office', accessorKey: 'role' },
    { id: 'remuneration', header: 'Remuneration', accessorFn: (row) => row.remuneration ?? undefined, sortUndefined: 'last', meta: { kind: 'money' }, cell: ({ row }) => money(row.original.remuneration, row.original.currency) },
    { id: 'expenses', header: 'Expenses', accessorFn: (row) => row.expenses ?? undefined, sortUndefined: 'last', meta: { kind: 'money' }, cell: ({ row }) => money(row.original.expenses, row.original.currency) },
    { id: 'source', header: 'Source', accessorFn: (row) => sources.get(row.sourceId)?.title ?? '', cell: ({ row }) => <CouncilSource source={sources.get(row.original.sourceId)} page={row.original.pdfPage} /> }
  ], [sources])
  const download = () => saveText(councilCsv([...figures, ...payments], 'rates', sources), `council-pay-${place.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`)

  return (
    <div className="council-pay">
      <p className="salaries__meta council-pay__links">
        {figures.length > 0 && payments.length > 0 && <button type="button" className="salaries__link" onClick={() => {
          namedHeading.current.focus({ preventScroll: true })
          namedHeading.current.scrollIntoView({ block: 'start' })
        }}>Named payments ({payments.length}) ↓</button>}
        <button type="button" className="salaries__link" onClick={download} aria-label="Download CSV"><span className="council-link-prefix">Download </span>CSV</button>
        {MUNICIPAL_PROFILE_BY_COUNCIL[place.name] && <SiteLink className="salaries__link" aria-label="Municipal profile" to={{ view: 'gallery', subject: MUNICIPAL_PROFILE_BY_COUNCIL[place.name] }}><span className="council-link-prefix">Municipal </span><span className="council-profile-label">profile</span></SiteLink>}
      </p>

      {!hasCouncilEmployer(place) && <p className="salaries__meta">Employee salary records for {place.name} are unavailable in this collection.</p>}
      {figures.length > 0 && <section aria-labelledby="council-figures">
        <div className="salaries__head">
          <h3 id="council-figures" className="salaries__title">Office rates and reported pay</h3>
          <p className="salaries__meta">{describeCouncilYears(byYear.map(({ year }) => year))}</p>
        </div>
        {layout === 'table'
          ? <DataTable data={flat} columns={figureColumns} sorting={[{ id: 'year', desc: true }]} label={`${place.name} council office figures`} rowHeight={52} />
          : <ol className="salaries-years council-pay__years">
            {byYear.map(({ year, roles }) => (
              <li key={year} className="salaries-years__year">
                <span className="salaries-years__label">{year}</span>
                <span className="salaries-years__records">
                  {roles.flatMap(({ role, figures: list }) => list.map((figure, at) => (
                    <span key={`${role}-${at}`} className="salaries-record">
                      <span className="salaries-record__what">
                        <span className="salaries__name">{role}</span>
                        <span className="salaries__line">{figure.measures.map(councilMeasure).join(' and ')}{list.length > 1 ? ' (sources differ)' : ''}</span>
                      </span>
                      <span className="salaries-row__pay">
                        {money(figure.amount, figure.currency)}
                        <span className="salaries__line">{figure.rows.map((row, index) => <span key={row.id}>{index > 0 ? ' · ' : ''}<CouncilSource source={sources.get(row.sourceId)} page={row.pdfPage}
                          compact={figure.rows.length > 1 ? 'Source ' + (index + 1) : 'Source'} /></span>)}</span>
                      </span>
                    </span>
                  )))}
                </span>
              </li>
            ))}
          </ol>}
      </section>}

      {payments.length > 0 && (
        <section aria-labelledby="council-payments">
          <div className="salaries__head">
            <h3 id="council-payments" ref={namedHeading} tabIndex={-1} className="salaries__title">Payments to named officials</h3>
            <p className="salaries__meta">{count(payments.length, 'payment', 'payments')} · actual amounts paid that year</p>
          </div>
          {layout === 'table'
            ? <DataTable data={payments} columns={paymentColumns} sorting={[{ id: 'year', desc: true }]} label={`${place.name} payments to named officials`} rowHeight={48} />
            : <Paged list={payments} size={24} reset={place.name}>
              {(page) => <ol className="salaries-years council-pay__years council-pay__named">
                {page.map((row) => <li key={row.id}>
                  <span className="salaries-years__label">{row.year}</span>
                  <span className="salaries-record">
                    <span className="salaries-record__what">
                      <span className="salaries__name">{row.name}</span>
                      <span className="salaries__line">{row.role}</span>
                      <span className="salaries__line"><CouncilSource source={sources.get(row.sourceId)} page={row.pdfPage} compact={row.pdfPage ? 'Source · p. ' + row.pdfPage : 'Source'} /></span>
                    </span>
                    <span className="salaries-row__pay">{money(row.remuneration, row.currency)}
                      <span className="salaries__line">Expenses {money(row.expenses, row.currency)}</span>
                    </span>
                  </span>
                </li>)}
              </ol>}
            </Paged>}
        </section>
      )}
    </div>
  )
}

export default function CouncilPayView({ place, setPlace, onBrowse, onOpen, onEmployer, onCompare, back }) {
  const query = place.q ?? ''
  const layout = place.layout === 'table' ? 'table' : 'cards'
  const chosen = place.councilMunicipality && place.councilMunicipality !== 'all' ? place.councilMunicipality : null
  const filters = useMemo(() => ({
    municipality: chosen, year: place.councilYear, role: place.councilRole
  }), [chosen, place.councilYear, place.councilRole])
  const { data, failed, retry, results } = useCouncilSearch(true, query, filters)
  const sources = useMemo(() => data ? councilSourceMap(data) : new Map(), [data])
  const places = useMemo(() => data ? councilMunicipalities(data) : [], [data])
  const current = chosen && places.find((item) => item.name === chosen)
  const shown = results?.places ?? []
  const years = places.flatMap((item) => item.years)
  const update = (patch) => setPlace((value) => ({ ...value, ...patch }))
  const onLayout = (layout) => update({ layout })
  const filtered = query.trim() || [filters.role, filters.year].some((value) => value && value !== 'all')
  const clear = () => update({ q: '', councilYear: null, councilRole: null })
  const columns = useMemo(() => [
    { id: 'name', header: 'Municipality', accessorKey: 'name', cell: ({ row }) => <button type="button" className="salaries__link salaries-row__name" onClick={() => onOpen(row.original.name, matchesCouncilPlace(query, row.original) ? '' : query)}>{row.original.name}</button> },
    ...['Mayor', 'Councillor'].map((role) => ({ id: role, header: role + ', latest', accessorFn: (row) => row.offices.find((office) => office.role === role)?.amount ?? undefined, sortUndefined: 'last', meta: { kind: 'money' }, cell: ({ getValue }) => money(getValue()) })),
    { id: 'last', header: 'Latest year', accessorKey: 'last', meta: { kind: 'number' } },
    { id: 'first', header: 'First year', accessorKey: 'first', meta: { kind: 'number' } },
    { id: 'payments', header: 'Named payments', accessorKey: 'payments', meta: { kind: 'number', filter: false } }
  ], [onOpen, query])
  const status = failed ? <CouncilError retry={retry} /> : !data ? <p role="status">Loading council pay…</p> : null
  const reset = filtered && <button type="button" className="salaries__link" onClick={clear}>{chosen ? 'Show all council records' : 'Clear search'}</button>

  if (chosen) return <div className="salaries salary-explorer">
    <section className="salaries__person" aria-labelledby="salaries-council-intro">
      <SalaryPageHeading id="salaries-council-intro" back={back} current={chosen}>{chosen}</SalaryPageHeading>
      {current && <div className="municipal-pay-head">
        {hasCouncilEmployer(current)
          ? <MunicipalPayTabs value="council" onSwitch={() => onEmployer(current.employerSlug)} />
          : <h3 className="salaries__title">Council pay</h3>}
        <Segmented compact ariaLabel="Layout" value={layout} onChange={onLayout} options={LAYOUTS} />
      </div>}
      {filtered && <p className="salaries__meta council-pay__filter">
        {[query.trim() && 'Matching “' + query.trim() + '”', filters.year !== 'all' && filters.year?.replace('..', '–'), filters.role !== 'all' && filters.role].filter(Boolean).join(' · ')} {reset}
      </p>}
    </section>
    {current && hasCouncilEmployer(current) && <CouncilReturns slug={current.employerSlug} />}
    {status ?? (!current ? <p role="alert">No council pay figures for “{chosen}”.</p>
      : !shown.length ? <p role="status">No council records match this search.</p>
        : <Municipality data={results} place={current} sources={sources} layout={layout} />)}
  </div>

  return <div className="salaries salary-explorer">
    <div className="salary-search">
      <div className="salary-intro">
        <h2 className="salaries__heading" id="salaries-council-intro">Public-sector salaries</h2>
        <p><SiteLink className="salaries__link" to={payLink}>How elected officials are listed →</SiteLink></p>
        <button type="button" className="button button--primary pay-launch" onClick={onCompare}>Compare pay</button>
        <p>{data && <><strong>{places.length}</strong> municipalities <span>·</span> {Math.min(...years)}–{Math.max(...years)}</>}</p>
      </div>
      <div className="salaries__search salaries__global-search">
        <SalarySearchField value={query} onChange={(q) => update({ q })} ariaLabel="Search council pay"
          placeholder="Municipality, office, name or year" help="Search by municipality, office, disclosed name or calendar year. Try Vancouver mayor or 2024." />
      </div>
    </div>
    <BrowseBar browse="council" onBrowse={onBrowse} layout={layout} onLayout={onLayout} />
    <div className="council-pay">
      {reset}
      {status ?? (!shown.length ? <p role="status">No council records match this search.</p>
        : layout === 'table' ? <DataTable data={shown} columns={columns} sorting={[{ id: 'name', desc: false }]} label="Municipalities with council pay" />
          : <CouncilResults results={results} query={query} onOpen={onOpen} all />)}
    </div>
  </div>
}
