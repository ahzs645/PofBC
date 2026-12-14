import { useEffect } from 'react'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { documentTitle, setDocumentMeta } from '../site/documentMeta.js'
import { HistoryTimeline } from '../site/HistoryTimeline.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { ExternalLink, SourceList } from '../site/SourceList.jsx'
import { EVENTS } from './events.js'
import { EVENTS_PLACE } from './eventPlaces.js'
import './events.css'

const description = 'British Columbia’s commemorations and the artwork made for them.'

const EventDate = ({ event }) => (
  <p className="events__date"><time dateTime={event.dateTime}>{event.date}</time> <span aria-hidden="true">·</span> {event.location}</p>
)

const EventIndex = () => (
  <main className="events" aria-label="Events">
    <ul className="events__list">
      {EVENTS.map((event) => (
        <li key={event.id}>
          <SiteLink to={event.place} className="events__card">
            <span className="events__art events__art--card"><img src={event.artwork.svg} alt="" width={event.artwork.width} height={event.artwork.height} /></span>
            <div className="events__card-copy">
              <EventDate event={event} />
              <h2>{event.title} <span aria-hidden="true">→</span></h2>
              <p>{event.summary}</p>
            </div>
          </SiteLink>
        </li>
      ))}
    </ul>
  </main>
)

const EventDetail = ({ event }) => (
  <main className="events" aria-labelledby="event-title">
    <Breadcrumbs label="Events" steps={[{ label: 'Events', to: EVENTS_PLACE }, { label: event.title }]} />
    <div className="events__hero">
      <header className="events__intro">
        <EventDate event={event} />
        <h2 id="event-title">{event.title}</h2>
        <p className="events__summary">{event.summary}</p>
        <nav className="events__downloads" aria-label="Event artwork downloads">
          <a className="button button--primary" href={event.artwork.svg} download={event.artwork.filename + '.svg'}>Download SVG</a>
          <a className="button" href={event.artwork.pdf} download={event.artwork.filename + '.pdf'}>Download PDF</a>
        </nav>
      </header>
      <figure className="events__figure">
        <div className="events__art"><img src={event.artwork.svg} alt={event.artwork.alt} width={event.artwork.width} height={event.artwork.height} /></div>
        <figcaption>
          {event.artwork.caption}{' '}
          {event.artwork.published && <ExternalLink href={event.artwork.published.url}>{event.artwork.published.title}</ExternalLink>}
          {event.artwork.gallery && <SiteLink to={event.artwork.gallery}>See all versions in Logos →</SiteLink>}
        </figcaption>
      </figure>
    </div>
    <div className="events__body">
      <section className="panel events__context" aria-labelledby="event-context">
        <h3 id="event-context">How the centenary was marked</h3>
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
  </main>
)

export const EventsView = () => {
  const id = new URLSearchParams(globalThis.location?.search).get('event')
  const event = EVENTS.find((entry) => entry.id === id)
  useEffect(() => {
    setDocumentMeta({ title: documentTitle(event?.title, 'Events'), description: event?.summary ?? description })
  }, [event])
  return event ? <EventDetail event={event} /> : <EventIndex />
}
