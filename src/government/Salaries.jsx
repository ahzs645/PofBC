// What a body paid its people, as it disclosed it, in the panel's card style.
//
// Imported employee and executive disclosures are joined to the atlas by scripts/build-salaries.mjs.
// Source, reporting period and disclosure scope accompany each employer/year. Only
// the totals ship with the page (salaryIndex.js); a body's rows, a few hundred kilobytes for the
// largest, are fetched when its panel is opened, and kept for the visit.

import { useEffect, useMemo, useState } from 'react'
import { Card, CardSection, KindIcon, Tiles } from './PanelCards.jsx'
import * as salaryData from './salaryIndex.js'
import { PUBLIC_SERVICE, salaryKeyOf, salaryEmployerOf } from './salaries.js'
import { displayName, personKey } from '../salaries/people.js'
import { DisclosureSummary, SourceLink } from '../salaries/DisclosureEvidence.jsx'
import { coverageStatus, expenseLabel } from '../salaries/coverage.js'
import { formatMoney, formatTileMoney } from '../salaries/money.js'
import { governmentAnnotation, currencyOf } from '../salaries/recordAnnotations.js'
import { YearPicker } from '../salaries/parts.jsx'
import { hasExpenseAmount } from '../salaries/viewState.js'
import { SiteLink, searchFor, useNavigate } from '../site/navigation.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'

const { SALARY_INDEX, SALARY_YEARS, SALARY_SOURCES = {}, SALARY_COVERAGE = {} } = salaryData

const PAGE = 12
const fetched = new Map()

const money = (value) => formatMoney(value, null)

/** The disclosure year nearest the year on screen, among those this body has. */
const nearest = (slugs, year) => {
  const startOf = (slug) => Number(slug.slice(0, 4))
  return [...slugs].sort((a, b) => Math.abs(startOf(a) - year) - Math.abs(startOf(b) - year) || startOf(b) - startOf(a))[0]
}

const load = (slug, key) => {
  const url = `${import.meta.env?.BASE_URL ?? '/'}salaries/${slug}/${key}.json`
  if (!fetched.has(url)) fetched.set(url, fetch(url)
    .then((response) => (response.ok ? response.json() : Promise.reject(new Error(response.status))))
    .catch((error) => { fetched.delete(url); throw error }))
  return fetched.get(url)
}

export const Salaries = ({ node, year }) => {
  const navigate = useNavigate()
  const key = salaryKeyOf(node)
  const employer = salaryEmployerOf(key)
  const years = key ? SALARY_YEARS.filter(({ slug }) => SALARY_INDEX[key]?.[slug]) : []
  // Every collection year, so the picker shows the gaps too; choosing one without records says so.
  const counts = SALARY_YEARS.map(({ slug }) => (key ? SALARY_INDEX[key]?.[slug]?.count ?? 0 : 0))
  const [slug, setSlug] = useState(() => (years.length ? nearest(years.map((each) => each.slug), year) : null))
  const [state, setState] = useState({ status: 'idle', rows: [] })
  const [query, setQuery] = useState('')
  const [shown, setShown] = useState(PAGE)
  const [loadVersion, setLoadVersion] = useState(0)
  const selectedSlug = SALARY_YEARS.some((each) => each.slug === slug) ? slug : nearest(years.map((each) => each.slug), year)
  const totals = key ? SALARY_INDEX[key]?.[selectedSlug] : null

  useEffect(() => {
    setSlug(nearest(years.map((each) => each.slug), year) ?? null)
    setShown(PAGE)
  }, [key, year])

  useEffect(() => { setQuery('') }, [key])

  useEffect(() => {
    if (!key || !selectedSlug || !totals) return undefined
    let live = true
    setState({ status: 'loading', rows: [] })
    load(selectedSlug, key).then(
      (data) => live && setState({ status: 'ready', rows: data.rows, agencies: data.agencies }),
      () => live && setState({ status: 'failed', rows: [] })
    )
    return () => { live = false }
  }, [key, selectedSlug, loadVersion, totals])

  const matches = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    const matching = !words.length ? state.rows : state.rows.filter(([name, position]) => {
      const text = `${name ?? ''} ${position ?? ''}`.toLowerCase()
      return words.every((word) => text.includes(word))
    })
    const label = SALARY_YEARS.find((each) => each.slug === selectedSlug)?.label
    const currency = (row) => currencyOf(governmentAnnotation(row, employer, label), SALARY_SOURCES[row[4]])
    return [...matching].sort((a, b) => currency(a).localeCompare(currency(b)) || b[2] - a[2])
  }, [state.rows, query, employer, selectedSlug])

  if (!key || !years.length) return null
  const label = SALARY_YEARS.find((each) => each.slug === selectedSlug)?.label
  const selectedIndex = SALARY_YEARS.findIndex((each) => each.slug === selectedSlug)
  const coverage = SALARY_COVERAGE[key]?.[selectedIndex]
  const disclosure = totals ? { ...coverage, status: 'available', ...totals } : coverage
  const compiled = Boolean(totals) && coverageStatus(disclosure, SALARY_SOURCES).kind === 'compiled'
  // A source shown once in the summary is not repeated on every card.
  const oneSource = new Set(state.rows.map((row) => row[4])).size <= 1
  const personLink = (name) => ({ view: 'salaries', q: name, person: personKey(name) })
  const follow = (name) => (navigate ? navigate(personLink(name)) : globalThis.location.assign(searchFor(personLink(name))))

  return (
    <section className="gov-card gov-salaries" aria-labelledby={`salaries-${node.id}`}>
      <div className="gov-salaries__head">
        <div className="ui-titled">
          <h2 id={`salaries-${node.id}`} className="gov-card__heading">Salaries</h2>
          {totals && <InfoDialog title="About these figures">
            <p>{label}: {totals.count.toLocaleString('en-CA')} {totals.count === 1 ? 'record' : 'records'}, {money(totals.total)} in total, median {money(totals.median)}. They count the payments listed here, not everyone the employer paid.</p>
            {compiled && <>
              <p>Some or all of these records come from an earlier compilation of salary lists, not from the employer’s own report, and have not been checked against one.</p>
              <p>“{label}” is the year that compilation gives. The exact period the payments cover has not been confirmed.</p>
            </>}
          </InfoDialog>}
        </div>
        <SiteLink className="gov-salaries__open" to={{ view: 'salaries', employer, 'employer-year': label }}>Open in Salaries →</SiteLink>
      </div>
      {key === PUBLIC_SERVICE && <p className="gov-muted gov-salaries__about">The Province discloses its public service as one employer, so every ministry shows the same records.</p>}
      <YearPicker years={SALARY_YEARS.map((each) => each.label)} counts={counts} coverage={SALARY_COVERAGE[key]} value={selectedIndex} onChange={(at) => { setSlug(SALARY_YEARS[at].slug); setShown(PAGE) }} />
      {!totals && <>
        <p className="gov-muted gov-salaries__about">{coverage?.status === 'aggregate-only' ? `The verified ${label} report publishes aggregate payroll without named employee records.` : `No records have been imported for ${label}.`} That does not mean no one was employed or paid.</p>
        {coverage?.sourceIds?.length > 0 && <DisclosureSummary coverage={coverage} sources={SALARY_SOURCES} className="gov-salaries__disclosure" />}
      </>}
      {totals && (
        <>
          <Tiles tiles={[
            { label: 'Records', value: totals.count.toLocaleString('en-CA') },
            { label: 'Total', value: formatTileMoney(totals.total), exact: money(totals.total) },
            { label: 'Median', value: formatTileMoney(totals.median), exact: money(totals.median) }
          ]} />
          {compiled && <p className="gov-muted gov-salaries__about">Not yet checked against the employer’s own report. The year may not be the exact period covered.</p>}
          {totals.nonCadRecords > 0 && <p className="gov-muted gov-salaries__about">The total and median count payments in Canadian dollars only. Payments in other currencies are listed as disclosed, not converted.</p>}
          <DisclosureSummary
            coverage={disclosure}
            sources={SALARY_SOURCES}
            className="gov-salaries__disclosure"
          />
          <input
            type="search"
            className="gov-salaries__search"
            placeholder="Name or position"
            aria-label={`Search ${label} salaries`}
            value={query}
            onChange={(event) => { setQuery(event.target.value); setShown(PAGE) }}
          />
          {state.status === 'loading' && <p className="gov-muted" role="status">Loading {label}…</p>}
          {state.status === 'failed' && <p className="gov-muted" role="alert">The {label} records could not be loaded. <button type="button" onClick={() => setLoadVersion((value) => value + 1)}>Retry</button></p>}
          {state.status === 'ready' && (
            <CardSection
              title={query ? 'Matching' : totals.nonCadRecords ? 'Disclosed payments · CAD first' : 'Highest paid'}
              meta={`${matches.length.toLocaleString('en-CA')} ${matches.length === 1 ? 'record' : 'records'} · ${label}`}
              footer={matches.length > shown && (
                <button type="button" className="gov-show-more gov-cards__more" onClick={() => setShown((count) => count + PAGE * 2)}>
                  Show {Math.min(PAGE * 2, matches.length - shown)} more
                </button>
              )}
            >
              {matches.length === 0 && <p className="gov-muted">No imported records match “{query.trim()}”. Try a surname or position.</p>}
              {matches.slice(0, shown).map((row, index) => {
                const [name, position, pay, expenses, sourceId, pdfPage] = row
                const annotation = governmentAnnotation(row, employer, label)
                const currency = currencyOf(annotation, SALARY_SOURCES[sourceId])
                return (
                <Card
                  key={`${name}-${position}-${index}`}
                  icon={<KindIcon person branch={node.branch ?? 'executive'} />}
                  title={displayName(name, SALARY_SOURCES[sourceId]?.nameDisclosure) ?? 'Name unavailable'}
                  lines={[position, hasExpenseAmount(expenses) ? `${expenseLabel(sourceId, SALARY_SOURCES)} ${formatMoney(expenses, null, annotation?.expenseCurrency ?? currency)}` : null, annotation ? `${currency} · ${annotation.measure} · excluded from CAD comparisons` : null, !oneSource && !pdfPage && sourceId ? SALARY_SOURCES[sourceId]?.title : null]}
                  aside={formatMoney(pay, null, currency)}
                  onClick={name ? () => follow(name) : undefined}
                  link={annotation ? <SourceLink url={annotation.evidence[0].url} pdfPage={annotation.evidence[0].pdfPage} label="Currency evidence" /> : pdfPage ? <SourceLink sourceId={sourceId} sources={SALARY_SOURCES} pdfPage={pdfPage} /> : null}
                />
              )})}
            </CardSection>
          )}
        </>
      )}
    </section>
  )
}
