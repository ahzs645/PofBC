// British Columbia's provincial political parties, by the marks they used.
//
// The roster follows the parties that governed, formed the Official Opposition or otherwise held
// seats, with their predecessors and labels. Each party opens on its designs, oldest first, then the
// organizational history — formations, registered names, mergers that were not mergers — and the gaps
// the research left open. The data is the filed package in research/parties (scripts/build-parties.mjs).

import { datesInText } from '../site/dates.js'
import { useEffect, useState } from 'react'
import { ArtworkComparison } from '../site/ArtworkComparison.jsx'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { HistoryTimeline } from '../site/HistoryTimeline.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { writeHistory } from '../site/browserHistory.js'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools } from '../site/ui/Directory.jsx'
import {
  PARTY_COUNTS, PARTY_GROUPS, PARTY_SOURCES, PARTIES_AS_OF, assetClassLabel, eventLabel, formatPartyDate,
  kindLabel, lineageOf, partyAsset, partyById, partyHistory, partyPlace, partySources, browseParties, statusLabel
} from './parties.js'
import { useSiteTheme } from '../site/useTheme.js'
import { PARTY_DISPLAY } from './partyDisplay.js'
import './parties.css'
import { SourceList } from '../site/SourceList.jsx'
import { Disclosure } from '../site/Disclosure.jsx'
import { assetUrl } from '../site/assetUrl.js'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { Select } from '../site/ui/Select.jsx'

const External = ({ children, ...props }) => <a {...props} target="_blank" rel="noreferrer">{children}<span aria-hidden="true"> ↗</span></a>
const SCOPES = ['artwork', 'designs', 'vectors', 'reconstructions', 'gaps', 'all']
const readPlace = () => {
  const params = new URLSearchParams(globalThis.location?.search ?? '')
  const scope = params.get('party-scope')
  return { party: params.get('party') ?? '', file: params.get('party-file'), query: params.get('party-query') ?? '', scope: SCOPES.includes(scope) ? scope : 'artwork' }
}
const preserved = (place) => ({ ...(place.query ? { 'party-query': place.query } : {}), ...(place.scope !== 'artwork' ? { 'party-scope': place.scope } : {}) })
/** An event's sources from the bibliography, plus any address it cites that the bibliography lacks. */
const eventSources = (event) => {
  const listed = event.sourceIds.map((id) => ({ id, ...PARTY_SOURCES[id] })).filter((source) => source.url)
  const urls = new Set(listed.map((source) => source.url))
  return [...listed, ...event.sourceUrls.filter((url) => !urls.has(url)).map((url) => ({ id: null, url, title: null }))]
}
/**
 * The date column keeps the source's own wording when it is short. A long one ("Official file
 * retrieved …; same design documented …") is shortened to its day or its years, and the full
 * wording is kept under the event.
 */
const shortDate = (event) => {
  if (event.dateLabel && event.dateLabel.length <= 30) return event.dateLabel
  if (!event.dateFrom) return event.dateLabel ?? 'Date unknown'
  if (!event.dateTo || event.dateTo === event.dateFrom) return formatPartyDate(event.dateFrom)
  const [from, to] = [event.dateFrom.slice(0, 4), event.dateTo.slice(0, 4)]
  return from === to ? from : `${from}–${to}`
}
const year = (date) => (date ? String(date).slice(0, 4) : '')
const kilobytes = (bytes) => (bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1e3))} KB`)

const Preview = ({ asset, alt, className = '', source = false }) => {
  const { name } = useSiteTheme()
  const file = asset.vector?.file ?? asset.preview
  const preview = !source && PARTY_DISPLAY[file]?.[name]
  return <div className={`parties__preview ${className}`} data-ground={source ? asset.vector?.ground ?? 'light' : undefined}>
    <img src={assetUrl(preview || file)} alt={alt ?? asset.title} width={asset.previewSize[0]} height={asset.previewSize[1]} loading="lazy" />
  </div>
}

const yearsOf = (party) => [...new Set([year(party.designs[0]?.sortDate), year(party.designs.at(-1)?.sortDate)].filter(Boolean))].join('–')
const PartyCard = ({ party, place }) => (
  <SiteLink className="gallery__collection" to={partyPlace(party, preserved(place))}>
    {party.logo ? <Preview asset={party.logo} alt="" className="gallery__art--cover" />
      : <div className="parties__preview parties__preview--empty gallery__art--cover">No artwork held</div>}
    <span className="gallery__collection-text">
      <strong className="gallery__collection-title">{party.name}</strong>
      <span className="parties__muted">{party.files
        ? [`${party.designs.length} ${party.designs.length === 1 ? 'design' : 'designs'}`, yearsOf(party)].filter(Boolean).join(' · ')
        : statusLabel(party)}</span>
    </span>
  </SiteLink>
)

/** One lineage as a strip of its designs in order, each opening its party. */
const Lineage = ({ group, place }) => {
  const parties = new Map(group.parties.map((id) => [id, partyById(id)]))
  return (
    <section className="parties__lineage" aria-labelledby={`lineage-${group.id}`}>
      <div className="parties__lineage-head">
        <h3 id={`lineage-${group.id}`}>{group.title}</h3>
        <p>{datesInText(group.intro)}</p>
      </div>
      <ol className="parties__strip">
        {group.designs.map((design) => {
          const asset = partyAsset(design.representative)
          const party = parties.get(asset.party)
          return (
            <li key={design.id}>
              <SiteLink to={{ ...partyPlace(party, preserved(place)), 'party-design': design.id }} className="parties__strip-item">
                <Preview asset={asset} />
                <span className="parties__strip-date">{year(design.sortDate) || 'Undated'}</span>
                <span className="parties__strip-title">{group.parties.length > 1 ? `${party.name} · ` : ''}{kindLabel(asset)}</span>
              </SiteLink>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

const DesignCard = ({ party, design, asset = design.representative, place }) => (
  <SiteLink className="gallery__collection" to={partyPlace(party, { ...preserved(place), 'party-design': design.id, 'party-file': asset !== design.representative ? asset.id : undefined })}>
    <Preview asset={asset} alt="" className="gallery__art--cover" />
    <span className="gallery__collection-text">
      <strong className="gallery__collection-title">{design.title}</strong>
      <span className="parties__muted">{[year(design.sortDate), asset.vector?.provenance === 'reconstruction' ? 'Reconstructed SVG' : asset.vector && 'SVG available'].filter(Boolean).join(' · ')}</span>
    </span>
  </SiteLink>
)

const DesignDetail = ({ party, design, place, onFileChange }) => {
  const asset = design.assets.find((entry) => entry.id === place.file) ?? design.representative
  const vector = asset.vector
  const { name } = useSiteTheme()
  const [originalInks, setOriginalInks] = useState(false)
  const clear = PARTY_DISPLAY[vector?.file]?.clear
  const display = PARTY_DISPLAY[vector?.file]?.[name]
  const source = Boolean(display && originalInks)
  return <>
    <Breadcrumbs label="Political Parties" steps={[
      { label: 'All parties', to: partyPlace(null, preserved(place)) },
      { label: party.name, to: partyPlace(party, preserved(place)) },
      { label: design.title }
    ]} />
    <article className="parties__design">
      {vector?.provenance === 'reconstruction'
        ? <ArtworkComparison key={asset.id} title={asset.title} drawing={assetUrl(vector.file)}
            reference={assetUrl(asset.file)} reverse={vector.ground === 'dark'}
            preview={display && !source ? assetUrl(display) : undefined} source={source} />
        : <Preview asset={asset} source={source} className="parties__design-image" />}
      <div className="parties__design-copy">
        <p className="parties__eyebrow">{party.name} · {kindLabel(asset)}</p>
        <h2>{design.title}</h2>
        {design.assets.length > 1 && <label className="parties__picker">Colourway or source file
          <Select value={asset.id} onChange={onFileChange}>
            {design.assets.map((entry) => <option key={entry.id} value={entry.id}>{entry.title} · {entry.format} · {kilobytes(entry.bytes)}</option>)}
          </Select>
        </label>}
        <p><strong>{datesInText(asset.dateLabel)}</strong> · {assetClassLabel(asset)}</p>
        {asset.dateBasis && <p className="parties__muted">{datesInText(asset.dateBasis)} ({asset.confidence} confidence)</p>}
        {asset.notes && <p>{vector?.provenance === 'reconstruction' && <strong>Original file · </strong>}{datesInText(asset.notes)}</p>}
        {asset.vectorContent === 'mixed' && <p>This source SVG contains bitmap artwork.</p>}
        {display && <label className="parties__ink-choice">
          <input type="checkbox" checked={originalInks} onChange={event => setOriginalInks(event.target.checked)} />
          {clear ? 'Show published background' : 'Show original colours · downloads keep these inks'}
        </label>}
        <div className="parties__file-links">
          {clear && <a href={assetUrl(clear)} download>Download transparent SVG</a>}
          {vector && <a href={assetUrl(vector.file)} download>{vector.provenance === 'reconstruction' ? 'Download reconstructed SVG' : vector.provenance === 'third-party' ? 'Download third-party SVG' : 'Download SVG'}</a>}
          {vector?.file !== asset.file && <a href={assetUrl(asset.file)} download>Download original {asset.format}</a>}
          {asset.companions.map((file) => <a key={file} href={assetUrl(file)} download>Download cropped PDF</a>)}
        </div>
        {asset.source.url && <p><External href={asset.source.url}>{asset.source.title || 'Specimen source'}</External>{asset.source.locator && ` · ${asset.source.locator}`}</p>}
        {vector && <p>{vector.method} {vector.sourceUrl && vector.sourceUrl !== asset.source.url &&
          <><External href={vector.sourceUrl}>{vector.publisher || 'Vector source'}</External>{vector.locator && ` · ${vector.locator}`}</>}</p>}
        {asset.rights && <p className="parties__muted">{asset.rights}</p>}
      </div>
    </article>
  </>
}

const PartyDetail = ({ party, place }) => {
  const lineage = lineageOf(party)
  const history = partyHistory(party)
  const sources = partySources(party)
  return (
    <article className="parties__detail">
      <Breadcrumbs label="Political Parties" steps={[{ label: 'All parties', to: partyPlace(null, preserved(place)) }, { label: party.name }]} />
      <header className="parties__detail-head">
        <div>
          <p className="parties__eyebrow">British Columbia · {statusLabel(party)}</p>
          <h2>{party.name}</h2>
          {party.aliases.length > 0 && <p className="parties__detail-subtitle">Also {party.aliases.join(' · ')}</p>}
          <p>{datesInText(party.summary)}</p>
          <div className="parties__facts">
            <div><span>Designs</span><strong>{party.designs.length || 'None recovered'}</strong></div>
            <div><span>Logo files</span><strong>{party.files || '—'}</strong></div>
            <div><span>Earliest dated use</span><strong>{party.earliestUse ? formatPartyDate(party.earliestUse) : party.earliestFile ? `File ${formatPartyDate(party.earliestFile)}` : 'Not established'}</strong></div>
            <div><span>Events recorded</span><strong>{history.length}</strong></div>
          </div>
        </div>
        {party.logo && <Preview asset={party.logo} className="parties__hero" />}
      </header>
      {lineage && lineage.members.length > 1 && (
        <nav className="parties__related" aria-label="Same lineage">
          <span className="parties__eyebrow">{lineage.title}</span>
          {lineage.members.map((member) => member.id === party.id
            ? <strong key={member.id} aria-current="page">{member.name}</strong>
            : <SiteLink key={member.id} to={partyPlace(member, preserved(place))}>{member.name}</SiteLink>)}
        </nav>
      )}
      <nav className="parties__section-nav" aria-label="Party sections"><a href="#party-logos">Logos</a><a href="#party-history">History</a><a href="#party-gaps">Gaps</a><a href="#party-sources">Sources</a></nav>

      <section className="parties__section" id="party-logos" aria-labelledby="party-logos-title">
        <div className="parties__section-heading"><div><p className="parties__eyebrow">Oldest first</p>
          <div className="ui-titled">
            <h3 id="party-logos-title">Logos and designs</h3>
            <InfoDialog title="How the designs are dated and grouped">
              <p>A dated specimen proves use on that day, not adoption. A Commons upload, a file’s metadata or a year in its name dates the file, not the design.</p>
              <p>Colourways and formats of one arrangement are grouped as one design.</p>
            </InfoDialog>
          </div>
        </div></div>
        {party.designs.length
          ? <div className="gallery__collections">{party.designs.map((entry) => <DesignCard key={entry.id} party={party} design={entry} place={place} />)}</div>
          : <p className="parties__empty">No artwork has been authenticated for this party. {party.gaps[0] ?? ''}</p>}
      </section>

      <section className="parties__section" id="party-history" aria-labelledby="party-history-title">
        <div className="parties__section-heading"><div><p className="parties__eyebrow">Names, formations and observations</p><h3 id="party-history-title">History</h3></div></div>
        {history.length ? (
          <HistoryTimeline events={history.map((event) => ({
            key: event.id,
            date: shortDate(event),
            dateNote: eventLabel(event),
            // A logo seen in use is an observation, not something the party did.
            quiet: Boolean(event.visual),
            body: <>
              <p>{datesInText(event.description)}</p>
              {shortDate(event) !== event.dateLabel && event.dateLabel && <p className="history-timeline__muted">Date: {datesInText(event.dateLabel)}</p>}
              {event.qualification && <p className="history-timeline__muted">{datesInText(event.qualification)}</p>}
              {event.parties.length > 1 && (
                <p className="history-timeline__muted">Also concerns {event.parties.filter((id) => id !== party.id).map((id, i) => {
                  const other = partyById(id)
                  return <span key={id}>{i ? ', ' : ''}{other ? <SiteLink to={partyPlace(other, preserved(place))}>{other.name}</SiteLink> : id}</span>
                })}</p>
              )}
            </>,
            sources: eventSources(event).map((source, i) => <span key={source.url}>{i ? ' · ' : ''}<External href={source.url}>{source.id ? `${source.id} · ` : ''}{source.title ?? 'Source'}</External></span>)
          }))} />
        ) : <p className="parties__empty">No organizational events are recorded for this party yet.</p>}
      </section>

      <section className="parties__section" id="party-gaps" aria-labelledby="party-gaps-title">
        <div className="parties__section-heading"><div><p className="parties__eyebrow">What is still open</p><h3 id="party-gaps-title">Gaps</h3></div></div>
        {party.notes && <p>{datesInText(party.notes)}</p>}
        {party.datesNote && <p className="parties__muted">{datesInText(party.datesNote)}</p>}
        {party.gaps.length ? <ul className="parties__gaps">{party.gaps.map((gap) => <li key={gap}>{datesInText(gap)}</li>)}</ul> : <p className="parties__muted">No gaps are recorded.</p>}
        <p className="parties__caption">An absence here means no authenticated artwork was found, not that the party never used a logo.</p>
      </section>

      <section className="parties__section" id="party-sources" aria-labelledby="party-sources-title">
        <div className="parties__section-heading"><div><p className="parties__eyebrow">Follow the evidence</p><h3 id="party-sources-title">Sources</h3></div></div>
        <SourceList sources={sources} />
      </section>
    </article>
  )
}

export const PartiesView = () => {
  const [place, setPlace] = useState(readPlace)
  const selected = partyById(place.party)
  const designId = new URLSearchParams(globalThis.location?.search ?? '').get('party-design')
  const design = selected?.designs.find((entry) => entry.id === designId)
  useEffect(() => {
    const restore = () => setPlace(readPlace())
    globalThis.addEventListener('popstate', restore)
    return () => globalThis.removeEventListener('popstate', restore)
  }, [])
  usePageTitle(design ? [design.title, selected.name] : selected ? selected.name : place.party && 'Party not found',
    'British Columbia’s provincial political parties: their logos over time, name changes and formations, with sources and open gaps.')
  const changeFilters = (patch) => {
    const next = { ...place, ...patch }
    setPlace(next)
    const url = new URL(globalThis.location.href)
    url.search = new URLSearchParams(partyPlace(null, preserved(next))).toString()
    url.hash = ''
    writeHistory(url, { replace: true })
  }

  const changeFile = (id) => {
    const file = id === design.representative.id ? null : id
    setPlace({ ...place, file })
    const url = new URL(globalThis.location.href)
    if (file) url.searchParams.set('party-file', file)
    else url.searchParams.delete('party-file')
    writeHistory(url, { replace: true })
  }

  if (place.party && !selected) {
    return <div className="parties"><RecordNotFound noun="Party"><SiteLink to={partyPlace()}>Browse all parties →</SiteLink></RecordNotFound></div>
  }
  if (selected && design) return <div className="parties"><DesignDetail key={design.id} party={selected} design={design} place={place} onFileChange={changeFile} /></div>
  if (selected && designId) return <div className="parties"><RecordNotFound noun="Design"><SiteLink to={partyPlace(selected, preserved(place))}>Browse {selected.name} →</SiteLink></RecordNotFound></div>
  if (selected) return <div className="parties"><PartyDetail party={selected} place={place} /></div>

  const { parties, designs } = browseParties(place)
  const showDesigns = ['designs', 'vectors', 'reconstructions'].includes(place.scope)
  const count = showDesigns ? designs.length : parties.length
  return (
    <div className="parties">
      <h2 className="visually-hidden">Political party logos</h2>
      <DirectoryTools label="Find party artwork">
        <DirectorySearch label="Search party logos" value={place.query} placeholder="Party, former name, design or year" onChange={(query) => changeFilters({ query })} />
        <DirectoryFilter label="Show" value={place.scope} onChange={(scope) => changeFilters({ scope })}>
          <option value="artwork">Parties with artwork</option>
          <option value="designs">All designs</option>
          <option value="vectors">Designs with SVGs</option>
          <option value="reconstructions">Reconstructed SVGs</option>
          <option value="gaps">Parties without artwork</option>
          <option value="all">All parties and labels</option>
        </DirectoryFilter>
      </DirectoryTools>
      <DirectoryStatus count={`${count} ${showDesigns ? (count === 1 ? 'design' : 'designs') : (count === 1 ? 'party' : 'parties')}`}
        onClear={(place.query || place.scope !== 'artwork') && (() => changeFilters({ query: '', scope: 'artwork' }))}>
        <time dateTime={PARTIES_AS_OF}>Collected {formatPartyDate(PARTIES_AS_OF)}</time>
      </DirectoryStatus>
      <div className="gallery__collections">{showDesigns
        ? designs.map((match) => <DesignCard key={match.design.id} {...match} place={place} />)
        : parties.map((party) => <PartyCard key={party.id} party={party} place={place} />)}</div>
      {!count && <div className="parties__empty"><h3>{showDesigns ? 'No matching designs' : 'No matching parties'}</h3><p>Try an earlier name, or include parties without artwork.</p><button type="button" onClick={() => changeFilters({ query: '', scope: 'all' })}>Show all parties</button></div>}

      <Disclosure className="parties__lineages" summary="Explore party lineages">
        {() => PARTY_GROUPS.map((group) => <Lineage key={group.id} group={group} place={place} />)}
      </Disclosure>
      <footer className="parties__about">
        <p className="parties__muted">Party marks are shown for identification and research.</p>
        <InfoDialog title="About the collection" label="About the collection">
          <p>{PARTY_COUNTS.designs} designs from {PARTY_COUNTS.withArtwork} parties, of {PARTY_COUNTS.parties} parties and labels researched. Each design groups its colourways and source files. Dated specimens show when a mark appeared. Party histories record formations and registered name changes.</p>
        </InfoDialog>
        <div className="parties__about-links">
          <SiteLink to={{ view: 'gallery' }}>Logo gallery →</SiteLink>
          <a href={assetUrl('parties/catalogue.json')} download>Download the sourced catalogue</a>
          <SiteLink to={{ view: 'government' }}>Premiers and seats in Government →</SiteLink>
        </div>
      </footer>
    </div>
  )
}
