import { formatDate as date } from '../site/dates.js'
import { SiteLink } from '../site/navigation.jsx'
import { byKey } from './laws.js'
import { canonical, changeDate, displayTitle, editionYear, statusOf } from './directory.js'
import { lawLink } from './links.js'
import { Supplement } from './Publisher.jsx'
import { External } from './LawParts.jsx'

const assent = {
  '96424': '2015-05-14', '01001rep': '2002-04-30', '96105rep': '1998-05-13', '19014a': '2019-11-28',
  '96192rep': '2004-04-29', '96193rep': '2004-04-29', '96195rep': '2004-04-29', '96196rep': '2004-04-29',
  '96257tc': '2007-05-31', '96284rep': '2004-04-29', '96302rep': '2002-04-11', '96305rep': '2002-04-11',
  '96413rep': '1998-05-13', '96435rep': '2008-05-01', '96438rep': '2002-04-11', '96455rep': '2002-04-11'
}

function LawName({ id, current }) {
  const item = byKey.get(id)
  if (!item) return null
  const year = editionYear(item)
  const detail = year ? date(year) : item.printed
  const label = detail ? item.title + ' (' + detail + ')' : displayTitle(item)
  return id === current ? <strong>{label}</strong> : <SiteLink to={lawLink(id)}>{label}</SiteLink>
}

function ConflictingDate({ change }) {
  const first = date(change.review_date)
  const other = date(change.xml_effective)
  if (change.review_basis === 'Express repeal date') return <p>
    The repeal took effect on {first}. A conflicting date of {other} also appears.
  </p>
  return <p>
    The repeal date is uncertain. Two dates appear, {first} and {other}.{' '}
    {change.review_basis === 'Gazette deposit'
      ? <>The repeal order was filed on {first}.</>
      : change.review_basis === 'Statutory deadline'
        ? <>The law set a deadline of {first} and allowed an earlier date.</>
        : <>The order creating the regulation took effect on {first}.</>}
  </p>
}

function Status({ law }) {
  const { annual, redirect, wording } = law.status
  const when = changeDate(law)
  const title = statusOf(law)
  const dated = when && title !== 'Historical version'
  const authority = annual?.authority_title
  const split = law.key === '96323b'
  const changes = law.changes.filter(item => item.kind !== 'federal')
  const selfRepeal = ['20008', '21033'].includes(law.key) ||
    /^SELF[ -]REPEAL/.test(wording) || law.publications?.additional?.some(r => r.kind === 'Provision in same regulation')
  return <section className="law-block">
    <h4>{title}{dated && ' · ' + date(when)}</h4>
    {law.publications?.dates?.map(r => <ConflictingDate key={r.xml_effective} change={r} />)}
    {assent[law.key] && <p>This change was retroactive. It received royal assent on {date(assent[law.key])}.</p>}
    {selfRepeal && <p>This {law.kind === 'Act' ? 'Act' : 'regulation'} set its own end date.</p>}
    {redirect && <>
      <div className="law-row">
        <External href={redirect.justice}>{redirect.english_title}</External>
        <External lang="fr" href={redirect.justice.replace('/eng/acts/', '/fra/lois/')}>{redirect.french_title}</External>
      </div>
      {redirect.federal_chapter === 'C-46' &&
        <SiteLink to={{ view: 'laws', lawScope: 'laws', lawKind: 'Federal', lawQuery: 'C-46' }}>BC laws that mention the Criminal Code →</SiteLink>}
    </>}
    {law.status.label === 'Not included' && <p>The text of this Act is unavailable here.</p>}
    {law.status.label === 'Outside the outline' && !law.supplements && <p>This item has no individual sections to open.</p>}
    {title === 'Historical version' && <>
      {wording.includes('This regulation is not repealed') && <p>The regulation remained in place when this version was archived.</p>}
      {wording.includes('changes on or after') && <p>This version excludes changes from {date(when)} onward.</p>}
      {wording.includes('changes after') && <p>This version excludes changes after {date(when)}.</p>}
      {law.key === '109_99' && <p>Order in Council 710/2005 · {date(when)}</p>}
    </>}
    {law.key === '77_84' && <p>Order in Council 1418/1989 replaced this regulation.</p>}
    {wording.includes('ORDER OF THE SURVEYOR GENERAL') && <p>The Surveyor General ordered the repeal.</p>}
    {changes.map(({ to, kind }) => <div className="law-row" key={to}>
      <span>{kind === 'repealed-by' ? 'Repealed by' :
        kind === 'revised-as' ? (split ? 'Most of the Act became' : 'Revised as') :
        split ? 'The rest became' : 'New title'}</span>
      <LawName id={to} />
    </div>)}
    {authority && !changes.length && !selfRepeal && !['96017', '96406rep'].includes(law.key) &&
      <p>The {authority} repealed this Act.</p>}
    {law.key === '96017' && <p>A regulation under the <SiteLink to={lawLink('18047', 'body:118')}>Professional Governance Act</SiteLink> repealed this Act.</p>}
    {law.key === '96406rep' && <p>A regulation under the <SiteLink to={lawLink('02078')}>{date('2002')} Residential Tenancy Act</SiteLink> repealed this earlier law.</p>}
    {['458_82', '96196rep'].includes(law.key) &&
      <p>Some rules continued to apply to earlier agreements under the Homeowner Interest Assistance Act.</p>}
  </section>
}

function RelatedLaws({ law }) {
  const { numbers = [], acts = [], chapters = [] } = law.publications ?? {}
  const orders = numbers.filter(n => n.disposition !== 'Own number' && n.printed_reference !== law.gaming?.printed_reference)
  if (!orders.length && !acts.length && !chapters.length) return null
  return <section className="law-block">
    <h4>Related laws</h4>
    {acts.map(r => <div className="law-row" key={r.target}>
      {r.kind === 'authority-repealed' && <span>Former authority</span>}
      {r.target === '15002' ? <SiteLink to={lawLink('15002', 'body:3')}>Building Act</SiteLink> : <LawName id={r.target} />}
    </div>)}
    {chapters.map(r => <p key={r.printed_reference}>{r.cited_title}</p>)}
    {orders.map(r => <div className="law-row" key={r.printed_reference}>
      {r.target ? <><span>Linked by number</span><LawName id={r.target} /></> : r.disposition === 'Multiple records'
        ? <SiteLink to={{ view: 'laws', lawScope: 'laws', lawKind: 'Regulation', lawQuery: r.printed_reference }}>
          Find regulation {r.printed_reference}
        </SiteLink>
        : <span>Regulation {r.printed_reference}</span>}
    </div>)}
    {orders.some(r => r.disposition === 'Multiple records') &&
      <p className="law-note">Several regulations share this number.</p>}
  </section>
}

const previousLabels = { 'title-change': 'Earlier title', 'revised-as': 'Earlier version', 'repealed-by': 'Repealed by this Act' }

function PriorLaws({ law }) {
  if (!law.previous.length) return null
  return <section className="law-block">
    <h4>Earlier laws and titles</h4>
    <ul className="law-list">{law.previous.map(({ from, kind }) => {
      const when = changeDate(byKey.get(from))
      return <li key={from + kind}>
        <LawName id={from} />
        <span className="law-note">{previousLabels[kind]}{when && ' · ' + date(when)}</span>
      </li>
    })}</ul>
  </section>
}

function RelatedChanges({ law }) {
  if (!law.inNotices.length) return null
  const rows = [...new Set(law.inNotices.map(row => canonical(row.from)))]
    .map(key => byKey.get(key))
    .sort((a, b) => (changeDate(b) || '').localeCompare(changeDate(a) || ''))
  const label = law.kind === 'Regulation' ? 'Changes linked by regulation number' : 'Changes involving this Act'
  const list = <ul className="law-list">
    {rows.map(older => {
      const when = changeDate(older)
      return <li key={older.key}>
        <LawName id={older.key} />
        <span className="law-note">{statusOf(older)}{when && ' · ' + date(when)}</span>
      </li>
    })}
  </ul>
  return rows.length > 5 ? <Supplement label={label + ' (' + rows.length + ')'}>{list}</Supplement> :
    <section className="law-block"><h4>{label}</h4>{list}</section>
}

const effects = { 'brings into force': 'Took effect', 'repeals': 'Repealed', 'amends': 'Changed' }

function GamingChanges({ law }) {
  if (!law.gaming) return null
  const { effective_date, clauses } = law.gaming
  return <section className="law-block">
    <h4>Gaming rules changed on {date(effective_date)}</h4>
    <p>The new Gaming Control Act replaced the {law.key === '02014' ? 'earlier Act' :
      <SiteLink to={lawLink('02014')}>{date('2002')} Act</SiteLink>}. Three regulations ended and three changed.</p>
    <ul className="law-list">{clauses.map(([, action, key]) => <li key={key}>
      <LawName id={key} current={law.key} />
      <span className="law-note">{effects[action]}</span>
    </li>)}</ul>
  </section>
}

export function History({ law }) {
  if (law.key === '234_2012' && law.flag === 'Repealed') return <section className="law-block">
    <h3>Repealed on {date('2026-12-18')}</h3>
    <p>B.C. Reg. 178/2026 repealed this regulation.</p>
  </section>
  if (!law.status && !law.previous.length && !law.inNotices.length && !law.gaming && !law.publications) return null
  return <div className="law-inner">
    {law.status && !(law.status.label === 'Outside the outline' && law.supplements) && <Status law={law} />}
    <PriorLaws law={law} />
    <RelatedLaws law={law} />
    <GamingChanges law={law} />
    <RelatedChanges law={law} />
  </div>
}
