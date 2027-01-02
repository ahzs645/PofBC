import { downloadBlob } from '../export/download.js'
import { SiteLink } from '../site/navigation.jsx'
import { formatDate, datesInText } from '../site/dates.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { Disclosure } from '../site/Disclosure.jsx'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools } from '../site/ui/Directory.jsx'
import { cards, caution, forestMatches, registerCsv } from '../signs/forest-roads/signs.js'
import { families, history, sources, standards } from '../signs/forest-roads/evidence.js'
import { comparison } from '../signs/forest-roads/records.js'
import { forestThumbs } from '../signs/forest-roads/artwork.js'

const Source = ({ name, children }) => (
  <a href={sources[name].href} target="_blank" rel="noopener noreferrer">{children ?? sources[name].label}</a>
)
const save = () => downloadBlob(new Blob([registerCsv()], { type: 'text/csv;charset=utf-8' }), 'BC-Forest-Sign-Register.csv')

const Study = ({ site, matches, filtered }) => (
  <article className="forest-study">
    <SiteLink to={{ view: 'signs', sign: site.id }} className="plates__card">
      <span className="plates__thumb"><img src={forestThumbs[site.id]} alt="" /></span>
      <span className="plates__card-text">
        <span className="plates__title">{site.title}</span>
        <span className="plates__meta">{datesInText(site.when)}</span>
        <span className="plates__meta">{site.confidence === 'Photograph' ? 'From photograph' : site.confidence}</span>
      </span>
    </SiteLink>
    <div className="forest-study__links">
      <SiteLink to={{ view: 'signs', sign: site.id, '3d': '1' }}>3D model</SiteLink>
      {filtered && matches.map(b => <SiteLink key={b.id} to={{ view: 'signs', sign: site.id, part: b.id }}>{b.label}</SiteLink>)}
    </div>
  </article>
)

const Records = () => (
  <section className="plates__family forest-records" aria-label="Research">
    <Disclosure summary="Timeline" hint={`${formatDate('1977')}–${formatDate('2026')} · policy, signs and district changes`}>
      <ol>{history.map(([date, text, source, sign]) => (
        <li key={date}>
          <time dateTime={date}>{formatDate(date)}</time>
          <div>{datesInText(text)} {sign && <SiteLink to={{ view: 'signs', sign }}>{cards[sign].title}</SiteLink>}
            <div className="plates__meta"><Source name={source} /></div>
          </div>
        </li>
      ))}</ol>
    </Disclosure>
    <Disclosure summary="Catalogue and order drawings" hint="Compare Fi-008 forms with the revised F numbers">
      <p>Compare by purpose. The <Source name="forms">order forms</Source> contain Illustrator artwork. The <Source name="catalog">catalogue of {formatDate('2026-01-22')}</Source> changes several numbers and dimensions. All sizes below are in millimetres.</p>
      <div className="forest-records__table" role="region" aria-label="Sign numbers and sizes" tabIndex={0}>
        <table><thead><tr><th>Purpose</th><th>Order form</th><th>Order size</th><th>Revised number</th><th>Catalogue size</th></tr></thead>
          <tbody>{standards.map(([source, name, code, size, newer, nextSize]) => (
            <tr key={code}><th scope="row">{name}</th><td><Source name={source}>{code}</Source></td><td>{size}</td><td>{newer}</td><td>{nextSize}</td></tr>
          ))}</tbody>
        </table>
      </div>
      <p>¹ The {formatDate('2026-01-07')} listing gave Fi-008-13c as 1130 × 238 plywood. Its order form specifies a 1200 × 300 aluminum panel. The maintenance form uses Fw-055 for the warning also listed as Fi-055. The new industrial and wilderness signs describe different maintenance levels.</p>
      <p>The drawings retain fixed paths from the ministry’s embedded files. TeX Gyre Heros and Roboto Condensed stand in for Helvetica and ClearviewHwy. The examples use approximate screen colours.</p>
    </Disclosure>
    <Disclosure summary="Evidence and field records" hint="Manual pages, photographs, district maps and legislation">
      <p>The original register was unavailable. This register documents 16 components in the six studies, including a numbered stake. Three panels from the earlier Harrison East photograph are listed separately for comparison. All installation dates remain unknown.</p>
      <ul>{Object.keys(sources).map(key => <li key={key}><Source name={key} /></li>)}</ul>
    </Disclosure>
  </section>
)

export function ForestDirectory({ mode, query, setQuery, family, setFamily, missing }) {
  const results = forestMatches(query, family)
  const primary = results.filter(({ site }) => site !== comparison)
  const earlier = results.find(({ site }) => site === comparison)
  const filtered = Boolean(query || family)
  const count = results.reduce((sum, row) => sum + row.matches.length, 0)
  return (
    <section className="plates road-signs" aria-label="Forest roads">
      {missing && <RecordNotFound noun="Sign" />}
      <DirectoryTools label="Find forest road signs">
        {mode}
        <DirectorySearch label="Search forest roads" placeholder="Road, channel, sign number or year…" value={query} onChange={setQuery} />
        <DirectoryFilter label="Design family" keepPlace value={family ?? ''} onChange={value => setFamily(value || null)}>
          <option value="">All</option>
          {Object.entries(families).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </DirectoryFilter>
      </DirectoryTools>
      <DirectoryStatus count={filtered ? `${count} matching ${count === 1 ? 'component' : 'components'}` : '6 studies · 16 components · 3 additional comparisons'}
        onClear={filtered && (() => { setQuery(''); setFamily(null) })}>
        <button className="button button--quiet" type="button" onClick={save}>Full register (CSV)</button>
      </DirectoryStatus>
      {primary.length > 0 && (
        <section className="plates__family" aria-label="Forest Service road signs">
          <header className="plates__family-head">
            <h2>Forest Service roads</h2>
            <p>Open a sign to explore its panels. On the older boards, choose <b>1977 grid</b> to compare the divider with the <SiteLink to={{ view: 'guides', guide: 'sign', page: 'S07' }}>Sign Manual</SiteLink>.</p>
          </header>
          <div className="plates__grid forest-studies">{primary.map(row => <Study key={row.site.id} {...row} filtered={filtered} />)}</div>
          <p className="plate__note">{caution}</p>
        </section>
      )}
      {!count && <p className="plates__empty" role="status">No forest road signs match these filters.</p>}
      {earlier && <section className="plates__family forest-earlier" aria-label="Earlier comparison">
        <Study {...earlier} filtered={filtered} />
        <header className="plates__family-head">
          <h3>Harrison East before the radio conversion</h3>
          <p>{comparison.text}</p>
          <p><Source name="oldHarrison" /> · <SiteLink to={{ view: 'signs', sign: 'harrison-east' }}>Compare the 70 km installation</SiteLink></p>
        </header>
      </section>}
      <Records />
    </section>
  )
}
