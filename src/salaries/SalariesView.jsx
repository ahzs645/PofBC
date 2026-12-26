import { payLink } from '../laws/links.js'
import { SiteLink } from '../site/navigation.jsx'
// Search the remuneration records imported here, with explicit employer/year coverage and sources.
//
// Disclosures differ in reporting period, threshold and scope. A search finds employers by name,
// position titles across employers, and people by any part of their names. Unpunctuated searches
// use a compact word directory (NameSearchResults.jsx); a comma keeps the precise surname/given
// interpretation and its initial matching. The old readings also provide labelled initials-only
// alternatives for multiword searches. Search matches do not make new identity links.
//
// The directory discovers a name independently of its surname's record storage. Only the visible
// result page loads its original surname slices. Opening a name sets its years out as a chart
// and a table (PersonPage.jsx); an employer, its positions, people and every year (EmployerPage.jsx);
// a title, the employers that disclosed it (TitlePage.jsx).
//
// A name in two years' disclosures is not proof of one person. Multiple rows may be different people,
// multiple payments to one person, or source duplicates; none of these is inferred from a name alone.

import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { displayName, nameQueryTier, nameReadings, personKey, surnameShard } from './people.js'
import { displayTitle, keyedTitles, titleKey, titleMatcher } from './positions.js'
import { filterTitles } from './titleScope.js'
import { formatMoney as money } from './money.js'
import { PeriodRange, rangeLabel, YearStrip } from './parts.jsx'
import { MobileSalaryFilters, SalarySearchField, SalarySectorChips } from './MobileFilters.jsx'
import { personEmployerForBack, salaryYearRange, salaryYearValue } from './viewState.js'
import { useSalaryPlace } from './useSalaryPlace.js'
import { EmployerBrowse, EmployerCard, PeopleBrowse, PositionBrowse } from './Browse.jsx'
import { count, loadJson, Paged, PersonIcon, toTop } from './common.jsx'
import { holdScroll } from '../site/holdScroll.js'
import { EmployerPage } from './EmployerPage.jsx'
import { PersonPage } from './PersonPage.jsx'
import { linkLookup, personRecordShards } from './nameLinks.js'
import { TitleCard, TitlePage } from './TitlePage.jsx'
import { personAnnotation, personCurrency } from './recordAnnotations.js'
import { NameSearchResults } from './NameSearchResults.jsx'
import { nameSearchTokens } from './nameSearch.js'
import { employerMatcher } from './employerSearch.js'
import { documentTitle, setDocumentMeta } from '../site/documentMeta.js'
import { connectRelatedSalaryBodies } from '../government/relatedBodies.js'
import { loadSalaryIndexes } from './browseIndex.js'
import { Segmented } from '../site/Segmented.jsx'
import { PayComparison } from './PayComparison.jsx'
import './explorer.css'
import { BrowseBar, OTHER_BROWSE } from './CompanionShell.jsx'
import { councilYearFromRange } from './councilSearch.js'
import { useCouncilSearch } from './useCouncilSearch.js'
import { CouncilError, CouncilResults } from './CouncilResults.jsx'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'

const CouncilPayView = lazy(() => import('./CouncilPayView.jsx'))
const WorkforceView = lazy(() => import('./WorkforceView.jsx'))
const AboutView = lazy(() => import('./AboutView.jsx'))

// Hold the record tabs in place while switching between lists. Sections in
// More have their own heading and search, which need to open in view.
const BROWSE_BAR = '.salaries__browse-bar--sections'
const settleBrowse = (browse) => {
  if (OTHER_BROWSE.some(({ value }) => value === browse)) return toTop
  const bars = () => [...(globalThis.document?.querySelectorAll(BROWSE_BAR) ?? [])]
  // The one on screen: while the next section loads, the last is kept in the page, hidden.
  holdScroll(bars()[0], { find: () => bars().find((bar) => bar.getClientRects().length) })
  return () => {}
}

// Start at the first employer when drilling into a sector.
const showListStart = () => globalThis.requestAnimationFrame?.(() => {
  const list = globalThis.document?.querySelector('.salaries__records')
  if (list && list.getBoundingClientRect().top < 0) list.scrollIntoView({ block: 'start' })
})

const describeNameGroup = (key, list, name, index) => {
  const latest = list.reduce((best, row) => (row[5] > best[5] || (row[5] === best[5] && (
    personCurrency(row, index) !== personCurrency(best, index) ? personCurrency(row, index) === 'CAD' : row[2] > best[2])) ? row : best))
  const years = [...new Set(list.map((row) => row[5]))].sort((a, b) => a - b)
  const shared = years.some((each) => list.filter((row) => row[5] === each).length > 1)
  return { key, name: name ?? latest[0], latest, years, rows: list, shared }
}

/** "mawson|john b" as "John B Mawson", for the tab title before the name's records load. */
const personTitle = (key) => {
  const [surname = '', given = ''] = String(key).split('|')
  return [given, surname].filter(Boolean).join(' ').replace(/(^|[\s-])(\p{L})/gu, (_, before, letter) => `${before}${letter.toUpperCase()}`)
}
const shardOf = (reading) => surnameShard(`${reading.surname},`)
const shardOfKey = (key) => key.split('|')[0].slice(0, 2).padEnd(2, '_')
/** A reading as it is written in the disclosures: "smith john" read surname first is "Smith, John". */
const asDisclosed = (reading) => [reading.surname, reading.given].filter(Boolean).join(', ')
  .replace(/(^|[\s,-])(\p{L})/gu, (_, before, letter) => `${before}${letter.toUpperCase()}`)

/** A name found by the search, as a card. */
const PersonCard = ({ each, index, onOpen }) => (
  <button type="button" className="salaries__card" onClick={() => onOpen(each.key)}>
    <span className="salaries__lead"><PersonIcon /></span>
    <span className="salaries__text">
      <span className="salaries__name">{displayName(each.name, Object.hasOwn(each, 'displayDisclosure') ? each.displayDisclosure : index.sources?.[each.latest[6]]?.nameDisclosure)}</span>
      <span className="salaries__line">{[each.latest[1] && displayTitle(each.latest[1]), index.employers[each.latest[4]][0]].filter(Boolean).join(' · ')}</span>
      <YearStrip years={index.years} seen={each.years} />
    </span>
    <span className="salaries__aside">{money(each.latest[2], '—', personCurrency(each.latest, index))}<span className="salaries__line">{index.years[each.latest[5]]}{personAnnotation(each.latest, index) && ' · executive total compensation'}</span></span>
  </button>
)

/**
 * @param {object} props
 * @param {(node: string, year?: number) => void} [props.onOpenGovernment]  To a body in the diagram.
 */
export const SalariesView = ({ onOpenGovernment }) => {
  const navigation = useSalaryPlace()
  const companion = navigation.place.browse
  const municipality = companion === 'council' && navigation.place.councilMunicipality !== 'all' ? navigation.place.councilMunicipality || null : null
  useEffect(() => {
    if (companion === 'workforce') setDocumentMeta({ title: documentTitle('Workforce statistics', 'Salaries'), description: 'B.C. Public Service headcount, average salary and Workforce Profile tables from official releases.' })
    else if (companion === 'about') setDocumentMeta({ title: documentTitle('About, privacy and corrections', 'Salaries'), description: 'Where the B.C. public-sector salary records come from, what they can and cannot show, how personal information is handled and how to report an error.' })
    else if (companion === 'council') setDocumentMeta({ title: documentTitle(municipality, 'Council pay', 'Salaries'), description: 'Municipal council remuneration in British Columbia: survey figures, official rates and named payments, with sources.' })
  }, [companion, municipality])
  const leaveFor = (label) => (browse) => {
    if (browse === navigation.place.browse) return
    navigation.go({
      ...navigation.place, browse, order: null, q: '', person: null, personAt: null, employer: null, employerYear: null,
      role: null, title: null, show: null, councilMunicipality: null
    }, label)
    toTop()
  }
  if (navigation.place.browse === 'about') return (
    <Suspense fallback={<p className="gallery__intro" role="status">Loading…</p>}>
      <AboutView onBrowse={leaveFor('About these records')} back={[{
        label: navigation.trail.at(-1)?.label ?? 'Salaries',
        onClick: () => { navigation.goBack({ ...navigation.place, browse: 'employers' }); toTop() }
      }]} />
    </Suspense>
  )
  if (navigation.place.browse === 'workforce') return (
    <Suspense fallback={<p className="gallery__intro" role="status">Loading workforce statistics…</p>}>
      <WorkforceView
        place={navigation.place}
        setPlace={navigation.setPlace}
        onBrowse={leaveFor('Workforce statistics')}
      />
    </Suspense>
  )
  // Mount the companion before the records component: none of its index or surname fetch effects
  // should run for a shared council link, including one with a search already filled in.
  if (navigation.place.browse === 'council') return (
    <Suspense fallback={<p className="gallery__intro" role="status">Loading council pay…</p>}>
      <CouncilPayView
        place={navigation.place}
        setPlace={navigation.setPlace}
        onCompare={() => {
          navigation.go({ ...navigation.place, browse: 'compare', compare: null, q: '', payYear: null, payStat: null, payView: null, payTogether: null }, 'Council pay')
          toTop()
        }}
        onOpen={(name, q = '') => {
          navigation.go({ ...navigation.place, councilMunicipality: name, q }, 'All councils')
          toTop()
        }}
        back={[{ label: navigation.trail.at(-1)?.label ?? 'All councils', onClick: () => { navigation.goBack({ ...navigation.place, councilMunicipality: 'all' }); toTop() } }]}
        onEmployer={(slug) => {
          navigation.go({ ...navigation.place, browse: 'employers', q: '', person: null, personAt: null, employer: slug, employerYear: null, role: null, title: null, show: null }, municipality ? municipality + ' council pay' : 'Council pay')
          toTop()
        }}
        onBrowse={leaveFor('Council pay')}
      />
    </Suspense>
  )
  return <SalaryRecordsView onOpenGovernment={onOpenGovernment} navigation={navigation} />
}

const SalaryRecordsView = ({ onOpenGovernment, navigation }) => {
  const [employersIndex, setEmployersIndex] = useState(null)
  const [index, setIndex] = useState(null)
  const [titlesIndex, setTitlesIndex] = useState(null)
  const [titleScopes, setTitleScopes] = useState(null)
  const [titleFailed, setTitleFailed] = useState(false)
  const [titleAttempt, setTitleAttempt] = useState(0)
  const [failed, setFailed] = useState(false)
  const [loadVersion, setLoadVersion] = useState(0)
  const { place, setPlace, go: goPlace, goBack: backPlace } = navigation
  const heading = useRef(null)
  const [shards, setShards] = useState({})
  // The link list's slices (nameLinks.js), by surname slice: which spellings at an employer are one name.
  const [linkShards, setLinkShards] = useState({})
  const [reading, setReading] = useState(null)
  const query = place.q
  const sector = place.sector
  const typed = query.trim()
  const queryTokens = useMemo(() => nameSearchTokens(query), [query])
  const wordSearch = !typed.includes(',') && queryTokens.some((token) => token.length >= 2)
  const browse = ['employers', 'people', 'positions'].includes(place.browse) ? place.browse : 'employers'
  const setSector = (value) => setPlace((current) => ({ ...current, sector: value, namePage: null }))

  useEffect(() => {
    // One packed file stands for the two published indexes (browseIndex.js).
    let live = true
    loadSalaryIndexes(loadJson, { reload: loadVersion > 0 }).then(({ people, employers }) => {
      if (!live) return
      setIndex(connectRelatedSalaryBodies(people))
      setEmployersIndex(connectRelatedSalaryBodies(employers))
    }, () => live && setFailed(true))
    return () => { live = false }
  }, [loadVersion])

  // The year filter is kept as a label, so a shared link survives older years being added.
  const range = salaryYearRange(place.year, index?.years ?? [])
  const within = (at) => !range || (at >= range[0] && at <= range[1])
  const councilEligible = sector === 'all' || sector === 'Municipalities'
  const councilFilters = useMemo(() => {
    const span = salaryYearRange(place.year, index?.years ?? [])
    return { year: councilYearFromRange(index?.years, span) }
  }, [index, place.year])
  const council = useCouncilSearch(Boolean(typed && !place.person && !place.employer && !place.title && councilEligible
    && queryTokens.some((token) => token.length >= 2)), query, councilFilters)
  const councilCount = council.results?.places.length ?? 0
  const setRange = (next) => setPlace((current) => ({ ...current, year: salaryYearValue(next, index.years), namePage: null }))

  // Precise comma searches and initials-only alternatives still use the surname matcher.
  // A single unpunctuated word is discovered in the name directory; it is not presumed a surname.
  const readings = useMemo(() => place.person || place.employer || place.title || (wordSearch && queryTokens.length === 1)
    ? [] : nameReadings(query), [query, wordSearch, queryTokens, place.person, place.employer, place.title])
  const selectedLinks = place.person ? linkShards[shardOfKey(place.person)] : null
  const personShards = useMemo(() => place.person ? personRecordShards(selectedLinks, place.person) : [], [place.person, selectedLinks])
  const needed = useMemo(() => [...new Set([...readings.map(shardOf), ...personShards])], [readings, personShards])

  useEffect(() => {
    if (!index) return undefined
    let live = true
    for (const shard of needed) {
      if (shards[shard]) continue
      if (!index.shards[shard]) { setShards((current) => ({ ...current, [shard]: [] })); continue }
      // A slice that fails leaves the employer and position results standing, with its own retry.
      loadJson(`salaries/people/${shard}.json.gzip`).then((list) => live && setShards((current) => ({ ...current, [shard]: list })), () => live && setShards((current) => ({ ...current, [shard]: 'failed' })))
    }
    return () => { live = false }
  }, [needed, index, loadVersion]) // eslint-disable-line react-hooks/exhaustive-deps

  // A name's page joins the spellings the link list connects; a slice with no links has no file.
  const linkShard = place.person ? shardOfKey(place.person) : null
  const neededLinks = useMemo(() => [...new Set([...(linkShard ? [linkShard] : []), ...readings.map(shardOf)])], [linkShard, readings])
  useEffect(() => {
    let live = true
    for (const shard of neededLinks) {
      if (linkShards[shard]) continue
      loadJson(`salaries/links/${shard}.json.gzip`).then(
        (list) => live && setLinkShards((current) => ({ ...current, [shard]: list })),
        (error) => live && setLinkShards((current) => ({ ...current, [shard]: error.message === '404' ? { links: [] } : 'failed' }))
      )
    }
    return () => { live = false }
  }, [neededLinks, loadVersion]) // eslint-disable-line react-hooks/exhaustive-deps
  const personLinks = useMemo(() => (index && linkShard && Array.isArray(linkShards[linkShard]?.links) ? linkLookup(linkShards[linkShard], index.employers) : null), [index, linkShard, linkShards])
  const searchLinks = useMemo(() => new Map(index ? Object.values(linkShards).filter((published) => Array.isArray(published?.links)).flatMap((published) => [...linkLookup(published, index.employers)]) : []), [index, linkShards])

  // Expand supported abbreviations before the minimum-length check so RN and VP can reach the
  // same title matcher used inside employer pages. Other title searches still need three letters.
  const titleQuery = titleKey(query).replace(/[^a-z0-9]/g, '').length >= 3 ? query.trim() : ''
  const needTitles = Boolean(titleQuery || place.title || place.browse === 'positions')
  const scopedTitles = sector !== 'all' || Boolean(range)
  useEffect(() => {
    if (!needTitles) return undefined
    let live = true
    setTitleFailed(false)
    loadJson('salaries/positions/index.json.gzip').then(
      (data) => live && setTitlesIndex(data), () => live && setTitleFailed(true))
    if (scopedTitles) loadJson('salaries/position-scopes.json.gzip').then(
      (data) => live && setTitleScopes(data), () => live && setTitleFailed(true))
    return () => { live = false }
  }, [needTitles, scopedTitles, titleAttempt])
  const availableTitles = useMemo(() => {
    if (!needTitles || !titlesIndex || !employersIndex) return null
    const titles = keyedTitles(titlesIndex)
    if (!scopedTitles) return titles
    if (!titleScopes) return null
    return filterTitles(titles, titleScopes, employersIndex.employers, employersIndex.years, sector, range)
  }, [needTitles, titlesIndex, employersIndex, titleScopes, scopedTitles, sector, place.year]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { setReading(null) }, [query])

  // Each reading's names, in the order they answer it; then the reading shown — the first that finds
  // anyone in full, or failing that by initials alone, unless another has been chosen.
  const found = useMemo(() => {
    if (!index) return []
    return readings.map((each) => {
      const list = shards[shardOf(each)]
      const links = linkShards[shardOf(each)]
      if (list === 'failed' || links === 'failed') return { reading: each, loading: false, failed: true, groups: [], full: 0 }
      if (!list || !links) return { reading: each, loading: true, groups: [] }
      const groups = new Map()
      for (const row of list) {
        const link = searchLinks.get(`${row[4]}|${personKey(row[0])}`)
        const tiers = [row[0], ...(link ? [link.name] : [])].map((name) => nameQueryTier(name, each.typed, index.sources?.[row[6]]?.nameDisclosure)).filter((tier) => tier !== null)
        if (!tiers.length) continue
        const tier = Math.min(...tiers)
        if (!within(row[5])) continue
        if (sector !== 'all' && index.employers[row[4]][1] !== sector) continue
        const key = link?.key ?? personKey(row[0])
        if (!groups.has(key)) groups.set(key, { tier, name: link?.name, rows: [] })
        const group = groups.get(key)
        group.tier = Math.min(group.tier, tier)
        group.rows.push(row)
      }
      const described = [...groups].map(([key, group]) => ({ ...describeNameGroup(key, group.rows, group.name, index), tier: group.tier }))
        .sort((a, b) => a.tier - b.tier || b.years.length - a.years.length || personCurrency(a.latest, index).localeCompare(personCurrency(b.latest, index)) || b.latest[2] - a.latest[2])
      return { reading: each, loading: false, groups: described, full: described.filter((group) => group.tier < 2).length }
    })
  }, [readings, shards, linkShards, place.year, sector, index, searchLinks]) // eslint-disable-line react-hooks/exhaustive-deps
  const nameSearchFailed = found.some((each) => each.failed)
  const retryNames = () => {
    setShards((current) => Object.fromEntries(Object.entries(current).filter(([, list]) => list !== 'failed')))
    setLinkShards((current) => Object.fromEntries(Object.entries(current).filter(([, list]) => list !== 'failed')))
    setLoadVersion((value) => value + 1)
  }
  const settled = found.findIndex((each) => each.loading)
  const automatic = (() => {
    const done = settled < 0 ? found : found.slice(0, settled)
    const full = done.findIndex((each) => each.full > 0)
    if (full >= 0) return full
    if (settled >= 0) return null
    const any = found.findIndex((each) => each.groups.length > 0)
    return any >= 0 ? any : 0
  })()
  const shownReading = reading !== null && found[reading] ? reading : automatic
  const result = shownReading !== null ? found[shownReading] : null
  const people = result?.groups ?? []
  const fullPeople = people.filter((each) => each.tier < 2)
  const initialsOnly = people.filter((each) => each.tier === 2)
  const otherReadings = found.map((each, at) => ({ ...each, at })).filter((each) => each.at !== shownReading && each.groups.length > 0)
  const wordInitials = [...new Map(found.flatMap((each) => each.groups).filter((each) => each.tier === 2).map((each) => [each.key, each])).values()]
    .sort((a, b) => a.key.localeCompare(b.key))

  // Employers whose disclosed names or explicit search aliases contain every word typed.
  const employerMatches = useMemo(() => {
    if (!employersIndex) return []
    const matches = employerMatcher(query)
    return employersIndex.employers.filter((entry) => {
      if (sector !== 'all' && entry.sector !== sector) return false
      if (range && !entry.counts.some((value, at) => value && within(at))) return false
      return matches(entry)
    }).sort((a, b) => Math.max(...b.counts) - Math.max(...a.counts))
  }, [query, employersIndex, sector, place.year]) // eslint-disable-line react-hooks/exhaustive-deps

  // Titles answering what was typed: the same title first, then every title beginning with it or
  // holding its words, the most widely used first — so "nurse" finds Nurse, then the nursing titles
  // most employers use, ahead of rare ones that merely start with the word. Titles that answer only
  // through a shortened word ("Clin Info Lead"), and then only through their department, come after.
  const titleMatches = useMemo(() => {
    if (!titleQuery || !availableTitles) return []
    const match = titleMatcher(titleQuery)
    const rank = (tier) => (tier === 0 ? 0 : tier <= 2 ? 1 : tier)
    return availableTitles.map((title) => ({ title, tier: match(title.key, title.departmentKey) })).filter(({ tier }) => tier !== null)
      .sort((a, b) => rank(a.tier) - rank(b.tier) || b.title.employers - a.title.employers || b.title.rows - a.title.rows)
      .map(({ title, tier }) => (tier === 4 ? { ...title, note: `Department: ${displayTitle(title.department)}` } : title))
  }, [titleQuery, availableTitles])
  // The name directory resolves independently of employer and title matches.
  const [nameCount, setNameCount] = useState(null)
  const results = place.results ?? 'all'
  const includes = (type) => results === 'all' || results === type

  // The tab names the page: an employer, a title or a name. A name's page asks not to be indexed.
  const pageEmployer = employersIndex && place.employer
    ? employersIndex.employers.find((each) => each.slug === (employersIndex.aliases?.[place.employer] ?? place.employer) || each.body === place.employer)
    : null
  const titleName = place.title && titlesIndex ? keyedTitles(titlesIndex).find((each) => each.key === place.title)?.label : null
  const employerTool = place.order === 'largest' ? 'Largest employers' : place.order ? 'Employer rankings' : null
  const metaTitle = place.person ? personTitle(place.person)
    : place.employer ? pageEmployer?.names.at(-1) ?? null
      : place.title ? titleName ?? place.title
        : typed ? `“${typed}”` : place.browse === 'compare' ? 'Compare pay' : employerTool
  useEffect(() => {
    setDocumentMeta({
      title: documentTitle(metaTitle, 'Salaries'),
      description: pageEmployer
        ? `Disclosed remuneration at ${pageEmployer.names.at(-1)}, by year, position and name, with the source of every record.`
        : 'Public-sector salaries in British Columbia: employee remuneration disclosed under the Financial Information Act and related reports, by employer, position and name, with sources.',
      noindex: Boolean(place.person)
    })
  }, [metaTitle, pageEmployer, place.person])

  if (failed) return <p className="gallery__intro">The requested salary records could not be loaded. <button type="button" onClick={() => { setFailed(false); setLoadVersion((value) => value + 1) }}>Retry</button></p>
  if (!index || !employersIndex) return <p className="gallery__intro" role="status">Loading the salary index…</p>

  const years = index.years
  const sectors = [...new Set(employersIndex.employers.map((entry) => entry.sector))].filter(Boolean).sort()
  const periodCounts = years.map((_, at) => employersIndex.employers.reduce((sum, entry) => sum + (entry.counts[at] ?? 0), 0))
  const yearAt = place.employerYear ? years.indexOf(place.employerYear) : -1
  const pageYear = yearAt >= 0 ? yearAt : null
  const rootLabel = query.trim() ? `All “${query.trim()}” results` : place.browse === 'compare' ? 'Compare pay' : employerTool ?? 'Salaries'

  // Going somewhere remembers where from, under the name of the page being left. A new page starts
  // at its top; a tab on the same page (`settle`, from settleBrowse or holdScroll) keeps the reader's
  // place.
  const go = (next, settle = toTop) => {
    goPlace(
      { ...place, person: null, personAt: null, personTrack: null, employer: null, employerCategory: null, role: null, title: null, show: null, ...next },
      place.person || place.employer || place.title ? heading.current ?? rootLabel : rootLabel
    )
    settle()
  }
  const goBack = (parentEmployer, distance = 1) => {
    backPlace({
      ...place, person: null, personAt: null, personTrack: null, employer: parentEmployer ?? null, role: null, title: null,
      show: parentEmployer ? 'people' : null,
      q: parentEmployer ? '' : place.q
    }, distance)
    toTop()
  }
  // The two useful destinations are the last list (or comparison) and the
  // immediate parent. A shared URL has no history, so use its explicit scope.
  const backButton = (parentEmployer = null) => {
    const { trail } = navigation
    if (trail.length) {
      const root = trail.findLastIndex((step) => !step.detail)
      const last = trail.length - 1
      const steps = root >= 0 && root < last && trail[root].label !== trail[last].label ? [root, last] : [last]
      return steps.map((at) => ({
        label: trail[at].label,
        onClick: () => goBack(null, trail.length - at)
      }))
    }
    const employer = employersIndex.employers.find((entry) => entry.slug === parentEmployer)
    return [
      { label: rootLabel, onClick: () => goBack(null) },
      ...(employer ? [{ label: employer.names.at(-1), onClick: () => goBack(parentEmployer) }] : [])
    ]
  }
  const back = backButton(place.person && employersIndex.employers.some((entry) => entry.slug === place.personAt) ? place.personAt : null)
  const remember = (label) => { heading.current = label }
  const setYear = (at, employerCategory = null) => setPlace((current) => ({ ...current, employerYear: years[at], employerCategory }))
  const yearFromFilter = range ? years[range[1]] : place.employerYear

  const openCouncil = (name, q = '') => {
    go({
      browse: 'council', order: null, councilMunicipality: name, q, results: null, namePage: null,
      councilRole: null, councilYear: councilFilters.year || null, employerYear: null
    })
  }
  const openEmployer = (slug, employerYear) => {
    const entry = !employerYear && range && employersIndex.employers.find((employer) => employer.slug === slug)
    const last = entry ? entry.counts.findLastIndex((count, at) => count > 0 && within(at)) : -1
    go({ employer: slug, employerYear: employerYear ?? years[last] ?? yearFromFilter })
  }
  // A name opened from an employer's page shows its records at that employer first; the rest of the
  // name's records are one click away.
  const openPersonAt = (name, slug) => go({ person: personKey(name), personAt: slug })
  const openPersonKey = (key) => go({ person: key, personAt: place.personAt })
  const openTitle = (key) => {
    const selected = range && availableTitles?.find((title) => title.key === key)
    go({ title: key, employerYear: selected ? years[selected.last] : yearFromFilter })
  }
  const openRole = (slug, key, at) => go({ employer: slug, role: key, employerYear: at !== undefined && at !== null && at >= 0 ? years[at] : place.employerYear })
  const compare = (slug, year) => go({
    browse: 'compare', order: null, q: '', compare: slug, payYear: year, payStat: null, payView: null, payTogether: null, employerYear: null
  })
  const search = (text) => {
    if (place.person || place.employer || place.title) go({ q: text, namePage: null, results: null, browse: place.browse === 'compare' ? 'employers' : place.browse })
    else setPlace((current) => ({ ...current, q: text, namePage: null, results: text.trim() ? current.results : null }))
    setReading(null)
  }
  // Keep the same field mounted across browse and detail pages, including the first keystroke
  // of a new search from a shared link. Institution-specific searches remain inside their page.
  const withSearch = (content, filters = null, introduction = null, tabs = null) => (
    <div className="salaries salary-explorer">
      <div className="salary-search">
        {introduction}
        <div className={`salaries__search salaries__global-search salaries__desktop-filters${filters ? ' salaries__global-search--filters' : ''}`}>
          <SalarySearchField placeholder="Search by name, employer, position or council" value={query} onChange={search} />
          {filters && <div className="salaries__desktop-filters">{filters}</div>}
        </div>
        <MobileSalaryFilters query={query} onSearch={search} years={years} counts={periodCounts} range={range} onRange={setRange} sectors={sectors} employers={employersIndex.employers} sector={sector} onSector={setSector} showFilters={Boolean(filters)} />
      </div>
      {tabs}
      {content}
    </div>
  )

  if (place.employer) {
    // An employer by its slug, an old slug, or the government body it is (the panel links by body).
    const canonical = employersIndex.aliases?.[place.employer] ?? place.employer
    const entry = employersIndex.employers.find((each) => each.slug === canonical) ?? employersIndex.employers.find((each) => each.body === canonical)
    if (entry) {
      return withSearch(
        <EmployerPage
          key={`${entry.slug}|${place.role ?? ''}`}
          entry={entry}
          onCompare={place.browse === 'compare' ? null : (year) => compare(entry.slug, years[year])}
          onCouncil={(name) => go({ browse: 'council', councilMunicipality: name, q: '', employerYear: null, councilYear: null, councilRole: null })}
          years={employersIndex.years}
          sources={employersIndex.sources ?? index.sources}
          year={pageYear}
          show={place.show}
          category={place.employerYear && pageYear === null ? null : place.employerCategory}
          role={place.role}
          layout={place.layout === 'table' ? 'table' : 'cards'}
          onLayout={(next) => setPlace((current) => ({ ...current, layout: next }))}
          back={back}
          onYear={setYear}
          // A tab of the employer's page: the Segmented holds its bar in place.
          onShow={(show) => go({
            employer: entry.slug, employerYear: place.employerYear, show,
            employerCategory: ['people', 'positions'].includes(show) ? place.employerCategory : null
          }, () => {})}
          onRole={(key) => openRole(entry.slug, key, pageYear)}
          onTitle={openTitle}
          onPerson={(name) => openPersonAt(name, entry.slug)}
          onOpenGovernment={onOpenGovernment}
          remember={remember}
        />
      )
    }
  }

  if (place.employer) {
    // A stale or mistyped employer link says so, rather than silently showing the browse page.
    const missing = (
      <div className="salaries">
        <p className="salaries__hint" role="alert">
          No employer matches “{place.employer}”. It may have been renamed, or the link may be incomplete.{' '}
          <button type="button" className="salaries__link" onClick={() => go({ employer: null, employerYear: null, q: place.employer.replace(/-/g, ' ') })}>Search for it</button>
          {' '}or <button type="button" className="salaries__link" onClick={() => go({ employer: null, employerYear: null, browse: 'employers' })}>browse every employer</button>.
        </p>
      </div>
    )
    return withSearch(missing)
  }

  if (place.title) {
    return withSearch(
      <TitlePage
        key={place.title}
        titleKey={place.title}
        employers={employersIndex.employers}
        years={years}
        sources={employersIndex.sources ?? index.sources}
        sector={sector}
        year={pageYear}
        layout={place.layout === 'table' ? 'table' : 'cards'}
        back={back}
        // A year, or null for every year (no year in the address).
        onYear={(at) => setPlace((current) => ({ ...current, employerYear: at === null ? null : years[at] }))}
        onLayout={(next) => setPlace((current) => ({ ...current, layout: next }))}
        onSector={setSector}
        onEmployerRole={openRole}
        onTitle={openTitle}
        onPerson={(name, slug) => openPersonAt(name, slug)}
        remember={remember}
      />
    )
  }

  // Filters narrow the search results, not the history of a name opened from one of those results.
  const personRows = place.person && personShards.every((shard) => Array.isArray(shards[shard]))
    ? personShards.flatMap((shard) => shards[shard]) : null
  // Opened from an employer's page, the name is limited to that employer's records, unless it has none
  // there (a stale link), when every record under the name is shown.
  // The name's own records, and those under other spellings the link list joins to it at their employer.
  const linkOf = (row) => personLinks?.get(`${row[4]}|${personKey(row[0])}`)
  const personList = personRows && personLinks ? personRows.filter((row) => personKey(row[0]) === place.person || linkOf(row)?.key === place.person) : []
  const linkedName = personList.map(linkOf).find((link) => link?.key === place.person)?.name
  const joins = [...new Map(personList.filter((row) => personKey(row[0]) !== place.person).map((row) => {
    const link = linkOf(row)
    return [`${row[4]}|${personKey(row[0])}`, { name: row[0], employer: row[4], status: link.status, reason: link.reason, evidence: link.evidence }]
  })).values()]
  // Where this spelling is itself joined to a fuller name at an employer, that name's page is the whole of it.
  const joinedElsewhere = [...new Map(personList.filter((row) => personKey(row[0]) === place.person && linkOf(row) && linkOf(row).key !== place.person)
    .map((row) => [`${row[4]}|${linkOf(row).key}`, { employer: row[4], key: linkOf(row).key, name: linkOf(row).name, status: linkOf(row).status }])).values()]
  const atEmployer = place.personAt ? personList.filter((row) => index.employers[row[4]][3] === place.personAt) : []
  const scoped = atEmployer.length > 0 && atEmployer.length < personList.length
  const chosen = personList.length ? { ...describeNameGroup(place.person, scoped ? atEmployer : personList, linkedName, index), reviewedName: personList.some((row) => linkOf(row)?.reviewedName && linkOf(row).key === place.person) } : null
  const scope = scoped ? {
    employer: index.employers[atEmployer[0][4]][0],
    others: new Set(personList.filter((row) => !atEmployer.includes(row)).map((row) => row[4])).size,
    hidden: personList.length - atEmployer.length,
    onShowAll: () => setPlace((current) => ({ ...current, personAt: null }))
  } : null
  // While a name loads, or fails to, its page's trail is already in place.
  const personTrail = <Breadcrumbs label="Salaries" steps={[...back, { label: place.q || 'Name' }]} />
  if (place.person && (linkShards[linkShard] === 'failed' || personShards.some((shard) => shards[shard] === 'failed'))) return withSearch(<div>{personTrail}<p className="gallery__intro" role="alert">The name’s records could not all be loaded. <button type="button" onClick={retryNames}>Retry</button></p></div>)
  if (place.person && (!personRows || !personLinks)) return withSearch(<div>{personTrail}<p className="gallery__intro" role="status">Loading the name…</p></div>)
  if (chosen) {
    return withSearch(
      <div className="salaries">
        <PersonPage chosen={chosen} dollars={place.dollars} setDollars={(dollars) => setPlace((current) => ({ ...current, dollars }))} track={place.personTrack} onTrack={(personTrack) => setPlace((current) => ({ ...current, personTrack }))} joins={joins} joinedElsewhere={joinedElsewhere} onPerson={openPersonKey} all={scoped ? personRows.filter((row) => index.employers[row[4]][3] === place.personAt) : personRows} scope={scope} index={index} back={backButton(personEmployerForBack(place.personAt, personList, index.employers))} onEmployer={openEmployer} onRole={openRole} onOpenGovernment={onOpenGovernment} remember={remember} />
      </div>
    )
  }

  if (place.person) return withSearch(<div>{personTrail}
    <p role="alert" className="salaries__hint">This name could not be found.{' '}
      <button type="button" className="salaries__link" onClick={() => search(personTitle(place.person))}>Search for the name</button>
    </p>
  </div>)

  if (place.browse === 'compare' && !typed) {
    return <PayComparison index={employersIndex} place={place} backLabel={navigation.trail.at(-1)?.label}
      update={(changes) => setPlace((current) => ({ ...current, ...changes }))}
      onOpen={openEmployer}
      onBack={() => { backPlace({ ...place, browse: 'employers', compare: null, payYear: null, payStat: null }); toTop() }} />
  }

  const peopleSettled = result && !result.loading
  const filtered = Boolean(range) || sector !== 'all'
  const layout = place.layout === 'table' ? 'table' : 'cards'
  const selectedCounts = employersIndex.employers
    .filter((entry) => sector === 'all' || entry.sector === sector)
    .map((entry) => entry.counts.reduce((sum, n, at) => within(at) ? sum + n : sum, 0))
    .filter(Boolean)
  const selectedTotal = selectedCounts.reduce((sum, n) => sum + n, 0)
  const introduction = !typed && (
    <div className="salary-intro">
      <h2 className="salaries__heading">Public-sector salaries</h2>
      <p><SiteLink className="salaries__link" to={payLink}>How employee pay is disclosed →</SiteLink></p>
      <button type="button" className="button button--primary pay-launch" onClick={() => compare()}>
        Compare pay
      </button>
      <p>
        <strong>{selectedTotal.toLocaleString('en-CA')}</strong> {selectedTotal === 1 ? 'record' : 'records'} <span>·</span>{' '}
        <strong>{selectedCounts.length}</strong> {selectedCounts.length === 1 ? 'employer' : 'employers'}
        <span className="salary-dates"> · &nbsp;{range ? rangeLabel(years, range) : `${years[0]}–${years.at(-1)}`}</span>
      </p>
    </div>
  )
  const showChart = !typed && browse === 'employers' && sector === 'all' && layout === 'cards' && !place.order
  const orderEmployers = (value) => {
    const order = value === 'sector' ? null : value
    if (!place.order) go({ order }, showListStart)
    else {
      setPlace((current) => ({ ...current, order }))
      showListStart()
    }
  }
  const tabs = !typed && (
    <BrowseBar browse={browse} onBrowse={(next) => go({ browse: next, order: null, councilMunicipality: null, councilYear: null, councilRole: null }, settleBrowse(next))} layout={layout}
      onLayout={place.order === 'largest' ? null : (next) => setPlace((current) => ({ ...current, layout: next }))} />
  )
  const category = (value, name, n) => ({
    value, label: <>{name}{n != null && <span>{n.toLocaleString('en-CA')}</span>}</>
  })
  const searchingTitles = titleQuery && !availableTitles && !titleFailed
  const peopleCount = wordSearch ? nameCount : peopleSettled && !nameSearchFailed ? people.length : null

  return withSearch(
    <div className="salaries">
      {typed && <div className="salary-results">
        <Segmented ariaLabel="Show search results" value={results}
          onChange={(value) => setPlace((current) => ({ ...current, results: value }))}
          options={[
            { value: 'all', label: 'All' },
            category('employers', 'Employers', employerMatches.length),
            category('people', 'People', peopleCount),
            category('positions', 'Positions', titleQuery && !titleFailed && !searchingTitles ? titleMatches.length : null),
            ...(councilCount || results === 'council' ? [category('council', 'Council', councilCount)] : [])
          ]} />
        <button type="button" className="salaries__link" onClick={() => search('')}>Clear search</button>
      </div>}
      {!showChart && <div className="salaries__desktop-filters">
        <SalarySectorChips sectors={sectors} employers={employersIndex.employers} value={sector} onChange={setSector} />
      </div>}
      {needTitles && titleFailed && <p className="salaries__hint" role="alert">Position records could not be loaded. <button type="button" onClick={() => setTitleAttempt((value) => value + 1)}>Retry positions</button></p>}

      {typed && (
        <>
          {includes('council') && council.failed && <CouncilError retry={council.retry} />}
          {includes('council') && councilCount > 0 && <CouncilResults results={council.results} query={query}
            onOpen={openCouncil} all={results === 'council'} onShowAll={() => setPlace((current) => ({ ...current, results: 'council' }))} />}
          {results === 'council' && !councilCount && !council.failed && <p className="salaries__hint" role="status">
            {!councilEligible ? 'Council pay is available under Municipalities or All sectors.'
              : !queryTokens.some((token) => token.length >= 2) ? 'Enter at least two letters of a municipality, name or office.'
                : !council.results ? 'Searching council pay…' : 'No council records match this search and period.'}
          </p>}

          {results === 'employers' && !employerMatches.length && <p className="salaries__hint">No employers match “{typed}”{filtered ? ' with these filters' : ''}.</p>}
          {includes('employers') && employerMatches.length > 0 && (
            <section aria-labelledby="salaries-employer-results">
              <div className="salaries__head">
                <h2 id="salaries-employer-results" className="salaries__title">Employers</h2>
                <p className="salaries__meta">{count(employerMatches.length, 'employer', 'employers')}</p>
              </div>
              <Paged list={employerMatches} size={9} reset={`${query}|${place.year}|${sector}`}>
                {(page) => <div className="salaries__grid">{page.map((entry) => <EmployerCard key={entry.slug} entry={entry} sources={employersIndex.sources} years={employersIndex.years} range={range} onOpen={openEmployer} />)}</div>}
              </Paged>
            </section>
          )}

          {results === 'people' && !wordSearch && !readings.length && <p className="salaries__hint">Enter at least two letters of a name.</p>}
          {wordSearch && <NameSearchResults
            query={query}
            index={index}
            sector={sector}
            range={range}
            onOpen={openPersonKey}
            paging={{ page: place.namePage ?? 1, onPage: (namePage) => setPlace((current) => ({ ...current, namePage })) }}
            describeGroup={describeNameGroup}
            renderCard={(each, onOpen) => <PersonCard key={each.key} each={each} index={index} onOpen={onOpen} />}
            initials={wordInitials}
            initialsLoading={found.some((each) => each.loading)}
            initialsFailed={nameSearchFailed}
            onRetryInitials={retryNames}
            quiet={results === 'all' && (employerMatches.length > 0 || titleMatches.length > 0 || councilCount > 0)}
            hidden={!includes('people')}
            onCount={setNameCount}
          />}

          {includes('people') && !wordSearch && readings.length > 0 && !(results === 'all' && peopleSettled && !nameSearchFailed && !people.length && (employerMatches.length > 0 || titleMatches.length > 0 || councilCount > 0)) && (
            <section aria-labelledby="salaries-results">
              <div className="salaries__head">
                <h2 id="salaries-results" className="salaries__title">People</h2>
                <p className="salaries__meta" role="status">{nameSearchFailed && !people.length ? 'Search unavailable' : peopleSettled ? count(fullPeople.length, 'name', 'names') : 'Loading…'}</p>
              </div>
              {nameSearchFailed && (
                <p className="salaries__hint" role="alert">Some name records could not be loaded. Employer and position results are still available. <button type="button" onClick={retryNames}>Retry name search</button></p>
              )}
              {peopleSettled && readings.length > 1 && (
                <p className="salaries__hint salaries__hint--small">
                  {shownReading !== 0 && reading === null
                    ? <>Nobody is disclosed in full as “{asDisclosed(readings[0])}”, so this is read as “{asDisclosed(result.reading)}”.</>
                    : <>Read as “{asDisclosed(result.reading)}”, surname first.</>}
                  {otherReadings.map((each) => (
                    <span key={each.at}>
                      {' '}<button type="button" className="salaries__link" onClick={() => { setReading(each.at) }}>
                        “{asDisclosed(each.reading)}” finds {each.full ? count(each.full, 'name', 'names') : `${count(each.groups.length, 'name', 'names')} by initials`}
                      </button>.
                    </span>
                  ))}
                </p>
              )}
              {peopleSettled && !nameSearchFailed && people.length === 0 && !(titleQuery && !availableTitles && !titleFailed) && (
                <p className="salaries__hint">No disclosed name matches “{typed}”{filtered ? ' with these filters' : ''}. Try another part of the name without a comma.</p>
              )}
              {peopleSettled && fullPeople.length === 0 && initialsOnly.length > 0 && (
                <p className="salaries__hint">No disclosed name matches “{typed}” in full.</p>
              )}
              <Paged list={fullPeople} size={24} reset={`${query}|${place.year}|${sector}|${shownReading}`}>
                {(page) => <div className="salaries__grid">{page.map((each) => <PersonCard key={each.key} each={each} index={index} onOpen={openPersonKey} />)}</div>}
              </Paged>
              {initialsOnly.length > 0 && (
                <>
                  <h3 className="salaries__title salaries__title--spaced">Initials only</h3>
                  <p className="salaries__hint salaries__hint--small">Disclosed with initials that agree with “{result.reading.given}”. Each may be the person you mean, or someone else.</p>
                  <div className="salaries__grid salaries__grid--spaced">
                    {initialsOnly.slice(0, 12).map((each) => <PersonCard key={each.key} each={each} index={index} onOpen={openPersonKey} />)}
                  </div>
                  {initialsOnly.length > 12 && <p className="salaries__hint salaries__hint--small">And {initialsOnly.length - 12} more; type an initial after the surname to narrow them.</p>}
                </>
              )}
            </section>
          )}

          {results === 'positions' && !titleMatches.length && !titleFailed && (
            <p className="salaries__hint" role="status">{!titleQuery ? 'Enter at least three letters of a position.' : searchingTitles ? 'Searching positions…' : <>No positions match “{typed}”{filtered ? ' with these filters' : ''}.</>}</p>
          )}
          {includes('positions') && titleMatches.length > 0 && (
            <section aria-labelledby="salaries-title-results">
              <div className="salaries__head">
                <h2 id="salaries-title-results" className="salaries__title">Positions</h2>
                <p className="salaries__meta">{count(titleMatches.length, 'title', 'titles')} across employers</p>
              </div>
              <Paged list={titleMatches} size={9} reset={`${query}|${place.year}|${sector}`}>
                {(page) => <div className="salaries__grid">{page.map((title) => <TitleCard key={title.key} title={title} years={years} onOpen={openTitle} />)}</div>}
              </Paged>
            </section>
          )}

          {results === 'all' && !councilCount && (employerMatches.length > 0 || titleMatches.length > 0) && (wordSearch ? nameCount === 0 : readings.length > 0 && peopleSettled && !nameSearchFailed && !people.length) && (
            <p className="salaries__hint salaries__hint--small">No disclosed name matches “{typed}”{filtered ? ' with these filters' : ''}.</p>
          )}

          {results === 'all' && !wordSearch && !readings.length && !employerMatches.length && !titleMatches.length && !councilCount && <p className="salaries__hint">Type at least two letters of any part of a name, or part of an employer’s name or a position.</p>}
        </>
      )}

      {!typed && (
        <section aria-label="Browse" className="salaries__records">
          {browse === 'employers' && <EmployerBrowse
            employers={employersIndex.employers} sources={employersIndex.sources} years={employersIndex.years}
            sector={sector} range={range} layout={layout} onOpen={openEmployer}
            order={place.order} onOrder={orderEmployers}
            onBack={() => { backPlace({ ...place, order: null }); toTop() }}
            onAbout={() => go({ browse: 'about', order: null })}
            measure={place.measure ?? 'records'}
            onMeasure={(measure) => setPlace((current) => ({ ...current, measure }))}
            onSector={(name) => {
              if (name === 'all') setPlace((current) => ({ ...current, sector: 'all' }))
              else go({ sector: name, order: null }, showListStart)
            }} />}
          {browse === 'people' && <h3 className="salaries__title">Highest payments by name and employer</h3>}
          {browse === 'people' && <PeopleBrowse index={index} sector={sector} range={range} layout={layout} onPerson={openPersonAt} onEmployer={openEmployer} />}
          {browse === 'positions' && !titleFailed && <PositionBrowse titles={availableTitles} years={years} scoped={scopedTitles} filterKey={`${place.year}|${sector}`} layout={layout} onTitle={openTitle} category={place.category} onCategory={(value) => setPlace((current) => ({ ...current, category: value }))} />}
        </section>
      )}
    </div>,
    <PeriodRange years={years} counts={periodCounts} value={range} onChange={setRange} />,
    introduction, tabs
  )
}
