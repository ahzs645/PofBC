// What a search finds beyond the titles and headings of current laws: stories, places, treaty maps,
// driving points, ridings, organizations, forms, a section number, a provision of the Criminal Code and
// repealed or renamed laws. It needs every law's connections, so the search page fetches it after its
// own quick results (LawSearch.jsx).
import { useMemo } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { useAsset } from './LawParts.jsx'
import { topicText } from './discover.js'
import { StoryShelf } from './TopicArt.jsx'
import { aimAt, siteMatches } from './siteMatches.js'
import { indexHeadings, lawAsset } from './laws.js'
import { electoralDistricts } from './electoralDistricts.js'
import { PlaceResult } from './Places.jsx'
import { recordKind, visibleHeadings } from './directory.js'
import { searchHeadings, subsectionQuery } from './headings.js'
import { OrganizationResult } from './OrganizationResults.jsx'
import { FormRow, SectionRow } from './LawLibrary.jsx'
import { Few, LawRow } from './LawPieces.jsx'
import { actByKey } from './lawIndex.js'
import { storyLink } from './lawStories.js'
import { lawLink } from './links.js'

function SectionNumbers({ query }) {
  const { data, failed, retry } = useAsset(lawAsset('reading-headings.json.gz'))
  const rows = useMemo(() => data ? searchHeadings(indexHeadings(visibleHeadings(data.headings), data.numbered), query) : [], [data, query])
  if (failed) return <p className="law-shelf" role="alert">Couldn’t open the sections. <button type="button" onClick={retry}>Try again</button></p>
  if (!data) return <p className="law-shelf" role="status">Opening sections…</p>
  return rows.length > 0 && <section className="law-shelf"><h2>Matching sections</h2>
    <Few className="law-list law-results" items={rows.slice(0, 200)} first={20} noun="sections">{(result, i) => <SectionRow key={result.key + result.site + i} result={result} subsection={subsectionQuery(query)} />}</Few></section>
}

export default function SiteMatches({ query, shown, quiet }) {
  const found = useMemo(() => siteMatches(query, shown), [query, shown])
  const { code, rows, forms, section, treaty, stories = [], district, points, places = [], organizations = [], laws = [] } = found
  const riding = district && electoralDistricts.find(([id]) => id === district.districtCode)
  const any = code ? rows.length : forms ? forms.length : section || treaty || stories.length || district || points || places.length || organizations.length || laws.length
  if (!any) return quiet ? <p className="law-shelf">Nothing matches. Try fewer words, or search the full text.</p> : null
  if (code) return <section className="law-shelf"><h2>Criminal Code section {code}</h2>
    <p className="law-note">These BC sections mention it.</p>
    <Few className="law-list law-results" items={rows} first={20} noun="sections">{(result) => <SectionRow key={result.key + result.site} result={result} />}</Few></section>
  return <>
    {district && <section className="law-shelf"><div className="law-between"><h2>{riding ? riding[1] : 'Electoral districts'}</h2>
      <SiteLink to={riding ? district : storyLink('23015')}>{riding ? 'View district ' + riding[0] : 'Find an electoral district'} →</SiteLink></div></section>}
    {(points || treaty) && <section className="law-shelf"><ul className="law-lines">
      {points && <LawRow to={points} title="Driving points" note={points.lawQuery ? 'The points for matching offences' : 'Find an offence by name, section or points'} />}
      {treaty && <LawRow to={treaty} title="Treaty maps" note="Find a map by place, agreement or plan number" />}
    </ul></section>}
    {organizations.map(profile => <OrganizationResult key={profile.id} profile={profile} />)}
    {places.length > 0 && <section className="law-shelf law-place-results"><h2>Places</h2>{places.map(place => <PlaceResult key={place.id} place={place} />)}</section>}
    {stories.length > 0 && <section className="law-shelf"><StoryShelf title="Stories" keys={stories} aim={key => aimAt(key, query)} about={topicText} /></section>}
    {forms && <section className="law-shelf"><h2>Forms</h2><Few className="law-list law-results" items={forms} first={20} noun="forms">{(form, i) => <FormRow key={i} form={form} />}</Few></section>}
    {section && <SectionNumbers query={query} />}
    {laws.length > 0 && <section className="law-shelf"><h2>Other matching laws</h2>
      <p className="law-note">Repealed or renamed laws, and laws connected to this search.</p>
      <Few items={laws.slice(0, 200)} first={8} noun="laws">{(law) => <LawRow key={law.key} to={lawLink(law.key)} title={law.title} note={actByKey(law.key) ? 'Current Act' : recordKind(law)} />}</Few></section>}
  </>
}
