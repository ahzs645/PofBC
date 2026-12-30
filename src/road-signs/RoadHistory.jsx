import { HistoryTimeline } from '../site/HistoryTimeline.jsx'
import { datesInText, formatDate } from '../site/dates.js'
import { SiteLink } from '../site/navigation.jsx'
import { ShowAll, useOpenGroups } from '../site/ui/Directory.jsx'
import { previewCount } from '../site/ui/groupPreview.js'
import { historyFor, openIn } from './catalogue.js'
import { numbering } from './history/catalogue.js'
import { TIMELINE } from './place.js'
import { Thumbnail } from './Thumbnail.jsx'

const Sources = ({ sources }) => sources.map(({ url, title }, i) => (
  <span key={url}>{i > 0 && ' · '}<a href={url} target="_blank" rel="noreferrer">{title}</a></span>
))

function Examples({ groups, id, title, items, noun, children }) {
  if (!items.length) return null
  const shown = groups.isOpen(id) ? items.length : previewCount(items.length)
  return (
    <section aria-label={title + ' · ' + noun}>
      {children(items.slice(0, shown))}
      <ShowAll groups={groups} id={id} name={title} noun={noun} shown={shown} total={items.length} />
    </section>
  )
}

const Changes = ({ rows }) => (
  <div className="road-history__changes" role="region" aria-label="Sign number alterations" tabIndex={0}>
    <table>
      <caption>Sign number alterations · Appendix 1</caption>
      <thead><tr><th scope="col">{formatDate('2008')} or status</th><th scope="col">{formatDate('2010')}</th><th scope="col">Description</th><th scope="col">Source</th></tr></thead>
      <tbody>
        {rows.map(({ previous, revised, description, page, comparison, section }, i) => (
          <tr key={i}>
            <th scope="row">{previous}</th>
            <td>{comparison ? <SiteLink to={{ view: 'road-signs', sign: comparison }} title={'Compare ' + comparison}>{revised}</SiteLink> : revised}</td>
            <td><span>{section} · </span>{description}</td>
            <td><a href={numbering + '#page=' + page} target="_blank" rel="noreferrer">p. {page}</a></td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export const RoadHistory = ({ events, card, groups }) => (
  <div className="road-history">
    <HistoryTimeline level={3} events={events.map(({ date, dateNote, title, body, records, changes, related, sources }) => ({
      key: date, date: formatDate(date), dateTime: date, dateNote, title,
      body: <>
        <p>{datesInText(body)}</p>
        <Examples groups={groups} id={date} title={title} items={records} noun="drawings">
          {items => <div className="plates__grid road-history__grid">{items.map(card)}</div>}
        </Examples>
        <Examples groups={groups} id={date + '-numbers'} title={title} items={changes} noun="number references">
          {rows => <Changes rows={rows} />}
        </Examples>
        <Examples groups={groups} id={date + '-related'} title={title} items={related} noun="current signs">
          {items => <ul className="road-history__links">{items.map(item => (
            <li key={item.id}><SiteLink to={{ view: 'road-signs', sign: item.id }}>{item.number} · {item.name}</SiteLink></li>
          ))}</ul>}
        </Examples>
      </>,
      sources: <Sources sources={sources} />
    }))} />
  </div>
)

// Links are comparisons by subject. Different editions can use the same
// number for unrelated signs.
export function RelatedSigns({ record }) {
  const groups = useOpenGroups()
  const events = historyFor('', record)
  const current = record.related && openIn({ sign: record.related })
  if (!events.length && !current) return null
  return (
    <section className="road-signs road-history__related" aria-label="Sign history">
      <header className="plates__family-head">
        <h3>Sign history</h3>
        <SiteLink to={{ view: 'road-signs', section: TIMELINE }}>Full timeline</SiteLink>
      </header>
      {current && <p>Compare the current <SiteLink to={{ view: 'road-signs', sign: current.id }}>{current.number} · {current.name}</SiteLink></p>}
      <RoadHistory events={events} groups={groups} card={item => (
        <SiteLink className="plates__card" key={item.key} aria-current={item === record ? 'page' : undefined}
          to={{ view: 'road-signs', section: TIMELINE, sign: item.id }}>
          <Thumbnail record={item} example={item.example} />
          <span className="plates__card-text"><span className="plates__title">{item.name}</span><span className="plates__meta">{item.number}</span></span>
        </SiteLink>
      )} />
    </section>
  )
}
