import { datesInText } from '../site/dates.js'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { HistoryTimeline } from '../site/HistoryTimeline.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { ExternalLink, SourceList } from '../site/SourceList.jsx'
import { EVENTS } from './events.js'
import { COLLECTED_DISPLAY } from '../gallery/collectedDisplay.js'
import { ObjectComparison } from '../gallery/DesignSpecimens.jsx'
import { useSiteTheme } from '../site/useTheme.js'
import { ExpoCollection } from './ExpoCollection.jsx'
import { EVENTS_PLACE, EXPO_86_PLACE } from './eventPlaces.js'
import './events.css'

const description = 'British Columbia’s world’s fair, commemorations and the artwork made for them.'

const EventDate = ({ event, compact }) => (
  <p className="events__date"><time dateTime={event.dateTime}>{datesInText(event.date)}</time> <span aria-hidden="true">·</span> {compact ? event.location.split(',')[0] : event.location}</p>
)

const EventArt = ({ artwork, card = false }) => {
  const { name: theme } = useSiteTheme()
  const display = COLLECTED_DISPLAY[artwork.displayId]?.[theme]
  return (
    <span className={card ? 'events__art events__art--card' : 'events__art'}>
      <img src={display ? import.meta.env.BASE_URL + display.file : artwork.svg} alt={card ? '' : artwork.alt}
        width={artwork.width} height={artwork.height} data-reverse={artwork.monochrome && theme === 'dark' ? true : undefined} />
    </span>
  )
}

const EventIndex = ({ missing }) => (
  <div className="events" role="region" aria-label="Events">
    {missing && <RecordNotFound noun="Event" />}
    <ul className="events__list">
      {EVENTS.map((event) => (
        <li key={event.id}>
          <SiteLink to={event.place} className="events__card">
            <EventArt artwork={event.artwork} card />
            <div className="events__card-copy">
              <EventDate event={event} compact />
              <h2>{event.title} <span aria-hidden="true">→</span></h2>
              <p>{event.teaser ?? event.summary}</p>
            </div>
          </SiteLink>
        </li>
      ))}
    </ul>
  </div>
)

const EventDetail = ({ event }) => (
  <div className="events" role="region" aria-labelledby="event-title">
    <Breadcrumbs label="Events" steps={[{ label: 'Events', to: EVENTS_PLACE }, { label: event.title }]} />
    <div className="events__hero">
      <header className="events__intro">
        <EventDate event={event} />
        <h2 id="event-title">{event.title}</h2>
        <p className="events__summary">{datesInText(event.summary)}</p>
        <nav className="events__downloads" aria-label="Event artwork downloads">
          <a className="button button--primary" href={event.artwork.svg} download={event.artwork.filename + '.svg'}>Download SVG</a>
          {event.artwork.pdf && <a className="button" href={event.artwork.pdf} download={event.artwork.filename + '.pdf'}>Download PDF</a>}
        </nav>
      </header>
      {event.artwork.object ? (
        <div className="events__comparison"><ObjectComparison items={[event.artwork.object]} /></div>
      ) : (
        <figure className="events__figure">
          <EventArt artwork={event.artwork} />
          <figcaption>
            {datesInText(event.artwork.caption)}{' '}
            {event.artwork.published && <ExternalLink href={event.artwork.published.url}>{event.artwork.published.title}</ExternalLink>}
            {event.artwork.gallery && <SiteLink to={event.artwork.gallery}>See all versions in Logos →</SiteLink>}
          </figcaption>
        </figure>
      )}
    </div>
    {event.id === EXPO_86_PLACE.event && <ExpoCollection />}
    <div className="events__body">
      <section className="panel events__context" aria-labelledby="event-context">
        <h3 id="event-context">{event.context ?? 'How the centenary was marked'}</h3>
        <HistoryTimeline level={4} events={event.timeline.map(({ description: text, references, ...entry }) => ({
          ...entry,
          body: <p>{text}</p>,
          sources: references.map(({ title, url }) => <ExternalLink key={url} href={url}>{title}</ExternalLink>)
        }))} />
      </section>
      <nav className="panel events__related" aria-labelledby="event-related">
        <h3 id="event-related">Related collection pages</h3>
        <ul>
          {event.related.map((item) => (
            <li key={item.title}>
              <SiteLink to={item.to}>
                <span>{item.section}</span>
                <b>{item.title} <span aria-hidden="true">→</span></b>
              </SiteLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    <section className="panel events__sources" aria-labelledby="event-sources">
      <h3 id="event-sources">Sources</h3>
      <SourceList sources={event.sources} />
    </section>
  </div>
)

export const EventsView = () => {
  const id = new URLSearchParams(globalThis.location?.search).get('event')
  const event = EVENTS.find((entry) => entry.id === id)
  usePageTitle(event?.title ?? (id && 'Event not found'), event?.summary ?? description)
  return event ? <EventDetail event={event} /> : <EventIndex missing={Boolean(id)} />
}
