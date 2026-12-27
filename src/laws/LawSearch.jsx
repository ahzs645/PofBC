// Search results in groups: situations, Acts, sections and regulations from the light data, then what the
// rest of the site knows (OtherMatches.jsx).
import { lazy, Suspense, useDeferredValue, useMemo } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { DirectoryStatus } from '../site/ui/Directory.jsx'
import { useAsset } from './LawParts.jsx'
import { lawAsset } from './lawAssets.js'
import { acts, count, situationLink } from './lawIndex.js'
import { siteLabel } from './lawPages.js'
import { buildIndex, searchLaws } from './lawSearch.js'
import { SITUATIONS } from './lawSituations.js'
import { ActRow, Few, LawHeading, LawRow } from './LawPieces.jsx'
import { lawLink } from './links.js'

const OtherMatches = lazy(() => import('./OtherMatches.jsx'))
const Group = ({ title, children }) => <section className="law-shelf"><h2>{title}</h2>{children}</section>

export function LawSearch({ query }) {
  const term = useDeferredValue(query.trim())
  const names = useAsset(lawAsset('law-names.json.gz'))
  const headings = useAsset(lawAsset('law-headings.json.gz'))
  const index = useMemo(() => buildIndex({ acts, headings: headings.data, regs: names.data?.regs }), [headings.data, names.data])
  const found = useMemo(() => searchLaws(index, term), [index, term])
  const shown = useMemo(() => new Set([...found.acts.map((i) => acts[i].key), ...found.regs.map((i) => names.data.regs[i][0])]), [found, names.data])
  const waiting = !(names.data || names.failed) || !(headings.data || headings.failed)
  const failed = names.failed || headings.failed
  const situations = found.situations.map((id) => SITUATIONS.find((item) => item.id === id))
  const counts = [[situations, 'situation'], [found.acts, 'Act'], [found.sections, 'section'], [found.regs, 'regulation']].filter(([list]) => list.length)
  return <>
    <div className="law-list-title"><LawHeading>Results for “{term}”</LawHeading></div>
    <DirectoryStatus count={waiting ? 'Searching…' : counts.length ? counts.map(([list, noun]) => count(list.length, noun)).join(' · ') : 'No matching titles or headings'}>
      {term.length > 1 && <SiteLink className="law-wording" to={{ view: 'laws', lawScope: 'sections', lawKind: 'Text', lawQuery: term }}>Search the full text</SiteLink>}
    </DirectoryStatus>
    {failed && <p className="law-shelf" role="alert">Some laws couldn’t be searched. <button type="button" onClick={() => { if (names.failed) names.retry(); if (headings.failed) headings.retry() }}>Try again</button></p>}
    {situations.length > 0 && <Group title="What governs this?"><ul className="law-chips">{situations.map(({ id, title }) => <li key={id}><SiteLink to={situationLink(id)}>{title}</SiteLink></li>)}</ul></Group>}
    {found.acts.length > 0 && <Group title="Acts"><Few key={term} items={found.acts} first={6} noun="Acts">{(i) => <ActRow key={i} act={acts[i]} />}</Few></Group>}
    {found.sections.length > 0 && <Group title="Sections"><Few key={term} items={found.sections} first={8} noun="sections">{([i, row]) => {
      const [site, heading, label] = headings.data[i][row]
      return <LawRow key={i + site} to={lawLink(acts[i].key, site, { lawTab: 'sections' })} title={heading} note={`${acts[i].title} · ${siteLabel(site, label)}`} />
    }}</Few></Group>}
    {found.regs.length > 0 && <Group title="Regulations"><Few key={term} items={found.regs} first={6} noun="regulations">{(i) => {
      const [key, title, printed, parent] = names.data.regs[i]
      return <LawRow key={key} to={lawLink(key)} title={title} note={'B.C. Reg. ' + printed + (acts[parent] ? ' · ' + acts[parent].title : '')} />
    }}</Few></Group>}
    {!waiting && <Suspense fallback={<p className="law-shelf" role="status">Looking through the rest of the site…</p>}><OtherMatches query={term} shown={shown} quiet={!counts.length} /></Suspense>}
  </>
}
