import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { SiteLink, useNavigate } from '../site/navigation.jsx'
import { writeHistory } from '../site/browserHistory.js'
import { Segmented } from '../site/Segmented.jsx'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools, ShowMore, useShowMore } from '../site/ui/Directory.jsx'
import { Select } from '../site/ui/Select.jsx'
import { TabList } from '../site/ui/TabList.jsx'
import { useAddressText } from '../site/useAddressText.js'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { formatDate, datesInText } from '../site/dates.js'
import { Records } from './Records.jsx'
import { CopyLaw, JsonFile, Legal, useAsset } from './LawParts.jsx'
import { StoryFor } from './Stories.jsx'
import { districtSchedule, healthSchedule, topicChoice } from './discover.js'
import { DistrictResult, matchingTopics, Topics, topics } from './Topics.jsx'
import { DistrictStory } from './DistrictStory.jsx'
import { Sections } from './Reading.jsx'
import { DrivingPoints } from './DrivingPoints.jsx'
import { pointsTopic } from './drivingPoints.js'
import { PlaceResult, Places } from './Places.jsx'
import { placeById, placeTopics } from './places.js'
import { agreements, mapsPage, mapTopic } from './treatyMaps.js'
import { History } from './History.jsx'
import { ChangeHistory } from './ChangeHistory.jsx'
import { Connections, hasConnections } from './Connections.jsx'
import { codeMatches, codeNumber } from './criminalCode.js'
import { assignments, indexHeadings, lawAsset, normalize,
  resolveSection, sectionList, siteName } from './laws.js'
import { displayTitle, documents, findDocuments, readerPlace, recordKind, retired, visibleHeadings } from './directory.js'
import { searchHeadings, sectionQuery, subsectionQuery } from './headings.js'
import { findForms } from './forms.js'
import { searchOrganizations } from './organizationSearch.js'
import { organizationPage } from './organizations.js'
import { OrganizationList, OrganizationResult } from './OrganizationResults.jsx'
import { useFullText } from './useFullText.js'
import { governmentLink, healthPair, lawLink, portfolioLink, portfolios } from './links.js'
import './laws.css'

const modes = [
  { value: 'topics', label: 'Topics' },
  { value: 'laws', label: 'All laws' },
  { value: 'sections', label: 'Sections' },
  { value: 'ministries', label: 'Ministries' }
]
const kinds = [['All', 'All'], ['Act', 'Acts'], ['Regulation', 'Regulations'], ['History', 'History'],
  ['Federal', 'Federal connections'], ['Constitution', 'Constitution'], ['Organizations', 'By organization'], ['Records', 'Other collections'], ['Portfolio', 'By ministry']]
const titles = new Map(topics.map(([key, title]) => [key, title]))
const home = { view: 'laws' }
const library = lawScope => ({ view: 'laws', lawScope })
const number = value => value.toLocaleString('en-CA')
const count = (n, name) => number(n) + ' ' + name + (n === 1 ? '' : 's')
const assignedOn = formatDate('2026-11-20')
const portfoliosByName = [...portfolios].sort((a, b) => a.title.localeCompare(b.title)).map(item => ({
  ...item, rows: assignments.filter(row => item === row.portfolio)
}))

function resultTarget(law, kind, text) {
  if (kind === 'History' && ((!law.count && !law.supplements) || retired(law))) return lawLink(law.key, null, { lawTab: 'sections' })
  if (kind === 'Records') return lawLink(law.key, null, { lawTab: 'records' })
  if (kind === 'Portfolio') return lawLink(law.key, null, { lawTab: 'administration' })
  const target = topicChoice(law.key, text)
  if (kind === 'Federal' && target?.lawMatch === 'text') return target
  if (['Federal', 'Constitution', 'History'].includes(kind)) return lawLink(law.key, null, { lawTab: 'references' })
  return target || lawLink(law.key, null, { lawTab: 'sections' })
}

function Toolbar({ mode, kind, query, change, switchMode, filter, full, formMode }) {
  const label = full ? 'Search for a word or phrase' : formMode ? 'Search form names and numbers' :
    mode === 'sections' ? 'Search section headings' : mode === 'ministries' ? 'Search ministries or Acts' :
      mode === 'topics' ? 'Search topics, laws and forms' : kind === 'Organizations' ? 'Organization or initials' : 'Search by title or number'
  const hint = formMode ? 'Form name or number' : mode === 'topics' ? 'Topics, laws or forms' : label
  return <DirectoryTools label="Find a law" className="law-tools">
    <Segmented compact ariaLabel="Browse laws" value={mode} options={modes} onChange={switchMode} />
    <DirectorySearch label={label} placeholder={hint} value={query} onChange={change} />
    {mode === 'laws' && <DirectoryFilter label="Show" value={kind} onChange={filter}>
      {kinds.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
    </DirectoryFilter>}
    {mode === 'sections' && <DirectoryFilter label="Search in" value={full ? 'Text' : formMode ? 'Forms' : 'All'} onChange={filter}>
      <option value="All">Headings</option>
      <option value="Forms">Forms</option>
      <option value="Text">Full text</option>
    </DirectoryFilter>}
  </DirectoryTools>
}

function WordingResults({ search, page, clear, change }) {
  const { query, enough, done, total, failed, searching, retry, rows } = search
  const size = new Set(rows.map(r => r.key)).size
  const description = !enough ? 'Type at least two characters' :
    searching ? 'Searching the full text…' + (total ? ' ' + Math.floor(100 * done / total) + '%' : '') :
      (failed ? 'Partial results · ' : '') + count(rows.length, 'section') + ' in ' + count(size, 'law')
  return <>
    <DirectoryStatus count={description} onClear={query ? clear : undefined} />
    <section className="law-shelf">
      {!enough ? <div className="law-empty">
        <h2>Find a phrase in a law</h2>
        <p>Search the wording of available sections, schedules and tables.</p>
        <div className="law-row">{['wildlife tree', 'snowflake', 'strata fees'].map(term =>
          <button key={term} type="button" onClick={() => change(term)}>{term}</button>)}</div>
      </div> : <>
        {failed > 0 && !searching && <p className="law-loading" role="alert">
          Some laws couldn’t be searched. <button type="button" onClick={retry}>Try again</button>
        </p>}
        {searching && !rows.length && <p className="law-note">Looking for “{query}” in the available sections…</p>}
        {!searching && !rows.length && !failed && <div className="law-empty">
          <h2>No matching passages</h2><p>Try a shorter phrase or a different spelling.</p>
        </div>}
        <ul className="law-list law-results law-excerpts" ref={page.list}>
          {page.shown.map(({ law, key, site, label, heading, match }) =>
            <li key={key + '/' + site}><SiteLink to={lawLink(key, site, { lawTab: 'sections', lawSection: query, lawMatch: 'text' })}>
              <strong>{displayTitle(law)}</strong>
              <span>{label}{heading && !label.includes(heading) && ' · ' + heading}</span>
              <p>{match[0]}<mark>{match[1]}</mark>{match[2]}</p>
            </SiteLink></li>)}
        </ul>
        <ShowMore page={page} noun="sections" />
      </>}
    </section>
  </>
}

function Library() {
  const [query, setQuery] = useAddressText('lawQuery')
  const [requested, setMode] = useAddressText('lawScope')
  const [type, setKind] = useAddressText('lawKind')
  const mode = modes.some(m => m.value === requested) ? requested : type === 'Headings' ? 'sections' : type ? 'laws' : 'topics'
  const kind = mode === 'laws' && kinds.some(([id]) => id === type) ? type : 'All'
  const term = useDeferredValue(query.trim())
  const byOrganization = kind === 'Organizations'
  const full = mode === 'sections' && type === 'Text'
  const formMode = mode === 'sections' && type === 'Forms'
  const passages = useFullText(full ? term : '')
  const code = !byOrganization && !full && !formMode && mode !== 'ministries' && codeNumber(term)
  const forms = useMemo(() => !full && (mode === 'sections' || mode === 'topics') ? findForms(term, formMode) : null,
    [full, formMode, mode, term])
  const headings = !forms && (Boolean(code) || (mode === 'sections' && !full) ||
    (mode === 'topics' && sectionQuery(term) && !topicChoice('262_2023', term)))
  const subsection = headings && !code ? subsectionQuery(term) : null
  const groups = useMemo(() => mode === 'topics' && !headings && !forms ? matchingTopics(term) : [], [mode, term, headings, forms])
  const election = mode === 'topics' && !headings && !forms && topicChoice('23015', term)
  const driving = mode === 'topics' && !headings && !forms && pointsTopic(term)
  const locations = mode === 'topics' && !headings && !forms ? placeTopics(term) : []
  const treaty = mode === 'topics' && !forms && !code && (!headings || /\bappendix\b/i.test(term)) && mapTopic(term)
  const matches = groups.reduce((n, [, cards]) => n + cards.length, [election, driving, treaty].filter(Boolean).length + locations.length)
  const ministries = mode === 'ministries'
  const named = useMemo(() => byOrganization ? searchOrganizations(term)
    : (mode === 'topics' || mode === 'laws') && kind === 'All' && term && !headings && !forms
      ? searchOrganizations(term, true) : [], [term, byOrganization, kind, mode, headings, forms])
  const browsing = mode === 'topics' && !term
  const lookup = useAsset(headings && !code ? lawAsset('reading-headings.json.gz') : null)
  const index = useMemo(() => lookup.data && headings ? indexHeadings(visibleHeadings(lookup.data.headings), lookup.data.numbered) : [], [lookup.data, headings])
  const results = useMemo(() => {
    if (full) return passages.rows
    if (byOrganization) return named
    if (browsing) return []
    if (forms) return forms
    if (code) return codeMatches(code, kind)
    if (headings) return searchHeadings(index, term)
    if (ministries) {
      const text = normalize(term)
      return portfoliosByName.filter(p => normalize([p.title, p.former, p.code, ...p.rows.map(r => r.title)].join(' ')).includes(text))
    }
    return findDocuments(term, kind)
  }, [browsing, code, forms, headings, ministries, index, term, kind, full, passages.rows, byOrganization, named])
  const page = useShowMore(results)
  const change = next => { page.reset(); setQuery(next) }
  const filter = next => { page.reset(); setKind(next === 'All' ? '' : next) }
  const switchMode = next => {
    filter('All')
    setMode(next === 'topics' ? '' : next)
  }
  const clear = () => {
    if (!full && !formMode) filter('All')
    change('')
  }
  const toolbar = <Toolbar {...{ mode, kind, query, change, switchMode, filter, full, formMode }} />
  if (byOrganization) return <>
    {toolbar}
    <DirectoryStatus count={count(results.length, 'organization')} onClear={query ? () => change('') : clear} />
    <OrganizationList page={page} />
    <ShowMore page={page} noun="organizations" />
  </>
  if (full) return <>
    {toolbar}
    <WordingResults search={passages} page={page} clear={clear} change={change} />
  </>
  const waiting = headings && !code && !lookup.data
  const hasGroupNotice = forms && results.some(row => row.groupNotice)
  const description = browsing ? [count(topics.length, 'topic'), number(documents.length) + ' laws and historical entries'] :
    hasGroupNotice ? [results.length > 1 && count(results.length - 1, 'form'), '1 repeal notice'] :
    forms ? [count(results.length, 'form')] :
    code ? ['Criminal Code s. ' + code, count(results.length, 'BC section')] :
    headings ? [treaty && 'Treaty maps', waiting ? (lookup.failed ? 'Sections unavailable' : 'Opening sections…')
      : (results.length > 0 || !treaty) && count(results.length, 'section')] :
      ministries ? [results.length + (results.length === 1 ? ' portfolio' : ' portfolios'), assignedOn] :
        [matches > 0 && count(matches, 'topic'), named.length > 0 && count(named.length, 'organization'),
          (results.length > 0 || !(matches || named.length)) && count(results.length, 'law')]
  return <>
    {toolbar}
    <DirectoryStatus count={description.filter(Boolean).join(' · ')} onClear={query || kind !== 'All' ? clear : undefined}>
      {browsing && <nav className="law-quick" aria-label="More ways to browse">
        <SiteLink to={mapsPage()}>Find a treaty map →</SiteLink>
        <SiteLink to={organizationPage()}>Find an organization →</SiteLink>
        <SiteLink to={{ view: 'laws', lawScope: 'sections', lawKind: 'Forms' }}>Find a form →</SiteLink>
      </nav>}
      {!ministries && !code && term.length > 1 && <button type="button" className="law-wording" onClick={() => {
        filter('Text')
        setMode('sections')
      }}>Search full text</button>}
    </DirectoryStatus>
    {named.map(profile => <OrganizationResult key={profile.id} profile={profile} />)}
    {(locations.length > 0 || treaty) && <section className="law-shelf law-place-results">
      <h2>Explore by place</h2>
      {treaty && <div className="law-block">
        <h3><SiteLink to={treaty}>Treaty maps</SiteLink></h3>
        <p>Find a map by place, agreement or plan number.</p>
      </div>}
      {locations.map(place => <PlaceResult key={place.id} place={place} />)}
    </section>}
    {driving && <section className="law-shelf">
      <h2><SiteLink to={driving}>Driving points →</SiteLink></h2>
      <p className="law-note">{driving.lawQuery ? 'See the points for matching offences.' : 'Find an offence by name, section or number of points.'}</p>
    </section>}
    <Topics groups={groups} query={term} />
    {election && <DistrictResult target={election} />}
    {waiting && lookup.failed && <p className="law-shelf" role="alert">Couldn’t open the sections. <button onClick={lookup.retry}>Try again</button></p>}
    {!browsing && !waiting && !((matches || named.length) && !results.length) && <section className="law-shelf">
      {mode === 'topics' && results.length > 0 && <h2>{forms ? 'Matching forms' : headings ? 'Matching sections' : 'Matching laws'}</h2>}
      {ministries && <p className="law-note">Choose a ministry to see which Acts it looks after. Ministries can share responsibility for an Act.</p>}
      {code ? results.length > 0 && <p className="law-note">These BC sections mention this provision of the Criminal Code.</p>
        : kind === 'Federal' && <p className="law-note">Find BC laws that mention a Canadian Act. Try “Criminal Code section 730”.</p>}
      {!results.length && <div className="law-empty">
        <h2>No matches</h2>
        {forms ? <p>Try just the form number, such as “Form F102”, or search the full text.</p> : code ? <>
          <p>We couldn’t find a direct mention of this provision here.</p>
          <SiteLink to={{ view: 'laws', lawScope: 'laws', lawKind: 'Federal', lawQuery: 'C-46' }}>Browse BC laws that mention the Criminal Code</SiteLink>
        </> : <>
          <p>Try fewer words or search {headings ? 'by title' : 'inside section headings'}.</p>
          <button type="button" onClick={() => switchMode(headings ? 'laws' : 'sections')}>{headings ? 'Search titles' : 'Search sections'}</button>
        </>}
      </div>}
      <ul className="law-list law-results" ref={page.list}>
        {page.shown.map((result, i) => {
          if (forms) return <li key={i}><SiteLink to={result.to}>
            <strong>{result.heading}</strong><span>{result.label}</span>
          </SiteLink></li>
          if (ministries) return <li key={result.code}><SiteLink to={portfolioLink(result.code)}>
            <strong>{result.title}</strong><span>{count(result.rows.length, 'assignment')}</span>
          </SiteLink></li>
          if (headings) return <li key={i}><SiteLink to={lawLink(result.key, result.site, {
            lawTab: 'sections', lawSection: subsection, lawCode: result.lawCode
          })}>
            <strong>{result.heading || displayTitle(result.law)}</strong>
            <span>{result.heading && displayTitle(result.law) + ' · '}{result.label}</span>
          </SiteLink></li>
          return <li key={result.key}><SiteLink to={resultTarget(result, kind, term)}>
            <strong>{result.title}</strong>
            <span>{recordKind(result)}</span>
          </SiteLink></li>
        })}
      </ul>
      <ShowMore page={page} noun={forms ? 'forms' : headings ? 'sections' : ministries ? 'ministries' : 'laws'} />
    </section>}
  </>
}

function Navigation({ law, portfolio }) {
  const navigate = useNavigate()
  const key = titles.has(law?.key) ? law.key : ''
  return <nav aria-label="Browse laws" className="law-toolbar law-nav">
    <SiteLink to={portfolio ? library('ministries') : home}>← {portfolio ? 'Ministries' : 'Topics'}</SiteLink>
    <Select aria-label="Choose a topic" value={key} onChange={value => navigate(value ? lawLink(value) : home)}>
      <option value="">Choose a topic</option>
      {topics.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
    </Select>
    <SiteLink to={library('laws')}>Find a law</SiteLink>
    <CopyLaw />
  </nav>
}

function Administration({ law }) {
  return <div className="law-inner">
    <h3>Who looks after this Act?</h3>
    <p className="law-note">Responsibilities on {assignedOn}</p>
    <ul className="law-list law-responsibility">{law.offices.map(row => <li key={row.appendix + row.item}>
      <SiteLink to={portfolioLink(row.portfolio.code)}>{row.portfolio.title} →</SiteLink>
      {row.scope && <p>{datesInText(row.scope)}</p>}
    </li>)}</ul>
  </div>
}

function Portfolio({ portfolio }) {
  const [filter, change] = useAddressText('lawQuery')
  const entries = assignments.filter(a => a.portfolio === portfolio)
  const shown = entries.filter(a => normalize(a.title + ' ' + a.scope).includes(normalize(filter)))
  const page = useShowMore(shown)
  const search = text => { page.reset(); change(text) }
  return <article className="law-document">
    <header className="law-heading">
      <span className="law-tag">{assignedOn} · {count(entries.length, 'assignment')}</span>
      <h2>{portfolio.title}</h2>
      <p>Some responsibilities cover only part of an Act.</p>
      <div className="law-row">
        <SiteLink to={governmentLink(portfolio.node)}>Earlier structure · {portfolio.former}</SiteLink>
        <SiteLink to={lawLink('96066')}>How cabinet changed</SiteLink>
      </div>
    </header>
    <DirectoryTools label="Filter assigned Acts" className="law-tools law-filter-acts">
      <DirectorySearch label="Find an Act" placeholder="Find an Act" value={filter} onChange={search} />
    </DirectoryTools>
    <DirectoryStatus count={count(shown.length, 'assignment')} onClear={filter ? () => search('') : undefined} />
    <ul className="law-list law-responsibility" ref={page.list}>
      {page.shown.map(row => <li key={row.appendix + row.item}>
        {row.key ? <SiteLink to={lawLink(row.key)}>{row.title} →</SiteLink> : <strong>{row.title}</strong>}
        {row.scope && <p>{datesInText(row.scope)}</p>}
      </li>)}
    </ul>
    <ShowMore page={page} noun="Acts" />
  </article>
}
function readLabel(law, site) {
  if (!site) return 'See history'
  if (law.supplements?.[site]) return 'Read ' + siteName(site, law)
  const [group, label] = site.split(':')
  const section = label?.replace(/\.$/, '')
  if (group === 'body') return 'Read section ' + section
  return 'Read ' + (law.printedSchedules?.[group] || 'the schedule') + ', section ' + section
}

function contentsCount(law, rows) {
  if (!rows.length) return ''
  if (!law.supplements) return count(rows.length, 'section')
  const ordinary = rows.filter(row => !row.supplement).length
  const extras = rows.length - ordinary
  if (!ordinary && extras === 1) return ''
  if (law.key === '100_2005') return count(extras - 1, 'subrule') + ' · 1 form'
  return [ordinary && count(ordinary, 'section'), count(extras, 'attachment')].filter(Boolean).join(' · ')
}

function Document({ place, data, change, jump, summary }) {
  const { law, section } = place
  const rows = useMemo(() => retired(law) ? [] : sectionList(data, law), [law, data])
  const { site, missing } = resolveSection(law, rows, section)
  const tabs = [
    { id: 'sections', label: rows.length ? 'Sections' : 'History' },
    hasConnections(law, data) && { id: 'references', label: 'Related laws' },
    law.records && { id: 'records', label: 'Records' },
    law.offices.length > 0 && { id: 'administration', label: 'Ministries' }
  ].filter(Boolean)
  const panel = tabs.some(t => t.id === place.panel) ? place.panel : 'sections'
  const reader = useRef(null)
  const openAtReader = useRef(jump)
  useEffect(() => {
    if (!openAtReader.current) return
    const frame = requestAnimationFrame(() => {
      const focus = '[data-destination], [data-spot], [data-table-start], [data-index-entry]'
      if (!reader.current?.querySelector(focus)) reader.current?.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])
  const select = tab => change({ lawTab: tab, lawHistory: null })
  const pick = next => {
    change({
      section: next, lawTab: 'sections', lawLine: null, lawAgency: null, lawMention: null,
      lawCode: null, lawListing: null, lawHistory: null, lawFrom: null, lawPoints: null
    })
    if (panel !== 'sections') requestAnimationFrame(() => reader.current?.scrollIntoView({ block: 'start' }))
  }
  if (summary && missing) return <RecordNotFound noun="Section">
    <SiteLink to={lawLink(law.key)}>Return to {law.title}</SiteLink>
  </RecordNotFound>
  if (summary) {
    const to = lawTab => {
      const url = new URLSearchParams(globalThis.location.search)
      const state = {}
      for (const key of ['plate', 'area', 'body', 'forest', 'lawDistrict', 'districtCode', 'payKind', 'payCents']) {
        if (url.has(key)) state[key] = url.get(key)
      }
      return lawLink(law.key, site, { ...state, lawTab })
    }
    return <section className="law-document law-summary">
      <div>
        <span className="law-tag">{recordKind(law)}</span>
        <h3>{law.title}</h3>
      </div>
      <div className="law-row">
        {tabs.map(({ id, label }) => <SiteLink key={id} to={to(id)}>
          {id === 'sections' ? readLabel(law, site) : label}
        </SiteLink>)}
      </div>
    </section>
  }
  return <article className="law-document" ref={reader} id="law-reader">
    <header className="law-heading">
      <span className="law-tag">{[recordKind(law), contentsCount(law, rows)].filter(Boolean).join(' · ')}</span>
      <h2>{law.title}</h2>
      {agreements.has(law.key) && place.via !== 'maps' &&
        <div className="law-row"><SiteLink to={mapsPage('', law.key)}>Find a map in this agreement →</SiteLink></div>}
      {law.flag && !retired(law) && <p className="law-warning">This law is marked “{law.flag}”.</p>}
    </header>
    {tabs.length > 1 && <div className="law-tabs">
      <TabList idPrefix="law" label="In this law" tabs={tabs} selected={panel} onChange={select} />
    </div>}
    <div className="law-content" role={tabs.length > 1 ? 'tabpanel' : undefined}
      id={'law-panel-' + panel} aria-labelledby={tabs.length > 1 ? 'law-tab-' + panel : undefined}>
      {missing && !retired(law) && <p role="status" className="law-warning">We couldn’t find that section. {site && 'Showing ' + siteName(site, law) + '.'}</p>}
      {panel === 'sections' && (site
        ? <Sections key={place.district || place.pair?.member?.id} law={law} data={data} site={site}
            pick={pick} line={place.line} via={place.via} returnTo={place.returnTo} selection={place.selection} code={place.code} listing={place.listing} />
        : <><History law={law} /><ChangeHistory law={law} selected={place.history} /></>)}
      {panel === 'references' && <Connections law={law} data={data} pick={pick} history={place.history} />}
      {panel === 'records' && <Records law={law} />}
      {panel === 'administration' && <Administration law={law} />}
    </div>
  </article>
}

function Record({ initial }) {
  const [params, setParams] = useState(initial)
  const place = readerPlace(params)
  const { portfolio, law, pair, section } = place
  const change = (patch, replace = false) => {
    const url = new URL(globalThis.location.href)
    if (!portfolio) url.searchParams.set('law', law.key)
    for (const [key, value] of Object.entries(patch)) {
      if (value === null) url.searchParams.delete(key)
      else url.searchParams.set(key, value)
    }
    writeHistory(url, { replace })
    setParams(url.searchParams)
  }
  const forest = law.key === '137_2014'
  const reading = initial.has('lawTab') || initial.has('lawSection')
  const pay = law.key === '371_93' && section === 'sch1:7'
  const jump = reading || (section && section !== law.feature?.section && !forest && !pay)
  const summary = !jump && !portfolio && Boolean(law.feature || forest || law.key === '23015')
  return <>
    <Navigation law={!portfolio && law} portfolio={portfolio} />
    {portfolio ? <Portfolio portfolio={portfolio} /> : <>
      {place.unknownBody && <p className="law-warning" role="status">That organization wasn’t found. Choose another from the list.</p>}
      {forest ? <DistrictStory law={law} site={section || 'body:4'} code={params.get('forest')} choose={change} />
        : <StoryFor law={law} pair={pair} section={section} params={params} change={change}
          choose={body => change(['sch1:', 'sch2:'].includes(section)
            ? healthSchedule(healthPair(body), section === 'sch2:') : { body })}
          area={place.area} chooseArea={area => change({ area })}
          district={place.district} chooseDistrict={lawDistrict => change(section === 'sch1:'
            ? districtSchedule(lawDistrict) : { lawDistrict })}
          plate={place.plate} choosePlate={plate => change({ plate })} />}
      <JsonFile url={lawAsset(law.shard + '.json')} label="the law" render={file =>
        <Document data={file.laws[law.key]} place={place} change={change} jump={jump} summary={summary} />} />
    </>}
    {!summary && <Legal health={!portfolio && law.key === '293_2001'} federal={!portfolio && Boolean(law.canada.length)} />}
    {summary && law.key === '293_2001' && <footer className="law-notice">Contains information licensed under the Open Government Licence – British Columbia.</footer>}
  </>
}

export function LawsView() {
  const [initial] = useState(() => new URLSearchParams(globalThis.location.search))
  const { law, portfolio, unknown } = readerPlace(initial)
  const open = ['law', 'portfolio', 'body', 'section'].some(key => initial.has(key))
  const points = !open && initial.get('lawScope') === 'points'
  const places = !open && initial.get('lawScope') === 'places'
  const maps = !open && initial.get('lawScope') === 'maps'
  const id = places && initial.get('lawPlace')
  const missing = places && id && !placeById(id)
  const name = unknown || missing ? 'Record not found' : open ? portfolio?.title || law.title
    : maps ? 'Treaty maps' : places ? placeById(id)?.title || 'Explore by place' : points ? 'Driving points' : ''
  usePageTitle(name)
  return <div className="laws">
    {unknown || missing ? <RecordNotFound noun={missing ? 'Place' : initial.has('portfolio') ? 'Ministry' : 'Law'}>
      <SiteLink to={home}>Browse all topics</SiteLink>
    </RecordNotFound> : open ? <Record initial={initial} /> : places || maps ? <Places id={id} showMaps={maps} />
      : points ? <DrivingPoints /> : <Library />}
  </div>
}
