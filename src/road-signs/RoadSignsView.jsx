// Standard, street-name and historical drawings share the licence plate browser and viewer.
// The section, search and selected drawing stay in the address.
import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { writeHistory } from '../site/browserHistory.js'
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
import { HISTORY_GROUPS, KNOWN, ROAD_GROUPS, ROAD_SIGNS, STREET_GROUPS, STREET_SIGNS, groupsFor, openIn } from './catalogue.js'
import { RoadHistory, historyFor } from './RoadHistory.jsx'
import { useArtwork } from './useArtwork.js'
import { STREET_NAMES, TIMELINE, readSignPlace, signUrl } from './place.js'
import { showFonts } from './signFonts.js'
import { SignViewer } from './SignViewer.jsx'
import '../plates/plates.css'
import './road-signs.css'

const MODES = [
  { value: 'road', label: 'Road signs', title: 'The ministry’s Catalogue of Standard Traffic Signs' },
  { value: 'street', label: 'Street names', title: 'Street-name signs of the ministry, cities and universities' },
  { value: 'timeline', label: 'Timeline', title: 'Historical signs and catalogue changes' }
]

const read = () => readSignPlace(globalThis.location?.search ?? '', KNOWN)
const placeOf = (record) => (record.kind === 'sign' ? { sign: record.id, street: null } : { sign: null, street: record.id })

/** A thumbnail, drawn once it nears the screen: a section can hold two hundred and more. */
const Thumbnail = ({ record }) => {
  const box = useRef(null)
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    if (near) { showFonts(record.fonts(record.example)); return undefined }
    const watch = new IntersectionObserver((entries) => { if (entries.some((entry) => entry.isIntersecting)) setNear(true) }, { rootMargin: '600px 0px' })
    watch.observe(box.current)
    return () => watch.disconnect()
  }, [near, record])
  const { ready } = useArtwork(record, near)
  const svg = useMemo(() => (ready ? record.draw(record.example) : ''), [ready, record])
  return <span ref={box} className="plates__thumb" aria-hidden="true">{near && <span className="plates__art" dangerouslySetInnerHTML={{ __html: svg }} />}</span>
}

const SignCard = ({ record, href, onOpen, cardRef }) => (
  <a ref={cardRef} className="plates__card" href={href} onClick={onPlainClick(onOpen)}>
    <Thumbnail record={record} />
    <span className="plates__card-text">
      <span className="plates__title">{record.name}</span>
      <span className="plates__meta">{record.number}</span>
    </span>
  </a>
)

/** What the source has that is not drawn here, with why, so the holes show. */
const NotDrawn = ({ gaps, street }) => {
  const total = street ? gaps.length : gaps.reduce((n, { signs }) => n + signs.length, 0)
  if (!total) return null
  return (
    <Disclosure className="road-signs__gaps" summary={street ? `${total} more known but not drawn` : `${total} more in the catalogue, not drawn`}>
      {() => (street
        ? <ul>{gaps.map(({ label, note, sources }) => (
          <li key={label}><strong>{label}.</strong> {note}{sources.map(({ title, url }) => <span key={url}> <a href={url} target="_blank" rel="noreferrer">{title}</a></span>)}</li>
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
  const street = place.section === STREET_NAMES
  const timeline = place.section === TIMELINE
  const events = useMemo(() => timeline ? historyFor(deferredQuery) : [], [timeline, deferredQuery])
  const chosen = timeline ? null : street ? place.family : place.section
  const all = street ? STREET_GROUPS : ROAD_GROUPS
  const total = street ? STREET_SIGNS.length : ROAD_SIGNS.length

  const go = useCallback((next, card) => {
    setPlace(next)
    const url = signUrl(globalThis.location.href, next)
    if (card) openCard(url, card)
    else writeHistory(url, { replace: true })
  }, [openCard])

  const listed = useMemo(() => groupsFor({ section: place.section, family: place.family }, deferredQuery), [place.section, place.family, deferredQuery])
  const shown = listed.reduce((n, { records }) => n + records.length, 0)
  const searching = Boolean(deferredQuery.trim())
  const filtering = Boolean(chosen || searching)
  const cut = (id, records) => (filtering || groups.isOpen(id) ? records : records.slice(0, previewCount(records.length)))

  const open = openIn(place)
  const home = open && [...ROAD_GROUPS, ...STREET_GROUPS, ...HISTORY_GROUPS].find(({ records }) => records.includes(open))
  // Back lands on the sign's card. One opened from a link may be past the few its group shows at first.
  const close = () => closeCard(open.key, () => {
    go({ ...place, sign: null, street: null })
    if (!timeline && !filtering && !cut(home.id, home.records).includes(open)) groups.reveal(home.id)
  })
  const step = useCallback((record) => go({ ...place, ...placeOf(record) }), [go, place])

  useEffect(() => { if (open) globalThis.scrollTo?.({ top: 0 }) }, [open])

  const missing = !open && Boolean(readAddressText('sign') || readAddressText('street'))
  const heading = timeline ? 'Road sign timeline' : all.find(({ id }) => id === chosen)?.label
  usePageTitle(open ? [open.name, open.kind === 'sign' ? open.number : null] : missing ? 'Sign not found' : [heading, street && 'Street names'])

  if (open) {
    const at = home.records.indexOf(open)
    return (
      <SignViewer
        key={open.key}
        record={open}
        group={home}
        position={{ index: at, count: home.records.length }}
        previous={home.records[at - 1] ?? null}
        next={home.records[at + 1] ?? null}
        onOpen={step}
        onClose={close}
      />
    )
  }

  const narrow = (id) => go({ ...place, sign: null, street: null, ...(street ? { family: id } : { section: id }) })
  const nothing = searching ? `“${query}”` : 'these filters'

  return (
    <section className="plates road-signs" aria-label="Road signs">
      {missing && <RecordNotFound noun="Sign" />}
      <DirectoryTools label="Find road signs" ref={tools}>
        <Segmented compact ariaLabel="Which signs" options={MODES} value={timeline ? 'timeline' : street ? 'street' : 'road'}
          onChange={(value) => go({ section: value === 'timeline' ? TIMELINE : value === 'street' ? STREET_NAMES : null, family: null, sign: null, street: null })} />
        <DirectorySearch label={timeline ? 'Search sign history' : street ? 'Search the street signs' : 'Search the road signs'} value={query} placeholder={timeline ? 'Year, school, SP-1…' : street ? 'Kelowna, bridge, Robson…' : 'STOP, detour, W-001…'} onChange={setQuery} />
        {!timeline && <DirectoryFilter label={street ? 'Region' : 'Section'} keepPlace value={chosen ?? ''} onChange={(value) => narrow(value || null)}>
          <option value="">All</option>
          {all.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </DirectoryFilter>}
      </DirectoryTools>
      <DirectoryStatus
        count={timeline ? `${events.length} dated entries · ${events.reduce((n, event) => n + event.records.length, 0)} historical drawings` : `${filtering ? `${shown.toLocaleString('en-CA')} of ` : ''}${total.toLocaleString('en-CA')} ${street ? 'street signs' : 'road signs'}`}
        onClear={(chosen || query) && (() => { holdScroll(tools.current); setQuery(''); if (!timeline) narrow(null) })} />

      <h2 className="visually-hidden">Road signs</h2>
      {timeline && <RoadHistory events={events} card={record => (
        <SignCard key={record.key} record={record} cardRef={node => { cards.current[record.key] = node }}
          href={searchFor({ view: 'road-signs', section: TIMELINE, sign: record.id })}
          onOpen={() => go({ ...place, sign: record.id }, record.key)} />
      )} />}
      {(timeline ? !events.length : shown === 0) && <p className="plates__empty" role="status">No entries match {nothing}.</p>}

      {!timeline && listed.map(({ group, records, gaps }) => {
        const some = cut(group.id, records)
        return (
          <section key={group.id} className="plates__family" aria-labelledby={`road-signs-${group.id}`}>
            <header className="plates__family-head">
              <h3 id={`road-signs-${group.id}`}>
                <a href={searchFor({ view: 'road-signs', section: street ? STREET_NAMES : group.id, family: street ? group.id : null })}
                  onClick={onPlainClick((event) => { holdScroll(event.currentTarget); narrow(group.id) })}>{group.label}</a>
              </h3>
              <span className="plates__count">{records.length}</span>
              {group.summary && <p>{group.summary}</p>}
            </header>
            {some.length > 0 && (
              <div className="plates__grid road-signs__grid">
                {some.map((record) => (
                  <SignCard
                    key={record.key}
                    record={record}
                    href={searchFor({ view: 'road-signs', ...place, ...placeOf(record) })}
                    onOpen={() => go({ ...place, ...placeOf(record) }, record.key)}
                    cardRef={(element) => { cards.current[record.key] = element }}
                  />
                ))}
              </div>
            )}
            {!filtering && <ShowAll groups={groups} id={group.id} name={group.label} noun="signs" shown={some.length} total={records.length} />}
            <NotDrawn gaps={gaps} street={street} />
          </section>
        )
      })}
    </section>
  )
}
