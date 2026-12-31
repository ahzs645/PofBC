import { useState } from 'react'
import { downloadBlob } from '../export/download.js'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { Disclosure } from '../site/Disclosure.jsx'
import { ExternalLink } from '../site/SourceList.jsx'
import { datesInText, formatDate, formatDateRange } from '../site/dates.js'
import { SiteLink } from '../site/navigation.jsx'
import { CHECKED, DEPARTMENTS, KINDS, SECTORS, SOURCE, historyNotes, operatingName, otherPublisher, portalUrl, projectName } from './grants.js'
import { moneyFor } from './moneyLinks.js'
import { bodyFor, profileFor, RECIPIENTS } from './recipients.js'
import { grantPlace } from './grantPlace.js'

const whole = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 })
const precise = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' })
export const money = cents => (cents % 100 ? precise : whole).format(cents / 100)
const versionName = number => number ? 'Amendment ' + number : 'Original'

const period = (start, end) => end ? formatDateRange(start, end) : 'From ' + formatDate(start)

function saveRecord(row, detail) {
  const also = otherPublisher(row)
  const record = {
    ...row,
    departmentName: DEPARTMENTS[row.department], recipientType: SECTORS[row.sector],
    agreementType: KINDS[row.kind], description: detail.description, notes: detail.notes,
    expectedResults: detail.results, unit: 'CAD cents', measure: 'Reported agreement value',
    versions: detail.history.map(([number, date, start, end, cents]) => ({ number, date, start, end, cents })),
    source: {
      url: portalUrl(row), dataset: SOURCE.dataset, licence: SOURCE.licence, captured: SOURCE.captured, checked: CHECKED,
      alsoReportedBy: also && { name: DEPARTMENTS[also], url: portalUrl(row, also) },
      release: SOURCE.release, checksum: SOURCE.piece.sha256, canOpenerIds: detail.ids, canOpenerCurrency: detail.currency
    }
  }
  downloadBlob(new Blob([JSON.stringify(record, null, 2)], { type: 'application/json' }), 'grant-' + row.department + '-' + row.ref + '.json')
}

function Citation({ row, detail }) {
  const [status, setStatus] = useState('')
  const also = otherPublisher(row)
  const text = [
    DEPARTMENTS[row.department], projectName(row), row.recipient, row.ref, versionName(row.amendment),
    'Agreement value ' + money(row.cents) + ' CAD', 'Captured ' + formatDate(SOURCE.captured), portalUrl(row),
    ...(also ? [DEPARTMENTS[also], portalUrl(row, also)] : [])
  ].join(' · ')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }
  return <>
    {also && <p>The same filing also appears under <ExternalLink href={portalUrl(row, also)}>{DEPARTMENTS[also]}</ExternalLink>. It is counted once here.</p>}
    <div className="grants__actions">
      <ExternalLink href={portalUrl(row)} className="button button--primary">Federal record</ExternalLink>
      <button className="button" type="button" onClick={copy}>{status === 'copied' ? 'Citation copied' : 'Copy citation'}</button>
      <button className="button" type="button" onClick={() => saveRecord(row, detail)}>Download JSON</button>
    </div>
    {status === 'manual' && <textarea aria-label="Citation to copy" rows={4} readOnly value={text} onFocus={event => event.target.select()} />}
  </>
}

function History({ row, history }) {
  const notes = historyNotes(history)
  return <section className="panel grants__history">
    <h3>Reported versions</h3>
    <p>Each row gives the value filed for that version. The latest row supplies the value above.</p>
    {notes.length > 0 && <p className="grants__warning">{notes.join(' ')}</p>}
    <table aria-label="Versions of this federal disclosure">
      <thead><tr><th>Version</th><th>Amended</th><th>Agreement dates</th><th>Value (CAD)</th></tr></thead>
      <tbody>{history.map(([number, date, start, end, cents], i) =>
        <tr key={i}>
          <th scope="row">{versionName(number)}</th>
          <td>{formatDate(date, { short: true, missing: '—' })}</td>
          <td>{period(start, end)}</td>
          <td>{money(cents)}</td>
        </tr>)}</tbody>
    </table>
    <ExternalLink href={portalUrl(row) + '?amendments'}>Check the federal amendment history</ExternalLink>
  </section>
}

function Related({ row, sameName, sameNumber }) {
  const body = bodyFor(row.recipient)
  const profile = profileFor(body)
  const moneyFlows = moneyFor(row.recipient)
  const department = row.department
  return <section className="panel grants__related">
    <h3>Follow this record</h3>
    {sameName > 1 && <SiteLink to={grantPlace({ recipient: row.recipient })}>
      {sameName.toLocaleString('en-CA')} references under this recipient name →
    </SiteLink>}
    {profile && <SiteLink to={profile}>{RECIPIENTS[body].label} in {profile.view === 'salaries' ? 'Salaries' : 'First Nations'} →</SiteLink>}
    {moneyFlows && <SiteLink to={moneyFlows}>Provincial money flows under this name →</SiteLink>}
    {(sameName > 1 || profile || moneyFlows) && <small>Links follow published names. Similar names may refer to separate bodies.</small>}
    {sameNumber > 1 && <>
      <SiteLink to={grantPlace({ department, agreement: row.agreement })}>{sameNumber} references with this agreement number →</SiteLink>
      <small>The same department can publish several references for an agreement or reuse a number. Check the sources before comparing them.</small>
    </>}
    <SiteLink to={grantPlace({ department })}>All B.C. records here from {DEPARTMENTS[department]} →</SiteLink>
  </section>
}

export function GrantRecord({ row, detail, sameName, sameNumber, back }) {
  const latest = detail.history.at(-1)
  return <article className="grants__record">
    <Breadcrumbs label="Federal grants" steps={[{ label: Object.keys(back).length > 1 ? 'Search results' : 'Federal grants', to: back }, { label: row.ref }]} />
    <header className="panel grants__head">
      <div className="grants__heading">
        <p>{DEPARTMENTS[row.department]} · {KINDS[row.kind]}</p>
        <h2>{row.recipient}</h2>
        {operatingName(row) && <p>Operating as {row.operating}</p>}
        <p>{row.city || 'British Columbia'} · {SECTORS[row.sector]}</p>
      </div>
      <div className="grants__value">
        <span>Reported agreement value (CAD)</span>
        <strong>{money(row.cents)}</strong>
        <span>{versionName(row.amendment)}{latest[1] && ' · ' + formatDate(latest[1])}</span>
      </div>
    </header>
    <div className="grants__layout">
      <div>
        <section className="panel grants__project">
          <h3>{projectName(row)}</h3>
          {detail.description && <p>{datesInText(detail.description)}</p>}
          <dl>
            {row.program && row.program !== projectName(row) && <><dt>Program</dt><dd>{row.program}</dd></>}
            <dt>Agreement dates</dt><dd>{period(row.start, latest[3])}</dd>
            {row.agreement && <><dt>Agreement number</dt><dd>{row.agreement}</dd></>}
            <dt>Federal reference</dt><dd>{row.ref}</dd>
          </dl>
          {row.start > SOURCE.captured && <p className="grants__warning">The reported start falls after the snapshot date.</p>}
          {detail.notes && <p><strong>Department notes</strong> · {datesInText(detail.notes)}</p>}
          {detail.results && detail.results !== detail.description &&
            <Disclosure summary="Expected results"><p>{datesInText(detail.results)}</p></Disclosure>}
        </section>
        <History row={row} history={detail.history} />
      </div>
      <div>
        <section className="panel grants__evidence">
          <h3>Source and citation</h3>
          <p>Captured {formatDate(SOURCE.captured)}. Values can cover several years. Actual payments may differ.</p>
          {detail.ids.length > 1 && <p>This history combines {detail.ids.length} CanOpener records for one federal reference. The same value can appear in several versions.</p>}
          {detail.currency === 'FX' && <p>The source has a foreign currency entry. The federal agreement value field is in Canadian dollars.</p>}
          <Citation row={row} detail={detail} />
          <Disclosure summary="Data source and record IDs">
            <p>Version dates and values checked against the federal data on {formatDate(CHECKED)}. Earlier filings can have a different location or recipient type.</p>
            <p><ExternalLink href={SOURCE.dataset}>Government of Canada dataset</ExternalLink>, via the{' '}
              <ExternalLink href={'https://github.com/shreddybear/CanOpener/releases/tag/' + SOURCE.release}>CanOpener grants release</ExternalLink>.</p>
            {detail.ids.map(id => <code key={id}>{id}</code>)}
            <p>Contains information licensed under the <ExternalLink href={SOURCE.licence}>Open Government Licence – Canada</ExternalLink>.</p>
          </Disclosure>
        </section>
        <Related {...{ row, sameName, sameNumber }} />
      </div>
    </div>
  </article>
}
