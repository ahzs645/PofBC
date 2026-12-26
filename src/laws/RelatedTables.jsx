import { SiteLink } from '../site/navigation.jsx'
import { lawLink } from './links.js'
import { byKey } from './laws.js'
import { Supplement } from './Publisher.jsx'
import { tablesAt } from './tableLinks.js'

function List({ title, links, law, children }) {
  if (!links.length) return null
  const content = <>
    {children}
    <ul className="law-list">{links.map(({ id, label, to }) =>
      <li key={id}>
        <SiteLink to={to}>{to.law !== law.key && byKey.get(to.law).title + ' · '}{label}</SiteLink>
      </li>
    )}</ul>
  </>
  return links.length > 6
    ? <Supplement label={title + ' (' + links.length + ')'}>{content}</Supplement>
    : <section className="law-block"><h3>{title}</h3>{content}</section>
}

export function RelatedTables({ law, site, line }) {
  const { tables, figures, references, limited } = tablesAt(law.key, site, line)
  if (!tables.length && !figures.length && !references.length) return null
  const subject = references[0]?.kind || 'table'
  const road = law.key === '26_58' || law.key === '96318'
  const kinds = [...new Set(figures.map(row => row.kind))]
  const showAll = law.key === '278_2001' && site === 'body:5'
    ? 'Show the table and map' : road ? 'Show all links here' : 'Show all ' + (figures[0]?.kind || subject) + ' links here'
  return <>
    <List title={tables.length === 1 ? 'Related table' : 'Related tables'} links={tables} law={law}>
      {law.key === '168_2009' && site === 'sch3:6' && (!line || line === '3') &&
        <p className="law-note">Subsection (3) uses Schedule 2 in place of Item 42.</p>}
    </List>
    {kinds.map(kind => {
      const entries = figures.filter(row => row.kind === kind)
      const label = entries.length === 1 ? kind : kind + 's'
      return <List key={kind} title={'Related ' + label} links={entries} law={law} />
    })}
    <List title={road && subject !== 'table' ? 'Related sections' : 'Where this ' + subject + ' is mentioned'}
      links={references} law={law} />
    {limited && <div className="law-row">
      <SiteLink to={lawLink(law.key, site, { lawTab: 'sections' })}>{showAll}</SiteLink>
    </div>}
  </>
}
