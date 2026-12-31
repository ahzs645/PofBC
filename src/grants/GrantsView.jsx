import { useEffect, useRef, useState } from 'react'
import { SiteLink, searchFor } from '../site/navigation.jsx'
import { formatDate, formatDateRange } from '../site/dates.js'
import { writeHistory } from '../site/browserHistory.js'
import { useAddressText } from '../site/useAddressText.js'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { ExternalLink } from '../site/SourceList.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools, ShowMore } from '../site/ui/Directory.jsx'
import { CHECKED, DEPARTMENTS, KINDS, ORDER, SECTORS, SOURCE, SOURCE_FILTERS, STATUS, VALUES, YEARS,
  grantId, operatingName, otherPublisher, projectName, readFilters } from './grants.js'
import { grantPlace } from './grantPlace.js'
import { grantsFor, RECIPIENTS } from './recipients.js'
import { useGrants } from './useGrants.js'
import { GrantRecord, money } from './GrantRecord.jsx'
import './grants.css'

const number = value => value.toLocaleString('en-CA')
const count = value => number(value) + (value === 1 ? ' reference' : ' references')
const years = Object.fromEntries(YEARS.map(year => [year, formatDate(year)]))

const About = () => <InfoDialog title="About federal grants and contributions" label="Sources and scope">
  <p>Each result shows the highest reported amendment for a federal reference. If two departments filed matching copies, the reference appears once with both sources.
    One agreement can appear under several references. Its value can cover several years and can repeat across filings.</p>
  <p>The latest entry must list Canada and British Columbia for the recipient. The project may take place elsewhere.
    Six recipient categories are included. Records classified as individuals or sole proprietorships, other or missing are excluded.</p>
  <p>Search covers legal and operating names, location, department, title, program, agreement number and reference. Start years refer to the agreement.
    Coverage varies by year. Negative values and future start dates are shown as filed.</p>
  <p>Source data captured {formatDate(SOURCE.captured)} by <ExternalLink href={'https://github.com/shreddybear/CanOpener/releases/tag/' + SOURCE.release}>CanOpener</ExternalLink>.
    All version dates and agreement values were checked against the federal data on {formatDate(CHECKED)}.
    The federal portal may have newer filings.</p>
  <p><ExternalLink href={SOURCE.dataset}>Government of Canada dataset</ExternalLink> · Contains information licensed under the{' '}
    <ExternalLink href={SOURCE.licence}>Open Government Licence – Canada</ExternalLink>.</p>
</InfoDialog>

// Keep every year visible when one is selected, with the counts for all other filters.
function StartYears({ counts, year, choose }) {
  const [point, setPoint] = useState('')
  const active = point || year
  const peak = Math.max(...Object.values(counts))
  const peakYear = YEARS.find(y => counts[y] === peak)
  const move = (event, i) => {
    const step = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: YEARS.length - 1 }[event.key]
    if (step === undefined) return
    event.preventDefault()
    event.currentTarget.parentNode.children[step]?.focus()
  }
  return <div className="grants__years">
    <div><span>References by start year</span>
      <span>{active ? formatDate(active) + ' · ' + number(counts[active]) : peak
        ? 'Peak ' + formatDate(peakYear) + ' · ' + number(peak)
        : formatDateRange(YEARS[0], YEARS.at(-1))}</span>
    </div>
    <div className="grants__bars" role="group" aria-label="Filter by start year" onMouseLeave={() => setPoint('')}>
      {YEARS.map((y, i) => <button type="button" key={y} tabIndex={y === (year || peakYear) ? 0 : -1}
        aria-label={formatDate(y) + ', ' + count(counts[y])} aria-pressed={year === y}
        onMouseEnter={() => setPoint(y)} onFocus={() => setPoint(y)} onBlur={() => setPoint('')}
        onKeyDown={event => move(event, i)} onClick={() => choose(year === y ? '' : y)}>
        <span className="grants__bar" style={{ height: counts[y] ? 'max(1px, ' + counts[y] / peak * 100 + '%)' : 0 }} />
        {(i === 0 || i === YEARS.length - 1 || Number(y) % 5 === 0 && i < YEARS.length - 3) &&
          <span className="grants__tick" aria-hidden="true">{formatDate(y)}</span>}
      </button>)}
    </div>
  </div>
}

function Intro({ result, filters, change }) {
  return <header className="grants__intro panel">
    <div className="grants__heading">
      <h2>Federal grants and contributions</h2>
      <p>Search federal disclosures for B.C. recipients. Agreement values can cover several years and may differ from payments.</p>
      <div className="grants__examples">
        <span>Explore</span>
        <SiteLink to={grantPlace({}, '', 'aafc-aac:235-2021-2022-Q4-00107')}>Flood recovery</SiteLink>
        <SiteLink to={grantsFor('employer:bc-hydro')}>BC Hydro</SiteLink>
        <SiteLink to={grantsFor('employer:university-of-bc')}>UBC</SiteLink>
      </div>
    </div>
    {result?.counts && <StartYears counts={result.counts} year={filters.year} choose={year => change({ year })} />}
  </header>
}

const extraKeys = ['kind', 'sector', 'value', 'status', 'sources']

function Filters({ query, search, filters, change }) {
  const extras = extraKeys.filter(key => filters[key]).length
  const [open, setOpen] = useState(extras > 0)
  const filter = (key, label, choices, all = 'All') => (
    <DirectoryFilter label={label} value={filters[key] ?? ''} onChange={value => change({ [key]: value })}>
      <option value="">{all}</option>
      {Object.entries(choices).map(([code, name]) => <option key={code} value={code}>{name}</option>)}
    </DirectoryFilter>
  )
  return <DirectoryTools className="grants__tools" label="Search federal grants">
    <DirectorySearch label="Search federal grants" placeholder="Recipient, city, project or reference" value={query} onChange={search} />
    {filter('department', 'Department', DEPARTMENTS)}
    {filter('year', 'Start year', years)}
    {filter('order', 'Sort', ORDER, 'Newest start')}
    <button type="button" className="button" aria-expanded={open} onClick={() => setOpen(!open)}>
      {open ? 'Fewer filters' : 'More filters'}{extras > 0 && ' (' + extras + ')'}
    </button>
    {open && <div className="grants__extra">
      {filter('sector', 'Recipient type', SECTORS)}
      {filter('kind', 'Agreement', KINDS)}
      {filter('value', 'Value', VALUES)}
      {filter('status', 'Version', STATUS)}
      {filter('sources', 'Sources', SOURCE_FILTERS)}
    </div>}
  </DirectoryTools>
}

function ResultRow({ row, place }) {
  const id = grantId(row)
  const also = otherPublisher(row)
  const remember = event => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
      writeHistory(location.href, { replace: true, state: { ...history.state, grantFocus: id } })
    }
  }
  return <li>
    <SiteLink className="grants__row" data-grant={id} to={{ ...place, grant: id }} onClick={remember}>
      <span className="grants__who"><strong>{row.recipient}</strong>
        {operatingName(row) && <small>Operating as {row.operating}</small>}
        <small>{row.city || 'British Columbia'}</small>
      </span>
      <span className="grants__what"><span>{projectName(row)}</span>
        <small>{DEPARTMENTS[row.department]}{also && ' / ' + DEPARTMENTS[also]} · {row.ref}</small>
      </span>
      <span className="grants__when">{formatDate(row.start, { short: true })}
        <small>{row.start > SOURCE.captured ? 'Future at capture' : KINDS[row.kind]}</small>
      </span>
      <span className="grants__amount"><strong>{money(row.cents)}</strong>
        <small>{row.amendment ? 'Amendment ' + row.amendment : 'Original'}</small>
        {row.recordCount > 1 && <small>{row.recordCount} CanOpener records</small>}
      </span>
      <span className="grants__arrow" aria-hidden="true">→</span>
    </SiteLink>
  </li>
}

export function GrantDirectory({ filters, query, change, search, clear, state }) {
  const { result, busy, page, download, exporting } = state
  const place = grantPlace(filters, query)
  const filtered = query.trim() || Object.values(filters).some(Boolean)
  const focus = useRef(globalThis.history?.state?.grantFocus)
  useEffect(() => {
    if (!focus.current || busy) return
    const link = Array.from(page.list.current?.querySelectorAll('[data-grant]') ?? []).find(a => a.dataset.grant === focus.current)
    link?.focus()
    focus.current = null
  }, [busy, page.list])
  return <>
    <Intro result={result} filters={filters} change={change} />
    <Filters query={query} search={search} filters={filters} change={change} />
    {(filters.body || filters.recipient || filters.agreement) && <div className="grants__selection">
      {filters.body && <>
        <span>Recipient names matching <strong>{RECIPIENTS[filters.body].label}</strong></span>
        <InfoDialog label="Matched names" title="How the names match">
          <p>This selection includes only these published names, ignoring capitalization. Other spellings may exist, and a name alone cannot confirm identity.</p>
          <ul>{RECIPIENTS[filters.body].names.map(name => <li key={name}>{name}</li>)}</ul>
        </InfoDialog>
      </>}
      {filters.recipient && <span>Recipient named <strong>{filters.recipient}</strong></span>}
      {filters.agreement && <span>Agreement number <strong>{filters.agreement}</strong></span>}
      <button className="button button--ghost" type="button" onClick={() => change({ body: '', recipient: '', agreement: '' })}>Remove selection</button>
    </div>}
    <DirectoryStatus count={busy ? 'Searching disclosures…' : count(result.total)} onClear={filtered ? clear : undefined}>
      <span className="grants__capture">Snapshot {formatDate(SOURCE.captured)}</span>
      <About />
      <button type="button" className="button" onClick={download} disabled={busy || !result?.total || exporting === 'pending'}>
        {exporting === 'pending' ? 'Preparing CSV…' : 'Download CSV'}
      </button>
    </DirectoryStatus>
    {exporting === 'failed' && <p role="alert">The download failed. Please try again.</p>}
    {result && <div className="grants__results" aria-busy={busy} inert={busy}>
      {result.total ? <>
        <div className="grants__columns" aria-hidden="true">
          <span>Recipient</span><span>Project and department</span><span>Start date</span><span>Value (CAD)</span>
        </div>
        <ul ref={page.list}>{page.shown.map(row => <ResultRow row={row} place={place} key={grantId(row)} />)}</ul>
      </> : <p>No disclosures match. Try a shorter name or remove a filter.</p>}
    </div>}
    <ShowMore page={page} noun="disclosures" />
  </>
}

export function GrantsView() {
  const params = new URLSearchParams(globalThis.location?.search)
  const grant = params.get('grant') ?? ''
  const [filters, setFilters] = useState(() => readFilters(params))
  const [query, setQuery] = useAddressText()
  const state = useGrants(grant, filters, query)
  const { result, page, failed, retry } = state
  const unknown = result?.missing || (filters.body && !Object.hasOwn(RECIPIENTS, filters.body))
  usePageTitle(unknown ? 'Disclosure not found' : result?.row?.recipient || RECIPIENTS[filters.body]?.label || filters.recipient)
  const update = (next, text) => {
    page.reset()
    setFilters(next)
    const url = new URL(location.href)
    url.search = searchFor(grantPlace(next, text))
    writeHistory(url, { replace: true })
  }
  const search = text => { page.reset(); setQuery(text.slice(0, 200)) }
  const clear = () => { setQuery(''); update({}, '') }

  if (unknown) return <RecordNotFound noun="Federal disclosure"><SiteLink to={grantPlace()}>Browse all federal grants</SiteLink></RecordNotFound>
  if (failed) return <p role="alert">Couldn’t load the federal disclosures. <button className="button" type="button" onClick={retry}>Try again</button></p>
  return <section className="grants" aria-label="Federal grants and contributions">
    {grant ? result
      ? <GrantRecord {...result} back={grantPlace(filters, query)} />
      : <p role="status">Loading the federal disclosure…</p>
      : <GrantDirectory {...{ filters, query, search, clear, state }} change={patch => update({ ...filters, ...patch }, query)} />}
  </section>
}
