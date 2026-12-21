import { formatDate } from '../site/dates.js'
import { useState } from 'react'
import { useAddressText } from '../site/useAddressText.js'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools, ShowMore, useShowMore } from '../site/ui/Directory.jsx'
import { Disclosure } from '../site/Disclosure.jsx'
import { TabList } from '../site/ui/TabList.jsx'
import { ExternalLink } from '../site/SourceList.jsx'
import { CAREERS_CHECKED, CAREER_PAGES, JOB_SEARCHES, matchingPages } from './directory.js'
import './careers.css'

const initialOf = (page) => page.title[0].toLocaleUpperCase('en-CA')
const initialsOf = (pages) => [...new Set(pages.map(initialOf))].sort()
const PAGE_INITIALS = initialsOf(CAREER_PAGES)
const SEARCH_INITIALS = initialsOf(JOB_SEARCHES)

const TABS = [
  { id: 'pages', label: 'Career pages' },
  { id: 'searches', label: 'CivicInfo BC searches' }
]
const checkedDate = formatDate(CAREERS_CHECKED)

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
  const [query, setQuery] = useAddressText()
  // A shared search opens on the list that answers it.
  const [kind, setKind] = useState(() => query && !matchingPages(CAREER_PAGES, query).length ? 'searches' : 'pages')
  const [initial, setInitial] = useState('')
  const searches = kind === 'searches'
  const matches = matchingPages(searches ? JOB_SEARCHES : CAREER_PAGES, query)
  const results = initial ? matches.filter((page) => initialOf(page) === initial) : matches
  const page = useShowMore(results)
  const narrow = (change) => (value) => { change(value); page.reset() }
  const clear = () => { setInitial(''); setQuery(''); page.reset() }
  const changeKind = (value) => {
    if (value === kind) return
    setKind(value)
    setInitial('')
    page.reset()
  }
  const noun = searches ? 'job search' : 'career page'
  return (
    <div className="careers" role="region" aria-label="Careers">
      <TabList idPrefix="careers" label="Link type" tabs={TABS} selected={kind} onChange={changeKind} />
      {TABS.map(({ id }) => (
        <div key={id} role="tabpanel" id={`careers-panel-${id}`} aria-labelledby={`careers-tab-${id}`} hidden={kind !== id}>
          {kind === id && <>
            <DirectoryTools label="Find career pages">
              <DirectorySearch label="Search organizations and recruiters" value={query} placeholder="Name or keyword" onChange={narrow(setQuery)} />
              <DirectoryFilter label="Starts with" value={initial} onChange={narrow(setInitial)} searchable={false}>
                <option value="">A–Z</option>
                {(searches ? SEARCH_INITIALS : PAGE_INITIALS).map((letter) => <option key={letter} value={letter}>{letter}</option>)}
              </DirectoryFilter>
            </DirectoryTools>
            <DirectoryStatus count={`${results.length} ${noun}${results.length === 1 ? '' : searches ? 'es' : 's'}`} onClear={(query || initial) && clear}>
              <time dateTime={CAREERS_CHECKED}>Checked {checkedDate}</time>
            </DirectoryStatus>
            <h2 className="visually-hidden">{searches ? 'CivicInfo BC searches' : 'Career pages'}</h2>
            {results.length ? <>
              <ul className="careers__list" ref={page.list}>{page.shown.map((each) => <CareerPage key={each.url} page={each} />)}</ul>
              <ShowMore page={page} noun={searches ? 'searches' : 'career pages'} />
            </>
            : (
              <p className="panel">No matches. Try another name or starting letter.</p>
            )}
          </>}
        </div>
      ))}
    </div>
  )
}
