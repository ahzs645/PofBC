// The government view's Money flows mode (?view=government&mode=money): choose an organization,
// look at its reported payments, choose a connection to see the printed row behind it, and carry on
// to the organization at the other end — with the year and the perspective kept, and the way back
// shown as a trail.
//
// Laid out like the government view it belongs to: one toolbar over everything (the organization,
// the perspective, the year, and the rest under Options), then the connections beside a panel that is
// never empty — the organization while nothing is chosen, a connection's evidence when one is. On a
// phone the organization heads the page and the evidence opens in the view's bottom sheet (Sheet.jsx).
// On a short or very narrow screen the organization is one compact line and its coverage follows the
// rows, so the first row is on the first screen.
//
// For the keyboard the page is in the order of the task: a skip link to the rows, the toolbar (one
// Tab stop, arrow keys inside it), the connections, then the panel beside them; the panel is drawn
// on the left by grid placement. Choosing a row from the keyboard puts the focus on its evidence.
//
// The relationships are the generated year files (public/money/<fiscal-year>.json), fetched when a
// year is shown; the index (moneyIndex.js) ships with the page so search and the year picker need no
// fetch. Both are built by scripts/build-money.mjs from research/finance/ (README sections D and E).
// The logic is in moneyFlows.js and the geometry in moneyFlowsLayout.js, both tested; the parts are
// in MoneyFlowsParts.jsx.
//
// Four perspectives share the organization and the year:
//   * Overview — the year's Government Transfers coverage and its paying ministries, with the
//     consolidated statement left to the Budget mode;
//   * Transfers — ministries' reported payments to organizations;
//   * Accounts — the organization's own audited statement of operations;
//   * Suppliers and grants — an organization's schedules of payments to suppliers and of grants, and
//     the schedules of others that list it.

import { usePageTitle } from '../site/pageTitle.js'
import { datesInText } from '../site/dates.js'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { grantsAtMoney } from '../grants/moneyLinks.js'
import { SiteLink, searchFor } from '../site/navigation.jsx'
import { ViewSwitcher } from '../site/ViewSwitcher.jsx'
import { SunGlyph, ThemeIcon } from '../site/icons.jsx'
import { SearchButton } from '../site/search/SearchButton.jsx'
import { writeHistory } from '../site/browserHistory.js'
import { holdScrollFrom } from '../site/holdScroll.js'
import { Disclosure } from '../site/Disclosure.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { InfoTip } from './InfoTip.jsx'
import { csvText, saveText } from '../salaries/exportCsv.js'
import { MONEY_CHECKED, MONEY_RELEASE } from './moneyIndex.js'
import { MONEY_SALARIES } from './moneyHoldings.js'
import { FINANCE_INDEX } from './financeIndex.js'
import { relatedBodyPlace } from './relatedBodies.js'
import { PRESENT_YEAR } from './snapshot.js'
import { Sheet } from './Sheet.jsx'
import {
  CONTROL_LABELS, EDGES_CSV_HEADER, FISCAL_YEARS, KIND_LABELS, MEASURES, ORG_NODES, clampYear, accountsFor, alignYears, atlasPlace, coverageStates, coverageSummary,
  comparisonGaps, defaultDirection, formatPerHundred, holdingTargets, holdingsOf, perHundred, unmatchedParts, edgeKey, edgesCsvRows, figureLine, findEdge, flowGroups, formatCompact, formatDate, formatDollars, holdsScheduleFor, identityInYear,
  measureFor, moneyParams, nameOf, overviewComparison, overviewPayers, periodRange, readMoneyPlace, readTrail, scopeShort, searchMoneyNodes, startingPoints,
  stepYear, trailAfter, typeLabel, typeOf, visibleRows, yearEntry, yearsFor, yearsWithData
} from './moneyFlows.js'
import {
  AccountsFlow, AccountsRows, AccountsTables, CompareRows, Coverage, EdgeEvidence, FlowRows, FlowTable, OneFlow, KindMark, LineEvidence,
  Mark, OtherEvidence, UnmatchedParts, shownAmount, useArrowGroup, useLogo, useWidth
} from './MoneyFlowsParts.jsx'
import './money.css'
import './budget.css'
import './moneyFlows.css'

// ── Data ────────────────────────────────────────────────────────────────────────────────────────

const fetched = new Map()
const fetchJson = (path) => {
  const url = `${import.meta.env?.BASE_URL ?? '/'}${path}`
  if (!fetched.has(url)) {
    fetched.set(url, fetch(url)
      .then((response) => { if (!response.ok) throw new Error(`${response.status}`); return response.json() })
      .catch((error) => { fetched.delete(url); throw error }))
  }
  return fetched.get(url)
}

/**
 * A JSON file, fetched once; `path` null loads nothing. `retry` fetches it again after a failure.
 * While a new path loads, the last file stays available as `previous`, so what is on screen keeps
 * its height (dimmed) instead of collapsing to a loading line and back.
 */
const useJson = (path) => {
  const [state, setState] = useState({ path: null, data: null, error: false })
  const [attempt, setAttempt] = useState(0)
  const last = useRef(null)
  useEffect(() => {
    if (!path) return undefined
    let live = true
    fetchJson(path).then(
      (data) => { if (live) setState({ path, data, error: false }) },
      () => { if (live) setState({ path, data: null, error: true }) }
    )
    return () => { live = false }
  }, [path, attempt])
  const current = state.path === path ? state : { path, data: null, error: false }
  if (current.data) last.current = current.data
  return { ...current, previous: last.current, loading: Boolean(path) && !current.data && !current.error, retry: () => setAttempt((value) => value + 1) }
}

const useMedia = (query) => {
  const media = useMemo(() => globalThis.matchMedia?.(query), [query])
  const [matches, setMatches] = useState(() => Boolean(media?.matches))
  useEffect(() => {
    if (!media) return undefined
    const listen = (event) => setMatches(event.matches)
    media.addEventListener('change', listen)
    return () => media.removeEventListener('change', listen)
  }, [media])
  return matches
}

/** Closes a popover on Escape (focus back to its trigger) or a press outside it and its trigger. */
const usePopover = (open, onClose, box, trigger) => {
  useEffect(() => {
    if (!open) return undefined
    const key = (event) => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); onClose(); trigger.current?.focus() } }
    const press = (event) => { if (!box.current?.contains(event.target) && !trigger.current?.contains(event.target)) onClose() }
    globalThis.addEventListener('keydown', key, true)
    globalThis.addEventListener('pointerdown', press, true)
    return () => { globalThis.removeEventListener('keydown', key, true); globalThis.removeEventListener('pointerdown', press, true) }
  }, [open, onClose, box, trigger])
}

const Chevron = ({ direction = 'down' }) => (
  <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true" focusable="false">
    <path d={direction === 'left' ? 'M8.5 3 4.5 7l4 4' : direction === 'right' ? 'M5.5 3l4 4-4 4' : 'M3 5.5l4 4 4-4'} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const SearchGlyph = () => (
  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
)

// ── The toolbar ─────────────────────────────────────────────────────────────────────────────────

const HAS_LABELS = { paid: 'pays', received: 'is paid', lines: 'detailed figures', summary: 'summary row', statement: 'published statement, not transcribed', estimates: 'estimates against actual expense', schedule: 'provincial transfer schedule', own: 'organization schedules only, no provincial transfer schedule' }

/**
 * The year as a stepper: one year back or on, and the year itself opens every year, each marked
 * with whether the organization has data in this perspective — a gap is visibly a gap, not a zero.
 */
const YearControl = ({ value, years = FISCAL_YEARS, has, onChange, describe, tabIndexFor }) => {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const trigger = useRef(null)
  const close = useCallback(() => setOpen(false), [])
  usePopover(open, close, box, trigger)
  const prev = stepYear(value, -1, years)
  const next = stepYear(value, 1, years)
  const entry = yearEntry(value)
  const what = (year) => (has.get(year) ? has.get(year).map((each) => HAS_LABELS[each]).join(' and ') : 'nothing collected in this perspective')
  useLayoutEffect(() => { if (open) box.current?.querySelector('[aria-pressed="true"]')?.focus() }, [open])
  const step = (event) => {
    const buttons = [...(box.current?.querySelectorAll('button[data-year]') ?? [])]
    const at = buttons.indexOf(document.activeElement)
    const columns = getComputedStyle(box.current.querySelector('.gov-flows__years')).gridTemplateColumns.split(' ').length
    const move = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns }[event.key]
    if (move && at >= 0) { event.preventDefault(); buttons[Math.max(0, Math.min(buttons.length - 1, at + move))]?.focus() }
  }
  return (
    <div className="gov-flows__year">
      <button type="button" className="gov-button gov-button--icon gov-flows__step" data-roving="prev" tabIndex={tabIndexFor('prev')} disabled={!prev} onClick={() => onChange(prev)} aria-label={prev ? `Previous year, ${prev}` : 'No earlier year'}><Chevron direction="left" /></button>
      <button
        type="button" ref={trigger} className="gov-button gov-flows__year-value" data-roving="year" tabIndex={tabIndexFor('year')} aria-haspopup="dialog" aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        aria-label={`Fiscal year ${value}${entry ? `, ${formatDate(entry.start)} to ${formatDate(entry.end)}` : ''}: ${what(value)}. Choose another year.`}
        title={entry ? `${formatDate(entry.start)} to ${formatDate(entry.end)}` : undefined}
      >
        <span className="gov-flows__year-text" data-has={has.get(value) ? '' : undefined}>{value}</span>
      </button>
      <button type="button" className="gov-button gov-button--icon gov-flows__step" data-roving="next" tabIndex={tabIndexFor('next')} disabled={!next} onClick={() => onChange(next)} aria-label={next ? `Next year, ${next}` : 'No later year'}><Chevron direction="right" /></button>
      {open && (
        <div className="gov-flows__popover gov-flows__year-picker" ref={box} role="dialog" aria-label="Fiscal year" onKeyDown={step}>
          <p className="gov-flows__popover-title">Fiscal year <span className="gov-muted">· 1 April to 31 March</span></p>
          {describe && <p className="gov-flows__popover-note">{describe}</p>}
          <div className="gov-flows__years">
            {years.map((year) => (
              <button
                key={year} type="button" data-year={year} aria-pressed={year === value} data-has={has.get(year) ? '' : undefined}
                data-level={has.get(year)?.length === 1 && (has.get(year)[0] === 'statement' || has.get(year)[0] === 'own') ? 'statement' : undefined}
                aria-label={`${year}: ${what(year)}`} title={`${year}: ${what(year)}`}
                onClick={() => { onChange(year); setOpen(false); trigger.current?.focus() }}
              >
                {year}
              </button>
            ))}
          </div>
          <p className="gov-flows__legend-line">
            <span className="gov-flows__year-key" data-has="" aria-hidden="true" /> data in this perspective
            {[...has.values()].some((what) => what.includes('statement') && !what.includes('lines') && !what.includes('summary')) && <>
              <span className="gov-flows__year-key" data-has="" data-level="statement" aria-hidden="true" /> statement only, not transcribed
            </>}
            {[...has.values()].some((what) => what.includes('own')) && <>
              <span className="gov-flows__year-key" data-has="" data-level="statement" aria-hidden="true" /> organization schedules only
            </>}
            <span className="gov-flows__year-key" aria-hidden="true" /> nothing collected
          </p>
        </div>
      )}
    </div>
  )
}

/** Everything that is not the organization, the perspective or the year: one menu. */
const OptionsMenu = ({ fy, vs, years = FISCAL_YEARS, per100, onCompare, onPer100, onCopy, copied, onDownload, compact, tabIndex }) => {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const trigger = useRef(null)
  const close = useCallback(() => setOpen(false), [])
  usePopover(open, close, box, trigger)
  const active = Boolean(vs) || per100
  return (
    <div className="gov-flows__options">
      <button type="button" ref={trigger} className="gov-button gov-flows__options-button" data-roving="opts" tabIndex={tabIndex} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((value) => !value)} aria-label={compact ? 'Options' : undefined} data-active={active ? '' : undefined}>
        {compact
          ? <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="4.5" cy="10" r="1.7" fill="currentColor" /><circle cx="10" cy="10" r="1.7" fill="currentColor" /><circle cx="15.5" cy="10" r="1.7" fill="currentColor" /></svg>
          : <>Options <Chevron /></>}
      </button>
      {open && (
        <div className="gov-flows__popover gov-flows__menu" ref={box} role="dialog" aria-label="Options">
          <label className="gov-flows__menu-row">
            <span>Compare with</span>
            <select value={vs ?? ''} onChange={(event) => onCompare(event.target.value || null)}>
              <option value="">No other year</option>
              {years.filter((each) => each !== fy).map((each) => <option key={each} value={each}>{each}</option>)}
            </select>
          </label>
          <label className="gov-flows__menu-row gov-flows__menu-check">
            <input type="checkbox" checked={per100} onChange={(event) => onPer100(event.target.checked)} />
            <span>Per $100 <span className="gov-muted">of each total</span></span>
          </label>
          <hr />
          <button type="button" className="gov-flows__menu-item" onClick={onCopy}>{copied ? 'Copied' : 'Copy citation link'}</button>
          {onDownload && <button type="button" className="gov-flows__menu-item" onClick={() => { onDownload(); setOpen(false) }}>Download CSV of every row</button>}
          <hr />
          <SiteLink className="gov-flows__menu-item" to={{ view: 'government' }}>The government diagram</SiteLink>
          <SiteLink className="gov-flows__menu-item" to={{ view: 'government', mode: 'budget', fy }}>Budget: the consolidated statement</SiteLink>
        </div>
      )}
    </div>
  )
}

/**
 * Organization search: a sheet over the page on a phone, a panel under the toolbar on a wide screen.
 * Empty, it offers real starting points: where the reader has been, the year's largest paying
 * ministries and the organizations whose own schedules are collected.
 */
const SearchDialog = ({ onPick, onOverview, onClose, data, fy, trail, current, wanted = null }) => {
  const [query, setQuery] = useState('')
  const input = useRef(null)
  const box = useRef(null)
  const results = useMemo(() => searchMoneyNodes(query), [query])
  const starts = useMemo(() => startingPoints(data, { top: 5 }), [data])
  useEffect(() => { input.current?.focus() }, [])
  useEffect(() => {
    const key = (event) => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); onClose() } }
    globalThis.addEventListener('keydown', key, true)
    return () => globalThis.removeEventListener('keydown', key, true)
  }, [onClose])
  const step = (event) => {
    const items = [...(box.current?.querySelectorAll('.gov-flows__pick') ?? [])]
    const index = items.indexOf(document.activeElement)
    if (event.key === 'ArrowDown') { event.preventDefault(); items[Math.min(items.length - 1, index + 1)]?.focus() }
    if (event.key === 'ArrowUp') { event.preventDefault(); (index <= 0 ? input.current : items[index - 1])?.focus() }
  }
  const recent = [...new Map(trail.filter((entry) => entry.node && entry.node !== current).reverse().map((entry) => [entry.node, entry])).values()].slice(0, 3)
  const Pick = ({ id, name, detail }) => (
    <li>
      <button type="button" className="gov-flows__pick" onClick={() => onPick(id)}>
        <KindMark type={ORG_NODES[id]?.t} />
        <span className="gov-flows__pick-name">{name}</span>
        <span className="gov-flows__pick-detail">{detail}</span>
      </button>
    </li>
  )
  return (
    <div className="gov-flows__search-layer" onPointerDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <div className="gov-flows__search" ref={box} role="dialog" aria-modal="true" aria-label="Choose an organization" onKeyDown={step}>
        <div className="gov-flows__search-bar">
          <SearchGlyph />
          <input
            ref={input} type="search" value={query} autoComplete="off" enterKeyHint="go"
            placeholder="Search ministries, health authorities, Crowns…" aria-label="Search organizations"
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => { if (event.key === 'Enter' && results[0]) onPick(results[0].id) }}
          />
          <button type="button" className="gov-button gov-flows__search-close" onClick={onClose}>Cancel</button>
        </div>
        <div className="gov-flows__search-body">
          {wanted && wanted !== 'overview' && <p className="gov-flows__picks-note">The organization you choose opens on {MEASURES.find((each) => each.id === wanted)?.label.toLowerCase()}.</p>}
          {query
            ? (
              <ul className="gov-flows__picks" aria-label="Organizations found">
                {results.length === 0 && <li className="gov-flows__picks-empty">No organization found under that name or its other recorded names. That is not evidence it was never paid: a payment may be printed under a name not yet matched. Try “Health”, “Hydro” or “School District”.</li>}
                {results.map((result) => <Pick key={result.id} id={result.id} name={result.node.n} detail={`${result.via ? `Found as “${result.via}” · ` : ''}${typeLabel(result.node.t, result.node.k)} · ${coverageSummary(result.node, result.id) || 'no years'}`} />)}
              </ul>
              )
            : (
              <>
                {recent.length > 0 && <>
                  <h2 className="gov-flows__picks-title">Where you have been</h2>
                  <ul className="gov-flows__picks">{recent.map((entry) => <Pick key={entry.node} id={entry.node} name={entry.name} detail={ORG_NODES[entry.node] ? typeLabel(ORG_NODES[entry.node].t, ORG_NODES[entry.node].k) : ''} />)}</ul>
                </>}
                {starts.ministries.length > 0 && <>
                  <h2 className="gov-flows__picks-title">Ministries that paid the most, {fy}</h2>
                  <ul className="gov-flows__picks">{starts.ministries.map((payer) => <Pick key={payer.id} id={payer.id} name={payer.siteName} detail={`${formatCompact(payer.total)} in transfers`} />)}</ul>
                </>}
                {starts.schedules.length > 0 && <>
                  <h2 className="gov-flows__picks-title">Their own supplier schedules, {fy}</h2>
                  <ul className="gov-flows__picks">{starts.schedules.map((payer) => <Pick key={payer.id} id={payer.id} name={payer.name} detail={payer.schedules.map((schedule) => KIND_LABELS[schedule.kind]).join(' and ')} />)}</ul>
                </>}
                <button type="button" className="gov-flows__pick gov-flows__pick--overview" onClick={onOverview}>
                  <span className="gov-flows__pick-name">The province overview, {fy}</span>
                  <span className="gov-flows__pick-detail">Every paying ministry</span>
                </button>
              </>
              )}
        </div>
      </div>
    </div>
  )
}

// ── The province overview ───────────────────────────────────────────────────────────────────────

const OVERVIEW_TOP = 8

/** A paying ministry's published total, with the part paid to organizations the site holds solid. */
const PayerRow = ({ payer, max, onHop, per100 = false, base = 0 }) => {
  const body = (
    <>
      <KindMark type={payer.id ? 'ministry' : null} />
      <span className="gov-flows__row-text">
        <span className="gov-flows__row-name">{payer.siteName ?? payer.name}{!payer.id && <span className="gov-muted"> · not joined to an atlas identity</span>}</span>
        <span className="gov-flows__row-meta"><strong className="gov-flows__num">{shownAmount(payer.total, { per100, base })}</strong><span className="gov-flows__row-kind"> published · {per100 ? `${formatPerHundred(perHundred(payer.matchedTotal, base))} per $100` : formatCompact(payer.matchedTotal)} to organizations the site holds</span></span>
        <span className="gov-flows__payer-track" aria-hidden="true">
          <span className="gov-flows__payer-bar" style={{ width: `${Math.max(0.6, (payer.total / max) * 100)}%` }}>
            <span className="gov-flows__payer-matched" style={{ width: `${payer.total ? (payer.matchedTotal / payer.total) * 100 : 0}%` }} />
          </span>
        </span>
      </span>
    </>
  )
  return (
    <li className="gov-flows__row" data-row="">
      {payer.id
        ? <button type="button" className="gov-flows__row-main" onClick={() => onHop(payer.id)} aria-label={`${payer.siteName}, printed “${payer.name}”: ${formatDollars(payer.total)} published, ${formatDollars(payer.matchedTotal)} to organizations the site holds. Explore its payments.`}>{body}</button>
        : <div className="gov-flows__row-main" data-unjoined="">{body}</div>}
      {payer.id ? <span className="gov-flows__hop gov-flows__hop--static" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16"><path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span> : <span className="gov-flows__hop-space" />}
    </li>
  )
}

const Overview = ({ data, fy, dataB, vs, per100 = false, onHop, onHopMeasure }) => {
  const [all, setAll] = useState(false)
  const schedule = data.schedules.find((each) => each.kind === 'transfer')
  const payers = overviewPayers(data)
  const shown = all ? payers : payers.slice(0, OVERVIEW_TOP)
  const max = Math.max(1, ...payers.map((payer) => payer.total))
  const { schedules } = startingPoints(data)
  const coverage = schedule?.coverage
  const unmatched = unmatchedParts(coverage?.unmatched)
  // Only two years that both hold the Province's schedule are compared: a missing schedule is not a
  // ministry that stopped (or started) paying.
  const compare = useMemo(() => overviewComparison(data, dataB), [data, dataB])
  return (
    <>
      <section className="gov-card gov-flows__group" aria-labelledby="money-overview-title">
        <header className="gov-flows__group-head">
          <h2 className="gov-flows__group-title" id="money-overview-title">Government transfers <span className="gov-muted">· {fy}</span></h2>
          {coverage && <p className="gov-flows__total"><strong className="gov-flows__num">{formatDollars(coverage.total)}</strong> <span>published to every payee of $25,000 or more · {coverage.rows.toLocaleString('en-CA')} rows</span></p>}
          {schedule && <p className="gov-flows__figure-line">Cash paid · {periodRange(schedule.period)}</p>}
        </header>
        {coverage && (
          <div className="gov-flows__coverage-block">
            <div className="gov-flows__strip" role="img" aria-label={`Of ${formatDollars(coverage.total)} published: ${formatDollars(coverage.matchedTotal)} to organizations the site holds, ${formatDollars(coverage.total - coverage.matchedTotal)} to other payees.`}>
              <span data-state="matched" style={{ flexGrow: coverage.matchedTotal, flexBasis: 0 }} />
              <span data-state="unmatched" style={{ flexGrow: coverage.total - coverage.matchedTotal, flexBasis: 0 }} />
            </div>
            <p className="gov-flows__reading">{formatCompact(coverage.matchedTotal)} to {coverage.recipients} organizations the site holds (solid); {formatCompact(coverage.total - coverage.matchedTotal)} to other payees and individuals, not drawn (hatched). Not the Province’s spending: that is the <SiteLink to={{ view: 'government', mode: 'budget', fy }}>Budget view’s statement</SiteLink>.</p>
            {unmatched && (
              <Disclosure className="gov-flows__unmatched-fold" summary={`What the ${formatCompact(coverage.total - coverage.matchedTotal)} not drawn is`}>
                <UnmatchedParts parts={unmatched} />
                <p className="gov-flows__foot">The name-form class is read from words in the printed name (Ltd., Society, City of, Nation, School…): a research queue, not a finding. No payee’s name is shown, since individuals are among them.</p>
              </Disclosure>
            )}
          </div>
        )}
        {!schedule && (
          <div className="gov-flows__empty" data-state="not-collected">
            <p><strong>Not published yet.</strong> The Province’s Government Transfers schedule for {fy} is not published, so no ministry’s transfers are held for it. The year holds only organizations’ own schedules whose period ends in it (below), such as a school district’s July-to-June year.</p>
          </div>
        )}
        {schedule && <h3 className="gov-flows__subheading">Paying ministries, largest first</h3>}
        <ol className="gov-flows__rows gov-flows__rows--list">
          {per100 && coverage && <p className="gov-flows__figure-line">Each ministry per $100 of the {formatDollars(coverage.total)} the schedule publishes, not of government spending</p>}
          {shown.map((payer) => <PayerRow key={`${payer.id}-${payer.name}`} payer={payer} max={max} per100={per100} base={coverage?.total ?? 0} onHop={(id) => onHopMeasure(id, 'transfers', 'out')} />)}
        </ol>
        {payers.length > OVERVIEW_TOP && <button type="button" className="gov-flows__more" aria-expanded={all} onClick={(event) => { if (all) holdScrollFrom(event); setAll((value) => !value) }}>{all ? `Show the largest ${OVERVIEW_TOP}` : `Show all ${payers.length} paying ministries`}</button>}
      </section>
      <section className="gov-card gov-flows__group" aria-labelledby="money-schedules-title">
        <header className="gov-flows__group-head">
          <h2 className="gov-flows__group-title" id="money-schedules-title">Their own supplier and grants schedules <span className="gov-muted">· {fy}</span></h2>
          <p className="gov-flows__figure-line">Each in its own period; never added together</p>
        </header>
        {schedules.length
          ? <ol className="gov-flows__rows gov-flows__rows--list">
            {schedules.map((payer) => (
              <li key={payer.id} className="gov-flows__row" data-row="">
                <button type="button" className="gov-flows__row-main" onClick={() => onHopMeasure(payer.id, 'suppliers', 'out')}>
                  <KindMark type={ORG_NODES[payer.id]?.t} />
                  <span className="gov-flows__row-text">
                    <span className="gov-flows__row-name">{payer.name}</span>
                    {payer.schedules.map((each) => (
                      <span key={each.id} className="gov-flows__row-meta"><strong className="gov-flows__num">{formatCompact(each.coverage.total)}</strong><span className="gov-flows__row-kind"> {KIND_LABELS[each.kind].toLowerCase()} listed · {each.period.label}</span></span>
                    ))}
                  </span>
                </button>
                <span className="gov-flows__hop gov-flows__hop--static" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16"><path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </li>
            ))}
          </ol>
          : <p className="gov-flows__empty">Not collected: no organization’s supplier or grants schedule is collected for {fy}. This does not mean none was paid.</p>}
      </section>
      {compare && (
        <section className="gov-card gov-flows__group" aria-labelledby="money-overview-compare">
          <h2 className="gov-flows__group-title" id="money-overview-compare">{fy} against {vs} <span className="gov-muted">· published totals by paying ministry</span></h2>
          {compare.state === 'compared'
            ? <CompareRows rows={compare.rows} aYear={fy} bYear={vs} onSelectNode={(id) => onHop(id)} onPickEdge={() => {}} all={all} onToggleAll={() => setAll((value) => !value)}
              per100={per100} bases={{ a: coverage?.total ?? 0, b: dataB.schedules.find((each) => each.kind === 'transfer')?.coverage.total ?? 0 }} />
            : (
              <div className="gov-flows__empty" data-state="not-collected">
                <p><strong>Provincial transfer data are not available for this comparison.</strong> The Province’s Government Transfers schedule is not held for {compare.missing.join(' or ')}, so no paying ministry can be compared between {fy} and {vs}. This is a gap in the sources, not a change in payments.</p>
              </div>
              )}
        </section>
      )}
    </>
  )
}

// ── About the figures (said once) ───────────────────────────────────────────────────────────────

/** Beside the title on the landing page; under an organization's figures, where nothing names it, with a label. */
const About = ({ label }) => (
  <InfoDialog title="About these figures" label={label && 'About these figures'}>
    <ul className="gov-budget__about">
      <li><strong>Transfers</strong> are cash ministries paid in the fiscal year, from the Province’s Government Transfers schedule; <strong>supplier payments</strong> are what a body lists in its own schedule for that schedule’s period: cash paid where the document says so or its words show it, and otherwise what the document says (one college lists “payments made and/or invoices received”; two grants lists do not say whether their amounts were paid). <strong>Grants and contributions</strong> a body prints as a schedule of their own are shown apart from its supplier payments. None is expense or revenue recognized; each figure line names its measure, and the evidence says where it comes from.</li>
      <li><strong>Organization accounts</strong> are accrual lines of one audited statement: revenue recognized and expense recorded. They are categories, not organizations.</li>
      <li>Nothing is added across schedules or organizations. A ministry pays a health authority, which pays BC Hydro: both are shown; their sum means nothing, and neither is traced into the other.</li>
      <li>Each schedule keeps its own period and label. A payer or payee is joined to the atlas identity standing in that period, and the printed names stay beside the site’s names.</li>
      <li>What is published but not matched, under the threshold, or not collected is stated with each perspective and never drawn as a recipient.</li>
      <li><SiteLink to={{ view: 'grants' }}>Federal grants and contributions</SiteLink> lists Ottawa’s reported agreement values separately from these provincial accounts.</li>
      <li>Figures are as first published. A restatement would be a separate, labelled record.</li>
    </ul>
    <p>Research: <code>research/finance/README.md</code>, sections A, B, D and E. Data release <code>{MONEY_RELEASE}</code> (a fingerprint of the data, cited in shared links and exports), checked {MONEY_CHECKED}.</p>
  </InfoDialog>
)

// ── The organization (panel on a wide screen, header on a phone) ───────────────────────────────

/** Where the reader came from: the organizations hopped through, each a step Back. */
const Trail = ({ trail, compact }) => {
  if (!trail.length) return null
  const shown = compact ? trail.slice(-1) : trail.slice(-3)
  const skipped = trail.length - shown.length
  return (
    <nav className="gov-flows__trail" aria-label="Where you came from">
      {shown.map((entry, at) => {
        const back = shown.length - at + (compact ? 0 : 0)
        return (
          <button key={`${entry.node}-${at}`} type="button" className="gov-flows__trail-step" onClick={() => globalThis.history?.go(-back)}>
            {at === shown.length - 1 && <span aria-hidden="true">← </span>}{entry.name}
          </button>
        )
      })}
      {skipped > 0 && <span className="gov-muted gov-flows__trail-more">and {skipped} before</span>}
    </nav>
  )
}

/**
 * The organization: a panel on a wide screen, a header on a phone. `tight` (a short or very narrow
 * screen) makes it one compact line, the mark small beside the name with its type and atlas link,
 * and its coverage goes below the rows (`coverageBelow` links to it), so the rows start on the
 * first screen. On a wide screen the main pane carries the page's heading, so the panel's is h2.
 */
/**
 * What the site holds for the organization, kind by kind: statements, transfers, its own schedules,
 * its appearances in others', salaries. A held kind opens its perspective (or the Salaries view); a
 * kind with nothing reads "none collected", never a zero. Each kind is a different measure.
 */
const Holdings = ({ node, fy, measure, dir, onOpen, folded }) => {
  const items = holdingsOf(node, { salaries: MONEY_SALARIES })
  if (!items.length) return null
  const list = (
    <dl className="gov-flows__holdings">
      {items.map((item) => {
        // A holding not held in the year on screen opens the period it names, and says so.
        const targets = holdingTargets(item, fy)
        const onScreen = item.measure === measure && (!item.dir || item.dir === dir) && !targets.length
        const sentence = (text) => `${text[0].toUpperCase()}${text.slice(1)}${/[.)]$/.test(text) ? '' : '.'}`
        const detail = [item.value && item.value !== item.short ? sentence(item.value) : null, targets.length ? `None for ${fy}.` : null].filter(Boolean)
        const action = !item.value
          ? null
          : targets.length
            ? targets.map((target) => (
              <button key={`${target.fy}-${target.text}`} type="button" className="gov-link-button" onClick={() => onOpen(item.measure, item.dir, target.fy)} aria-label={`${target.text}${target.note ? `, ${target.note}` : ''} (none for ${fy})`}>
                <Years text={target.text} />{target.note && <span className="gov-muted"> · {datesInText(target.note)}</span>} →
              </button>
            ))
            : item.measure
              ? onScreen
                ? <span className="gov-muted">On screen</span>
                : <button type="button" className="gov-link-button" onClick={() => onOpen(item.measure, item.dir)}>Show <Years text={fy} /> →</button>
              : item.salaries
                ? <SiteLink to={{ view: 'salaries', employer: item.salaries }}>Open in Salaries →</SiteLink>
                : null
        return (
          <div key={item.key} className="gov-flows__holding" data-held={item.value ? '' : undefined}>
            <dt>
              {detail.length > 0
                // The last word and the "i" stay together, so the "i" never wraps onto a line alone.
                ? <>{item.label.split(' ').slice(0, -1).join(' ')} <span className="gov-flows__nowrap">{item.label.split(' ').at(-1)}<InfoTip label={`About ${item.label.toLowerCase()}`}><Years text={detail.join(' ')} /></InfoTip></span></>
                : item.label}
            </dt>
            <dd className="gov-flows__holding-span">{item.short ? <Years text={item.short} /> : 'None collected'}</dd>
            {action && <dd className="gov-flows__holding-actions">{action}</dd>}
          </div>
        )
      })}
    </dl>
  )
  return folded
    ? <Disclosure className="gov-flows__holdings-fold" summary="What the site holds">{list}</Disclosure>
    : <section className="gov-flows__holdings-block" aria-label="What the site holds"><h3 className="gov-flows__subheading">What the site holds</h3>{list}</section>
}

/** Years such as 2016-17 never break at their hyphen. */
const Years = ({ text }) => String(text).split(/(\d{4}-\d{2})/).map((part, at) => (at % 2 ? <span key={at} className="gov-flows__nowrap">{part}</span> : part))

const OrgContext = ({ node, data, fy, measure, dir, logo, trail, compact, tight, coverage, coverageBelow, perspectiveNote, panel, onOpen }) => {
  const orgType = typeOf(node, data)
  const atlas = atlasPlace(node, orgType, fy, { relatedPlace: relatedBodyPlace, presentYear: PRESENT_YEAR })
  const Heading = panel ? 'h2' : 'h1'
  const titleId = panel ? 'money-org-panel-title' : 'money-org-title'
  // An entity outside the atlas goes by its own legal form ("Public library association"), and says
  // how it stands to government; its role in the schedules (payer, payee) is read from its rows.
  const kind = typeLabel(orgType, ORG_NODES[node]?.k)
  const control = CONTROL_LABELS[ORG_NODES[node]?.g]
  const grants = grantsAtMoney(node)
  const salaries = ORG_NODES[node]?.l ? { view: 'salaries', employer: ORG_NODES[node].l } : null
  const profile = ORG_NODES[node]?.p ? <> <SiteLink to={{ view: 'gallery', subject: ORG_NODES[node].p }}>Its profile in the register →</SiteLink></> : null
  const outside = <><span className="gov-muted">Not an atlas organization: held as a financial counterparty the schedules name.{control ? ` ${control}` : ''}</span>{profile}</>
  const link = atlas
    ? <SiteLink to={atlas}>Atlas record and history →</SiteLink>
    : salaries
      ? <>{outside} <SiteLink to={salaries}>Its salaries →</SiteLink></>
      : outside
  return (
    <section className="gov-card gov-flows__org" aria-labelledby={titleId} data-compact={compact ? '' : undefined} data-tight={tight ? '' : undefined}>
      <Trail trail={trail} compact={compact} />
      <div className="gov-flows__org-id">
        <Mark logo={logo} />
        <div className="gov-flows__org-text">
          {!tight && <p className="gov-eyebrow">{kind}</p>}
          <Heading className="gov-flows__org-name" id={titleId}>{nameOf(node, data)}</Heading>
          {!compact && !onOpen && <p className="gov-flows__org-years">{coverageSummary(ORG_NODES[node], node) || 'No reported payment collected'}</p>}
          {tight
            ? (
              <p className="gov-flows__org-links gov-flows__org-line">
                <span className="gov-muted">{kind}</span>
                {atlas && <> · <SiteLink to={atlas}>Atlas record →</SiteLink></>}
                {!atlas && salaries && <> · <SiteLink to={salaries}>Salaries →</SiteLink></>}
                {grants && <> · <SiteLink to={grants}>Federal grants →</SiteLink></>}
                {coverageBelow && <> · <a href="#money-coverage" onClick={(event) => { event.preventDefault(); document.getElementById('money-coverage')?.scrollIntoView({ block: 'start' }) }}>Coverage ↓</a></>}
                {onOpen && <> · <a href="#money-holdings" onClick={(event) => { event.preventDefault(); const card = document.getElementById('money-holdings'); card?.querySelector('details')?.setAttribute('open', ''); card?.scrollIntoView({ block: 'start' }) }}>What the site holds ↓</a></>}
              </p>
              )
            : <p className="gov-flows__org-links">{link}{grants && <> <SiteLink to={grants}>Federal grants →</SiteLink></>}</p>}
        </div>
      </div>
      {onOpen && !tight && <Holdings node={node} fy={fy} measure={measure} dir={dir} onOpen={onOpen} folded={compact} />}
      {perspectiveNote}
      {coverage}
      {!compact && <About />}
    </section>
  )
}

// ── The page ────────────────────────────────────────────────────────────────────────────────────

const ACCOUNT_STATES = {
  summary: 'Only the Public Accounts’ Adjusted Net Income table row is collected for this year: revenue and expense in $ millions, with no lines.',
  statement: 'The audited statement is published for this year, but its lines are not transcribed here.',
  none: 'No statement of operations is collected for this organization for this year.'
}

const SHORT_LABELS = { overview: 'Overview', transfers: 'Transfers', accounts: 'Accounts', suppliers: 'Suppliers and grants' }
const PHONE_LABELS = { overview: 'Overview', transfers: 'Transfers', accounts: 'Accounts', suppliers: 'Suppliers' }

/**
 * @param {object} props
 * @param {(view: string) => void} props.onChangeView
 * @param {'light' | 'dark'} props.themeName
 * @param {() => void} props.onToggleTheme
 */
export const MoneyFlowsView = ({ onChangeView, themeName, onToggleTheme }) => {
  const [place, setPlace] = useState(() => readMoneyPlace(globalThis.location?.search ?? ''))
  const { fy, node, measure, dir, vs, per100, all, edge, show } = place
  const phone = useMedia('(max-width: 479px)')
  const wide = useMedia('(min-width: 1024px)')
  // A short or very narrow screen (a 320px phone, a phone on its side): the organization is one
  // line and its coverage follows the rows. moneyFlows.css tightens the same screens.
  const tight = useMedia('(max-width: 359px), (max-width: 1023px) and (max-height: 700px)') && !wide
  const push = useRef(null)
  const [trail, setTrail] = useState(() => readTrail(globalThis.history?.state))
  const [copied, setCopied] = useState(false)
  const [searching, setSearching] = useState(false)
  // The perspective a reader chose before any organization (a perspective button on the overview, or
  // a link that names one without an organization): the organization they then pick opens in it.
  const [wanted, setWanted] = useState(() => place.want ?? null)
  const orgButton = useRef(null)
  const lastRow = useRef(null)
  const [stageRef, stageWidth] = useWidth()
  // On a narrow toolbar the perspectives scroll sideways: the chosen one is kept in view.
  const measuresRef = useRef(null)
  useLayoutEffect(() => {
    const track = measuresRef.current
    const chosen = track?.querySelector('[aria-pressed="true"]')
    if (!track || !chosen || track.scrollWidth <= track.clientWidth) return
    const left = chosen.offsetLeft - track.offsetLeft
    if (left < track.scrollLeft || left + chosen.offsetWidth > track.scrollLeft + track.clientWidth) track.scrollLeft = left - 8
  }, [measure])
  // The toolbar's height, so the wide screen's panel sticks just under it.
  const barRef = useRef(null)
  const [barHeight, setBarHeight] = useState(52)
  useLayoutEffect(() => {
    const bar = barRef.current
    if (!bar || typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(() => setBarHeight(bar.offsetHeight))
    observer.observe(bar)
    return () => observer.disconnect()
  }, [])

  // The address follows the view. Going to another organization is a step Back can undo, and the
  // entry it makes carries the trail that led to it.
  useEffect(() => {
    if (!globalThis.location) return
    const url = new URL(globalThis.location.href)
    url.search = searchFor({ ...moneyParams(place), ...(place.data ? { data: place.data } : {}) })
    const step = push.current
    writeHistory(url, step ? { state: { ...(globalThis.history?.state ?? {}), moneyTrail: step } } : { replace: true })
    push.current = null
  }, [place])

  const update = useCallback((patch) => {
    setPlace((current) => ({ ...current, data: null, ...patch }))
  }, [])

  // A year before the payment files begin (accounts reach back to 1999-00) has no year file to load.
  const year = useJson(FISCAL_YEARS.includes(fy) ? `money/${fy}.json` : null)
  const other = useJson(vs && FISCAL_YEARS.includes(vs) ? `money/${vs}.json` : null)
  // While another year loads, the last one stays on screen, dimmed, so nothing jumps. Once the load
  // has failed (or the year has no file) it is not shown: another year's figures under this year's
  // label would read as this year's.
  const data = year.data ?? (year.loading ? year.previous : null)
  const pending = year.loading && Boolean(year.previous)
  const dataB = other.data
  const finance = node ? FINANCE_INDEX[node] : null
  const record = useJson(measure === 'accounts' && finance ? `finance/${node}.json` : null)
  // A ministry's or office's votes are their own record: estimates and the expense recorded against
  // them, never a payment edge and never part of a statement of operations.
  const accountNow = measure === 'accounts' && record.data ? accountsFor(record.data, fy) : null
  const estimatesOnly = accountNow?.state === 'estimates'
  const logo = useLogo(node, themeName)
  const orgName = node ? nameOf(node, data) : null
  const orgType = node ? typeOf(node, data) : null
  usePageTitle([place.unknownNode ? 'Organization not found' : orgName, 'Money flows'])

  /** Goes to an organization (or the overview): one history entry, the place left added to the trail. */
  const go = useCallback((patch) => {
    const onOverview = !place.node || place.measure === 'overview'
    const next = trailAfter(trail, { ...place, node: onOverview ? null : place.node }, onOverview ? 'Province overview' : nameOf(place.node, data))
    push.current = next
    setTrail(next)
    setSearching(false)
    setPlace((current) => ({ ...current, data: null, edge: null, all: false, unknownNode: null, ...patch }))
    globalThis.scrollTo?.({ top: 0 })
  }, [place, data, trail])
  const selectNode = useCallback((id, measureWanted, dirWanted) => {
    if (!id) return
    const nextMeasure = measureWanted ?? measureFor(id, measure, fy)
    const nextYear = clampYear(fy, nextMeasure)
    go({ node: id, measure: nextMeasure, fy: nextYear, vs: vs && yearsFor(nextMeasure).includes(vs) && vs !== nextYear ? vs : null, dir: dirWanted ?? defaultDirection(id, nextMeasure, nextYear) })
  }, [go, measure, fy, vs])
  const toOverview = useCallback(() => go({ measure: 'overview', fy: clampYear(fy, 'overview'), vs: vs && FISCAL_YEARS.includes(vs) ? vs : null }), [go, fy, vs])

  const setMeasure = (next, event) => {
    if (next === measure) return
    if (event) holdScrollFrom(event)
    // Another perspective may not reach the year (accounts go back to 1999-00, payments to 2006-07).
    const nextYear = clampYear(fy, next)
    update({ measure: next, fy: nextYear, vs: vs && yearsFor(next).includes(vs) && vs !== nextYear ? vs : null, dir: defaultDirection(node, next, nextYear), edge: null, all: false })
  }
  // A kind in the holdings panel opens its perspective, from the side it names: in the year on screen,
  // or in the year of the schedule it names when the year on screen does not hold it.
  const openHolding = useCallback((next, nextDir, wantedYear) => {
    const nextYear = wantedYear ?? clampYear(fy, next)
    update({ measure: next, fy: nextYear, vs: vs && yearsFor(next).includes(vs) && vs !== nextYear ? vs : null, dir: nextDir ?? defaultDirection(node, next, nextYear), edge: null, all: false })
  }, [fy, vs, node, update])
  const setYear = (next) => { if (next) update({ fy: next, vs: vs === next ? null : vs, edge: null }) }
  // A row chosen from the keyboard hands the focus to its evidence's heading once that is drawn.
  const focusEvidence = useRef(false)
  const pickEdge = useCallback((key, { keyboard = false } = {}) => {
    lastRow.current = document.activeElement?.closest?.('[data-row], tr')?.querySelector('[data-row-main], button') ?? document.activeElement
    focusEvidence.current = keyboard
    update({ edge: key })
  }, [update])
  const closeEvidence = useCallback(() => {
    update({ edge: null })
    const target = lastRow.current
    requestAnimationFrame(() => { if (target?.isConnected) target.focus({ preventScroll: true }) })
  }, [update])

  const placeOf = useCallback((id) => atlasPlace(id, typeOf(id, data), fy, { relatedPlace: relatedBodyPlace, presentYear: PRESENT_YEAR }), [data, fy])

  // The perspective's groups for the year on screen, and for the year compared.
  const flowing = Boolean(node) && (measure === 'transfers' || measure === 'suppliers')
  const groups = useMemo(() => (flowing ? flowGroups(data, node, measure, dir) : []), [flowing, data, node, measure, dir])
  const states = useMemo(() => (flowing ? coverageStates({ data, id: node, measure, direction: dir, groups }) : []), [flowing, data, node, measure, dir, groups])
  const identityB = useMemo(() => {
    if (!flowing || !dataB || !node) return null
    const found = identityInYear(node, dataB, measure, dir)
    const options = found.ids.map((id) => ({ id, groups: flowGroups(dataB, id, measure, dir) }))
      .sort((a, b) => b.groups.reduce((sum, group) => sum + group.total, 0) - a.groups.reduce((sum, group) => sum + group.total, 0))
    return { ...found, options, chosen: options[0] ?? null }
  }, [flowing, dataB, node, measure, dir])
  // The focus organization's id in the year compared: itself, or the identity the lineage joins it to.
  const focusB = identityB?.chosen?.id ?? node
  const compareGaps = useMemo(() => (identityB ? comparisonGaps({ dataA: data, dataB, focusA: node, focusB, measure, direction: dir }) : []), [identityB, data, dataB, node, focusB, measure, dir])
  const compareRows = useMemo(() => {
    if (!identityB) return null
    const rowsA = groups.flatMap((group) => group.rows)
    const rowsB = (identityB.chosen?.groups ?? []).flatMap((group) => group.rows)
    const held = {
      a: (row) => holdsScheduleFor(data, row, { focus: node, direction: dir }),
      b: (row) => holdsScheduleFor(dataB, row, { focus: focusB, direction: dir })
    }
    return alignYears(rowsA, rowsB, { aYear: fy, bYear: vs, held })
  }, [identityB, groups, fy, vs, data, dataB, node, focusB, dir])

  // Per $100 in a comparison divides each year by its own total: only where each year has one group.
  const compareBases = useMemo(() => {
    const groupsB = identityB?.chosen?.groups ?? []
    return groups.length === 1 && groupsB.length === 1 ? { a: groups[0].total, b: groupsB[0].total } : null
  }, [groups, identityB])

  // What the evidence shows.
  const evidence = useMemo(() => {
    if (!edge) return null
    if (edge.startsWith('other:')) {
      // By the group's key, which names its kind and schedule or period, so a shared link that names
      // a group no longer drawn shows nothing rather than another group's remainder.
      const group = groups.find((each) => each.key === edge.slice(6))
      const { other: rest } = group ? visibleRows(group.rows, { all }) : {}
      return rest ? { kind: 'other', group, other: rest } : null
    }
    if (/^(rev|exp):\d+$/.test(edge)) {
      const account = accountsFor(record.data, fy)
      if (account.state !== 'lines') return null
      const [side, at] = edge.split(':')
      const line = (side === 'rev' ? account.breakdown.revenue : account.breakdown.expense)[Number(at)]
      return line ? { kind: 'line', line, side: side === 'rev' ? 'revenue' : 'expense', breakdown: account.breakdown } : null
    }
    const found = findEdge(edge, data, dataB)
    if (!found) return null
    const allGroups = [...groups, ...(identityB?.chosen?.groups ?? [])]
    const row = allGroups.flatMap((group) => group.rows).find((each) => each.edges.some((one) => edgeKey(one) === edge)) ?? null
    return { kind: 'edge', ...found, row }
  }, [edge, groups, all, record.data, fy, data, dataB, identityB])

  // Escape closes the evidence on a wide screen (the sheet closes itself on a phone), and focus goes
  // back to the row that opened it.
  useEffect(() => {
    if (!evidence || !wide) return undefined
    const key = (event) => { if (event.key === 'Escape' && !event.defaultPrevented) closeEvidence() }
    globalThis.addEventListener('keydown', key)
    return () => globalThis.removeEventListener('keydown', key)
  }, [evidence, wide, closeEvidence])

  useEffect(() => {
    if (!evidence || !focusEvidence.current) return undefined
    focusEvidence.current = false
    const frame = requestAnimationFrame(() => document.getElementById('money-evidence-title')?.focus({ preventScroll: true }))
    return () => cancelAnimationFrame(frame)
  }, [evidence])

  // On a phone, the chosen row stays in sight above the sheet.
  useEffect(() => {
    if (wide || !edge) return
    // The row that opened it, or, for a shared link, the chosen row.
    const row = (lastRow.current?.isConnected ? lastRow.current : null)?.closest?.('[data-row], tr') ?? document.querySelector('.gov-flows__stage [data-row][data-selected], .gov-flows__stage tr[data-selected]')
    if (!row?.isConnected) return
    const box = row.getBoundingClientRect()
    const limit = globalThis.innerHeight * 0.55 - 12
    if (box.bottom > limit) globalThis.scrollBy?.({ top: box.bottom - limit, behavior: globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }, [edge, wide, data])

  const copyCitation = async () => {
    const url = new URL(globalThis.location.href)
    url.search = searchFor(moneyParams(place, { withData: true }))
    try {
      await globalThis.navigator.clipboard.writeText(url.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      globalThis.prompt?.('Copy this link', url.href)
    }
  }
  const download = flowing && groups.some((group) => group.rows.length)
    ? () => saveText(csvText(EDGES_CSV_HEADER, edgesCsvRows(groups, { focusId: node, data })), `money-${measure}-${dir}-${node}-${fy}.csv`)
    : null

  const has = useMemo(() => yearsWithData(node, measure, { finance }), [node, measure, finance])
  const measureLabel = MEASURES.find((each) => each.id === measure).label
  const landing = !node || measure === 'overview'
  const ribbons = stageWidth >= 560
  const inSheet = !wide

  // The toolbar is one Tab stop (its role says so), the arrow keys move inside it; so are the
  // direction and the flow-or-table switch. Disabled steps are skipped.
  const years = yearsFor(measure)
  const bar = useArrowGroup('org', ['org', ...MEASURES.map((each) => `m:${each.id}`), ...(stepYear(fy, -1, years) ? ['prev'] : []), 'year', ...(stepYear(fy, 1, years) ? ['next'] : []), 'opts'])
  const dirGroup = useArrowGroup(dir, ['out', 'in'])
  const showGroup = useArrowGroup(show, ['flow', 'table'])
  const skipLabel = landing ? 'Skip to the paying ministries' : measure === 'accounts' ? 'Skip to the statement' : 'Skip to the payments'
  /** The skip link: to the row Tab would reach first in the main pane, or its first control when it has no rows. */
  const skip = (event) => {
    event.preventDefault()
    const stage = stageRef.current
    if (!stage) return
    const control = ':is(button:not(:disabled), a[href], summary):not([tabindex="-1"])'
    const target = stage.querySelector('[data-row-main][tabindex="0"]') ?? stage.querySelector(`.gov-flows__group ${control}`) ?? stage.querySelector(control)
    target?.focus()
  }

  const evidencePanel = evidence && (
    evidence.kind === 'edge'
      ? <EdgeEvidence edge={evidence.edge} schedule={evidence.schedule} data={evidence.data} row={evidence.row} focusId={node} focusName={orgName} place={placeOf} onSelectNode={(id) => selectNode(id)} onPickEdge={pickEdge} onClose={closeEvidence} inSheet={inSheet} />
      : evidence.kind === 'other'
        ? <OtherEvidence other={evidence.other} group={evidence.group} focusName={orgName} onPickEdge={pickEdge} onExpand={() => update({ all: true, edge: null })} onClose={closeEvidence} inSheet={inSheet} />
        : <LineEvidence line={evidence.line} side={evidence.side} breakdown={evidence.breakdown} focusName={orgName} onClose={closeEvidence} inSheet={inSheet} />
  )

  // Said once: when nothing is listed, the stage's empty state says why, and the coverage is not repeated beside it.
  const empty = groups.length === 0 || groups.every((group) => !group.rows.length && !group.total)
  const coverage = flowing && data && states.length > 0 && !empty && <Coverage states={states} per100={per100} folded={!wide && !tight} />
  const org = node && !landing && (
    <OrgContext node={node} data={data} fy={fy} measure={measure} dir={dir} logo={logo} trail={trail} compact={!wide} tight={tight} panel={wide} coverage={tight ? null : coverage} coverageBelow={tight && Boolean(coverage)} onOpen={openHolding} />
  )
  // On a tight screen the holdings follow the rows too, folded, so statements, other periods and
  // salaries stay one tap away; a holding opened from there goes back to the top to show it.
  const holdingsCard = tight && node && !landing && (
    <section className="gov-card gov-flows__holdings-card" id="money-holdings" aria-label="What the site holds">
      <Holdings node={node} fy={fy} measure={measure} dir={dir} folded onOpen={(...args) => { openHolding(...args); globalThis.scrollTo?.({ top: 0 }) }} />
    </section>
  )
  // On a tight screen the coverage follows the rows, in the page and one tap from the header (rule E).
  const coverageCard = tight && coverage && (
    <section className="gov-card gov-flows__coverage-card" id="money-coverage" aria-labelledby="money-coverage-title">
      <h2 className="gov-flows__group-title" id="money-coverage-title">Coverage <span className="gov-muted">· what is and is not counted</span></h2>
      {coverage}
    </section>
  )
  const intro = (
    <section className="gov-card gov-flows__intro" aria-labelledby="money-title">
      <Trail trail={trail} compact={!wide} />
      <p className="gov-eyebrow">Reported payments · {FISCAL_YEARS[0]} to {FISCAL_YEARS.at(-1)}</p>
      <div className="ui-titled">
        {wide ? <h2 className="gov-flows__org-name">Money flows</h2> : <h1 className="gov-flows__org-name" id="money-title">Money flows</h1>}
        <About />
      </div>
      <p className="gov-flows__intro-text">Follow an organization’s reported payments, one printed row of a published schedule at a time. Start below, or choose an organization above.</p>
    </section>
  )

  const flowHead = (
    <div className="gov-flows__stage-head">
      {flowing && (
        <div className="segmented gov-segmented gov-flows__direction" role="group" aria-label="Direction" onKeyDown={dirGroup.onKeyDown} onFocus={dirGroup.onFocus}>
          <button type="button" data-roving="out" tabIndex={dirGroup.tabIndexFor('out')} aria-pressed={dir === 'out'} onClick={(event) => { holdScrollFrom(event); update({ dir: 'out', edge: null, all: false }) }}>Paid by it</button>
          <button type="button" data-roving="in" tabIndex={dirGroup.tabIndexFor('in')} aria-pressed={dir === 'in'} onClick={(event) => { holdScrollFrom(event); update({ dir: 'in', edge: null, all: false }) }}>Paid to it</button>
        </div>
      )}
      {(vs || per100) && (
        <div className="gov-flows__chips">
          {vs && <button type="button" className="gov-flows__chip" onClick={() => update({ vs: null })} aria-label={`Stop comparing with ${vs}`}>Compared with {vs} <span aria-hidden="true">×</span></button>}
          {per100 && <button type="button" className="gov-flows__chip" onClick={() => update({ per100: false })} aria-label="Show dollars, not per $100">Per $100 of each total <span aria-hidden="true">×</span></button>}
        </div>
      )}
      {!vs && !estimatesOnly && (
        <div className="segmented gov-segmented gov-flows__show" role="group" aria-label="Show as" onKeyDown={showGroup.onKeyDown} onFocus={showGroup.onFocus}>
          <button type="button" data-roving="flow" tabIndex={showGroup.tabIndexFor('flow')} aria-pressed={show === 'flow'} onClick={(event) => { holdScrollFrom(event); update({ show: 'flow' }) }}>{measure === 'accounts' ? (ribbons ? 'Chart' : 'List') : ribbons ? 'Flow' : 'List'}</button>
          <button type="button" data-roving="table" tabIndex={showGroup.tabIndexFor('table')} aria-pressed={show === 'table'} onClick={(event) => { holdScrollFrom(event); update({ show: 'table' }) }}>Table</button>
        </div>
      )}
    </div>
  )

  const flows = data && flowing && (
    vs && compareRows
      ? (
        <section className="gov-card gov-flows__group" aria-labelledby="money-flow-title">
          <h2 className="gov-flows__group-title" id="money-flow-title">{measureLabel}: {fy} against {vs}</h2>
          {per100 && !compareBases && <p className="gov-notice">Per $100 needs one total in each year; this comparison has more than one schedule in a year, which are never added together, so it is shown in dollars.</p>}
          <CompareRows
            rows={compareRows} aYear={fy} bYear={vs} onSelectNode={(id) => selectNode(id)} onPickEdge={pickEdge} selected={edge}
            per100={per100} bases={compareBases}
            all={all} onToggleAll={() => update({ all: !all })}
            focusNote={compareGaps.length
              ? compareGaps.map((gap, at) => <p key={at} className="gov-notice" data-gap={gap.state}>{datesInText(gap.text)}</p>)
              : identityB && !identityB.same && (
              identityB.chosen
                ? <p className="gov-notice">In {vs} this {orgType === 'ministry' ? 'ministry' : 'organization'} paid or was paid under a different identity: <strong>{nameOf(identityB.chosen.id, dataB)}</strong> (<code>{identityB.chosen.id}</code>), which the atlas’s lineage joins to {orgName}. {identityB.options.length > 1 ? `The lineage also leads to ${identityB.options.slice(1).map((option) => nameOf(option.id, dataB)).join(', ')}; the largest is compared, the others are not merged into it.` : 'The two are compared side by side, not merged.'}</p>
                : <p className="gov-notice">{orgName} has no rows in {vs}, under this identity or any the atlas’s lineage joins it to. That is not a cut: it may not have existed, or not been collected.</p>
            )}
          />
        </section>
        )
      : empty
        ? (
          <section className="gov-card gov-flows__group" aria-labelledby="money-flow-title">
            <h2 className="gov-flows__group-title" id="money-flow-title">{measureLabel} <span className="gov-muted">· {dir === 'out' ? 'paid by it' : 'paid to it'}, {fy}</span></h2>
            <div className="gov-flows__empty" data-state={states.some((state) => state.state === 'not-collected') ? 'not-collected' : 'none'}>
              {states.filter((state) => state.state === 'not-collected' || state.state === 'none').map((state, at) => <p key={at}>{state.text}</p>)}
              {!states.some((state) => state.state === 'not-collected' || state.state === 'none') && <p>No matched row to list for {fy}.</p>}
            </div>
          </section>
          )
        : groups.map((group, at) => {
          const { shown, other: rest, notDrawn } = visibleRows(group.rows, { all })
          const drawn = [...shown, ...(rest ? [rest] : [])].reduce((sum, row) => sum + row.amount, 0)
          const canCollapse = all && group.rows.filter((row) => row.amount > 0).length > 11
          return (
            <section key={group.key} className="gov-card gov-flows__group" data-kind={group.kind} aria-labelledby={`money-group-${at}`}>
              <header className="gov-flows__group-head">
                <h2 className="gov-flows__group-title" id={at === 0 ? 'money-flow-title' : `money-group-${at}`}>{KIND_LABELS[group.kind]} <span className="gov-muted">· {group.period.label}</span></h2>
                <p className="gov-flows__total">
                  <strong className="gov-flows__num">{per100 ? '$100.00' : formatDollars(group.total, group.cents)}</strong>{' '}
                  <span>{scopeShort(group)}</span>
                </p>
                <p className="gov-flows__figure-line">{figureLine(group)}{per100 && <> · each row per $100 of {formatDollars(group.total, group.cents)}, not of government spending</>}</p>
              </header>
              {show === 'table'
                ? <FlowTable group={group} focusName={orgName} per100={per100} selected={edge} onSelect={(row, options) => pickEdge(edgeKey(row.edges[0]), options)} onHop={(id) => selectNode(id)} />
                : shown.length === 1 && !rest && !vs
                  ? <OneFlow group={group} row={shown[0]} focusName={orgName} per100={per100} selected={edge} onSelect={(row, options) => pickEdge(edgeKey(row.edges[0]), options)} onHop={(id) => selectNode(id)} />
                  : shown.length > 0 || rest
                  ? <FlowRows
                    group={group} focusName={orgName} shown={shown} other={rest} per100={per100} selected={edge} ribbons={ribbons}
                    onSelect={(row, options) => pickEdge(edgeKey(row.edges[0]), options)}
                    onHop={(id) => selectNode(id)}
                    onExpand={() => update({ all: true, edge: null })}
                  />
                  : <p className="gov-flows__empty">No matched row to list: the coverage says what the schedule holds.</p>}
              {show !== 'table' && canCollapse && (
                <button type="button" className="gov-flows__more" aria-expanded="true" onClick={(event) => {
                  // The list shrinks above the reader: bring its group's head back into view rather than leave them past its end.
                  const section = event.currentTarget.closest('section')
                  update({ all: false, edge: null })
                  requestAnimationFrame(() => { if (section && section.getBoundingClientRect().top < 0) section.scrollIntoView({ block: 'start' }) })
                }}>
                  Show the largest 10 and group the rest
                </button>
              )}
              {notDrawn.length > 0 && show !== 'table' && <p className="gov-flows__foot">{notDrawn.length} {notDrawn.length === 1 ? 'row is' : 'rows are'} nil or negative as printed: in the table.{Math.round(drawn * 100) !== Math.round(group.total * 100) ? ` Listed above: ${formatDollars(drawn, group.cents)}; the total includes ${notDrawn.length === 1 ? 'it' : 'them'}.` : ''}</p>}
            </section>
          )
        })
  )

  const accounts = measure === 'accounts' && node && !estimatesOnly && (
    <section className="gov-card gov-flows__group" aria-labelledby="money-accounts-title">
      <header className="gov-flows__group-head">
        <h2 className="gov-flows__group-title" id="money-accounts-title">Statement of operations <span className="gov-muted">· {fy}</span></h2>
        <p className="gov-flows__figure-line">Accrual · printed totals <InfoTip label="About these figures">Categories of the organization’s own audited statement of operations: revenue it recognized and expense it recorded. Not payments to or from other organizations.</InfoTip></p>
      </header>
      {!finance && <AccountsState state="none" orgType={orgType} />}
      {finance && record.loading && <p className="gov-muted" role="status">Loading its Public Accounts records…</p>}
      {finance && record.error && <p className="gov-money__warning" role="alert">Its records could not be loaded. <button type="button" className="gov-link-button" onClick={record.retry}>Retry</button></p>}
      {record.data && <Accounts record={record.data} fy={fy} vs={vs} selected={edge} onPick={pickEdge} orgType={orgType} show={show} wideChart={ribbons} per100={per100} />}
    </section>
  )
  const estimatesCard = measure === 'accounts' && node && accountNow?.estimates && (
    <section className="gov-card gov-flows__group" aria-labelledby="money-estimates-title">
      <header className="gov-flows__group-head">
        <h2 className="gov-flows__group-title" id="money-estimates-title">Estimates against actual expense <span className="gov-muted">· {fy}</span></h2>
        <p className="gov-flows__figure-line">Voted appropriations · $ thousands as printed <InfoTip label="About these figures">The authority to spend that the Legislative Assembly voted, and the expense recorded against it: not payments to or from other organizations. Votes only: statutory appropriations and special accounts are not in this schedule.</InfoTip></p>
      </header>
      <Estimates estimates={accountNow.estimates} other={vs ? accountsFor(record.data, vs).estimates : null} vs={vs} />
    </section>
  )

  return (
    <div className="gov gov-budget gov-flows" data-theme={themeName} data-sheeted={!wide && evidencePanel ? '' : undefined} data-tight={tight ? '' : undefined} style={{ '--flows-bar': `${barHeight}px` }}>
      <a className="gov-flows__skip" href="#money-main" onClick={skip}>{skipLabel}</a>
      <nav className="gov-card gov-breadcrumb" aria-label="Breadcrumb">
        <SunGlyph fill={themeName === 'dark' ? '#fcba19' : '#e8a412'} />
        <strong className="gov-breadcrumb__site"><span className="masthead__prefix">Province of </span>BC</strong>
        <span className="gov-muted" aria-hidden="true">/</span>
        <ViewSwitcher view="government" onChange={onChangeView} className="gov-breadcrumb__views" compact={phone} />
        <span className="gov-muted" aria-hidden="true">/</span>
        <span className="gov-breadcrumb__page" aria-current="page">Money flows</span>
        <span className="gov-breadcrumb__tools">
          <SearchButton className="gov-button gov-button--icon" />
          <button className="gov-button gov-button--icon" type="button" onClick={onToggleTheme} aria-label={`Switch to ${themeName === 'dark' ? 'light' : 'dark'} mode`}>
            <ThemeIcon name={themeName} />
          </button>
        </span>
      </nav>

      <div className="gov-card gov-flows__bar" ref={barRef} role="toolbar" aria-label="Organization, perspective and year" onKeyDown={bar.onKeyDown} onFocus={bar.onFocus}>
        <button type="button" ref={orgButton} data-roving="org" tabIndex={bar.tabIndexFor('org')} className="gov-button gov-flows__org-button" onClick={() => setSearching(true)} aria-haspopup="dialog" aria-label={node ? `Organization: ${orgName}. Choose another.` : 'Choose an organization'}>
          <SearchGlyph />
          <span className="gov-flows__org-button-text">{node ? orgName : 'Search'}</span>
        </button>
        <div className="segmented gov-segmented gov-flows__measures" ref={measuresRef} role="group" aria-label="Perspective">
          {MEASURES.map((each) => (
            <button key={each.id} type="button" data-roving={`m:${each.id}`} tabIndex={bar.tabIndexFor(`m:${each.id}`)} aria-pressed={measure === each.id} onClick={(event) => (node || each.id === 'overview' ? setMeasure(each.id, event) : (setWanted(each.id), setSearching(true)))}
              aria-label={!node && each.id !== 'overview' ? `${each.label}: choose an organization first` : each.label}>
              {/* Both labels are drawn and CSS shows the one that fits, so a resize never catches the wrong one. */}
              <span className="gov-flows__label-long">{SHORT_LABELS[each.id]}</span>
              <span className="gov-flows__label-short" aria-hidden="true">{PHONE_LABELS[each.id]}</span>
            </button>
          ))}
        </div>
        <YearControl
          value={fy} years={years} has={has} onChange={setYear} tabIndexFor={bar.tabIndexFor}
          describe={node && measure !== 'overview' ? `Solid years: ${orgName} has ${measureLabel.toLowerCase()} data${measure === 'accounts' ? ' (detailed figures, a summary row, or a published statement not transcribed: each year says which)' : ''}. Dashed: nothing collected.${orgType === 'ministry' ? ' A ministry is one identity of the atlas; its other years may be under a predecessor or successor, which Compare names.' : ''}` : null}
        />
        <OptionsMenu
          fy={fy} vs={vs} years={years} per100={per100} compact={!wide} tabIndex={bar.tabIndexFor('opts')}
          onCompare={(value) => update({ vs: value })} onPer100={(value) => update({ per100: value })}
          onCopy={copyCitation} copied={copied} onDownload={download}
        />
        <span className="gov-flows__sr" role="status">{copied ? 'Citation link copied' : pending ? `Loading ${fy}` : ''}</span>
      </div>

      {(place.stale || place.unknownNode || year.error || other.error) && (
        <div className="gov-flows__notices">
          {place.stale && <p className="gov-notice" role="note">This link was made with data {/^\d{4}-\d{2}-\d{2}$/.test(place.data) ? `checked ${formatDate(place.data)}` : `release ${place.data}`}. The data has changed since (release {MONEY_RELEASE}, checked {MONEY_CHECKED}), so figures may differ from when it was shared.</p>}
          {place.unknownNode && <p className="gov-notice" role="note">The link named an organization this view does not hold (“{place.unknownNode}”). Choose one from the toolbar.</p>}
          {year.error && <p className="gov-notice gov-money__warning" role="alert">The {fy} relationships could not be loaded. <button type="button" className="gov-link-button" onClick={year.retry}>Retry</button></p>}
          {other.error && <p className="gov-notice gov-money__warning" role="alert">The {vs} relationships could not be loaded for the comparison. <button type="button" className="gov-link-button" onClick={other.retry}>Retry</button></p>}
        </div>
      )}

      {/* The main pane comes first for the keyboard and a screen reader; the panel is placed on its left by the grid. */}
      <div className="gov-flows__layout" data-landing={landing ? '' : undefined}>
        <main className="gov-flows__stage" id="money-main" ref={stageRef} aria-busy={pending || year.loading ? 'true' : undefined} data-pending={pending ? '' : undefined}>
          {wide && (landing
            ? <h1 className="gov-flows__sr" id="money-title">Money flows</h1>
            : node && <h1 className="gov-flows__sr" id="money-org-title">{orgName}</h1>)}
          {!wide && (landing ? intro : org)}
          {!data && year.loading && <p className="gov-card gov-muted gov-flows__loading" role="status">Loading the {fy} relationships…</p>}
          {data && landing && <Overview data={data} fy={fy} dataB={dataB} vs={vs} per100={per100} onHop={(id) => selectNode(id)} onHopMeasure={(id, nextMeasure, nextDir) => selectNode(id, nextMeasure, nextDir)} />}
          {!landing && (flowing || measure === 'accounts') && flowHead}
          {!landing && flows}
          {!landing && coverageCard}
          {!landing && accounts}
          {!landing && estimatesCard}
          {holdingsCard}
          {!landing && <div className="gov-flows__about"><About label /></div>}
        </main>
        {wide && (
          <aside className="gov-flows__panel" aria-label={evidencePanel ? 'Evidence' : landing ? 'About Money flows' : 'Organization'}>
            {evidencePanel ?? (landing ? intro : org)}
          </aside>
        )}
      </div>

      {!wide && evidencePanel && (
        <Sheet label="Evidence" title={evidence.kind === 'line' ? evidence.line.label : orgName ?? 'Evidence'} onClose={closeEvidence}>
          {evidencePanel}
        </Sheet>
      )}
      {searching && (
        <SearchDialog
          data={data} fy={fy} trail={trail} current={node}
          wanted={node ? null : wanted}
          onPick={(id) => { selectNode(id, !node && wanted ? wanted : undefined); setWanted(null) }}
          onOverview={() => { setWanted(null); toOverview() }}
          onClose={() => { setSearching(false); requestAnimationFrame(() => orgButton.current?.focus()) }}
        />
      )}
    </div>
  )
}

const AccountsState = ({ state, orgType, statement }) => (
  <div className="gov-flows__empty" data-state={state === 'none' ? 'not-collected' : 'unmatched'}>
    <p><strong>{state === 'none' ? 'Not collected' : state === 'summary' ? 'Summary row only' : 'Published, not transcribed'}.</strong>{' '}
      {ACCOUNT_STATES[state]}
      {(orgType === 'ministry' || orgType === 'office') && state === 'none' ? ' No estimates against actual expense are collected for this year either.' : ''}
      {statement && <> <a href={statement.url} target="_blank" rel="noreferrer">The {statement.year} statement<span aria-hidden="true"> ↗</span></a>.</>}
    </p>
  </div>
)

const Accounts = ({ record, fy, vs, selected, onPick, orgType, show, wideChart, per100 = false }) => {
  const account = accountsFor(record, fy)
  const accountB = vs ? accountsFor(record, vs) : null
  const years = (record.breakdowns ?? []).map((each) => each.year)
  return (
    <>
      {account.state === 'lines'
        ? <>
          <p className="gov-flows__total"><strong className="gov-flows__num">{formatDollars(account.breakdown.revenueTotal.amount)}</strong> <span>revenue recognized</span></p>
          <p className="gov-flows__total"><strong className="gov-flows__num">{formatDollars(account.breakdown.expenseTotal.amount)}</strong> <span>expense recorded</span></p>
          {account.breakdown.surplus && <p className="gov-flows__total gov-flows__surplus"><strong className="gov-flows__num">{formatDollars(account.breakdown.surplus.amount)}</strong> <span>{account.breakdown.surplus.label.replace(/\s*\(note[^)]*\)/i, '')}, as printed: stated, not drawn as a balance</span></p>}
          {show === 'table'
            ? <AccountsTables breakdown={account.breakdown} selected={selected} onPick={onPick} per100={per100} />
            : wideChart
              ? <AccountsFlow breakdown={account.breakdown} selected={selected} onPick={onPick} per100={per100} />
              : <AccountsRows breakdown={account.breakdown} selected={selected} onPick={onPick} per100={per100} />}
        </>
        : <AccountsState state={account.state} orgType={orgType} statement={account.statement} />}
      {account.state === 'summary' && (
        <table className="gov-money__table gov-flows__table">
          <caption className="gov-flows__caption-row">Adjusted Net Income table, {fy}, $ millions as printed</caption>
          <thead><tr><th scope="col">Row</th><th scope="col">Revenue</th><th scope="col">Expense</th><th scope="col">Net income</th></tr></thead>
          <tbody>
            {account.summary.map((row) => (
              <tr key={`${row.year}-${row.basis}`}>
                <th scope="row"><a href={`${row.source.url}#page=${row.source.pdfPage}`} target="_blank" rel="noreferrer">{row.name}</a><span className="gov-money__tag">{row.basis}, PDF page {row.source.pdfPage}</span></th>
                <td>{row.figures.revenue ?? '—'}</td><td>{row.figures.expense ?? '—'}</td><td>{row.figures.netIncome ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {years.length > 0 && <p className="gov-flows__foot">Statement lines are transcribed for {years.slice().reverse().join(', ')}.</p>}
      {accountB && (
        <>
          <h3 className="gov-flows__subheading">{fy} against {vs}</h3>
          {accountB.state === 'lines' && account.state === 'lines'
            ? <AccountsCompare a={account.breakdown} b={accountB.breakdown} />
            : <p className="gov-flows__foot">{vs}: {accountB.state === 'lines' ? 'statement lines are transcribed' : ACCOUNT_STATES[accountB.state]} The two years are not compared line by line unless both are transcribed.</p>}
        </>
      )}
    </>
  )
}

const thousands = new Intl.NumberFormat('en-CA', { maximumFractionDigits: 0 })
const inThousands = (value) => (value === null || value === undefined ? '—' : value < 0 ? `(${thousands.format(Math.abs(value))})` : thousands.format(value))
const ESTIMATE_COLUMNS = [
  ['estimates', 'Estimates', 'Voted by the Legislative Assembly in the Main Estimates.'],
  ['appropriation', 'Appropriation', 'The Estimates plus other authorizations: contingencies and supplementary estimates.'],
  ['actual', 'Actual', 'The expense recorded against the vote in the year.'],
  ['variance', 'Variance', 'Actual less the appropriation, as printed: a negative variance is spending under it.']
]

/**
 * A ministry's or office's votes in a year, from the Public Accounts' Schedule of Voted
 * Appropriations: the totals as four figures in $ thousands as printed, the votes one by one where
 * there is more than one, and the year compared by its totals only (votes are renumbered and
 * reorganized between years).
 */
const Estimates = ({ estimates, other, vs }) => {
  const pages = [...new Set(estimates.votes.map((vote) => vote.page?.pdf).filter(Boolean))]
  const { totals } = estimates
  const single = estimates.votes.length === 1 ? estimates.votes[0] : null
  const variance = totals.variance
  const source = <a href={`${estimates.url}#page=${pages[0] ?? 1}`} target="_blank" rel="noreferrer">Schedule of Voted Appropriations<span aria-hidden="true"> ↗</span></a>
  return (
    <>
      <p className="gov-flows__total"><strong className="gov-flows__num">{formatCompact(totals.actual * 1000)}</strong> <span>actual expense</span></p>
      {Number.isFinite(variance) && Number.isFinite(totals.appropriation) && (
        <p className="gov-flows__total-note">
          {variance === 0
            ? <>Equal to its {formatCompact(totals.appropriation * 1000)} appropriation</>
            : <>{formatCompact(Math.abs(variance) * 1000)} {variance < 0 ? 'under' : 'over'} its {formatCompact(totals.appropriation * 1000)} appropriation</>}
        </p>
      )}
      <dl className="gov-flows__stats" aria-label={`Totals of the votes, ${estimates.year}, $ thousands as printed`}>
        {ESTIMATE_COLUMNS.map(([key, label, about]) => (
          <div key={key} className="gov-flows__stat" data-key={key}>
            <dt>{label} <InfoTip label={`About ${label.toLowerCase()}`}>{about}</InfoTip></dt>
            <dd className="gov-flows__num">{inThousands(totals[key])}</dd>
          </div>
        ))}
      </dl>
      {single
        ? (
          <p className="gov-flows__foot gov-flows__vote-line">
            Vote <a href={`${estimates.url}#page=${single.page?.pdf ?? 1}`} target="_blank" rel="noreferrer">{single.vote}</a>, {datesInText(single.description)}
            {single.shared && <span className="gov-money__tag">shared vote: this ministry’s part</span>}
          </p>
          )
        : (
          <div className="gov-money__scroll gov-flows__votes" tabIndex={0} role="region" aria-label={`Votes, ${estimates.year}, $ thousands`}>
            <table className="gov-money__table gov-flows__table">
              <caption className="gov-flows__sr">Votes, {estimates.year}, $ thousands as printed</caption>
              <thead><tr><th scope="col">Vote</th>{ESTIMATE_COLUMNS.map(([key, label]) => <th key={key} scope="col">{label}</th>)}</tr></thead>
              <tbody>
                {estimates.votes.map((vote) => (
                  <tr key={`${vote.vote}-${vote.ministry}`}>
                    <th scope="row">
                      <a href={`${estimates.url}#page=${vote.page?.pdf ?? 1}`} target="_blank" rel="noreferrer">{vote.vote}</a> {datesInText(vote.description)}
                      {vote.shared && <span className="gov-money__tag">shared vote: this ministry’s part</span>}
                    </th>
                    {ESTIMATE_COLUMNS.map(([key, label]) => <td key={key} data-label={label}>{inThousands(vote[key])}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          )}
      {vs && (
        other
          ? (
            <div className="gov-money__scroll gov-flows__votes" tabIndex={0} role="region" aria-label={`${estimates.year} against ${vs}, $ thousands`}>
              <table className="gov-money__table gov-flows__table">
                <caption className="gov-flows__caption-row">{estimates.year} against {vs} · totals of the votes, $ thousands</caption>
                <thead><tr><th scope="col">Year</th>{ESTIMATE_COLUMNS.map(([key, label]) => <th key={key} scope="col">{label}</th>)}</tr></thead>
                <tbody>
                  {[estimates, other].map((each) => (
                    <tr key={each.year}><th scope="row">{each.year}</th>{ESTIMATE_COLUMNS.map(([key, label]) => <td key={key} data-label={label}>{inThousands(each.totals[key])}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            )
          : <p className="gov-flows__foot">{vs}: no estimates against actual expense are collected.</p>
      )}
      <p className="gov-flows__foot">
        Source: Public Accounts, {source}, PDF page{pages.length > 1 ? 's' : ''} {pages.join(', ')}
        {estimates.names?.length ? <InfoTip label="How the schedule prints it">Printed as “{estimates.names.join('”, “')}”. Blank cells are blank in the schedule.</InfoTip> : null}
      </p>
    </>
  )
}

/** Two statements' lines by their printed labels; a label printed in one year only is said so. */
const AccountsCompare = ({ a, b }) => {
  const sides = [['Revenue recognized', a.revenue, b.revenue, a.revenueTotal, b.revenueTotal], ['Expense recorded', a.expense, b.expense, a.expenseTotal, b.expenseTotal]]
  return sides.map(([title, linesA, linesB, totalA, totalB]) => {
    const labels = [...new Set([...linesA.map((line) => line.label), ...linesB.map((line) => line.label)])]
    const find = (lines, label) => lines.find((line) => line.label === label)
    return (
      <table key={title} className="gov-money__table gov-flows__table">
        <caption className="gov-flows__caption-row">{title}, by the line as printed</caption>
        <thead><tr><th scope="col">Line</th><th scope="col">{a.year}</th><th scope="col">{b.year}</th></tr></thead>
        <tbody>
          {labels.map((label) => (
            <tr key={label}><th scope="row">{label}{(!find(linesA, label) || !find(linesB, label)) && <span className="gov-money__tag">printed in one year only</span>}</th>
              <td>{formatDollars(find(linesA, label)?.amount)}</td><td>{formatDollars(find(linesB, label)?.amount)}</td></tr>
          ))}
          <tr className="gov-budget__total"><th scope="row">Printed total</th><td>{formatDollars(totalA.amount)}</td><td>{formatDollars(totalB.amount)}</td></tr>
        </tbody>
      </table>
    )
  })
}

export default MoneyFlowsView
