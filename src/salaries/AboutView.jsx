// What the salary records are, where they come from, how personal information is handled and how to
// ask for a correction. Available in More from each salary section.

import { datesInText } from '../site/dates.js'
import { useEffect, useState } from 'react'
import { connectRelatedSalaryBodies } from '../government/relatedBodies.js'
import { loadSalaryIndexes } from './browseIndex.js'
import { count, loadJson } from './common.jsx'
import { CompanionShell } from './CompanionShell.jsx'
import { SalaryDialog } from './SalaryDialog.jsx'
import { councilNotes, councilSourceUrl, loadCouncilPay } from './councilPay.js'
import { CouncilSource } from './CouncilPayView.jsx'
import { CURRENT_WINDOW_DAYS, MIN_EMPLOYER_RECORDS, MIN_RANKED_STAYERS, MIN_STAYERS } from './employerStats.js'

const BASE = import.meta.env?.BASE_URL ?? '/'

/** Council pay's coverage notes, records held back and every source, as documentation. */
const CouncilSources = () => {
  const [data, setData] = useState(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    loadCouncilPay({ signal: controller.signal }).then((value) => { if (!controller.signal.aborted) setData(value) }, () => { if (!controller.signal.aborted) setFailed(true) })
    return () => controller.abort()
  }, [])
  if (failed) return <p>The council pay sources could not be loaded.</p>
  if (!data) return <p role="status">Loading council pay sources…</p>
  const held = data.coverage?.held ?? []
  const notes = councilNotes(data.coverage?.notes)
  return (
    <>
      <p>Council pay keeps three kinds of figure apart: office pay reported in surveys (CBC’s 2019 and 2021 municipal surveys), annual base rates from council salary schedules, and actual payments to named officials. A survey figure and a base rate can be defined differently, so where they disagree for the same office and year both are shown. Office figures are never assigned to a person, missing years are unknown rather than zero, and a payment is what an official was paid that year, which partial terms and extra duties can change. Reviewed {data.asOf}.</p>
      {notes.length > 0 && (
        <SalaryDialog title={`Coverage notes (${notes.length})`}>
          <ul>{notes.map((note, at) => <li key={at}>{note}</li>)}</ul>
        </SalaryDialog>
      )}
      {held.length > 0 && (
        <SalaryDialog title={`Held for verification (${held.length})`}>
          <ul>{held.map((entry, at) => <li key={at}><strong>{entry.municipality ? `${entry.municipality}, ` : ''}{entry.year}.</strong> {datesInText(entry.reason)} {councilSourceUrl(entry.evidenceUrl) && <a href={councilSourceUrl(entry.evidenceUrl)} target="_blank" rel="noreferrer">Correction evidence</a>}</li>)}</ul>
        </SalaryDialog>
      )}
      <SalaryDialog title={`All ${data.sources.length} sources`}>
        <ul className="salaries-about__sources">{data.sources.map((source) => <li key={source.id}><CouncilSource source={source} />{councilSourceUrl(source.originalUrl) && <> · <a href={councilSourceUrl(source.originalUrl)} target="_blank" rel="noreferrer">original article</a></>}</li>)}</ul>
      </SalaryDialog>
      <p><a href={`${BASE}salaries/council-pay.csv`} download>Download every council record (CSV)</a> · <a href={`${BASE}salaries/council-pay.json`} download>JSON with sources and coverage</a></p>
    </>
  )
}

const ISSUES = 'https://github.com/ahzs645/PofBC/issues/new'
const correctionUrl = `${ISSUES}?${new URLSearchParams({
  title: 'Salary record correction',
  body: 'Page or record (copy the link from your address bar):\n\nWhat is wrong:\n\nSource that shows the correct value (link and page number):\n'
})}`

const privateUrl = `${ISSUES}?${new URLSearchParams({
  title: 'Private contact request',
  body: 'Please contact me privately about a salary record. (Do not include names or details here: this page is public.)\n'
})}`

const SECTIONS = [
  ['about-what', 'What the records are'],
  ['about-employers', 'Employer comparisons'],
  ['about-privacy', 'Privacy'],
  ['about-corrections', 'Corrections and requests'],
  ['about-council', 'Council pay sources']
]

const coverageTiles = ({ employers, years, recordCounts }) => {
  const records = employers.reduce((sum, entry) => sum + entry.counts.reduce((a, b) => a + b, 0), 0)
  const sectors = new Set(employers.map((entry) => entry.sector)).size
  return [
    { label: 'Records', value: records.toLocaleString('en-CA'), note: 'Disclosed payments' },
    { label: 'Employers', value: employers.length, note: count(sectors, 'sector', 'sectors') },
    { label: 'Reporting periods', value: years.length, note: years[0] + ' – ' + years.at(-1) },
    ...(records && recordCounts?.official != null ? [{ label: 'From employer reports', value: Math.round(100 * recordCounts.official / records) + '%', note: count(recordCounts.official, 'record', 'records') }] : [])
  ]
}

export default function AboutView({ onBrowse, back }) {
  const [tiles, setTiles] = useState([])
  useEffect(() => {
    let live = true
    loadSalaryIndexes(loadJson).then(({ employers }) => {
      if (live) setTiles(coverageTiles(connectRelatedSalaryBodies(employers)))
    }).catch(() => { if (live) setTiles(null) })
    return () => { live = false }
  }, [])
  return (
    <CompanionShell back={back} tiles={tiles ?? []} browse="about" onBrowse={onBrowse} heading="About these records"
      intro={<p>How the salary pages are built, what the figures can and cannot tell you, how personal information is handled, and how to report an error.</p>}>
      <div className="salaries-about">
        {!tiles && <p role="alert">The salary coverage totals could not be loaded.</p>}
        {/* Privacy and corrections are what most readers come for, so they are a tap away and come
            before the council-pay sources, which are reference. Buttons, not #links: a change of
            the address's fragment would reopen the view. */}
        <nav className="salaries-about__contents" aria-label="On this page">
          {SECTIONS.map(([id, label]) => (
            <button key={id} type="button" className="salaries__link" onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{label}</button>
          ))}
        </nav>
        <section aria-labelledby="about-what">
          <h3 id="about-what" className="salaries__title">What the records are</h3>
          <p>Public bodies in British Columbia publish the names and pay of employees paid more than $75,000 a year, with their expenses, in a Statement of Financial Information under the <a href="https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96140_01" target="_blank" rel="noreferrer">Financial Information Act</a> (<a href="https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/371_93" target="_blank" rel="noreferrer">Financial Information Regulation</a>). The provincial government publishes the same for its own employees in the Public Accounts. These pages gather those schedules, with a link to the source page for every record.</p>
          <p>Some older years come from a third-party compilation. Those records are labelled as compiled and are replaced by the employer’s own report wherever it has been found. Where both are kept for the same year, each payment counts once in the totals.</p>
          <ul>
            <li><strong>Remuneration is not a salary rate.</strong> It is what was paid in the year: overtime, retroactive pay, vacation payouts, severance and part-year work all change it.</li>
            <li><strong>The $75,000 threshold has not changed since 2002</strong> and is not indexed to inflation. As pay rises, more people cross it each year, so the number of records grows even when the workforce does not. Employer pages lead with the typical raise of people on consecutive lists for that reason.</li>
            <li><strong>A name is not an identity.</strong> Records are grouped by the name as published. Two records with one name can be different people; joins between spellings are reviewed and say how sure they are.</li>
            <li><strong>The People list</strong> ranks each name’s highest payment in Canadian dollars at an employer, drawn from each period’s highest-paid records. Payments in other currencies are listed but not ranked.</li>
            <li><strong>A missing record is not evidence of anything.</strong> Many employers and years have not been added yet, and pay at or below the threshold is not listed.</li>
            <li>Amounts shown in another year’s dollars use the B.C. consumer price index from Statistics Canada.</li>
          </ul>
        </section>

        <section aria-labelledby="about-employers">
          <h3 id="about-employers" className="salaries__title">Employer comparisons</h3>
          <ul>
            <li><strong>Median and average</strong> describe each employer’s disclosed records in its latest official annual schedule within the periods and sector chosen, part-year payments included. They mix different roles. Council, board, executive-only, compiled and incomplete schedules are left out.</li>
            <li><strong>Typical raise</strong> is the median change in pay for names on both of two consecutive lists with the same threshold and period rules. At least {MIN_STAYERS} names must appear on both lists. A promotion, a part year or retroactive pay shows as a raise or a cut.</li>
            <li><strong>Rankings</strong> require at least {MIN_EMPLOYER_RECORDS} employee payments in the latest annual schedule. Its end date must be within {CURRENT_WINDOW_DAYS} days of the newest report in the selection. Ranking typical raises requires at least {MIN_RANKED_STAYERS} names on both lists.</li>
            <li><strong>Record growth</strong> measures percentage change in published records across comparable consecutive years. More people can cross a fixed threshold even when headcount stays the same.</li>
            <li><strong>Sector medians</strong> give each eligible employer equal weight. Each employer needs at least {MIN_EMPLOYER_RECORDS} disclosed employee payments. Compare pay can also combine the individual payments from employers with matching reporting dates.</li>
          </ul>
        </section>

        <section aria-labelledby="about-privacy">
          <h3 id="about-privacy" className="salaries__title">Privacy</h3>
          <p>Everything here was published by the employer or the government. Nothing is added about anyone beyond what those reports say. B.C.’s Information and Privacy Commissioner has found that disclosing a public employee’s remuneration is not an unreasonable invasion of privacy (<a href="https://www.oipc.bc.ca/orders/1036" target="_blank" rel="noreferrer">Order F10-32</a>).</p>
          <ul>
            <li>Pages about a named person ask search engines not to index them, so a search for someone’s name does not lead here.</li>
            <li>The site does not use analytics, advertising or tracking cookies. Your browser may keep a few display preferences, such as the colour theme, on your own device.</li>
          </ul>
        </section>

        <section aria-labelledby="about-corrections">
          <h3 id="about-corrections" className="salaries__title">Corrections and requests</h3>
          <p>If a record does not match its source, or a name, period or amount was read wrongly, please <a href={correctionUrl} target="_blank" rel="noreferrer">report it</a> with the page link and, if you can, the source page that shows the correct value. Records are corrected against the published report; amounts are never changed to anything the source does not say.</p>
          <p>If you are named in a record and have a concern about it being shown, including for your safety, reports are public, so do not describe it there: <a href={privateUrl} target="_blank" rel="noreferrer">ask to be contacted privately</a>, without your name or details, and the site’s owner will reply. Each request is reviewed individually.</p>
        </section>

        <section aria-labelledby="about-council">
          <h3 id="about-council" className="salaries__title">Council pay: coverage and sources</h3>
          <CouncilSources />
        </section>
      </div>
    </CompanionShell>
  )
}
