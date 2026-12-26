import { useRef, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { displayTitle } from './directory.js'
import { byKey, normalize, siteName } from './laws.js'
import { Supplement } from './Publisher.jsx'

function label({ to, suffix }, law) {
  const other = byKey.get(to.law)
  const where = siteName(to.section, other).replace(/^s\. /, 'Section ') + suffix
  return other.key === law.key ? where : displayTitle(other) + ' · ' + where
}

export function ReturnToMention({ back, law }) {
  return back && <div className="law-row law-back-to-mention">
    <SiteLink to={back.to}>← Back to {label(back, law)}</SiteLink>
  </div>
}

const pageSize = 12
function Mentions({ links, law }) {
  const [term, search] = useState('')
  const [limit, show] = useState(pageSize)
  const list = useRef(null)
  const words = normalize(term).split(' ')
  const results = term ? links.filter(link => {
    const text = normalize(label(link, law))
    return words.every(word => text.includes(word))
  }) : links
  const more = () => {
    show(limit + pageSize)
    requestAnimationFrame(() => list.current?.children[limit]?.querySelector('a')?.focus())
  }
  return <>
    {links.length > pageSize && <>
      <input className="law-search" type="search" value={term} placeholder="Filter by law or section" aria-label="Filter mentions by law or section"
        onChange={event => { search(event.target.value); show(pageSize) }} />
      <p className="law-note" role="status">{results.length ?
        'Showing ' + Math.min(limit, results.length) + ' of ' + results.length : 'No matching mentions.'}</p>
    </>}
    <ul className="law-list" ref={list}>{results.slice(0, limit).map(link =>
      <li key={link.id}><SiteLink to={link.to}>{label(link, law)}</SiteLink></li>
    )}</ul>
    {results.length > limit && <div className="law-row"><button type="button" onClick={more}>Show more mentions</button></div>}
  </>
}

export function RelatedSections({ links, law }) {
  if (!links.length) return null
  const title = 'Mentions of this section'
  const content = <Mentions links={links} law={law} />
  return links.length > 5
    ? <Supplement label={title + ' (' + links.length + ')'}><div className="law-block law-mentions">{content}</div></Supplement>
    : <section className="law-block"><h3>{title}</h3>{content}</section>
}
