// A related body's own history, read from its `history` record (forestProfessionals.js is the first):
// its names, the Acts it stands on and who administers them, a themed timeline, the publications it
// issued with the credits printed in them, its people, members and ballots. Every row keeps its source and, for a publication, the page; every link opens the
// government node, related body or Act page it connects to.

import { datesInText } from '../site/dates.js'
import { useMemo, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { formatEventDate } from './events.js'

const DECADE_PART = (year) => {
  const step = year % 10
  return step < 3 ? 'early' : step < 7 ? 'mid' : 'late'
}

/** How a timeline item is dated: a day, a month, a year, or the summary's own "early 1970s". */
export const historyDateLabel = ({ date, precision }) => {
  if (!date) return ''
  if (precision === 'decade') {
    const year = Number(String(date).slice(0, 4))
    return `${DECADE_PART(year)} ${Math.floor(year / 10) * 10}s`
  }
  return formatEventDate({ start: String(date) })
}

/** A source on the web, or a file served with the site (a photograph supplied to the project). */
const fileUrl = (file) => `${import.meta.env?.BASE_URL ?? '/'}${file}`
const Source = ({ source }) => {
  const url = source?.url ?? (source?.file ? fileUrl(source.file) : null)
  return url ? <a href={url} target="_blank" rel="noreferrer">{source.title}</a> : null
}

const Links = ({ links }) => {
  const shown = (links ?? []).filter((link) => link.to)
  if (!shown.length) return null
  return (
    <span className="gov-history__links">
      {shown.map((link) => <SiteLink key={link.label} to={link.to}>{link.label}</SiteLink>)}
    </span>
  )
}

const day = (value) => (value ? formatEventDate({ start: String(value) }) : null)

const NamesCard = ({ names }) => (
  <section className="gov-card" aria-labelledby="history-names">
    <h2 className="gov-card__heading" id="history-names">Names <span className="gov-muted">{names.length}</span></h2>
    <ul className="gov-events">
      {names.map((entry) => (
        <li key={entry.name} className="gov-events__item">
          <span className="gov-events__date">{entry.business ? `In use by ${day(entry.seen)}` : `${day(entry.from)} – ${entry.to ? day(entry.to) : 'today'}`}</span>
          <span className="gov-events__body">
            <span className="gov-events__title">{entry.name}{entry.short && <span className="gov-muted"> · {entry.short}</span>}{entry.business && <span className="gov-muted"> · business name</span>}</span>
            <span className="gov-events__note">{datesInText(entry.basis)}</span>
            <span className="gov-events__sources"><Source source={entry.source} /></span>
          </span>
        </li>
      ))}
    </ul>
  </section>
)

const LegislationChain = ({ legislation, administration, note }) => (
  <section className="gov-card" aria-labelledby="history-legislation">
    <h2 className="gov-card__heading" id="history-legislation">Its Acts <span className="gov-muted">{legislation.length}</span></h2>
    <p className="gov-muted">{note ?? 'Each Act that constituted, continued, renamed or revised it, read from the Act on BC Laws.'} An Act’s own page lists the ministers charged with administering it.</p>
    <ol className="gov-events gov-history__acts gov-history__list">
      {legislation.map((entry) => (
        <li key={entry.id} className="gov-events__item" data-revision={entry.revision ? '' : undefined}>
          <span className="gov-events__date">{entry.assented ? `Assented ${day(entry.assented)}` : entry.citation.replace(/^.*?(\d{4}).*$/, '$1')}</span>
          <span className="gov-events__body">
            <span className="gov-events__title">
              {entry.instrument ? <SiteLink to={{ view: 'government', instrument: entry.instrument }}>{entry.title}</SiteLink> : entry.title}
              <span className="gov-muted"> · {datesInText(entry.citation)} · {entry.role}</span>
            </span>
            {(entry.inForce || entry.inForceNote || entry.repealed) && (
              <span className="gov-events__note gov-muted">
                {entry.inForce && entry.inForce !== entry.assented ? `In force ${day(entry.inForce)}. ` : ''}
                {entry.inForceNote ? `${entry.inForceNote} ` : ''}
                {entry.repealed ? `Repealed ${day(entry.repealed)}.` : ''}
              </span>
            )}
            <span className="gov-events__note">{datesInText(entry.effect)}</span>
            <span className="gov-events__sources">
              <Source source={entry.source} />
              {entry.commencementSource && <> · <Source source={entry.commencementSource} /></>}
              {entry.legislature && <> · <SiteLink to={{ view: 'government', node: 'legislative-assembly', year: entry.legislature }}>Legislative Assembly, {entry.legislature}</SiteLink></>}
              {entry.summaryPage && <span className="gov-muted"> · summary p. {entry.summaryPage}</span>}
            </span>
          </span>
        </li>
      ))}
    </ol>
    {administration?.length > 0 && <>
      <h3 className="gov-card__subheading">Charged with administering it</h3>
      <ul className="gov-events">
        {administration.map((row, index) => (
          <li key={index} className="gov-events__item">
            <span className="gov-events__date">{row.from ? day(row.from) : row.fromNote} – {row.to ? day(row.to) : row.toNote ?? 'today'}</span>
            <span className="gov-events__body">
              <span className="gov-events__title">{row.act} · <SiteLink to={row.place.to}>{row.place.label}</SiteLink></span>
              {row.note && <span className="gov-events__note">{datesInText(row.note)}</span>}
              <span className="gov-events__sources"><Source source={row.source} /></span>
            </span>
          </li>
        ))}
      </ul>
    </>}
  </section>
)

const ALL = 'all'

const Timeline = ({ timeline, themes, summary, note }) => {
  const [theme, setTheme] = useState(ALL)
  const counts = useMemo(() => timeline.reduce((total, entry) => ({ ...total, [entry.theme]: (total[entry.theme] ?? 0) + 1 }), {}), [timeline])
  const options = [{ value: ALL, label: 'All' }, ...Object.entries(themes).filter(([key]) => counts[key]).map(([value, label]) => ({ value, label, title: `${counts[value]} items` }))]
  const shown = theme === ALL ? timeline : timeline.filter((entry) => entry.theme === theme)
  return (
    <section className="gov-card" aria-labelledby="history-timeline">
      <h2 className="gov-card__heading" id="history-timeline">History <span className="gov-muted">{shown.length}</span></h2>
      <p className="gov-muted">
        {note ?? <>Read from <Source source={summary} />, each with its page.</>} Where an Act or another record dates it differently, both are given.
      </p>
      <Segmented ariaLabel="Theme" options={options} value={theme} onChange={setTheme} compact />
      <ul className="gov-events gov-history__timeline">
        {shown.map((entry) => (
          <li key={entry.id} className="gov-events__item">
            <span className="gov-events__date">{entry.dateLabel ?? historyDateLabel(entry)}</span>
            <span className="gov-events__body">
              <span className="gov-events__type">{themes[entry.theme]}</span>
              <span className="gov-events__title">{entry.title}</span>
              <span className="gov-events__note">{datesInText(entry.text)}</span>
              {entry.check && <span className="gov-history__check">{datesInText(entry.check)}</span>}
              <span className="gov-events__sources">
                <Source source={entry.source} />
                <Links links={entry.links} />
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

const Founders = ({ founders }) => (
  <section className="gov-card" aria-labelledby="history-founders">
    <h2 className="gov-card__heading" id="history-founders">{founders.title} <span className="gov-muted">{founders.rows.length}</span></h2>
    <ul className="gov-events">
      {founders.rows.map((member) => (
        <li key={member.name} className="gov-events__item">
          <span className="gov-events__date">{member.place}</span>
          <span className="gov-events__body">
            <span className="gov-events__title">{member.name}</span>
            <span className="gov-events__note gov-muted">{member.post}</span>
            {member.note && <span className="gov-events__note">{datesInText(member.note)}</span>}
            {member.actReads && <span className="gov-history__check">{member.actReads}</span>}
          </span>
        </li>
      ))}
    </ul>
    <p className="gov-muted"><Source source={founders.rows[0]?.source} />, s. 3(1); posts from the summary, p. {founders.rows[0]?.page}.</p>
  </section>
)

const span = (row) => row.from || row.to ? `${row.from ? day(row.from) : '…'} – ${row.to ? day(row.to) : ''}` : row.seen ? `Seen ${day(row.seen)}` : ''

const OfficeHolders = ({ rows, appointments, title = 'Registrars and staff' }) => (
  <section className="gov-card" aria-labelledby="history-people">
    <h2 className="gov-card__heading" id="history-people">{title} <span className="gov-muted">{rows.length}</span></h2>
    <ul className="gov-events">
      {rows.map((row) => (
        <li key={row.office + row.name} className="gov-events__item">
          <span className="gov-events__date">{span(row)}</span>
          <span className="gov-events__body">
            <span className="gov-events__title">{row.name} <span className="gov-muted">· {row.office}</span></span>
            {(row.period || row.note) && <span className="gov-events__note">{[row.period, row.note].filter(Boolean).join('. ')}</span>}
            <span className="gov-events__sources"><Source source={row.source} /></span>
          </span>
        </li>
      ))}
    </ul>
    {appointments?.length > 0 && <>
      <h3 className="gov-card__subheading">Lay members appointed by the Province</h3>
      <ul className="gov-events">
        {appointments.map((row) => (
          <li key={row.year} className="gov-events__item">
            <span className="gov-events__date">{day(row.year)}</span>
            <span className="gov-events__body">
              <span className="gov-events__title">{row.names.join(', ')}</span>
              <span className="gov-events__note">{datesInText(row.note)} Under {row.authority}.</span>
              <span className="gov-events__sources"><Source source={row.source} />{row.place && <> · <SiteLink to={row.place.to}>{row.place.label}</SiteLink></>}</span>
            </span>
          </li>
        ))}
      </ul>
    </>}
  </section>
)

const Members = ({ membership, ballots }) => {
  const most = Math.max(...membership.map((row) => row.members))
  return (
    <section className="gov-card" aria-labelledby="history-members">
      <h2 className="gov-card__heading" id="history-members">Members and ballots</h2>
      <h3 className="gov-card__subheading">Members</h3>
      <ul className="gov-history__members">
        {membership.map((row) => (
          <li key={row.year}>
            <span className="gov-events__date">{row.year}</span>
            <span className="gov-history__bar" style={{ '--share': `${(row.members / most) * 100}%` }} aria-hidden="true" />
            <strong>{row.members.toLocaleString('en-CA')}</strong>
            <a href={row.source.url} target="_blank" rel="noreferrer" className="gov-muted">p. {row.page}</a>
          </li>
        ))}
      </ul>
      <h3 className="gov-card__subheading">Ballots and decisions</h3>
      <ul className="gov-events">
        {ballots.map((row) => (
          <li key={row.date + row.question} className="gov-events__item">
            <span className="gov-events__date">{/^\d{4}(-\d{2})?$/.test(row.date) ? day(row.date) : row.date}</span>
            <span className="gov-events__body">
              <span className="gov-events__title">{row.question}</span>
              <span className="gov-events__note gov-muted">{row.result}{row.share ? `, ${row.share} per cent` : ''} · <a href={row.source.url} target="_blank" rel="noreferrer">p. {row.page}</a></span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

/**
 * A printed source the body published, with a photograph of the page read and each credit on it. A
 * credit names a body or person as printed, says what the record adds, and links where it stands.
 */
const Publications = ({ publications }) => (
  <section className="gov-card" aria-labelledby="history-publications">
    <h2 className="gov-card__heading" id="history-publications">Publications <span className="gov-muted">{publications.length}</span></h2>
    {publications.map((book) => (
      <article key={book.id} className="gov-history__publication">
        <h3 className="gov-card__subheading">
          <cite>{book.title}</cite>{book.subtitle && <span className="gov-muted"> · {book.subtitle}</span>}
        </h3>
        <p className="gov-events__note gov-muted">{[book.date, book.publisher, book.printer && `printed by ${book.printer}`].filter(Boolean).join(' · ')}</p>
        <p className="gov-events__note">{datesInText(book.description)}</p>
        <div className="gov-history__page">
          {book.page?.file && (
            <a href={fileUrl(book.page.file)} target="_blank" rel="noreferrer" className="gov-history__page-image">
              <img src={fileUrl(book.page.file)} alt={book.page.alt} loading="lazy" width="240" height="239" />
            </a>
          )}
          <div>
            <h4 className="gov-history__page-heading">Acknowledgments, as printed</h4>
            <ol className="gov-events gov-history__credits">
              {book.credits.map((credit) => (
                <li key={credit.text} className="gov-events__item">
                  <span className="gov-events__body">
                    <span className="gov-events__title"><q>{datesInText(credit.text)}</q></span>
                    {credit.who && <span className="gov-events__type">{credit.who}</span>}
                    {credit.note && <span className="gov-events__note">{datesInText(credit.note)}</span>}
                    {credit.check && <span className="gov-history__check">{datesInText(credit.check)}</span>}
                    <span className="gov-events__sources">
                      <Source source={credit.source} />
                      <Links links={credit.links} />
                    </span>
                  </span>
                </li>
              ))}
            </ol>
            {book.signedBy && <p className="gov-events__note gov-muted">Signed {book.signedBy.name}, {book.signedBy.office}.</p>}
          </div>
        </div>
        {book.archive && <p className="gov-events__note">{book.archive}</p>}
        <p className="gov-events__sources">
          {[book.page, ...(book.sources ?? [])].filter(Boolean).map((source, index) => <span key={source.title}>{index > 0 && ' · '}<Source source={source} /></span>)}
        </p>
      </article>
    ))}
  </section>
)

/** Every history card a related body's record carries, in reading order. */
export const BodyHistory = ({ body }) => {
  const history = body?.history
  if (!history) return null
  return (
    <>
      {history.names?.length > 0 && <NamesCard names={history.names} />}
      {history.legislation?.length > 0 && <LegislationChain legislation={history.legislation} administration={history.administration} note={history.legislationNote} />}
      {history.timeline?.length > 0 && <Timeline timeline={history.timeline} themes={history.themes} summary={history.summary} note={history.timelineNote} />}
      {history.publications?.length > 0 && <Publications publications={history.publications} />}
      {history.founders && <Founders founders={history.founders} />}
      {history.officeHolders?.length > 0 && <OfficeHolders rows={history.officeHolders} appointments={history.appointments} title={history.officeHoldersTitle} />}
      {history.membership?.length > 0 && <Members membership={history.membership} ballots={history.ballots ?? []} />}
    </>
  )
}
