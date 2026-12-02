import { useState } from 'react'
import { Disclosure } from '../site/Disclosure.jsx'
import { Select } from '../site/ui/Select.jsx'
import { ExternalLink } from '../site/SourceList.jsx'
import { CAREERS_CHECKED, CAREER_PAGES, JOB_SEARCHES, matchingPages } from './directory.js'
import './careers.css'

const CareerPage = ({ page }) => {
  const { title, url, organizations } = page
  const first = organizations[0]
  const note = page.label ?? (first.label !== title ? first.label : null)
  const [primary, ...otherLinks] = page.links ?? []
  const detail = [first.name !== title && first.name, note, !primary && !note && new URL(url).hostname.replace(/^www\./, '')].filter(Boolean).join(' · ')
  return (
    <li className="careers__row">
      <ExternalLink href={primary?.url ?? url}>{title}{primary && ` · ${primary.label}`}</ExternalLink>
      {otherLinks.length > 0 && <ul className="careers__destinations">
        {otherLinks.map((link) => <li key={link.url}><ExternalLink href={link.url}>{link.label}</ExternalLink></li>)}
      </ul>}
      {organizations.length > 1 ? (
        <Disclosure summary={`${organizations.length} linked organizations`}>
          <ul>{organizations.map(({ id, name, label }) => (
            <li key={id}>{name}{label && label !== title && ` · ${label}`}</li>
          ))}</ul>
        </Disclosure>
      ) : detail && <small>{detail}</small>}
    </li>
  )
}

export const CareersView = () => {
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState('pages')
  const searches = kind === 'searches'
  const results = matchingPages(searches ? JOB_SEARCHES : CAREER_PAGES, query)
  const noun = searches ? 'job search' : 'career page'
  return (
    <main className="careers" aria-labelledby="careers-heading">
      <header>
        <h2 id="careers-heading">Careers</h2>
        <p>Find recruitment pages for B.C. public bodies and the organizations in the collection.</p>
      </header>
      <div className="careers__filters">
        <label>Search organizations and recruiters
          <input type="search" placeholder="e.g. Expo Line or Northern Health" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <label><span id="career-link-type">Link type</span>
          <Select aria-labelledby="career-link-type" value={kind} onChange={setKind}>
            <option value="pages">Career pages ({CAREER_PAGES.length})</option>
            <option value="searches">CivicInfo BC job searches ({JOB_SEARCHES.length})</option>
          </Select>
        </label>
      </div>
      <div className="careers__status">
        <span role="status">{results.length} {noun}{results.length === 1 ? '' : searches ? 'es' : 's'}</span>
        <span>Links reviewed <time dateTime={CAREERS_CHECKED}>{CAREERS_CHECKED}</time></span>
      </div>
      {results.length ? (
        <ul className="careers__list">{results.map((page) => <CareerPage key={page.url} page={page} />)}</ul>
      ) : (
        <p>No matches for “{query}”. <button type="button" className="button" onClick={() => setQuery('')}>Clear search</button></p>
      )}
    </main>
  )
}
