import { SiteLink } from '../site/navigation.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { ShowMore, useShowMore } from '../site/ui/Directory.jsx'
import { useAddressText } from '../site/useAddressText.js'
import { CopyLaw, External, Legal } from './LawParts.jsx'
import { Supplement } from './Publisher.jsx'
import { codeLinks } from './criminalCode.js'
import { drivingPoints, fullTable, isPointTable, pointCounts, pointsHere, pointsPage, pointsRule } from './drivingPoints.js'

const options = [{ label: 'All', value: '' }, ...pointCounts.map(value => ({ label: value, value, title: value + ' points' }))]
const examples = ['School zone', 'Stop sign', 'Phone']

function OffenceLinks({ row, link }) {
  const text = row.authority + ' · s. ' + row.printed
  return <>
    <div className="law-row">
      {row.entry ? <SiteLink to={link(row.entry)}>{text}</SiteLink>
        : row.lawCode ? <External href={codeLinks(row.lawCode).en}>{text}</External>
          : <span className="law-note">{text}</span>}
      <SiteLink to={link(row.to)}>{row.where}</SiteLink>
    </div>
    {row.note && <p className="law-note">{row.note}</p>}
  </>
}

export function DrivingPoints() {
  const [query, setQuery] = useAddressText('lawQuery')
  const [selected, choose] = useAddressText('lawPoints')
  const value = pointCounts.includes(selected) ? selected : ''
  const results = drivingPoints(query, value)
  const page = useShowMore(results)
  const find = text => { page.reset(); setQuery(text) }
  const filter = number => { page.reset(); choose(number) }
  const open = to => ({ ...to, lawFrom: 'points', lawQuery: query, lawPoints: value })
  return <>
    <nav aria-label="Browse laws" className="law-toolbar law-nav">
      <SiteLink to={{ view: 'laws', lawScope: 'look' }}>← Look up</SiteLink>
      <SiteLink to={open(fullTable)}>See all five tables</SiteLink>
      <CopyLaw />
    </nav>
    <section className="law-document law-point-directory">
      <header className="law-heading">
        <span className="law-tag">Motor Vehicle Act Regulations · Division&nbsp;28</span>
        <h2>Driving points</h2>
        <p>After a conviction, ICBC records the points listed for the offence.{' '}
          <SiteLink to={open(pointsRule)}>Read section 28.01</SiteLink>
        </p>
        <p className="law-note">Some entries refer to older sections. Check the wording that applied on the date of the offence.</p>
      </header>
      <div className="law-point-search" role="search" aria-label="Find an offence">
        <input type="search" className="law-search" placeholder="Offence, law or section" value={query}
          aria-label="Search by offence, law or section" onChange={event => find(event.target.value)} />
        <div className="law-row"><span>Points</span>
          <Segmented compact ariaLabel="Filter by points" value={value} options={options} onChange={filter} />
        </div>
      </div>
      <div className="law-between">
        <p className="law-note" role="status">{results.length} {results.length === 1 ? 'entry' : 'entries'}</p>
        <div className="law-row">
          {value || query ? <button type="button" onClick={() => { find(''); filter('') }}>Clear filters</button>
            : examples.map(text => <button type="button" key={text} onClick={() => find(text)}>{text}</button>)}
        </div>
      </div>
      <ul className="law-list law-point-list" ref={page.list}>
        {page.shown.map(row => <li key={row.address}>
          <div className="law-point-count"><strong>{row.points}</strong> points</div>
          <div>
            <h3>{row.offence}</h3>
            <OffenceLinks row={row} link={open} />
          </div>
        </li>)}
      </ul>
      {!results.length && <p className="law-empty">No entries match. Try a shorter phrase or choose All.</p>}
      <ShowMore page={page} noun="entries" />
    </section>
    <Legal />
  </>
}

export function PointTable({ law, site, line, code }) {
  if (!isPointTable(law.key, site)) return null
  const { selected } = pointsHere(law.key, site, line, code)
  return <div className="law-point-location law-block">
    {selected && <>
      <p><b>{selected.points} points</b> · {selected.offence}</p>
      {selected.entry && <SiteLink to={selected.entry}>{selected.authority} · s. {selected.printed}</SiteLink>}
      {selected.lawCode && <External href={codeLinks(selected.lawCode).en}>Criminal Code · s. {selected.printed}</External>}
      {selected.note && <p>{selected.note}</p>}
    </>}
    <div className="law-row">
      <SiteLink to={pointsPage()}>Find driving points →</SiteLink>
      <SiteLink to={pointsRule}>When are points recorded?</SiteLink>
    </div>
  </div>
}
export function RelatedPoints({ law, site, line }) {
  const { rows } = pointsHere(law.key, site, line)
  const rule = law.key === pointsRule.law && site === pointsRule.section
  if (!rule && !rows.length) return null
  const list = <ul className="law-list">{rows.map(row =>
    <li key={row.address}>
      <SiteLink to={row.to}>{row.offence} · {row.points} points</SiteLink>
      <span className="law-note">{row.where}</span>
      {row.note && <p className="law-note">{row.note}</p>}
    </li>
  )}</ul>
  return <section className="law-block">
    <h3>Driving points</h3>
    {rows.length > 4 ? <Supplement label={'Show all ' + rows.length + ' entries'}>{list}</Supplement> : list}
    <div className="law-row"><SiteLink to={pointsPage()}>Find driving points →</SiteLink></div>
  </section>
}
