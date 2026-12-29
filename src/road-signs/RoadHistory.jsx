import { HistoryTimeline } from '../site/HistoryTimeline.jsx'
import { formatDate } from '../site/dates.js'
import { SiteLink } from '../site/navigation.jsx'
import { fold, openIn } from './catalogue.js'
import { atEvent, signEvents } from './history/catalogue.js'
import { TIMELINE } from './place.js'

export const historyFor = (query = '', record) => {
  const words = fold(query).split(/\s+/).filter(Boolean)
  const subject = record?.year ? record.related : record?.id
  return signEvents.flatMap(event => {
    const works = atEvent(event)
    const related = event.related.map(sign => openIn({ sign })).filter(Boolean)
    const same = item => !record || item === record || (subject && item.related === subject)
    const relevant = works.filter(same)
    const repeal = record?.eventDate === '2010-02-04' && event.date === '2010-04-01'
    if (record && !relevant.length && !event.related.includes(subject) && !repeal) return []
    const text = fold([event.date, event.title, event.body, ...event.related, ...relevant.map(s => s.text)].join(' '))
    if (!words.every(word => text.includes(word))) return []
    const records = words.length && relevant.some(r => words.every(word => r.text.includes(word)))
      ? relevant.filter(r => words.every(word => r.text.includes(word))) : relevant
    return [{ ...event, records, related }]
  })
}

const Sources = ({ sources }) => sources.map(({ url, title }, i) => (
  <span key={url}>{i > 0 && ' · '}<a href={url} target="_blank" rel="noreferrer">{title}</a></span>
))

export const RoadHistory = ({ events, card }) => (
  <div className="road-history">
    <HistoryTimeline level={3} events={events.map(event => ({
      key: event.date, date: formatDate(event.date), dateTime: event.date, dateNote: event.dateNote,
      title: event.title,
      body: <>
        <p>{event.body}</p>
        {event.records.length > 0 && <div className="plates__grid road-history__grid">{event.records.map(card)}</div>}
        {event.related.length > 0 && (
          <p className="road-history__links">Compare {event.related.map((item, i) => (
            <span key={item.id}>{i > 0 && ' · '}<SiteLink to={{ view: 'road-signs', sign: item.id }}>{item.number}</SiteLink></span>
          ))}</p>
        )}
      </>,
      sources: <Sources sources={event.sources} />
    }))} />
  </div>
)

// An older number can resemble a current number without meaning the same thing.
// These links are explicit subject comparisons, never a mechanical prefix change.
export function RelatedSigns({ record }) {
  const events = historyFor('',record)
  const current = record.related && openIn({ sign: record.related })
  if (!events.length && !current) return null
  return (
    <section className="road-signs road-history__related" aria-label="Sign history">
      <header className="plates__family-head">
        <h3>Sign history</h3>
        <SiteLink to={{ view: 'road-signs', section: TIMELINE }}>Full timeline</SiteLink>
      </header>
      {current && <p>Compare the current <SiteLink to={{ view: 'road-signs', sign: current.id }}>{current.number} · {current.name}</SiteLink></p>}
      <RoadHistory events={events} card={item => (
        <SiteLink className="plates__card" key={item.key} aria-current={item === record ? 'page' : undefined}
          to={{ view: 'road-signs', section: TIMELINE, sign: item.id }}>
          <span className="plates__thumb" aria-hidden="true"><span className="plates__art" dangerouslySetInnerHTML={{ __html: item.draw() }} /></span>
          <span className="plates__card-text"><span className="plates__title">{item.name}</span><span className="plates__meta">{item.number}</span></span>
        </SiteLink>
      )} />
    </section>
  )
}
