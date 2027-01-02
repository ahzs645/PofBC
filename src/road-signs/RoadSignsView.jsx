// Standard, street-name and historical drawings share the licence plate browser and viewer.
// The section, search and selected drawing stay in the address.
import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { writeHistory } from '../site/browserHistory.js'
import { datesInText, formatDate } from '../site/dates.js'
import { useCatalogueIndex } from '../site/useCatalogueIndex.js'
import { searchFor } from '../site/navigation.jsx'
import { holdScroll } from '../site/holdScroll.js'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { Disclosure } from '../site/Disclosure.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { readAddressText } from '../site/useAddressText.js'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools, ShowAll, useOpenGroups } from '../site/ui/Directory.jsx'
import { previewCount } from '../site/ui/groupPreview.js'
import { onPlainClick } from '../plates/PlateCard.jsx'
import { HISTORY_GROUPS, KNOWN, ROAD_GROUPS, ROAD_SIGNS, STREET_GROUPS, STREET_SIGNS, groupsFor, historyFor, matchingExample, openIn, placesFor, recordsIn } from './catalogue.js'
import { ForestDirectory } from './ForestDirectory.jsx'
import { FOREST_ROADS } from '../signs/forest-roads/signs.js'
import { RoadHistory } from './RoadHistory.jsx'
import { STREET_NAMES, TIMELINE, readSignPlace, signUrl } from './place.js'
import { Citations, PlaceRegister } from './streets/PlaceRegister.jsx'
import { IconDirectory } from './streets/icons/IconDirectory.jsx'
import { Thumbnail } from './Thumbnail.jsx'
import { SignViewer } from './SignViewer.jsx'
import '../plates/plates.css'
import './road-signs.css'

const MODES = [
  { value: 'road', label: 'Road signs', title: 'The ministry’s Catalogue of Standard Traffic Signs' },
  { value: 'street', label: 'Street names', title: 'Street-name signs of the ministry, cities and universities' },
  { value: FOREST_ROADS, label: 'Forest roads', title: 'Forest Service road signs, panel by panel' },
  { value: 'timeline', label: 'Timeline', title: 'Historical signs and catalogue changes' }
]

const read = () => readSignPlace(globalThis.location?.search ?? '', KNOWN)
const placeOf = (record, example) => {
  if (record.kind === 'sign') return { sign: record.id, street: null, example: null }
  if (example === 'measured') return { sign: null, street: record.id, example }
  const index = record.examples.indexOf(example)
  return { sign: null, street: record.id, example: index > 0 ? index + 1 : null }
}

const SignCard = ({ record, example, href, onOpen, cardRef }) => (
  <a ref={cardRef} className="plates__card" href={href} onClick={onPlainClick(onOpen)}>
    <Thumbnail record={record} example={example} />
    <span className="plates__card-text">
      <span className="plates__title">{record.name}</span>
      <span className="plates__meta">
        {record.design === 'custom' && <span className="plates__status">Custom</span>}
        {record.number || (record.observed?.length > 0 && `Seen ${record.observed.map((year) => formatDate(year)).join(', ')}`)}
        {record.examples?.length > 1 && <span>{record.number || record.observed?.length ? '· ' : ''}{record.examples.length} examples</span>}
      </span>
    </span>
  </a>
)

/** What the source has that is not drawn here, with why, so the holes show. */
const NotDrawn = ({ gaps, street, expanded }) => {
  const total = street ? gaps.length : gaps.reduce((n, { signs }) => n + signs.length, 0)
  if (!total) return null
  return (
    <Disclosure className="road-signs__gaps" defaultOpen={street && expanded}
      summary={street ? `${total} research ${total === 1 ? 'note' : 'notes'} without drawings` : `${total} more in the catalogue, not drawn`}>
      {() => (street
        ? <ul>{gaps.map(({ id, label, note, sources }) => (
          <li key={id}><strong>{label}.</strong> {datesInText(note)}
            <Citations sources={sources} />
          </li>
        ))}</ul>
        : gaps.map(({ label, signs }) => (
          <div key={label}>
            <h4>{label}</h4>
            <p>{signs.map(({ number, title }) => `${number} ${title}`.trim()).join(' · ')}</p>
          </div>
        )))}
    </Disclosure>
  )
}

export const RoadSignsView = () => {
  const [place, setPlace] = useState(read)
  const { query, setQuery, cards, openCard, closeCard } = useCatalogueIndex('road-signs')
  const groups = useOpenGroups()
  const deferredQuery = useDeferredValue(query)
  const tools = useRef(null)
  const forest = place.section === FOREST_ROADS
  const street = place.section === STREET_NAMES
  const timeline = place.section === TIMELINE
  const events = useMemo(() => timeline ? historyFor(deferredQuery, null, place.kind) : [], [timeline, deferredQuery, place.kind])
  const chosen = timeline ? null : street ? place.family : place.section
  const all = street ? STREET_GROUPS : ROAD_GROUPS
  const total = street ? STREET_SIGNS.length : ROAD_SIGNS.length

  const go = useCallback((next, card) => {
    setPlace(next)
    const url = signUrl(globalThis.location.href, next)
    if (card) openCard(url, card)
    else writeHistory(url, { replace: true })
  }, [openCard])

  const listed = useMemo(() => forest ? [] : groupsFor(place, deferredQuery), [forest, place, deferredQuery])
  const shown = listed.reduce((n, { records }) => n + records.length, 0)
  const notes = street ? listed.reduce((n, { gaps }) => n + gaps.length, 0) : 0
  const searching = Boolean(deferredQuery.trim())
  const localities = street && !chosen && !place.kind ? placesFor(deferredQuery) : []
  const filtering = Boolean(chosen || place.kind || searching)
  const cut = (id, records) => (filtering || groups.isOpen(id) ? records : records.slice(0, previewCount(records.length)))

  const open = openIn(place)
  const home = open && [...ROAD_GROUPS, ...STREET_GROUPS, ...HISTORY_GROUPS].find(({ records }) => records.includes(open))
  // Back lands on the sign's card. One opened from a link may be past the few its group shows at first.
  const close = () => closeCard(open.key, () => {
    go({ ...place, sign: null, street: null, example: null })
    if (timeline || !filtering) {
      const source = timeline ? events.find(event => event.date === home.id)?.records : home.records
      if (source && source.indexOf(open) >= previewCount(source.length)) groups.reveal(home.id)
    }
  })
  const step = useCallback((record) => go({ ...place, ...placeOf(record, matchingExample(record, deferredQuery)) }), [go, place, deferredQuery])

  useEffect(() => { if (open) globalThis.scrollTo?.({ top: 0 }) }, [open])

  const missing = !open && Boolean(readAddressText('sign') || readAddressText('street'))
  const heading = forest ? 'Forest Service roads' : timeline ? 'Road sign timeline' : all.find(({ id }) => id === chosen)?.label
  usePageTitle(open ? [open.name, open.kind === 'sign' ? open.number : null] : missing ? 'Sign not found' : [heading, street && 'Street names'])

  if (open) {
    // A place can span families. Stay within a street search when stepping through it.
    const results = timeline && filtering ? recordsIn(events)
      : street && filtering ? recordsIn(listed) : home.records
    const sequence = results.includes(open) ? results : home.records
    const at = sequence.indexOf(open)
    return (
      <SignViewer
        key={open.key}
        record={open}
        initialExample={open.examples?.[place.example - 1] ?? matchingExample(open, deferredQuery)}
        initialMeasured={place.example === 'measured'}
        onExample={(example) => go({ ...place, ...placeOf(open, example) })}
        group={home}
        position={{ index: at, count: sequence.length }}
        previous={sequence[at - 1] ?? null}
        next={sequence[at + 1] ?? null}
        onOpen={step}
        onClose={close}
      />
    )
  }

  const narrow = (id) => go({ ...place, sign: null, street: null, ...(street ? { family: id } : { section: id }) })
  const nothing = searching ? `“${query}”` : 'these filters'
  const drawings = events.reduce((n, event) => n + event.records.length, 0)
  const crossReferences = events.reduce((n, event) => n + event.changes.length, 0)
  const historyCount = [
    events.length + (events.length === 1 ? ' dated entry' : ' dated entries'),
    drawings && drawings + (drawings === 1 ? ' historical drawing' : ' historical drawings'),
    crossReferences && crossReferences + (crossReferences === 1 ? ' number reference' : ' number references')
  ].filter(Boolean).join(' · ') || '0 dated entries'
  const count = `${filtering ? `${shown.toLocaleString('en-CA')} of ` : ''}${total.toLocaleString('en-CA')} ${street ? 'street signs' : 'road signs'}`

  const mode = (
    <Segmented compact ariaLabel="Which signs" options={MODES}
      value={forest ? FOREST_ROADS : timeline ? 'timeline' : street ? 'street' : 'road'}
      onChange={value => go({ section: { timeline: TIMELINE, street: STREET_NAMES, [FOREST_ROADS]: FOREST_ROADS }[value] ?? null })} />
  )
  if (forest) return <ForestDirectory mode={mode} query={query} setQuery={setQuery} family={place.family}
    setFamily={family => go({ ...place, family })} missing={missing} />

  return (
    <section className="plates road-signs" aria-label="Road signs">
      {missing && <RecordNotFound noun="Sign" />}
      <DirectoryTools label="Find road signs" ref={tools}>
        {mode}
        <DirectorySearch label={timeline ? 'Search sign history' : street ? 'Search the street signs' : 'Search the road signs'} value={query} placeholder={timeline ? 'Year, name, old or new number…' : street ? 'Prince George, Punjabi, poppy…' : 'STOP, detour, W-001…'} onChange={setQuery} />
        {!timeline && <DirectoryFilter label={street ? 'Region' : 'Section'} keepPlace value={chosen ?? ''} onChange={(value) => narrow(value || null)}>
          <option value="">All</option>
          {all.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </DirectoryFilter>}
        {timeline && (
          <DirectoryFilter label="Evidence" keepPlace value={place.kind ?? ''} onChange={kind => go({ ...place, kind: kind || null })}>
            <option value="">All</option>
            <option value="illustrated">With historical drawings</option>
            <option value="updates">Catalogue updates</option>
            <option value="decisions">Decisions and policy</option>
          </DirectoryFilter>
        )}
        {street && (
          <DirectoryFilter label="Design" keepPlace value={place.kind ?? ''} onChange={(value) => go({ ...place, kind: value || null })}>
            <option value="">All</option>
            <option value="custom">Custom</option>
            <option value="regular">Regular</option>
          </DirectoryFilter>
        )}
      </DirectoryTools>
      <DirectoryStatus
        count={timeline ? historyCount : notes ? `${count} · ${notes} research ${notes === 1 ? 'note' : 'notes'}` : count}
        onClear={(chosen || query || place.kind) && (() => {
          holdScroll(tools.current)
          setQuery('')
          go({ section: timeline ? TIMELINE : street ? STREET_NAMES : null })
        })} />
      {localities.length > 0 && (
        <PlaceRegister key={deferredQuery.trim()} matches={localities} expanded={searching && !shown && !notes}
          onChoose={(name) => { setQuery(name); tools.current?.scrollIntoView({ block: 'start' }) }} />
      )}
      {street && <IconDirectory records={recordsIn(listed)} />}
      {street && place.kind === 'custom' && (
        <p className="plate__note road-signs__custom">Custom designs include district signs, commemorations, bilingual signs, campus signs, distinctive shapes and route markers. Dates on photographs record sightings.</p>
      )}

      <h2 className="visually-hidden">Road signs</h2>
      {timeline && <RoadHistory events={events} groups={groups} card={record => (
        <SignCard key={record.key} record={record} example={record.example} cardRef={node => { cards.current[record.key] = node }}
          href={searchFor({ view: 'road-signs', section: TIMELINE, sign: record.id, kind: place.kind, q: query })}
          onOpen={() => go({ ...place, sign: record.id }, record.key)} />
      )} />}
      {(timeline ? !events.length : !shown && !notes && !localities.length) && <p className="plates__empty" role="status">No entries match {nothing}.</p>}

      {!timeline && listed.map(({ group, records, gaps }) => {
        const some = cut(group.id, records)
        return (
          <section key={group.id} className="plates__family" aria-labelledby={`road-signs-${group.id}`}>
            <header className="plates__family-head">
              <h3 id={`road-signs-${group.id}`}>
                <a href={searchFor({ view: 'road-signs', section: street ? STREET_NAMES : group.id, family: street ? group.id : null, kind: place.kind, q: query })}
                  onClick={onPlainClick((event) => { holdScroll(event.currentTarget); narrow(group.id) })}>{group.label}</a>
              </h3>
              <span className="plates__count">{records.length}</span>
              {group.summary && <p>{group.summary}</p>}
            </header>
            {some.length > 0 && (
              <div className="plates__grid road-signs__grid">
                {some.map((record) => {
                  const example = matchingExample(record, deferredQuery)
                  const target = { ...place, ...placeOf(record, example) }
                  return (
                    <SignCard
                      key={record.key}
                      record={record}
                      example={example}
                      href={searchFor({ view: 'road-signs', ...target })}
                      onOpen={() => go(target, record.key)}
                      cardRef={(element) => { cards.current[record.key] = element }}
                    />
                  )
                })}
              </div>
            )}
            {!filtering && <ShowAll groups={groups} id={group.id} name={group.label} noun="signs" shown={some.length} total={records.length} />}
            <NotDrawn gaps={gaps} street={street} expanded={searching || !records.length || place.kind === 'custom'} />
          </section>
        )
      })}
    </section>
  )
}
