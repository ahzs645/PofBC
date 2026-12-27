// The Laws page: a map of every current Act, what governs an everyday situation, a timeline, one page
// for each law, and search. lawRoute.js says what an address opens. This file and the pages it imports
// need only the small index of Acts; the section reader, the stories and the finders, which carry the
// connections of every law with them, are fetched when one of them opens (LawReader.jsx).

import { lazy, Suspense, useCallback, useLayoutEffect, useMemo, useState } from 'react'
import { NavigationContext, searchFor, SiteLink, useNavigate } from '../site/navigation.jsx'
import { writeHistory } from '../site/browserHistory.js'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { Legal } from './LawParts.jsx'
import { home, LawTools } from './LawTools.jsx'
import { LawMap } from './LawMap.jsx'
import { LawHome, LookUp } from './LawHome.jsx'
import { areaById } from './lawIndex.js'
import { lawRoute, TAB_OF } from './lawRoute.js'
import './laws.css'
import './lawPages.css'

const page = (load, name) => lazy(() => load().then((module) => ({ default: module[name] })))
const LawPage = page(() => import('./LawPage.jsx'), 'LawPage')
const LawSearch = page(() => import('./LawSearch.jsx'), 'LawSearch')
const LawTimeline = page(() => import('./LawTimeline.jsx'), 'LawTimeline')
const AllLaws = page(() => import('./AllLaws.jsx'), 'AllLaws')
const Situation = page(() => import('./LawSituation.jsx'), 'Situation')
const Situations = page(() => import('./LawSituation.jsx'), 'Situations')
const LawReader = page(() => import('./LawReader.jsx'), 'LawReader')

const TITLES = { map: '', search: 'Search', timeline: 'Timeline', all: 'All laws', look: 'Look up', situations: 'What governs this?' }
// These draw a toolbar of their own, whose search looks through their list.
const OWN_TOOLS = ['all', 'library']
// These say which record is open themselves, once they have it.
const OWN_TITLE = ['law', 'situation', 'read', 'story', 'ministry', 'library', 'points', 'places', 'maps']

export function LawsView() {
  const leave = useNavigate()
  const [{ params, visit, top, moved }, open] = useState(() => ({ params: new URLSearchParams(globalThis.location?.search), visit: 0, top: 0, moved: false }))
  const route = useMemo(() => lawRoute(params), [params])
  // A link to another law keeps this view on screen, so the map can move and the search box keep its place.
  const navigate = useCallback((to) => {
    if (to.view !== 'laws') return leave?.(to)
    const url = new URL(globalThis.location.href)
    url.search = searchFor(to)
    writeHistory(url)
    // A year on the timeline, or a place in a situation, changes the page below it and not the page.
    const same = ({ page, id }, next) => ['timeline', 'situation'].includes(page) && page === next.page && id === next.id
    open((last) => ({ params: url.searchParams, visit: last.visit + 1, moved: true,
      top: same(lawRoute(last.params), lawRoute(url.searchParams)) ? last.top : last.top + 1 }))
  }, [leave])
  const find = (text) => {
    const url = new URL(globalThis.location.href)
    url.search = searchFor(text.trim() ? { view: 'laws', lawQuery: text } : home)
    writeHistory(url, { replace: ['search', 'map'].includes(route.page) })
    open((last) => ({ ...last, params: url.searchParams, moved: false }))
  }
  useLayoutEffect(() => { if (top) globalThis.scrollTo?.({ top: 0 }) }, [top])

  const area = route.page === 'area' ? areaById(route.id) : null
  const missing = route.page === 'area' && !area
  usePageTitle(OWN_TITLE.includes(route.page) ? null : missing ? 'Record not found' : area?.name ?? TITLES[route.page])
  const query = route.page === 'search' ? params.get('lawQuery') : ''
  const pages = {
    search: () => <LawSearch query={query} />,
    timeline: () => <LawTimeline params={params} />,
    all: () => <AllLaws key={visit} />,
    look: () => <LookUp />,
    situations: () => <Situations />,
    situation: () => <Situation id={route.id} place={route.place} />,
    law: () => <LawPage key={route.key} lawKey={route.key} params={params} />
  }
  const onMap = route.page === 'map' || area
  return <NavigationContext.Provider value={navigate}>
    <div className="laws" data-moved={moved || undefined}>
      {!OWN_TOOLS.includes(route.page) && <LawTools tab={TAB_OF[route.page]} label="Search laws in your own words" value={query} onChange={find} />}
      {missing && <RecordNotFound noun="Area"><SiteLink to={home}>See the whole map</SiteLink></RecordNotFound>}
      {onMap && <LawHome area={area}><LawMap area={area} params={params} /></LawHome>}
      {!onMap && !missing && <Suspense fallback={<p className="law-loading" role="status">Loading…</p>}>
        {pages[route.page]?.() ?? <LawReader key={visit} route={route} params={params} />}
      </Suspense>}
      {(onMap || (pages[route.page] && route.page !== 'law')) && <Legal />}
    </div>
  </NavigationContext.Provider>
}
