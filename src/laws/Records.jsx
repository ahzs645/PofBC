import { formatDate, formatDateRange, datesInText } from '../site/dates.js'
import { SiteLink } from '../site/navigation.jsx'
import { useAmr } from '../government/useAmr.js'
import { lawLink, governmentLink } from './links.js'
import { siteName } from './laws.js'
import joins from './verified-joins.json' with { type: 'json' }

function Archive({ archive }) {
  const amr = useAmr()
  if (!amr) return <p role="status">Loading the ministry archive…</p>
  const listings = amr.ministersOfAct(archive.statregId)
  return <section>
    <h4>Ministers in earlier listings</h4>
    <p className="law-note">
      Earlier responsibilities through {formatDate(joins.amrThrough)}.
      The dates show when the listings appeared. A transfer may have taken effect on a different date.
      The archive predates the {formatDate('2026-11-20')} assignments.
    </p>
    <ol className="law-records-list">
      {listings.map((run, i) => {
        const { first, last } = run.seenIn
        return <li key={i}>
          <span className="law-tag">Listed {formatDateRange(first, last === 'current' ? joins.amrThrough : last)}</span>
          <strong>{run.ministerTitle}</strong>
          {run.scope === 'partial' && <p>{datesInText(run.detailsRaw || 'Part of the Act')}</p>}
          {run.statregSource === 'title-match' && <small>Other laws may share this title.</small>}
          <div className="law-row">{archive.episodes[i]?.map(([id, year]) =>
            <SiteLink key={id + year} to={governmentLink(id, year)}>Ministry in {formatDate(String(year))} →</SiteLink>)}</div>
        </li>
      })}
    </ol>
  </section>
}

export function Records({ law }) {
  const { archive, links } = law.records
  return <div className="law-inner">
    {Array.from(new Set(links.map(l => l.type)), type => <section key={type}>
      <h4>{type}</h4>
      {type === 'First Nations' && <p className="law-note">This provincial Act gives effect to the final agreement. The agreement is a separate document.</p>}
      {type === 'Courts and tribunals' && <p className="law-note">Select a court or tribunal to check the steps and deadlines.</p>}
      <ul className="law-records-list">{links.filter(l => l.type === type).map(({ label, to, sites }) =>
        <li key={JSON.stringify(to)}>
          <SiteLink to={to}>{label} →</SiteLink>
          {sites.length > 0 && <div className="law-row">{sites.map(site =>
            <SiteLink key={site} to={lawLink(law.key, site)}>{siteName(site, law)}</SiteLink>)}</div>}
        </li>)}</ul>
    </section>)}
    {archive && <Archive archive={archive} />}
  </div>
}
