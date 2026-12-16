import { useState } from 'react'
import { Disclosure } from '../site/Disclosure.jsx'
import { Select } from '../site/ui/Select.jsx'
import { TabList } from '../site/ui/TabList.jsx'
import { ExternalLink } from '../site/SourceList.jsx'
import { CAREERS_CHECKED, CAREER_PAGES, JOB_SEARCHES, matchingPages } from './directory.js'
import '../site/ui/directory.css'
import './careers.css'

const initialOf = (page) => page.title[0].toLocaleUpperCase('en-CA')
const initialsOf = (pages) => [...new Set(pages.map(initialOf))].sort()
const PAGE_INITIALS = initialsOf(CAREER_PAGES)
const SEARCH_INITIALS = initialsOf(JOB_SEARCHES)

const TABS = [
  { id: 'pages', label: 'Career pages' },
  { id: 'searches', label: 'CivicInfo BC searches' }
]
const checkedDate = new Date(CAREERS_CHECKED).toLocaleDateString('en-CA', {
  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'
})

const CareerPage = ({ page }) => {
  const { title, url, organizations } = page
  const first = organizations[0]
  const note = page.label ?? (first.label !== title ? first.label : null)
  const boards = page.links?.filter((link) => link.url !== url) ?? []
  const detail = [organizations.length === 1 && first.name !== title && first.name, note || new URL(url).hostname.replace(/^www\./, '')].filter(Boolean).join(' · ')
  return (
    <li className="panel careers__row">
      <h3><ExternalLink href={url}>{title}</ExternalLink></h3>
      <small>{detail}</small>
      {boards.length > 0 && <ul className="careers__destinations">
        {boards.map((link) => <li key={link.url}><ExternalLink href={link.url}>{link.label}</ExternalLink></li>)}
      </ul>}
      {organizations.length > 1 && (
        <Disclosure summary={`${organizations.length} linked organizations`}>
          <ul>{organizations.map(({ id, name, label }) => (
            <li key={id}>{name}{label && label !== title && ` · ${label}`}</li>
          ))}</ul>
        </Disclosure>
      )}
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
  const changeKind = (value) => {
    if (value === kind) return
    setKind(value)
    setInitial('')
  }
  const noun = searches ? 'job search' : 'career page'
  return (
    <main className="careers" aria-label="Careers">
      <TabList idPrefix="careers" label="Link type" tabs={TABS} selected={kind} onChange={changeKind} />
      {TABS.map(({ id }) => (
        <div key={id} role="tabpanel" id={`careers-panel-${id}`} aria-labelledby={`careers-tab-${id}`} hidden={kind !== id}>
          {kind === id && <>
            <div className="panel directory-tools" role="search" aria-label="Find career pages">
              <label className="careers__search">Organization or recruiter
                <input type="search" placeholder="Name or keyword" value={query} onChange={(event) => setQuery(event.target.value)} />
              </label>
              <label className="careers__initial"><span id="career-initial">Starts with</span>
                <Select aria-labelledby="career-initial" value={initial} onChange={setInitial} searchable={false}>
                  <option value="">A–Z</option>
                  {(searches ? SEARCH_INITIALS : PAGE_INITIALS).map((letter) => <option key={letter} value={letter}>{letter}</option>)}
                </Select>
              </label>
            </div>
            <div className="directory-status">
              <span role="status">{results.length} {noun}{results.length === 1 ? '' : searches ? 'es' : 's'}</span>
              {(query || initial) && <button type="button" className="button button--ghost" onClick={clear}>Clear filters</button>}
              <time dateTime={CAREERS_CHECKED}>Checked {checkedDate}</time>
            </div>
            {results.length ? (
              <ul className="careers__list">{results.map((page) => <CareerPage key={page.url} page={page} />)}</ul>
            ) : (
              <p className="panel">No matches. Try another name or starting letter.</p>
            )}
          </>}
        </div>
      ))}
    </main>
  )
}
