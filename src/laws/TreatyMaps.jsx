import { useEffect, useRef } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { DirectoryFilter, ShowMore, useShowMore } from '../site/ui/Directory.jsx'
import { useAddressText } from '../site/useAddressText.js'
import { External } from './LawParts.jsx'
import { agreements, findMaps, mapPassage, mapSubjects } from './treatyMaps.js'

const examples = ['Barkley Sound', 'Bear Glacier', 'Sheet 17', 'Plan 8b']

function mapCount(items) {
  const total = items.length
  if (!total) return 'No maps match these filters.'
  const sketches = items.filter(item => item.number.startsWith('Sketch ')).length
  if (!sketches) return total === 1 ? '1 map' : total + ' maps'
  if (sketches === total) return total === 1 ? '1 sketch' : total + ' sketches'
  return total + ' maps and sketches'
}

export function TreatyMaps() {
  const [query, setQuery] = useAddressText('lawQuery')
  const [agreement, setAgreement] = useAddressText('lawPlace')
  const [topic, setTopic] = useAddressText('lawKind')
  const [selected, setSelected] = useAddressText('lawListing')
  const key = agreements.has(agreement) ? agreement : ''
  const subject = mapSubjects.includes(topic) ? topic : ''
  const results = findMaps(query, key, subject)
  const page = useShowMore(results)
  const current = selected && results.find(item => item.id === selected)
  const link = useRef(null)
  useEffect(() => {
    if (!current) return
    const frame = requestAnimationFrame(() => {
      link.current?.focus({ preventScroll: true })
      link.current?.scrollIntoView({ block: 'center' })
    })
    return () => cancelAnimationFrame(frame)
  }, [current])

  const update = (change, value) => {
    page.reset()
    if (selected) setSelected('')
    change(value)
  }
  const clear = () => {
    update(setQuery, '')
    setAgreement('')
    setTopic('')
  }
  // A shared return link may refer to a sheet beyond the first 36.
  const reveal = current && !page.shown.includes(current)
  const shown = reveal ? results : page.shown
  return <div className="law-treaty-maps">
    <header className="law-heading">
      <h2 id="law-place-heading">Treaty maps</h2>
      <p>Choose an appendix to read the agreement here. Maps open online in a new tab.</p>
    </header>
    <div className="law-map-filters" role="search" aria-label="Find a treaty map">
      <input type="search" className="law-search" placeholder="Place, appendix or plan" value={query}
        aria-label="Place, appendix or plan number" onChange={event => update(setQuery, event.target.value)} />
      <DirectoryFilter label="Agreement" value={key} onChange={value => update(setAgreement, value)}>
        <option value="">All agreements</option>
        {[...agreements].map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </DirectoryFilter>
      <DirectoryFilter label="Subject" value={subject} onChange={value => update(setTopic, value)}>
        <option value="">All subjects</option>
        {mapSubjects.map(name => <option key={name} value={name}>{name}</option>)}
      </DirectoryFilter>
    </div>
    <div className="law-between">
      <p role="status" className="law-note">{mapCount(results)}</p>
      <div className="law-row">
        {query || key || subject ? <button type="button" onClick={clear}>Clear filters</button>
          : examples.map(text => <button type="button" key={text} onClick={() => update(setQuery, text)}>{text}</button>)}
      </div>
    </div>
    <ul className="law-list law-map-list" ref={page.list}>
      {shown.map(item => <li key={item.id} data-selected={item === current || undefined}>
        <div>
          <h3>{item.number && <span>{item.number} · </span>}{item.title}</h3>
          {item.context && <p className="law-note">{item.context}</p>}
        </div>
        <div>
          <p className="law-note">{item.agreement}</p>
          <SiteLink to={mapPassage(item, query, key, subject)} ref={item === current ? link : null}
            aria-label={[item.place, item.agreement, item.title, item.number].filter(Boolean).join(' · ')}>{item.place}</SiteLink>
        </div>
        <External href={item.url} aria-label={item.action + ' · ' + item.name}>{item.action}</External>
      </li>)}
    </ul>
    {!reveal && <ShowMore page={page} noun="maps" />}
  </div>
}
