// The front page around the map: everyday starting points above it, the laws that apply across the
// rest and the stories below. An area of the map keeps the map and lists its own Acts instead.
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { acts, actByKey, count, number, situationLink } from './lawIndex.js'
import { CONSTITUTION } from './lawPages.js'
import { ACROSS, BODIES, SITUATIONS, STORIES, storyLink } from './lawSituations.js'
import { ActRow, Few } from './LawPieces.jsx'
import { lawLink } from './links.js'

const StoryShelves = lazy(() => import('./StoryShelves.jsx'))
/** The starting points shown on the front page. The rest are a link away. */
const FIRST = ['rent', 'strata', 'job', 'drive', 'separate', 'death', 'doctor', 'wildfire']
const namesConstitution = acts.filter((act) => act.marks & CONSTITUTION).length

const Starting = () => <section className="law-shelf law-ask" aria-labelledby="law-ask-heading">
  <h2 id="law-ask-heading">What governs this?</h2>
  <ul className="law-chips">
    {FIRST.map((id) => SITUATIONS.find((item) => item.id === id)).map(({ id, title }) => <li key={id}><SiteLink to={situationLink(id)}>{title}</SiteLink></li>)}
    <li><SiteLink className="law-chips__all" to={{ view: 'laws', lawScope: 'situations' }}>All {SITUATIONS.length} situations, {BODIES.length} public bodies →</SiteLink></li>
  </ul>
</section>

export const Across = () => <section className="law-shelf" aria-labelledby="law-across-heading">
  <h2 id="law-across-heading">Laws that apply across the rest</h2>
  <SiteLink className="law-top" to={{ view: 'laws', lawMark: 'constitution' }}>
    <b>The Constitution of Canada</b><span>Every BC law has to fit within it. Show the {namesConstitution} Acts that name it →</span>
  </SiteLink>
  <ul className="law-across">{ACROSS.map(([key, , , words]) => {
    const act = actByKey(key)
    return <li key={key}><SiteLink to={lawLink(key)}><b>{act.title}</b><span>{words}</span><small>Named by {number(act.named)} laws</small></SiteLink></li>
  })}</ul>
</section>

/** The illustrated stories are drawn as the page nears them. */
const Stories = () => {
  const [near, setNear] = useState(false)
  const place = useRef(null)
  useEffect(() => {
    if (!globalThis.IntersectionObserver) { setNear(true); return undefined }
    const watch = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setNear(true) }, { rootMargin: '400px' })
    watch.observe(place.current)
    return () => watch.disconnect()
  }, [])
  return <section className="law-shelf" ref={place} aria-labelledby="law-stories-heading">
    <h2 id="law-stories-heading">Stories from the law</h2>
    {near ? <Suspense fallback={<div className="law-stories-wait" />}><StoryShelves /></Suspense> : <div className="law-stories-wait" />}
  </section>
}

const TOOLS = [
  ['Forms', 'By name or number', { lawScope: 'sections', lawKind: 'Forms' }],
  ['Organizations', 'Where a public body is named', { lawScope: 'laws', lawKind: 'Organizations' }],
  ['Acts by ministry', 'Who looks after each Act', { lawScope: 'ministries' }],
  ['Full text', 'A word or phrase in any section', { lawScope: 'sections', lawKind: 'Text' }],
  ['Section headings', 'Any law, by heading or number', { lawScope: 'sections' }],
  ['Driving points', 'Points for each offence', { lawScope: 'points' }],
  ['Electoral districts', 'Find a provincial riding', storyLink('23015')],
  ['Treaty maps', 'By place, agreement or plan number', { lawScope: 'maps' }],
  ['Places', 'Laws at work in five places', { lawScope: 'places' }],
  ['Changed laws', 'Repealed, renamed or replaced', { lawScope: 'laws', lawKind: 'History' }],
  ['Federal Acts', 'BC laws that name one', { lawScope: 'laws', lawKind: 'Federal' }],
  ['Constitution', 'BC laws that name it', { lawScope: 'laws', lawKind: 'Constitution' }],
  ['Rest of the site', 'Laws linked to other records', { lawScope: 'laws', lawKind: 'Records' }]
]
export const LookUp = () => <section className="law-shelf">
  <h2>Look something up</h2>
  <ul className="law-cards">{TOOLS.map(([title, about, to]) => <li key={title}><SiteLink to={{ view: 'laws', ...to }}><b>{title}</b><span>{about}</span></SiteLink></li>)}</ul>
</section>

const AreaLists = ({ area }) => {
  const own = STORIES.filter((story) => actByKey(story.act).area === area.i)
  const list = [...area.acts].sort((a, b) => b.sections - a.sections)
  return <>
    {own.length > 0 && <section className="law-shelf">
      <h2>Stories here</h2>
      <ul className="law-cards">{own.map(({ law, title, question }) => <li key={law}><SiteLink to={storyLink(law)}><b>{title}</b><span>{question}</span></SiteLink></li>)}</ul>
    </section>}
    <section className="law-shelf">
      <h2>Acts in this area</h2>
      <Few key={area.id} items={list} first={15} noun="Acts">{(act) => <ActRow key={act.key} act={act}
        note={count(act.sections, 'section') + (act.regs ? ' · ' + count(act.regs, 'regulation') : '')} />}</Few>
    </section>
  </>
}

/** The map (`children`) keeps its place here, so its blocks can slide from one area to the next. */
export const LawHome = ({ area, children }) => <>
  {!area && <Starting />}
  {children}
  {area ? <AreaLists area={area} /> : <><Across /><Stories /></>}
</>
