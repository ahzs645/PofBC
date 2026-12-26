import { lawsForBody } from '../laws/links.js'
import { OrganizationLaws } from './OrganizationLaws.jsx'
// The panel beside the diagram: what the chosen body is, who leads it, where it came from and what
// it went into, generation by generation (bodyFamily.js) — and,
// for a ministry, its mark as it would have been set in the year on screen.

import { datesInText, formatDate } from '../site/dates.js'
import { OrganizationLinks } from './OrganizationLinks.jsx'
import { Suspense, lazy, useEffect, useMemo, useState } from 'react'
import { bodyFamily, elsewhereLine, relationLabel } from './bodyFamily.js'
import { CABINET_SOURCE, HANDOVER, mandateUrl } from './cabinet2026.js'
import { CURRENT_AS_OF } from './currentData.js'
import { ELECTION_RESULTS_2026 } from './atlasData.js'
import { ElectionResultsCard } from './ElectionResultsCard.jsx'
import { changesIn, episodeById, predecessorsOf, successorsOf } from './episodes.js'
import { currentMarkFor, identityFor, renderEraMark } from './eraMark.js'
import { KINDS, RELATIONS } from './GovernmentGraph.jsx'
import { CROWN_CATEGORIES, CROWN_CATEGORY_SOURCES } from './crownCategories.js'
import { Card, CardSection, KindIcon } from './PanelCards.jsx'
import { SupportProvided, RuralHealthConnections } from './FundingHistory.jsx'
import { TOURISM_RELATED_BODIES } from '../gallery/tourismPartners.js'
import { PayTotals } from './PayTotals.jsx'
import { LogoCard } from './LogoCard.jsx'
import { SurveyMarkersCard } from '../survey-markers/SurveyMarkersCard.jsx'
import { StoryText } from './StoryText.jsx'
import { hospitalTransfersFor, lifespanOf, ministryAt, officeHoldersTo, pathToPeople, periodsOf, PRESENT_YEAR } from './snapshot.js'
import { ElectionStages, EventsCard, EvidenceCard, ParliamentCard, RelationsCard, StaffingCard } from './AtlasCards.jsx'
import { BodyLinksCard } from './BodyLinksCard.jsx'
import { LegislationCard } from './LegislationCards.jsx'
import { ActsAdministeredCard } from './AmrCards.jsx'
import { electionStages, eventsInYear, formatEventDate, typeOf } from './events.js'
import { PENDING_ELECTION, PREMIERS } from './timelineData.js'
import { partyColour } from './theme.js'
import { eventsFor } from '../events/eventLinks.js'
import { initiativesForBody } from '../initiatives/initiatives.js'
import { commissionById } from '../gallery/commissionHistory.js'
import { CARDS } from '../cards/catalogue.js'
import { SiteLink } from '../site/navigation.jsx'
import { reciprocalConnectionsTo, relatedBodyPlace } from './relatedBodies.js'
import { partyPlaceFor } from '../parties/partyLinks.js'
import { areaById, healthMapLink } from '../health/healthStoryData.js'
import { courtPlaceForGovernmentBody } from '../courts/courtBodyLinks.js'

// The pay card brings every employer's totals with it (salaryIndex.js, about twelve megabytes of
// script), which the diagram itself never reads. It is fetched once the diagram is up and the
// browser is idle, so the first paint does not wait for it and it is usually there by the time a
// body is opened.
const loadSalaries = () => import('./Salaries.jsx')
const Salaries = lazy(() => loadSalaries().then((module) => ({ default: module.Salaries })))
// The Money card: its index is small, and a body's records are fetched when its panel opens.
const Money = lazy(() => import('./Money.jsx').then((module) => ({ default: module.Money })))
const whenIdle = (work) => {
  if (globalThis.requestIdleCallback) {
    const id = globalThis.requestIdleCallback(work, { timeout: 4000 })
    return () => globalThis.cancelIdleCallback?.(id)
  }
  const id = setTimeout(work, 1500)
  return () => clearTimeout(id)
}
/** Starts fetching the pay card's data without holding anything up. */
export const usePreloadSalaries = () => {
  useEffect(() => whenIdle(() => { loadSalaries().catch(() => {}) }), [])
}

const BRANCH_LABELS = { legislative: 'Legislative', executive: 'Executive', judicial: 'Judicial' }

const HospitalTransfers = ({ id }) => {
  const rows = hospitalTransfersFor(id)
  if (!rows.length) return null
  return (
    <section className="gov-card">
      <h2 className="gov-card__heading">Asset transfers</h2>
      {rows.some((row) => row.deadline) && (
        <p className="gov-muted">A deadline shows when a transfer was due. Its completion date is unconfirmed.</p>
      )}
      <ul className="gov-evidence__list gov-links">
        {rows.map(({ direction, other, subject, scope, conditions, deadline, date }) => (
          <li key={`${direction}-${other.name}-${date}`}>
            <span><strong>{deadline ? 'Due by ' : ''}{formatDate(deadline ?? date)}</strong> · {subject}</span>
            <span>
              {direction}{' '}
              {other.place
                ? <SiteLink to={other.place}>{other.name} · {formatDate(other.place.year)} diagram</SiteLink>
                : other.name}
            </span>
            {scope && <span className="gov-muted">{datesInText(scope)}</span>}
            {conditions && <span className="gov-muted">{datesInText(conditions)}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}

const years = (episode) => (episode.to ? `${episode.from}–${episode.to}` : `${episode.from}–`)

/** A party's name, linked to its page in the Parties view where it has one. */
const PartyName = ({ party }) => {
  const place = partyPlaceFor(party)
  return place ? <SiteLink to={place} title={`${party}: logos and history`}>{party}</SiteLink> : party
}

const PersonCard = ({ role, person, since, note, party, acting, mandate }) => {
  const rest = [acting && 'Acting', since && `Since ${formatDate(since)}`, note].filter(Boolean)
  return (
  <div className="gov-person">
    <span className="gov-person__initials" style={party ? { borderColor: partyColour(party) } : undefined} aria-hidden="true">
      {person ? person.split(/\s+/).filter((word) => /^[A-Z]/.test(word)).slice(0, 2).map((word) => word[0]).join('') : '—'}
    </span>
    <span>
      <span className="gov-person__name">{person ?? 'Not recorded'}</span>
      <span className="gov-person__role">{role}</span>
      {mandate && <a className="gov-person__since" href={mandateUrl(mandate)} target="_blank" rel="noreferrer">Mandate letter (PDF)</a>}
      {(since || party || note) && (
        <span className="gov-person__since">
          {party && <PartyName party={party} />}
          {party && rest.length > 0 && ' · '}
          {rest.join(' · ')}
        </span>
      )}
    </span>
  </div>
  )
}

/** The ministry's lockup in the identity of the year on screen, and a way into the generator. */
const MarkCard = ({ node, year, theme, onOpenInGenerator }) => {
  const identity = identityFor(year)
  const svg = useMemo(() => (identity ? renderEraMark({ era: identity.era, name: node.name, theme }) : null), [identity, node.name, theme])
  if (!identity) {
    return (
      <section className="gov-card gov-card--mark">
        <h2 className="gov-card__heading">Mark</h2>
        <p className="gov-muted">
          The earliest identity this generator draws is dated to about 1976, so there is no lockup
          to show for {year}.
        </p>
      </section>
    )
  }
  const published = identity.era === 'current' && currentMarkFor(node.name)
  return (
    <section className="gov-card gov-card--mark">
      <h2 className="gov-card__heading">
        Mark in {year}: <span className="gov-chip">{identity.label}</span>
        {/* Only a published current mark is a documented logo; every other rendering here is this
            generator setting the name in that identity's rules. */}
        <span className="gov-chip" data-type={published ? 'event' : 'scheduled'}>{published ? 'Published mark' : 'Generated interpretation'}</span>
      </h2>
      <div className="gov-mark" data-era={identity.era} dangerouslySetInnerHTML={{ __html: svg }} />
      <p className="gov-muted">
        {identity.era === 'current'
          ? (published
              ? 'The Province’s published mark, with its wording set in the marks’ own alphabet.'
              : 'Typeset in the current identity’s alphabet.')
          : `As a ${identity.label.toLowerCase()} lockup would have set it. ${identity.note}`}
        {identity.confidence === 'low' && ' When this identity was in use is only loosely known.'}
      </p>
      <button type="button" className="gov-button gov-button--primary" onClick={() => onOpenInGenerator({ era: identity.era, name: node.name })}>
        Open in the generator
      </button>
    </section>
  )
}

/**
 * When a body stood, saying only what the sources do: "Since 1973" only for one that continues, an
 * untraced end as untraced, a start known only by a sighting as such, and operations that passed
 * elsewhere before its legal end apart from that end.
 */
const LifeLine = ({ node, year }) => {
  const life = lifespanOf(node)
  const start = life.fromKind === 'firstSeen' ? `Known by ${formatDate(life.from)}; start unknown` : null
  const text = life.toKind === 'ended'
    ? (start ? `${start} · ended ${formatDate(life.to)}` : span(life.from, life.to))
    : life.toKind === 'open'
      ? (start ?? `Since ${formatDate(life.from)}`)
      : `${start ?? `From ${formatDate(life.from)}`} · last shown standing ${life.lastSeen ? formatDate(life.lastSeen) : 'at its start'}; ${life.toKind === 'occurred_date_unknown' ? 'it ended later, on a day not found' : 'its later legal status is untraced'}`
  return (
    <>
      <p className="gov-muted">{text}</p>
      {life.operationalEnd && <p className="gov-muted">Operations passed elsewhere {formatDate(life.operationalEnd)}; that was not its legal end.</p>}
      {node.uncertain && life.toKind !== 'open' && life.toKind !== 'ended' && <p className="gov-muted">Not shown by any source to be standing in {year}: drawn on the layer for bodies not confirmed that year.</p>}
      {node.observedDuringYear && <p className="gov-muted">Shown standing during {year}, not at its end.</p>}
    </>
  )
}

/** A span of dates as precise as each end is known: "1986–1988", "May 1945 – 1962", "1973–". */
const span = (from, to) => {
  const a = from ? formatDate(from) : '?'
  const b = to ? formatDate(to) : ''
  return /\s/.test(a + b) ? `${a} – ${b}`.trim() : `${a}–${b}`
}

/**
 * One person's unbroken tenure as one row. The records split a holding wherever a new premier
 * reappointed the cabinet, which is how the Executive Council records it but not how anyone
 * remembers it.
 */
const joinTenures = (holders) => holders.reduce((joined, holder) => {
  const last = joined.at(-1)
  // Newest first: `last` is the later term, `holder` the one before it.
  if (last && last.person === holder.person && last.title === holder.title && !last.acting && !holder.acting && holder.to && last.from && holder.to.slice(0, 10) === last.from.slice(0, 10)) {
    joined[joined.length - 1] = { ...last, from: holder.from, joinedFrom: [...(last.joinedFrom ?? [last.from]), holder.from] }
    return joined
  }
  joined.push(holder)
  return joined
}, [])

/** Everyone who held a post, newest first, with the one in office on the day shown picked out. */
const Holders = ({ label, holders: all, current, limit = 5 }) => {
  const [expanded, setExpanded] = useState(false)
  const holders = joinTenures(all)
  if (!holders.length) return null
  const shown = expanded ? holders : holders.slice(0, limit)
  return (
    <div className="gov-lineage">
      <h3 className="gov-card__subheading">{label} <span className="gov-muted">{holders.length}</span></h3>
      <ul className="gov-holders">
        {shown.map((holder, index) => (
          <li key={`${holder.person}-${holder.from}-${index}`} aria-current={current && holder.person === current.person && (holder.joinedFrom ?? [holder.from]).includes(current.since) ? 'true' : undefined}>
            <span>
              {holder.person}
              {holder.acting ? <span className="gov-muted"> (acting)</span> : null}
              {holder.title && label === 'Ministers' ? <span className="gov-holders__title">{holder.title}</span> : null}
            </span>
            <span className="gov-muted">{span(holder.from, holder.to)}</span>
          </li>
        ))}
      </ul>
      {holders.length > limit && (
        <button type="button" className="gov-show-more" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}>
          {expanded ? 'Show fewer' : `Show all ${holders.length}`}
        </button>
      )}
    </div>
  )
}

/** What each kind of sub-agency is called, in the order they are listed. */
const SUB_TYPES = { agency: 'Agency', division: 'Division', office: 'Office', program: 'Program', board: 'Board', committee: 'Committee', tribunal: 'Tribunal', subsidiary: 'Subsidiary' }
const SUB_ORDER = Object.keys(SUB_TYPES)

/**
 * A body's sub-agencies, the dots that open round it when it is chosen: named here, each with what
 * kind it is, and each a way to it — PHSA's agencies, a ministry's divisions, a Crown's subsidiaries.
 */
const SubAgencies = ({ parent, nodes, onSelect }) => {
  const subs = nodes.filter((node) => node.ring === 'sub' && node.parent === parent.id)
    .sort((a, b) => (SUB_ORDER.indexOf(a.subType) + 1 || 99) - (SUB_ORDER.indexOf(b.subType) + 1 || 99) || a.name.localeCompare(b.name))
  if (!subs.length) return null
  return (
    <CardSection title={subs.every((node) => node.subType === 'subsidiary') ? 'Subsidiaries' : 'Sub-agencies'} meta={subs.length}>
      {subs.map((node) => (
        <Card
          key={node.id}
          icon={<KindIcon kind="sub" branch={node.branch} lane={node.lane} />}
          title={node.name}
          lines={[[SUB_TYPES[node.subType], node.shortName && node.shortName !== node.name ? node.shortName : null, node.inferredParent ? 'placed by inference' : null].filter(Boolean).join(' · ')]}
          onClick={() => onSelect(node.id)}
        />
      ))}
    </CardSection>
  )
}

/** Bodies this one came from, or became: each a way to the years it stood. */
const BodyLineage = ({ label, bodies, onJump, end, linesOf }) => bodies.length > 0 && (
  <CardSection title={label} meta={bodies.length > 1 ? bodies.length : null}>
    {bodies.map((body) => {
      const known = body.established || body.firstSeen
      const years = body.established ? span(body.established, body.ended)
        : body.firstSeen ? `seen ${String(body.firstSeen).slice(0, 4)}${body.ended ? `–${String(body.ended).slice(0, 4)}` : ''}`
          // No source gives when it began, so there is no year to show it in.
          : `start unknown${body.ended ? `, to ${String(body.ended).slice(0, 4)}` : ''}`
      return (
        <Card
          key={body.id}
          icon={<KindIcon kind={body.kind ?? 'agency'} branch="executive" />}
          title={body.name}
          lines={[years, ...(linesOf?.(body) ?? [])]}
          onClick={known ? () => onJump(body, end) : undefined}
        />
      )
    })}
  </CardSection>
)

/**
 * A body's nearest family, one way, under the site's shared headings: Predecessors (the bodies it was
 * formed from) or Successors (what it went into). Each card says how it joins this body and when,
 * and, for a predecessor shared with another family, where else it went. The generations before
 * and after are in the chart below.
 */
const BodyFamily = ({ rows, direction, onJump }) => {
  const nearest = rows.filter((row) => row.depth === 1)
  const several = (how) => nearest.filter((row) => row.how === how).length > 1
  const linesOf = (row) => [
    // The card's first line is the body's own years, which end when it joined this one; only a move
    // of area has a date of its own.
    [relationLabel(direction, row.how, several(row.how)), row.how === 'area' && row.date ? formatDate(row.date) : null].filter(Boolean).join(' · '),
    direction === 'formedFrom' && row.count ? `Formed from ${row.count} earlier ${row.count === 1 ? 'body' : 'bodies'}` : null,
    direction === 'formedFrom' ? elsewhereLine(row) : null
  ]
  return (
    <BodyLineage
      label={direction === 'formedFrom' ? 'Predecessors' : 'Successors'}
      bodies={nearest}
      onJump={onJump}
      end={direction === 'formedFrom' ? 'end' : 'start'}
      linesOf={linesOf}
    />
  )
}

/**
 * A ministry's family, as rows through time: two generations of forerunners, the ministry itself,
 * and two generations of what it became. A merger or a split can fan out, so the walk stops at a
 * dozen rows, nearest first.
 */
const lineageRows = (episode) => {
  const rows = [{ episode, generation: 0 }]
  const seen = new Set([episode.id])
  const walk = (step, generation, next) => {
    for (const other of next) {
      if (!other || seen.has(other.id) || rows.length >= 12) continue
      seen.add(other.id)
      rows.push({ episode: other, generation })
    }
    return generation
  }
  let back = [episode]
  let forward = [episode]
  for (let depth = 1; depth <= 2; depth += 1) {
    back = back.flatMap((entry) => predecessorsOf(entry.id))
    walk('back', -depth, back)
    forward = forward.flatMap((entry) => successorsOf(entry.id))
    walk('forward', depth, forward)
  }
  return rows.sort((a, b) => a.episode.from - b.episode.from || a.generation - b.generation)
}

const shortMinistry = (name) => name.replace(/^Ministry (of|for) (the )?/, '').replace(/^Department of (the )?/, 'Dept. of ')

/**
 * The ministry's lineage as a small chart: each episode a bar across the years, its ministers as a
 * strip of party colours beneath its own bar, and a rule at the year on screen. Every row is a way
 * to that ministry in a year it stood.
 */
const MinistryTimeline = ({ node, year, onJump }) => {
  const rows = useMemo(() => lineageRows(node.episode), [node.episode])
  const start = Math.min(...rows.map(({ episode }) => episode.from))
  const end = Math.max(...rows.map(({ episode }) => (episode.to ?? PRESENT_YEAR) + 1))
  const span = Math.max(1, end - start)
  const at = (value) => `${((value - start) / span) * 100}%`
  const width = (from, to) => `${Math.max(0.8, ((to - from) / span) * 100)}%`
  const step = span > 60 ? 20 : span > 30 ? 10 : span > 12 ? 5 : 2
  const ticks = []
  for (let tick = Math.ceil(start / step) * step; tick < end; tick += step) ticks.push(tick)
  const decimal = (value) => {
    const [y, m] = String(value).split('-').map(Number)
    return y + ((m || 7) - 1) / 12
  }

  return (
    <section className="gov-card gov-timeline-card">
      <h2 className="gov-card__heading">Predecessors and successors through time <span className="gov-muted">{start}–{end - 1 >= PRESENT_YEAR ? 'today' : end - 1}</span></h2>
      <div className="gov-lineage-chart">
        <div className="gov-lineage-chart__axis" aria-hidden="true">
          {ticks.map((tick) => <span key={tick} style={{ left: at(tick) }}>{tick}</span>)}
        </div>
        {rows.map(({ episode, generation }) => {
          const self = generation === 0
          const to = episode.to ?? PRESENT_YEAR + 1
          return (
            <button
              key={episode.id}
              type="button"
              className="gov-lineage-chart__row"
              data-self={self || undefined}
              aria-current={self ? 'true' : undefined}
              disabled={self}
              onClick={() => onJump(episode, generation < 0 ? 'end' : 'start')}
              title={self ? undefined : `Go to ${episode.name}`}
            >
              <span className="gov-lineage-chart__label">
                {shortMinistry(episode.name)}
                <span className="gov-muted"> {years(episode)}</span>
              </span>
              <span className="gov-lineage-chart__track">
                <span className="gov-lineage-chart__bar" style={{ left: at(episode.from), width: width(episode.from, to) }} />
              </span>
              {self && node.ministers?.length > 0 && (
                <span className="gov-lineage-chart__ministers" aria-label="Ministers, by party">
                  {node.ministers.map((minister, index) => {
                    const from = Math.max(decimal(minister.from), episode.from)
                    const until = minister.to ? decimal(minister.to) : to
                    return (
                      <span
                        key={`${minister.person}-${index}`}
                        className="gov-lineage-chart__minister"
                        style={{ left: at(from), width: width(from, until), background: partyColour(minister.party) }}
                        title={`${minister.person}${minister.party ? ` (${minister.party})` : ''}, ${span2(minister.from, minister.to)}`}
                      />
                    )
                  })}
                </span>
              )}
            </button>
          )
        })}
        <span className="gov-lineage-chart__cursor" style={{ left: at(year + 0.5) }} aria-hidden="true" />
      </div>
    </section>
  )
}

/** Events that join a body to others or part it from them: what "combining or splitting" means here. */
const JOINS = new Set(['amalgamation', 'merger', 'merged', 'split', 'functions_transferred', 'administrative_transfer_and_rename', 'reorganization', 'transfer', 'absorbed', 'replaced', 'territory_transferred'])

const yearIn = (value) => Number(String(value).slice(0, 4))
const decimalOf = (value) => {
  const [y, m] = String(value).split('-').map(Number)
  return y + ((m || 1) - 1) / 12
}

/**
 * A body's life as one chart across the years it is known: what it was called, which ministry held
 * it, and where it was joined to others or parted from them. Built only from the dated rows a source
 * gives (see periodsOf): a stretch with no ministry is one no source names, and a name whose end is
 * not recorded fades out where the next row takes over.
 */
const BodyTimeline = ({ node, family, year, onJump, onJumpBody, onGo }) => {
  const [deep, setDeep] = useState(false)
  const chart = useMemo(() => {
    const names = periodsOf(node.names ?? [])
    const seen = (node.names ?? []).filter((row) => row.coverage === 'observation_only' && row.observedOn && !names.some((period) => period.name === row.name))
    const sightings = [...new Set(seen.map((row) => row.name))].map((name) => ({ name, years: seen.filter((row) => row.name === name).map((row) => yearIn(row.observedOn)) }))
    // A ministry holds the body only while that ministry stands (as the diagram draws it).
    const ministries = periodsOf(node.parents ?? []).map((row) => {
      const episode = episodeById(ministryAt(row.name, yearIn(row.from)))
      const clipped = Boolean(episode?.to && (!row.until || episode.to < yearIn(row.until)))
      return { ...row, episode, until: clipped ? String(episode.to) : row.until, endUnknown: row.endUnknown && !clipped }
    })
    const joins = (node.events ?? []).filter((event) => JOINS.has(event.type) && event.date?.start)
    const relatives = family.formedFrom.length || family.wentTo.length
      ? [...family.formedFrom, ...family.wentTo].map((row) => row.established ?? row.firstSeen).concat(node.established ?? null)
      : []
    const starts = [...names.map((row) => row.from), ...ministries.map((row) => row.from), ...joins.map((event) => event.date.start), ...seen.map((row) => row.observedOn), ...relatives].filter(Boolean)
    const start = Math.min(...starts.map(yearIn))
    return { names, sightings, ministries, joins, start }
  }, [node, family])
  const { names, sightings, ministries, joins, start } = chart
  // A large family (Interior Health's reaches 39 bodies back) shows its nearest generation, and the
  // ones before on request.
  const folded = family.formedFrom.length > 14 && !deep
  const formedFrom = folded ? family.formedFrom.filter((row) => row.depth === 1) : family.formedFrom
  if (names.length + ministries.length < 2 && !joins.length && !family.formedFrom.length && !family.wentTo.length) return null
  const end = PRESENT_YEAR + 1
  const span = Math.max(1, end - start)
  const at = (value) => `${((value - start) / span) * 100}%`
  const width = (from, to) => `${Math.max(0.8, ((to - from) / span) * 100)}%`
  const step = span > 60 ? 20 : span > 30 ? 10 : span > 12 ? 5 : 2
  const ticks = []
  for (let tick = Math.ceil(start / step) * step; tick < end; tick += step) ticks.push(tick)
  const shown = (from, until) => yearIn(from) <= year && (!until || yearIn(until) > year || (yearIn(until) === year && decimalOf(until) > year))
  const label = (from, until, endUnknown) => `${yearIn(from)}–${endUnknown ? '' : until ? yearIn(until) : 'today'}`
  // Years no stated ministry covers, before today's, within the body's own life: its family's years
  // are not its own. With no ministry row at all, nothing is said rather than a gap across its life.
  const gaps = []
  const own = [...names.map((row) => row.from), ...ministries.map((row) => row.from), node.established].filter(Boolean)
  let cursor = own.length ? Math.max(start, Math.min(...own.map(yearIn))) : start
  for (const row of [...ministries].sort((a, b) => decimalOf(a.from) - decimalOf(b.from))) {
    if (decimalOf(row.from) - cursor >= 1) gaps.push([Math.ceil(cursor), Math.floor(decimalOf(row.from))])
    cursor = Math.max(cursor, row.until ? decimalOf(row.until) : end)
  }
  if (ministries.length && PRESENT_YEAR - cursor >= 1 && (!node.ended || yearIn(node.ended) > cursor)) gaps.push([Math.ceil(cursor), Math.min(PRESENT_YEAR, node.ended ? yearIn(node.ended) : PRESENT_YEAR) - 1])

  const Row = ({ text, years: note, from, until, endUnknown, current, onClick, title, depth = 0 }) => (
    <button type="button" className="gov-lineage-chart__row" data-self={current || undefined} data-depth={depth || undefined} aria-current={current ? 'true' : undefined} onClick={onClick} title={title}>
      <span className="gov-lineage-chart__label" style={depth > 1 ? { paddingLeft: `${(depth - 1) * 14}px` } : undefined}>{text}<span className="gov-muted"> {note}</span></span>
      <span className="gov-lineage-chart__track">
        {from && <span className="gov-lineage-chart__bar" data-open={endUnknown || undefined} style={{ left: at(decimalOf(from)), width: width(decimalOf(from), until ? decimalOf(until) : end) }} />}
      </span>
    </button>
  )
  // A relative as a row: indented by generation, its bar its life, and where else it went.
  const relativeRow = (row, direction) => {
    const from = row.established ?? row.firstSeen
    const how = { became: '', predecessor: '', services: 'services', area: `part of its area${row.date ? `, ${yearIn(row.date)}` : ''}` }[row.how]
    const also = direction === 'formedFrom' && row.elsewhere.length ? `also ${row.elsewhere.map((each) => each.name.replace(/ Authority$/, '')).join(', ')}` : ''
    return (
      <Row
        key={`${direction}-${row.id}`}
        text={row.name}
        years={[from ? label(from, row.ended, false) : 'start unknown', how, also].filter(Boolean).join(' · ')}
        from={from}
        until={row.ended}
        depth={row.depth}
        onClick={() => onJumpBody(row, direction === 'formedFrom' ? 'end' : 'start')}
        title={`Go to ${row.name}`}
      />
    )
  }

  return (
    <section className="gov-card gov-timeline-card">
      <h2 className="gov-card__heading">Predecessors and successors through time <span className="gov-muted">{start}–today</span></h2>
      <div className="gov-lineage-chart">
        <div className="gov-lineage-chart__axis" aria-hidden="true">
          {ticks.map((tick) => <span key={tick} style={{ left: at(tick) }}>{tick}</span>)}
        </div>
        {(names.length > 0 || sightings.length > 0) && <h3 className="gov-lineage-chart__group">Names</h3>}
        {names.map((row) => (
          <Row
            key={`name-${row.name}-${row.from}`}
            text={row.name}
            years={`${label(row.from, row.until, row.endUnknown)}${row.endUnknown ? ' · end not recorded' : ''}`}
            from={row.from}
            until={row.until}
            endUnknown={row.endUnknown}
            current={shown(row.from, row.until)}
            onClick={() => onGo(yearIn(row.from), node.id)}
            title={`Go to ${yearIn(row.from)}`}
          />
        ))}
        {sightings.map(({ name, years: when }) => (
          <button key={`seen-${name}`} type="button" className="gov-lineage-chart__row" onClick={() => onGo(when[0], node.id)} title={`Go to ${when[0]}`}>
            <span className="gov-lineage-chart__label">{name}<span className="gov-muted"> seen {when.join(', ')}</span></span>
            <span className="gov-lineage-chart__track">
              {when.map((seenIn) => <span key={seenIn} className="gov-lineage-chart__seen" style={{ left: at(seenIn + 0.5) }} />)}
            </span>
          </button>
        ))}
        {ministries.length > 0 && <h3 className="gov-lineage-chart__group">Held by</h3>}
        {ministries.map((row) => (
          <Row
            key={`parent-${row.name}-${row.from}`}
            text={shortMinistry(row.episode?.name ?? row.name)}
            years={label(row.from, row.until, row.endUnknown)}
            from={row.from}
            until={row.until}
            endUnknown={row.endUnknown}
            current={shown(row.from, row.until)}
            onClick={() => (row.episode ? onJump(row.episode, 'start') : onGo(yearIn(row.from), node.id))}
            title={row.episode ? `Go to ${row.episode.name}` : `Go to ${yearIn(row.from)}`}
          />
        ))}
        {node.parentToday && node.present && !node.jointOwnership && (
          <p className="gov-muted gov-lineage-chart__note">Today: {node.parentName ?? node.parentToday}.</p>
        )}
        {gaps.length > 0 && (
          <p className="gov-muted gov-lineage-chart__note">
            No source names its ministry for {gaps.map(([from, to]) => (from === to ? `${from}` : `${from}–${to}`)).join(', ')}.
          </p>
        )}
        {family.formedFrom.length > 0 && (
          <>
            <h3 className="gov-lineage-chart__group">Predecessors <span className="gov-muted">{family.formedFrom.length}</span></h3>
            {formedFrom.map((row) => relativeRow(row, 'formedFrom'))}
            {family.formedFrom.length > 14 && (
              <button type="button" className="gov-link-button gov-lineage-chart__more" onClick={() => setDeep((value) => !value)}>
                {deep ? 'Only the bodies it was formed from' : `And the ${family.formedFrom.length - formedFrom.length} bodies before them`}
              </button>
            )}
          </>
        )}
        {(family.formedFrom.length > 0 || family.wentTo.length > 0) && node.established && (
          // The body itself, between what formed it and what it went into: their bars end where its
          // begins, and its own where theirs take over.
          <Row
            text={node.name}
            years={label(node.established, node.ended, false)}
            from={node.established}
            until={node.ended}
            current
            onClick={() => onGo(yearIn(node.established), node.id)}
            title={`Go to ${yearIn(node.established)}`}
          />
        )}
        {family.wentTo.length > 0 && (
          <>
            <h3 className="gov-lineage-chart__group">Successors</h3>
            {family.wentTo.map((row) => relativeRow(row, 'wentTo'))}
          </>
        )}
        {joins.length > 0 && (
          <>
            <h3 className="gov-lineage-chart__group">Joined and parted</h3>
            <div className="gov-lineage-chart__track gov-lineage-chart__joins" aria-hidden="true">
              {joins.map((event) => <span key={event.id} className="gov-lineage-chart__join" style={{ left: at(decimalOf(event.date.start)) }} title={event.title} />)}
            </div>
          </>
        )}
        <span className="gov-lineage-chart__cursor" style={{ left: at(year + 0.5) }} aria-hidden="true" />
      </div>
      {joins.length > 0 && (
        <ul className="gov-lineage-chart__join-list">
          {joins.map((event) => (
            <li key={event.id}>
              <button type="button" className="gov-link-button" onClick={() => onGo(yearIn(event.date.start), node.id)}>{formatEventDate(event.date)}</button>{' '}
              {event.title.startsWith(`${node.laterName ?? node.name}: `) ? event.title.slice((node.laterName ?? node.name).length + 2) : event.title}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

const span2 = (from, to) => `${String(from).slice(0, 4)}–${to ? String(to).slice(0, 4) : ''}`

const Lineage = ({ label, episodes, onJump }) => episodes.length > 0 && (
  <div className="gov-lineage">
    <h3 className="gov-card__subheading">{label}</h3>
    <ul>
      {episodes.map((episode) => (
        <li key={episode.id}>
          <button type="button" className="gov-link-card" onClick={() => onJump(episode)}>
            <span>{episode.name}</span>
            <span className="gov-muted">{years(episode)}</span>
          </button>
        </li>
      ))}
    </ul>
  </div>
)

const Connections = ({ node, government, onSelect }) => {
  const byId = new Map(government.nodes.map((entry) => [entry.id, entry]))
  const groups = {}
  for (const edge of government.edges) {
    if (edge.from !== node.id && edge.to !== node.id) continue
    const outgoing = edge.from === node.id
    const other = byId.get(outgoing ? edge.to : edge.from)
    if (!other) continue
    const relation = RELATIONS[edge.kind]
    const label = outgoing ? edge.forward ?? relation.label : edge.reverse ?? relation.reverse ?? { elects: 'Elected by', appoints: 'Appointed by', confidence: 'Needs the confidence of', responsible: 'Answers to', part: 'Part of', owned: 'Owned by', partner: 'Partners with' }[edge.kind]
    ;(groups[label] ??= []).push({ ...other, connectionPercent: edge.percent })
  }
  const entries = Object.entries(groups)
  if (!entries.length) return null
  return (
    <section className="gov-card">
      <h2 className="gov-card__heading">Who’s connected?</h2>
      {entries.map(([label, others]) => (
        <div key={label} className="gov-connections">
          <h3 className="gov-card__subheading">{label} <span className="gov-muted">{others.length}</span></h3>
          <ul className="gov-connections__grid">
            {others.map((other) => (
              <li key={other.id}>
                <button type="button" className="gov-link-card" onClick={() => onSelect(other.id)}>
                  <span className="gov-kind-dot" data-branch={other.branch ?? 'people'} data-lane={other.lane} />
                  <span>{other.shortName ?? other.name}{other.connectionPercent == null ? '' : ` · ${other.connectionPercent}%`}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

const STEP = {
  part: 'is part of',
  responsible: 'answers to',
  appoints: 'is appointed by',
  confidence: 'governs with the confidence of',
  elects: 'is elected by'
}

/**
 * How the chosen body answers to the people, step by step, along the lines the diagram draws.
 * Only accountability lines count: a partnership, a grant or a report tabled is not one.
 */
const PathToPeople = ({ node, government, onSelect }) => {
  const steps = useMemo(() => pathToPeople(government, node.id), [government, node.id])
  const byId = new Map(government.nodes.map((entry) => [entry.id, entry]))
  if (node.kind === 'people') return null
  if (!steps.length) {
    const oversight = {
      'bc-ferry-services-inc': ['BC Ferries answers to its board of directors. The BC Ferry Authority holds the voting share and elects the directors. The Province sets minimum service levels and pays service fees under the Coastal Ferry Services Contract.', 'https://www.bcferryauthority.com/about-us/'],
      'bc-ferry-authority-2003': [`The Authority has a nine-member board and no share capital. The Province appoints ${government.year >= 2019 ? 'four' : 'two'} directors.`, 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/03014_01'],
      'sub-bc-ferry-commission': ['The BC Ferries Commissioner independently regulates coastal ferry services. Each year the Commissioner reports to the Lieutenant Governor in Council. The report and financial statements must be tabled in the Legislative Assembly.', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/03014_01#section53'],
      'etsi-bc': ['The Trust is governed by its board of directors under the Southern Interior Development Initiative Trust Act.', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/05039_01']
    }[node.id]
    const why = oversight ? oversight[0] : node.kind === 'court'

      ? 'Courts are independent of the government: judges are appointed, but do not answer to a minister for their decisions.'
      : node.kind === 'crown'
        ? 'The Crown acts on the advice of ministers who hold the Assembly’s confidence; it does not answer to the people through an election.'
        : node.local
          ? `A local corporation under provincial statute: it answers to its own board and electors, not to a ministry.${node.governance ? ` As its instrument of ${node.governance[0]} set it: ${node.governance[1]}` : ''}`
        : node.lane === 'outside' && node.kind !== 'sub'
          ? 'This body sits outside the ministerial reporting structure. Its documented provincial connections appear below.'
        : government.edges.some((edge) => edge.kind === 'owned' && edge.to === node.id)
          ? 'Its owners are known, but ownership is not accountability, and no source names a body or ministry that answers for it.'
          : node.unattached
          ? `No source names a ministry that answered for it in ${government.year}.`
          : (government.edges.some((edge) => edge.kind === 'partner' && edge.to === node.id)
              ? 'It works with a ministry as a partner rather than answering to one; its own governance is its line of accountability.'
              : null)
    return why && (
      <section className="gov-card">
        <h2 className="gov-card__heading">How it answers to the people</h2>
        <p className="gov-muted">{why} {oversight && <a href={oversight[1]} target="_blank" rel="noreferrer">Governance source</a>}</p>
      </section>
    )
  }
  return (
    <section className="gov-card">
      <h2 className="gov-card__heading">How it answers to the people</h2>
      <ol className="gov-path">
        {steps.filter((step) => step.route === 'main').map((step) => {
          const from = byId.get(step.to)
          const to = byId.get(step.from)
          // Other lines into the same body: a second route, shown beside the step it sits with.
          const also = steps.filter((other) => other.route === 'also' && other.to === step.to)
          return (
            <li key={`${step.from}-${step.to}`}>
              <span>{from?.shortName ?? from?.name}</span>{' '}
              <span className="gov-muted">{from?.kind === 'ministry' && step.kind === 'appoints' ? 'has its minister chosen by' : STEP[step.kind]}</span>{' '}
              <button type="button" className="gov-link-button" onClick={() => onSelect(step.from)}>{to?.shortName ?? to?.name}</button>
              {step.seats ? <span className="gov-muted"> ({step.seats} members)</span> : null}
              {step.inferred && <span className="gov-muted"> (inferred: no source names it for {government.year})</span>}
              {also.map((other) => {
                const by = byId.get(other.from)
                return (
                  <span key={other.from} className="gov-path__also">
                    Also {STEP[other.kind].replace(/^is /, '')}{' '}
                    <button type="button" className="gov-link-button" onClick={() => onSelect(other.from)}>{by?.shortName ?? by?.name}</button>
                    {by?.kind === 'crown' ? ', who is not elected: the Crown acts on the advice of ministers who hold the Assembly’s confidence.' : '.'}
                  </span>
                )
              })}
            </li>
          )
        })}
      </ol>
      <p className="gov-muted">
        Only the lines drawn: who answers for, appoints or includes it. Funding, regulation, audit and
        complaints routes are other relations, and are not part of this path.
      </p>
    </section>
  )
}

export const EntityCard = ({ node, government, theme, onSelect, onJump, onJumpBody, onGo, onOpenInGenerator, onOpenInstrument }) => {
  const { year, present, day } = government
  const isBody = !['ministry', 'assembly', 'crown', 'premier', 'people'].includes(node.kind)
  const officeId = node.kind === 'assembly' ? 'speaker' : node.id
  const holders = ['officer', 'court', 'assembly'].includes(node.kind) ? officeHoldersTo(officeId, day) : []
  const isMinistry = node.kind === 'ministry'
  const tourism = TOURISM_RELATED_BODIES.filter((record) =>
    record.relationships.some((relation) => relation.id === node.id && relation.year === year))
  const initiatives = initiativesForBody(node.id)
  const artifacts = commissionById.get(node.id)?.artifacts ?? []
  const cards = Object.values(CARDS).filter((card) => card.issuer?.node === node.id && card.issuer.year <= year)
  const family = useMemo(() => (isBody ? bodyFamily(node.id) : { formedFrom: [], wentTo: [] }), [isBody, node.id])
  // A local body is drawn in the executive's sector for room, but is not part of the executive.
  const breadcrumb = node.lane === 'outside' ? 'Outside government' : node.local ? 'Local' : node.branch ? BRANCH_LABELS[node.branch] : 'Everyone'
  const kindLabel = node.subType === 'subsidiary' ? 'Subsidiary' : node.crownCategory ? CROWN_CATEGORIES[node.crownCategory].label : KINDS[node.kind]?.label

  return (
    <>
      <section className="gov-card">
        <p className="gov-eyebrow">
          {breadcrumb}
          {/* A Crown corporation's category names itself; what the category means, and where it is
              defined, is a tooltip on the name, open on hover or focus and while the pointer is on it. */}
          {node.crownCategory
            ? <> · <span className="gov-tip">
                <button type="button" className="gov-tip__trigger" aria-describedby={`crown-${node.id}`}>{kindLabel}</button>
                <span role="tooltip" id={`crown-${node.id}`} className="gov-tip__text">
                  {CROWN_CATEGORIES[node.crownCategory].label}: {CROWN_CATEGORIES[node.crownCategory].definition.replace(/^./, (c) => c.toLowerCase())}{' '}
                  <a href={CROWN_CATEGORY_SOURCES.list.url} target="_blank" rel="noreferrer">Budget 2025</a>,{' '}
                  <a href={CROWN_CATEGORY_SOURCES.definitions.url} target="_blank" rel="noreferrer">definitions</a>.
                </span>
              </span></>
            : kindLabel && kindLabel !== breadcrumb ? ` · ${kindLabel}` : ''}
        </p>
        <h1 className="gov-title">{node.name}</h1>
        {isMinistry && (
          <p className="gov-muted">
            {years(node.episode)}
            {node.episode.inferredEnd ? ' (end inferred from what it became)' : ''}
            {node.employees ? ` · ${node.employees.toLocaleString('en-CA')} FTE staff, 2025/26` : ''}
          </p>
        )}
        {node.description && <p className="gov-description"><StoryText text={node.description} label="About it" /></p>}
        {node.franchise && (
          <p className="gov-notice">
            In {year} the provincial franchise excluded {node.franchise.excluded.join(', ').replace(/, ([^,]*)$/, ' and $1')}.{' '}
            <a href={node.franchise.source.url} target="_blank" rel="noreferrer">{node.franchise.source.title}</a>
          </p>
        )}
        {node.operatingName && (
          <p className="gov-muted">
            Operating as {node.operatingName.name} since {node.operatingName.from} · legal name {node.name}
          </p>
        )}
        {isBody && (node.established || node.firstSeen) && <LifeLine node={node} year={year} />}
        {!node.description && isMinistry && !present && (
          <p className="gov-description gov-muted">
            A ministry of the {year} government, from the BC Archives’ ministry history, with its
            ministers from the Legislative Library’s Executive Council records.
          </p>
        )}
        <OrganizationLinks body={node} />
        {lawsForBody(node.id).map(({ label, to }) => (!to.portfolio || present) && (
          <p className="gov-links" key={label}><SiteLink to={to}>§ {label} →</SiteLink></p>
        ))}
        {courtPlaceForGovernmentBody(node.id) && (
          <p className="gov-links"><SiteLink to={courtPlaceForGovernmentBody(node.id)}>Current court and tribunal routes →</SiteLink></p>
        )}
        {areaById(node.id) && (
          <p className="gov-links"><a href={healthMapLink(node.id)}>Explore this area in the historical health map →</a></p>
        )}

        {node.kind === 'assembly' && (
          <div className="gov-stats">
            {node.election && (
              <p>
                <strong>{node.seats} seats</strong>
                {' '}· {ordinal(node.election.parliament)} Parliament, elected {formatDate(node.election.date)}
                {governingParty(government) ? ` · ${governingParty(government)} government` : ''}
              </p>
            )}
            {node.election && Object.keys(node.election.seats).length > 0 && (
              <SeatBar seats={node.election.seats} total={node.election.totalSeats} />
            )}
            {present && !ELECTION_RESULTS_2026 && <ElectionStages stages={electionStages(day)} />}
            {node.dissolved && PENDING_ELECTION && (
              <p className="gov-notice">
                {present && ELECTION_RESULTS_2026
                  ? `This government snapshot is dated ${formatDate(CURRENT_AS_OF)}. The later election results are shown below with their own review date.`
                  : <>Dissolved on {formatDate(PENDING_ELECTION.dissolved)}. The {ordinal(PENDING_ELECTION.parliament)} Legislature will be elected on {formatDate(PENDING_ELECTION.date)}.</>}
              </p>
            )}
            <div className="gov-people">
              {node.head
                ? <PersonCard role="Speaker" person={node.head.person} since={node.head.since} acting={node.head.acting} />
                : <PersonCard role="Speaker" person={null} note={present ? "The 44th Parliament elects its Speaker at its first meeting." : "Vacant at the year’s end, between Legislatures"} />}
              {node.clerk && <PersonCard role={node.clerk.title} person={node.clerk.person} since={node.clerk.since} acting={node.clerk.acting} />}
            </div>
          </div>
        )}

        {node.head && node.kind !== 'assembly' && (
          <div className="gov-people">
            <PersonCard role={node.head.title} mandate={node.mandate} person={node.head.person} since={node.head.since} party={node.head.party} acting={node.head.acting} />
            {node.deputy && <PersonCard role={node.deputy.title} person={node.deputy.person} />}
            {node.ministersOfState?.map((minister) => (
              <PersonCard key={minister.title} role={minister.title} person={minister.person} since={HANDOVER} mandate={minister.mandate} />
            ))}
            {node.parliamentarySecretaries?.map((secretary) => (
              <PersonCard key={secretary.title} role={secretary.title} person={secretary.person} since={HANDOVER} />
            ))}
            {node.chair && <PersonCard role="Board chair" person={node.chair} />}
          </div>
        )}

        {node.inferredParent && (
          <p className="gov-notice">
            {node.parent === node.parentToday
              ? <>Shown under {node.parentName}, where it sits today; where it sat in {year} is not recorded here.</>
              : <>Part of {node.parentName} in {year} by inference: it belongs to that ministry’s successor
                today, and when it moved between ministries is not recorded here.</>}
          </p>
        )}

        {node.laterName && (
          <p className="gov-notice">{node.ended ? `Later renamed the ${node.laterName}.` : `Known today as ${node.laterName}.`}</p>
        )}

        {node.nameTransition && (
          <p className="gov-notice">Renamed {node.nameTransition.name} on a day between {node.nameTransition.after} and {node.nameTransition.by} that is not known, so in {year} it may already have carried that name.</p>
        )}

        {node.inferredGroup && (
          <p className="gov-notice">
            Shown beside the {year} forerunner of the ministry that answers for it today; which
            ministry answered for it in {year} is not recorded here.
          </p>
        )}

        {isMinistry && (
          <>
          </>
        )}

        {isBody && (
          <>
            <BodyFamily rows={family.formedFrom} direction="formedFrom" onJump={onJumpBody} />
            <BodyFamily rows={family.wentTo} direction="wentTo" onJump={onJumpBody} />
          </>
        )}

        <SubAgencies parent={node} nodes={government.nodes} onSelect={onSelect} />

        {holders.length > 0 && <Holders label={node.kind === 'assembly' ? 'Speakers' : 'Holders'} holders={holders} current={node.head} />}

        {node.kind === 'premier' && <PremierList year={year} />}
      </section>

      {cards.length > 0 && <section className="gov-card">
        <h2 className="gov-card__heading">Cards</h2>
        <ul>{cards.map((card) => <li key={card.id}>
          <SiteLink to={{ view: 'cards', card: card.id }}>{card.title}</SiteLink>
        </li>)}</ul>
      </section>}
      {reciprocalConnectionsTo(node.id).length > 0 && <section className="gov-card">
        <h2 className="gov-card__heading">Connected organizations outside government</h2>
        <ul className="gov-related__connections">{reciprocalConnectionsTo(node.id).map(({ body, connection }) => <li key={body.id}>
          <SiteLink to={relatedBodyPlace(body.id)}>{body.shortName ?? body.name}</SiteLink>
          <span className="gov-muted">{connection.period && connection.period + ' · '}{datesInText(connection.description)}</span>
        </li>)}</ul>
      </section>}
      {tourism.length > 0 && <section className="gov-card">
        <h2 className="gov-card__heading">Related tourism records</h2>
        <ul>{tourism.map((record) => <li key={record.id}>
          <SiteLink to={{ view: 'government', mode: 'related', node: record.id }}>{record.name}</SiteLink>
          {' · '}{record.relationships.find((relation) => relation.id === node.id).description}
        </li>)}</ul>
      </section>}
      {initiatives.length > 0 && <section className="gov-card">
        <h2 className="gov-card__heading">Related initiatives</h2>
        <ul>{initiatives.map((entry) => <li key={entry.id}>
          <SiteLink to={{ view: 'initiatives', initiative: entry.id }}>{entry.title}</SiteLink>
        </li>)}</ul>
      </section>}
      {eventsFor('nodes', node.id).length > 0 && <section className="gov-card">
        <h2 className="gov-card__heading">Related events</h2>
        <ul>{eventsFor('nodes', node.id).map(({ title, to }) => <li key={to.event}>
          <SiteLink to={to}>{title}</SiteLink>
        </li>)}</ul>
      </section>}
      {artifacts.length > 0 && <section className="gov-card">
        <h2 className="gov-card__heading">Regulatory artifacts</h2>
        <ul>{artifacts.map((artifact) => <li key={artifact.to.specimen}>
          <SiteLink to={artifact.to}>{artifact.label}</SiteLink>
        </li>)}</ul>
      </section>}
      <SupportProvided id={node.id} />
      <RuralHealthConnections id={node.id} />
      {(isBody || node.kind === 'ministry') && <LogoCard node={node} theme={theme} />}
      <SurveyMarkersCard node={node} />
      <Suspense fallback={null}><Salaries key={node.id} node={node} year={year} /></Suspense>
      <PayTotals id={node.id} />
      <Suspense fallback={null}><Money key={node.id} node={node} year={year} /></Suspense>
      <HospitalTransfers id={node.id} />
      {present && <OrganizationLaws id={node.id} />}
      <EventsCard events={node.events} day={day} />
      {onOpenInstrument && <LegislationCard node={node} onOpen={onOpenInstrument} />}
      {isMinistry && <MinistryTimeline node={node} year={year} onJump={onJump} />}
      {isMinistry && <ActsAdministeredCard node={node} onOpenInstrument={onOpenInstrument} />}
      {isBody && onGo && <BodyTimeline node={node} family={family} year={year} onJump={onJump} onJumpBody={onJumpBody} onGo={onGo} />}
      {isMinistry && node.ministers?.length > 0 && (
        <section className="gov-card">
          <Holders label="Ministers" holders={[...node.ministers].reverse()} current={node.head} />
        </section>
      )}
      {isMinistry && <MarkCard node={node} year={year} theme={theme} onOpenInGenerator={onOpenInGenerator} />}
      <StaffingCard rows={node.staffing} year={year} />
      {node.kind === 'assembly' && present && <ElectionResultsCard results={ELECTION_RESULTS_2026} />}
      {node.kind === 'assembly' && <ParliamentCard parliament={node.parliament} />}
      <PathToPeople node={node} government={government} onSelect={onSelect} />
      <Connections node={node} government={government} onSelect={onSelect} />
      <BodyLinksCard node={node} year={year} onSelect={onSelect} />
      <RelationsCard relations={node.relations} />
      <EvidenceCard node={node} />
    </>
  )
}

/**
 * The party in government — the premier's, not the election's largest. They differ: the Liberals
 * won the most seats in 2017 but the NDP governed from July, and a Coalition governed from 1941.
 */
const governingParty = ({ premier }) => (premier && premier.party !== 'Non-partisan' ? premier.party : null)

/** White or near-black, whichever reads better on a fill. */
const inkOn = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.23 ? '#1c1917' : '#ffffff'
}

const ordinal = (n) => {
  const suffix = ['th', 'st', 'nd', 'rd'][((n % 100) - 20) % 10] || ['th', 'st', 'nd', 'rd'][n % 100] || 'th'
  return `${n}${suffix}`
}

const SeatBar = ({ seats, total }) => (
  <div className="gov-seats" role="img" aria-label={Object.entries(seats).map(([party, count]) => `${party} ${count}`).join(', ')}>
    {Object.entries(seats).map(([party, count]) => (
      <span key={party} style={{ flexGrow: count, background: partyColour(party), color: inkOn(partyColour(party)) }} title={`${party}: ${count}`}>
        {count / total > 0.08 ? `${party} ${count}` : ''}
      </span>
    ))}
  </div>
)

const PremierList = ({ year }) => {
  const recent = PREMIERS.filter((premier) => Number(premier.from.slice(0, 4)) <= year).slice(-6).reverse()
  return (
    <div className="gov-lineage">
      <h3 className="gov-card__subheading">Premiers up to {year}</h3>
      <ul className="gov-plain-list">
        {recent.map((premier) => (
          <li key={`${premier.name}-${premier.from}`}>
            <span className="gov-kind-dot" style={{ background: partyColour(premier.party) }} />
            {premier.name} <span className="gov-muted"><PartyName party={premier.party} /> · {premier.from.slice(0, 4)}–{premier.to ? premier.to.slice(0, 4) : ''}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ── Nothing chosen: the year at a glance, and what changed in it ─────────────────────────────────

export const OverviewCard = ({ government, onSelect }) => {
  const { year, premier, lieutenantGovernor, election, present, nodes } = government
  const count = (kind) => nodes.filter((node) => node.kind === kind).length
  const ministries = count('ministry')
  return (
    <section className="gov-card">
      <p className="gov-eyebrow">{present ? `As at ${formatDate(CURRENT_AS_OF)}` : `At the end of ${year}`}</p>
      <h1 className="gov-title">The Government of British Columbia{present ? '' : ` in ${year}`}</h1>
      <div className="gov-people">
        {premier && <PersonCard role="Premier" person={premier.name} since={premier.from} party={premier.party} />}
        {lieutenantGovernor && <PersonCard role="Lieutenant Governor" person={lieutenantGovernor.name} since={lieutenantGovernor.from} />}
      </div>
      <dl className="gov-tiles">
        <div><dt>{year < 1976 ? 'Departments' : 'Ministries'}</dt><dd>{ministries}</dd></div>
        <div><dt>Seats</dt><dd>{election?.totalSeats ?? '—'}</dd></div>
        <div><dt>Parliament</dt><dd>{election ? ordinal(election.parliament) : '—'}</dd></div>
      </dl>
      {present && <p className="gov-links"><a href={CABINET_SOURCE.url} target="_blank" rel="noreferrer">B.C. cabinet and mandate letters</a> · <button type="button" className="gov-link-button" onClick={() => onSelect('legislative-assembly')}>Election results →</button></p>}
      {!present && <p className="gov-description gov-muted">The government as {year} ended, plus any ministry that came and went within the year.</p>}
    </section>
  )
}

const CHANGE_LABELS = { established: 'Established', renamed: 'Renamed', merged: 'Merged', split: 'Split', dissolved: 'Ended' }

export const ChangesCard = ({ year, onSelect, onJump, limit = 5 }) => {
  const [expanded, setExpanded] = useState(false)
  const changes = changesIn(year)
  const premiers = PREMIERS.filter((premier) => premier.from.startsWith(String(year)))
  // Dated events of the year — origins, renamings, new logos, appointments, the election's stages —
  // each at the precision its source gives.
  const events = eventsInYear(year)
  const shortName = (name) => name.replace(/^Ministry of (the )?/, '').replace(/^Department of (the )?/, 'Dept. of ')
  const items = [
    ...premiers.map((premier) => (
      <li key={premier.name} className="gov-feed__item">
        <span className="gov-chip" data-type="premier">Premier</span>
        <span><strong>{premier.name}</strong> <span className="gov-muted">(<PartyName party={premier.party} />)</span> took office on {formatDate(premier.from)}.</span>
      </li>
    )),
    ...changes.map((change, index) => (
      <li key={`change-${index}`} className="gov-feed__item">
        <span className="gov-chip" data-type={change.type}>{CHANGE_LABELS[change.type]}</span>
        <span className="gov-feed__names">
          {change.predecessors.length > 0 && (
            <span className="gov-feed__out">
              {change.predecessors.map((episode) => (
                <button key={episode.id} type="button" className="gov-link-button" onClick={() => onJump(episode, 'end')}>{shortName(episode.name)}</button>
              ))}
            </span>
          )}
          {change.predecessors.length > 0 && change.successors.length > 0 && <span aria-hidden="true"> → </span>}
          {change.successors.length > 0 && (
            <span className="gov-feed__in">
              {change.successors.map((episode) => (
                <button key={episode.id} type="button" className="gov-link-button" onClick={() => onSelect(episode.id)}>{shortName(episode.name)}</button>
              ))}
            </span>
          )}
        </span>
      </li>
    )),
    ...events.map((event) => (
      <li key={event.id} className="gov-feed__item">
        <span className="gov-chip" data-type={typeOf(event).kind === 'election' && event.status !== 'source_reported_past' ? 'scheduled' : 'event'}>{typeOf(event).label}</span>
        <span className="gov-feed__names">
          {event.subject.startsWith('symbol:')
            ? <span>{event.title}</span>
            : <button type="button" className="gov-link-button" onClick={() => onSelect(event.subject)}>{event.title}</button>}
          <span className="gov-muted"> · <span className="gov-nowrap">{formatEventDate(event.date)}</span></span>
        </span>
      </li>
    ))
  ]
  // A busy year — 2026 has a dozen events — would otherwise make this the longest thing on the page.
  // The view keys this card by year, so a new year starts folded again.
  return (
    <section className="gov-card">
      <h2 className="gov-card__heading">What changed in {year}</h2>
      {!items.length && <p className="gov-muted">No change to the ministries, and no new premier.</p>}
      <ul className="gov-feed">{expanded ? items : items.slice(0, limit)}</ul>
      {items.length > limit && (
        <button type="button" className="gov-show-more" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}>
          {expanded ? 'Show fewer' : `Show all ${items.length}`}
        </button>
      )}
    </section>
  )
}
