// Reading a law section by section, the illustrated stories, a ministry's Acts and the look-up tools.
// It carries the connections of every law with it, so LawsView.jsx fetches it only when one of these opens.
import { useEffect, useMemo, useRef, useState } from 'react'
import { SiteLink, useNavigate } from '../site/navigation.jsx'
import { writeHistory } from '../site/browserHistory.js'
import { DirectorySearch, DirectoryStatus, DirectoryTools, ShowMore, useShowMore } from '../site/ui/Directory.jsx'
import { Select } from '../site/ui/Select.jsx'
import { TabList } from '../site/ui/TabList.jsx'
import { useAddressText } from '../site/useAddressText.js'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { formatDate, datesInText } from '../site/dates.js'
import { Records } from './Records.jsx'
import { CopyLaw, JsonFile, Legal } from './LawParts.jsx'
import { StoryFor } from './Stories.jsx'
import { districtSchedule, healthSchedule } from './discover.js'
import { DistrictStory } from './DistrictStory.jsx'
import { Sections } from './Reading.jsx'
import { DrivingPoints } from './DrivingPoints.jsx'
import { Places } from './Places.jsx'
import { placeById } from './places.js'
import { agreements, mapsPage } from './treatyMaps.js'
import { History } from './History.jsx'
import { ChangeHistory } from './ChangeHistory.jsx'
import { Connections, hasConnections } from './Connections.jsx'
import { Library } from './LawLibrary.jsx'
import { assignments, lawAsset, normalize, resolveSection, sectionList, siteName } from './laws.js'
import { isCurrent, readerPlace, recordKind, retired } from './directory.js'
import { STORY_STATE } from './lawRoute.js'
import { actByKey, areaLink, areas, count } from './lawIndex.js'
import { STORIES, storyLink, storyOf } from './lawStories.js'
import { LawHeading } from './LawPieces.jsx'
import { governmentLink, healthPair, lawLink, portfolioLink } from './links.js'

const assignedOn = formatDate('2026-11-20')
const ministries = { view: 'laws', lawScope: 'ministries' }

/** The way back from a story, a section or a ministry. */
function Crumbs({ law, story, portfolio }) {
  const act = law && actByKey(law.key)
  const [above, name] = portfolio ? [ministries, 'Ministries'] : act ? [areaLink(areas[act.area]), areas[act.area].name] : [{ view: 'laws', lawScope: 'laws' }, 'All laws']
  const navigate = useNavigate()
  return <nav aria-label="Where this page sits" className="law-toolbar law-nav law-crumbs">
    <SiteLink to={{ view: 'laws' }}>Laws</SiteLink><span aria-hidden="true">›</span>
    <SiteLink to={above}>{name}</SiteLink>
    {law && isCurrent(law) && <><span aria-hidden="true">›</span><SiteLink to={lawLink(law.key)}>{law.title}</SiteLink></>}
    {story && <Select aria-label="Choose a story" value={law.key} onChange={key => navigate(storyLink(key))}>
      {STORIES.map(({ law: key, title }) => <option key={key} value={key}>{title}</option>)}
    </Select>}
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
      <LawHeading>{portfolio.title}</LawHeading>
      <p>Some responsibilities cover only part of an Act.</p>
      <div className="law-row">
        <SiteLink to={governmentLink(portfolio.node)}>{portfolio.former ? 'Earlier structure · ' + portfolio.former : 'In Government'}</SiteLink>
        <SiteLink to={storyLink('96066')}>How cabinet changed</SiteLink>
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
/** The choices of a story kept in the address, so going to its law and back keeps them. */
function storyState() {
  const url = new URLSearchParams(globalThis.location.search)
  return Object.fromEntries(STORY_STATE.filter(key => url.has(key)).map(key => [key, url.get(key)]))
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
    hasConnections(law, data) && { id: 'references', label: 'Every mention' },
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
    const to = lawTab => lawLink(law.key, site, { ...storyState(), lawTab })
    return <section className="law-document law-summary">
      <div>
        <span className="law-tag">{recordKind(law)}</span>
        <h3>{law.title}</h3>
      </div>
      <div className="law-row">
        {isCurrent(law) && <SiteLink to={lawLink(law.key)}>About this law</SiteLink>}
        {tabs.map(({ id, label }) => <SiteLink key={id} to={to(id)}>
          {id === 'sections' ? readLabel(law, site) : label}
        </SiteLink>)}
      </div>
    </section>
  }
  return <article className="law-document" ref={reader} id="law-reader">
    <header className="law-heading">
      <span className="law-tag">{[recordKind(law), contentsCount(law, rows)].filter(Boolean).join(' · ')}</span>
      <LawHeading>{law.title}</LawHeading>
      {(isCurrent(law) || storyOf(law.key)) && <div className="law-row">
        {isCurrent(law) && <SiteLink to={lawLink(law.key)}>About this law</SiteLink>}
        {storyOf(law.key) && <SiteLink to={storyLink(law.key, storyState())}>Story: {storyOf(law.key).question}</SiteLink>}
      </div>}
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

function Record({ initial, page }) {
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
  const story = page === 'story'
  const forest = law.key === '137_2014'
  return <>
    <Crumbs law={!portfolio && law} story={story} portfolio={portfolio} />
    {portfolio ? <Portfolio portfolio={portfolio} /> : <>
      {place.unknownBody && <p className="law-warning" role="status">That organization wasn’t found. Choose another from the list.</p>}
      {story && forest ? <DistrictStory law={law} site={section || 'body:4'} code={params.get('forest')} choose={change} />
        : (story || !storyOf(law.key)) && <StoryFor law={law} pair={pair} section={section} params={params} change={change}
          choose={body => change(['sch1:', 'sch2:'].includes(section)
            ? healthSchedule(healthPair(body), section === 'sch2:') : { body })}
          area={place.area} chooseArea={area => change({ area })}
          district={place.district} chooseDistrict={lawDistrict => change(section === 'sch1:'
            ? districtSchedule(lawDistrict) : { lawDistrict })}
          plate={place.plate} choosePlate={plate => change({ plate })} />}
      <JsonFile url={lawAsset(law.shard + '.json')} label="the law" render={file =>
        <Document data={file.laws[law.key]} place={place} change={change} jump={!story} summary={story} />} />
    </>}
    {!story && <Legal health={!portfolio && law.key === '293_2001'} federal={!portfolio && Boolean(law.canada.length)} />}
    {story && law.key === '293_2001' && <footer className="law-notice">Contains information licensed under the Open Government Licence – British Columbia.</footer>}
  </>
}

export function LawReader({ route, params }) {
  const { page } = route
  const record = ['law', 'read', 'story', 'ministry'].includes(page)
  const { law, portfolio, unknown } = readerPlace(params)
  const place = page === 'places' ? params.get('lawPlace') : null
  const missing = Boolean(place && !placeById(place))
  const lost = missing || (record && unknown)
  usePageTitle(lost ? 'Record not found' : record ? portfolio?.title ?? (page === 'story' ? storyOf(law.key).title : law.title)
    : page === 'maps' ? 'Treaty maps' : page === 'places' ? placeById(place)?.title ?? 'Explore by place'
      : page === 'points' ? 'Driving points' : null)
  if (lost) return <RecordNotFound noun={missing ? 'Place' : params.has('portfolio') ? 'Ministry' : 'Law'}>
    <SiteLink to={{ view: 'laws' }}>See every law on the map</SiteLink>
  </RecordNotFound>
  if (record) return <Record initial={params} page={page} />
  if (page === 'points') return <DrivingPoints />
  if (page === 'library') return <Library />
  return <Places id={place} showMaps={page === 'maps'} />
}
