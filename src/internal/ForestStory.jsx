// A sourced reading of Forest Service identity. Chapters and timeline share one evidence record;
// the route carries the selected chapter so each stop can be bookmarked or opened in a new tab.
import { datesInText } from '../site/dates.js'
import { useEffect, useRef } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { ForestLogo } from './ForestArtwork.jsx'
import { FOREST_LOGOS } from './forestLogos.js'
import { FORESTS_PLACE, forestPlace, forestStoryPlace } from './internalPlaces.js'
import {
  FOREST_STORY, FOREST_STORY_CHAPTERS, FOREST_STORY_MILESTONES, FOREST_STORY_SOURCES
} from './forestStoryData.js'
import './forestStory.css'

const sourceById = new Map(FOREST_STORY_SOURCES.map((source) => [source.id, source]))
const logoById = new Map(FOREST_LOGOS.map((logo) => [logo.id, logo]))
const PRECISION_LABELS = {
  'documented-year': 'Year recorded',
  'dated-sighting': 'Dated example',
  'reported-by': 'Reported by this date',
  estimated: 'Estimated date',
  'exact-date': 'Exact recorded date'
}

function External({ href, children, ...props }) {
  return <a {...props} href={href} target="_blank" rel="noreferrer">{children}<svg className="forest-story__external-icon" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" focusable="false"><path d="M4 2h6v6M10 2 2 10" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
}

/** These are real pages, so ordinary links also give Back, new-tab and copying their normal use. */
export function ForestStoryModes({ mode = 'artwork', chapterId = null }) {
  const choices = [
    { id: 'artwork', label: 'Artwork', to: FORESTS_PLACE },
    { id: 'story', label: 'Story', to: forestStoryPlace(chapterId, 'story') },
    { id: 'timeline', label: 'Timeline', to: forestStoryPlace(null, 'timeline') }
  ]
  return <nav className="forest-story-modes" aria-label="Explore Forests">
    {choices.map((choice) => <SiteLink key={choice.id} to={choice.to} aria-current={mode === choice.id ? 'page' : undefined}>{choice.label}</SiteLink>)}
  </nav>
}

function SourceList({ ids, compact = false }) {
  const sources = [...new Set(ids ?? [])].map((id) => sourceById.get(id)).filter(Boolean)
  if (!sources.length) return null
  return <ul className={`forest-story__sources${compact ? ' forest-story__sources--compact' : ''}`}>
    {sources.map((source) => <li key={source.id}>
      <External href={source.url}>{source.title}</External>
      {source.locator && <span className="forest-story__locator">{datesInText(source.locator)}</span>}
      {!compact && source.note && <p>{datesInText(source.note)}</p>}
    </li>)}
  </ul>
}

function Roles({ official, staff, compact = false }) {
  return <dl className={`forest-story__roles${compact ? ' forest-story__roles--compact' : ''}`}>
    <div><dt><span className="forest-story__role-dot" aria-hidden="true" />Official identity</dt><dd>{official}</dd></div>
    <div><dt><span className="forest-story__role-dot forest-story__role-dot--staff" aria-hidden="true" />Staff and service tradition</dt><dd>{staff}</dd></div>
  </dl>
}

function CollectionLink({ logo, small = false }) {
  return <SiteLink className={`forest-story__collection-link${small ? ' forest-story__collection-link--small' : ''}`} to={forestPlace(logo.id)}>
    {small && <span className="forest-story__mini-art"><ForestLogo item={logo} name={logo.name} decorative /></span>}
    <span><span className="forest-story__collection-label">{logo.name}</span><span className="forest-story__collection-note">Explore the reconstruction <span aria-hidden="true">→</span></span></span>
  </SiteLink>
}

function ChapterArtwork({ chapter }) {
  const logos = (chapter.logoIds ?? []).map((id) => logoById.get(id)).filter(Boolean)
  const media = chapter.media
  const mediaSource = media && sourceById.get(media.sourceId)
  const [hero, ...related] = logos
  return <aside className="forest-story__visual" aria-label="Artwork and documentary evidence">
    {media ? <>
      <figure className="forest-story__figure">
        <div className="forest-story__image-well"><img src={media.src} alt={media.alt} loading="eager" decoding="async" /></div>
        <figcaption>
          <span className="forest-story__artifact-label">Archival source</span>
          {media.caption && <p>{datesInText(media.caption)}</p>}
          {mediaSource && <External href={mediaSource.url}>{mediaSource.title}{mediaSource.locator ? ` · ${mediaSource.locator}` : ''}</External>}
        </figcaption>
      </figure>
      {logos.length > 0 && <div className="forest-story__collection"><p className="forest-story__eyebrow">Related artwork in this collection</p>{logos.map((logo) => <CollectionLink key={logo.id} logo={logo} small />)}</div>}
    </> : hero ? <>
      <figure className="forest-story__figure forest-story__figure--reconstruction">
        <div className="forest-story__art-well"><ForestLogo item={hero} name={hero.name} /></div>
        <figcaption><span className="forest-story__artifact-label">Reconstruction</span><p>{hero.name}. The drawing illustrates the design family; its colourway is not a separately dated historical period.</p><CollectionLink logo={hero} /></figcaption>
      </figure>
      {related.length > 0 && <div className="forest-story__collection"><p className="forest-story__eyebrow">Related reconstructions</p>{related.map((logo) => <CollectionLink key={logo.id} logo={logo} small />)}</div>}
    </> : <div className="forest-story__document-card">
      <span className="forest-story__eyebrow">From the documentary record</span>
      <p className="forest-story__document-date">{datesInText(chapter.dateLabel)}</p>
      <p>{datesInText(chapter.summary)}</p>
      <SourceList ids={chapter.sourceIds} compact />
    </div>}
  </aside>
}

function ChapterNavigation({ selectedId }) {
  const selected = useRef(null)
  useEffect(() => {
    // Keep the chosen item visible in the narrow-screen horizontal shelf without moving the page.
    const link = selected.current
    const shelf = link?.closest('ol')
    if (!link || !shelf || shelf.scrollWidth <= shelf.clientWidth) return
    shelf.scrollLeft = Math.max(0, link.offsetLeft - shelf.offsetLeft - (shelf.clientWidth - link.offsetWidth) / 2)
  }, [selectedId])
  return <nav className="forest-story__chapters" aria-label="Forest Service story chapters">
    <ol style={{ '--forest-chapter-count': FOREST_STORY_CHAPTERS.length }}>
      {FOREST_STORY_CHAPTERS.map((chapter, index) => <li key={chapter.id}>
        <SiteLink ref={chapter.id === selectedId ? selected : undefined} to={forestStoryPlace(chapter.id)} aria-current={chapter.id === selectedId ? 'step' : undefined}>
          <span className="forest-story__chapter-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <span className="forest-story__chapter-date">{datesInText(chapter.dateLabel)}</span>
          <span className="forest-story__chapter-name">{chapter.title}</span>
        </SiteLink>
      </li>)}
    </ol>
  </nav>
}

function Chapter({ chapter, index }) {
  const previous = FOREST_STORY_CHAPTERS[index - 1]
  const next = FOREST_STORY_CHAPTERS[index + 1]
  const heading = useRef(null)
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [chapter.id])
  return <>
    <ChapterNavigation selectedId={chapter.id} />
    <article className="forest-story__chapter" aria-labelledby="forest-story-chapter-title">
      <div className="forest-story__copy">
        <p className="forest-story__eyebrow">Chapter {index + 1} of {FOREST_STORY_CHAPTERS.length}<span aria-hidden="true"> / </span><span>{datesInText(chapter.dateLabel)}</span></p>
        <h3 id="forest-story-chapter-title" ref={heading} tabIndex={-1}>{chapter.title}</h3>
        <p className="forest-story__summary">{datesInText(chapter.summary)}</p>
        <div className="forest-story__prose">{chapter.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}</div>
        {chapter.status && <Roles {...chapter.status} />}
        {chapter.relatedLinks?.length > 0 && <nav className="forest-story__related" aria-label="Related collection pages">
          {chapter.relatedLinks.map((link) => <SiteLink key={link.label} to={link.to}>{link.label} <span aria-hidden="true">→</span></SiteLink>)}
        </nav>}
      </div>
      <ChapterArtwork chapter={chapter} />
      <section className="forest-story__evidence" aria-labelledby="forest-story-evidence-title">
        <h4 id="forest-story-evidence-title">Evidence for this chapter</h4>
        <SourceList ids={chapter.sourceIds} />
      </section>
    </article>
    <nav className="forest-story__pager" aria-label="Continue the Forest Service story">
      {previous ? <SiteLink to={forestStoryPlace(previous.id)}><span className="forest-story__pager-direction">← Previous chapter</span><span>{previous.title}</span></SiteLink> : <span />}
      {next ? <SiteLink className="forest-story__pager-next" to={forestStoryPlace(next.id)}><span className="forest-story__pager-direction">Next chapter →</span><span>{next.title}</span></SiteLink> : <SiteLink className="forest-story__pager-next" to={forestStoryPlace(null, 'timeline')}><span className="forest-story__pager-direction">See the whole record →</span><span>Open the timeline</span></SiteLink>}
    </nav>
  </>
}

function Timeline() {
  const heading = useRef(null)
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [])
  return <section className="forest-story__timeline" aria-labelledby="forest-story-timeline-title">
    <header className="forest-story__timeline-head">
      <div><p className="forest-story__eyebrow">The evidence in date order</p><h3 id="forest-story-timeline-title" ref={heading} tabIndex={-1}>One history, overlapping uses</h3></div>
      <p>A date can record a policy change, a surviving example or a later account. Each entry says which it is. The gaps between entries do not establish uninterrupted use.</p>
    </header>
    <ol className="forest-story__events">
      {FOREST_STORY_MILESTONES.map((event) => <li key={event.id} className="forest-story__event">
        <div className="forest-story__event-date"><span>{datesInText(event.dateLabel)}</span><span className="forest-story__precision" data-precision={event.precision}>{PRECISION_LABELS[event.precision] ?? event.precision}</span></div>
        <article className="forest-story__event-body" aria-labelledby={`forest-story-event-${event.id}`}>
          <div className="forest-story__event-summary"><h4 id={`forest-story-event-${event.id}`}>{event.title}</h4><p>{datesInText(event.detail)}</p></div>
          <Roles official={event.official} staff={event.staff} compact />
          <div className="forest-story__event-evidence"><SourceList ids={event.sourceIds} compact /><SiteLink className="forest-story__read-chapter" to={forestStoryPlace(event.chapterId)}>Read this chapter <span aria-hidden="true">→</span></SiteLink></div>
        </article>
      </li>)}
    </ol>
  </section>
}

export default function ForestStory({ mode = 'story', chapterId = null }) {
  const index = Math.max(0, FOREST_STORY_CHAPTERS.findIndex((chapter) => chapter.id === chapterId))
  const chapter = FOREST_STORY_CHAPTERS[index]
  return <div className="forest-story">
    <header className="forest-story__header">
      <p className="forest-story__eyebrow">{FOREST_STORY.kicker}</p>
      <div className="ui-titled">
        <h2>{FOREST_STORY.title}</h2>
        <InfoDialog title="Reading the dates">
          <p>The timeline dates records and documented changes. A photographed colourway, a reconstruction or the year an organization was founded does not by itself date a design’s adoption. Each artwork page keeps its own provenance and any remaining uncertainty.</p>
          <p>The yellow-sky and green-and-gold ovals remain undated design variations here. Their position in the artwork collection is not a sequence of adoption.</p>
        </InfoDialog>
      </div>
      <p>{datesInText(FOREST_STORY.intro)}</p>
    </header>
    {mode === 'timeline' ? <Timeline /> : chapter ? <Chapter chapter={chapter} index={index} /> : null}
    <p className="forest-story__more"><SiteLink to={FORESTS_PLACE}>Browse all Forests artwork <span aria-hidden="true">→</span></SiteLink></p>
  </div>
}
