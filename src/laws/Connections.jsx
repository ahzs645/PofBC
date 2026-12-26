import { PlaceLinks } from './Places.jsx'
import { placeById, placesPage } from './places.js'
import { SiteLink } from '../site/navigation.jsx'
import { External } from './LawParts.jsx'
import { Supplement } from './Publisher.jsx'
import { History } from './History.jsx'
import { ChangeHistory } from './ChangeHistory.jsx'
import { hasIndexes } from './historyLinks.js'
import { CodeProvisions } from './CriminalCode.jsx'
import { EmployerLinks } from './EmployerLinks.jsx'
import { employerGroup } from './listedEmployers.js'
import { codeSites } from './criminalCode.js'
import { mentionLink } from './scheduleLinks.js'
import { canadianMentions, provincialMentions } from './titleCorrections.js'
import { familyApplication, familyOrder } from './discover.js'
import { lawLink, governmentLink } from './links.js'
import { byKey, bulletins, federalActs, isFrontMatter, reviewedActs, siteName } from './laws.js'
import { canonical, displayTitle, readerCitations, retired } from './directory.js'

function groupBy(rows, keyFor) {
  const groups = new Map()
  for (const row of rows) {
    const key = keyFor(row)
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(row)
  }
  return Array.from(groups)
}

function Links({ label, rows, render }) {
  if (!rows.length) return null
  const list = <ul className="law-list">{rows.map((item, i) => <li key={i}>{render(item)}</li>)}</ul>
  return rows.length > 5
    ? <Supplement label={label + ' (' + rows.length + ')'}>{list}</Supplement>
    : <section className="law-block"><h3>{label}</h3>{list}</section>
}

function Locations({ law, sites, pick, target }) {
  return <div className="law-row">{[...new Set(sites)].filter(Boolean).map(site => {
    const label = siteName(site, law)
    if (isFrontMatter(site)) return <span key={site}>{label}</span>
    if (retired(law)) return <span key={site}>{label} (repealed)</span>
    return pick
      ? <button type="button" key={site} onClick={() => pick(site)}>{label}</button>
      : <SiteLink key={site} to={mentionLink(law.key, site, target)}>{label}</SiteLink>
  })}</div>
}

function Related({ law, data, pick, incoming }) {
  const items = readerCitations(law, data, incoming)
  const groups = groupBy(items, row => canonical(row[incoming ? 0 : 1]))
  return <Links label={incoming ? 'Laws that mention this one' : 'Other laws mentioned here'} rows={groups}
    render={([key, entries]) => {
      const other = byKey.get(key)
      const sites = entries.map(row => row[incoming ? 1 : 0])
      return <>
        <SiteLink to={lawLink(key)}>{displayTitle(other)}</SiteLink>
        <Locations law={incoming ? other : law} sites={sites} pick={incoming ? undefined : pick} target={law.key} />
      </>
    }} />
}

function Regulations({ law }) {
  const rows = law.enactment.flatMap(note => note.links)
  const cited = groupBy(rows, item => item.target)
  const parent = byKey.get(law.parent)
  return <>
    {parent && !cited.some(([key]) => key === parent.key) && <section className="law-block">
      <h3>Associated Act</h3>
      <SiteLink to={lawLink(parent.key)}>{displayTitle(parent)}</SiteLink>
    </section>}
    <Links label="Acts mentioned when making this regulation" rows={cited} render={([key, links]) => <>
      <SiteLink to={lawLink(key)}>{displayTitle(byKey.get(key))}</SiteLink>
      <Locations law={byKey.get(key)} sites={links.map(r => r.site)} />
    </>} />
    <Links label="Regulations that mention this law" rows={groupBy(law.mentioned, row => canonical(row.from))}
      render={([key]) => <SiteLink to={lawLink(key, null, { lawTab: 'references' })}>{displayTitle(byKey.get(key))}</SiteLink>} />
    <Links label="Related regulations" rows={law.children.filter(item => canonical(item.key) === item.key)} render={item =>
      <SiteLink to={lawLink(item.key)}>{item.printed ? item.title + ' · ' + item.printed : displayTitle(item)}</SiteLink>} />
  </>
}

function constitutionalLabel([, , , name, part]) {
  if (!part) return name
  const numbers = part.split('|')
  return name + (numbers.length === 1 ? ' · section ' : ' · sections ') + numbers.join(' and ')
}

function CanadianLaws({ law, pick }) {
  const sites = codeSites(law)
  const acts = [...canadianMentions(law), ...law.reviewed.filter(row => !byKey.has(row[3])).map(row => [row[0], row[3]])]
    .filter(([site, id]) => id !== 'C-46' || !sites?.[site])
  return <>
    {sites && <section className="law-block">
      <h3>Criminal Code</h3>
      <ul className="law-list">
        {Object.entries(sites).map(([site, { heading }]) =>
          <li key={site}>
            <div className="law-row">
              <button type="button" onClick={() => pick(site)}>{siteName(site, law)} · {heading}</button>
            </div>
            <CodeProvisions law={law} site={site} />
          </li>)}
      </ul>
      <SiteLink to={{ view: 'laws', lawScope: 'laws', lawKind: 'Federal', lawQuery: 'C-46' }}>BC laws that mention the Criminal Code →</SiteLink>
    </section>}
    <Links label="Federal laws" rows={groupBy(acts, row => row[1])} render={([id, entries]) => {
      if (id === 'F-1.2' && law.key === familyOrder.law) return <>
        <strong>{reviewedActs[id].english_title}</strong>
        <div className="law-stack">
          <SiteLink to={familyOrder}>Meaning of “FHRMIRA order” · Rule 1-1</SiteLink>
          <SiteLink to={familyApplication}>Applications before a case conference · Rule 7-1 (3) (b.1)</SiteLink>
        </div>
      </>
      const act = federalActs.get(id)
      return <>
        {act ? <External href={act.source}>{act.en}</External> : <strong>{reviewedActs[id]?.english_title}</strong>}
        <Locations law={law} sites={entries.map(row => row[0])} pick={pick} />
        {act && <SiteLink to={{ view: 'laws', lawScope: 'laws', lawKind: 'Federal', lawQuery: id }}>
          Other BC laws that mention this Act →
        </SiteLink>}
      </>
    }} />
    <Links label="Constitutional provisions" rows={groupBy(law.constitution, constitutionalLabel)} render={([title, entries]) => <>
      <strong>{title}</strong><Locations law={law} sites={entries.map(row => row[1])} pick={pick} />
    </>} />
    <Links label="Other provinces" rows={provincialMentions(law)} render={item => <>
      <External href={item.source}>{item.province} · Securities Act</External>
      <Locations law={law} sites={[item.site]} pick={pick} />
    </>} />
  </>
}

function Collection({ law, pick }) {
  return <>
    <Links label="In the collection" rows={law.bodies} render={([id, title, , site]) =>
      <><SiteLink to={governmentLink(id)}>{title}</SiteLink><Locations law={law} sites={[site]} pick={pick} /></>} />
    <Links label="Explore by place" rows={law.trails} render={item => <>
      <strong><SiteLink to={placesPage(item.id)}>{placeById(item.id).question}</SiteLink></strong>
      <PlaceLinks place={placeById(item.id)} />
      <div className="law-row">
        {[item.origin, item.related].filter(Boolean).map(({ key, site }) =>
          <SiteLink key={key + site} to={lawLink(key, site, { lawTab: 'sections' })}>
            {displayTitle(byKey.get(key))} · {siteName(site, byKey.get(key))}
          </SiteLink>)}
      </div>
    </>} />
    <Links label="Find a rule" rows={law.rules} render={rule =>
      <><strong>{rule.title}</strong><Locations law={law} sites={rule.sites} pick={pick} /></>} />
    <Links label="Driving and vehicles" rows={groupBy(law.notices, row => row[0])} render={([id, entries]) => <>
      <strong>{bulletins[id].title}{bulletins[id].rescinded && ' (withdrawn)'}</strong>
      <Locations law={law} sites={entries.map(row => row[1])} pick={pick} />
    </>} />
  </>
}

function hasHistory(law) {
  return (law.count || law.supplements) && !retired(law) &&
    (law.gaming || law.inNotices.length || law.previous.length || law.changes.length)
}

export function hasConnections(law, data) {
  return Boolean(((law.count || law.supplements) && hasIndexes(law)) ||
    employerGroup(law.key) || hasHistory(law) || law.parent || law.children.length || law.mentioned.length ||
    law.enactment.some(note => note.links.length) || law.bodies.length || law.trails.length ||
    law.rules.length || law.notices.length || canadianMentions(law).length || law.reviewed.length || codeSites(law) ||
    provincialMentions(law).length || law.constitution.length ||
    readerCitations(law, data).length || readerCitations(law, data, true).length)
}

export function Connections({ law, data, pick, history }) {
  return <div className="law-inner">
    {(law.count || law.supplements) ? <ChangeHistory law={law} selected={history} /> : null}
    <Collection law={law} pick={pick} />
    <EmployerLinks law={law} />
    {hasHistory(law) ? <History law={law} /> : null}
    <Regulations law={law} />
    <Related law={law} data={data} pick={pick} />
    <Related law={law} data={data} pick={pick} incoming />
    <CanadianLaws law={law} pick={pick} />
  </div>
}
