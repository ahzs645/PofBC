import { useState } from 'react'
import { Disclosure } from '../site/Disclosure.jsx'
import { Select } from '../site/ui/Select.jsx'
import { ExternalLink } from '../site/SourceList.jsx'
import { CAREERS_CHECKED, CAREER_PAGES, JOB_SEARCHES, matchingPages } from './directory.js'
import './careers.css'

const initialOf = (page) => page.title[0].toLocaleUpperCase('en-CA')
const initialsOf = (pages) => [...new Set(pages.map(initialOf))].sort()
const PAGE_INITIALS = initialsOf(CAREER_PAGES)
const SEARCH_INITIALS = initialsOf(JOB_SEARCHES)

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
  const [initial, setInitial] = useState('')
  const searches = kind === 'searches'
  const matches = matchingPages(searches ? JOB_SEARCHES : CAREER_PAGES, query)
  const results = initial ? matches.filter((page) => initialOf(page) === initial) : matches
  const clear = () => { setInitial(''); setQuery('') }
  const noun = searches ? 'job search' : 'career page'
  return (
    <main className="careers" aria-label="Careers">
      <div className="careers__filters">
        <label>Organization or recruiter
          <input type="search" placeholder="Name or keyword" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <label><span id="career-link-type">Link type</span>
          <Select aria-labelledby="career-link-type" value={kind} onChange={(value) => { setKind(value); setInitial('') }}>
            <option value="pages">Career pages</option>
            <option value="searches">CivicInfo BC searches</option>
          </Select>
        </label>
        <label className="careers__initial"><span id="career-initial">Starts with</span>
          <Select aria-labelledby="career-initial" value={initial} onChange={setInitial} searchable={false}>
            <option value="">A–Z</option>
            {(searches ? SEARCH_INITIALS : PAGE_INITIALS).map((letter) => <option key={letter} value={letter}>{letter}</option>)}
          </Select>
        </label>
      </div>
      <div className="careers__status">
        <span role="status">{results.length} {noun}{results.length === 1 ? '' : searches ? 'es' : 's'}</span>
        <span>Checked <time dateTime={CAREERS_CHECKED}>{CAREERS_CHECKED}</time></span>
      </div>
      {results.length ? (
        <ul className="careers__list">{results.map((page) => <CareerPage key={page.url} page={page} />)}</ul>
      ) : (
        <p>No matches. <button type="button" className="button" onClick={clear}>Clear filters</button></p>
      )}
    </main>
  )
}
