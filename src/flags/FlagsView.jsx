import { PlaceLinks } from '../places/PlaceLinks.jsx'
import { datesInText, formatDate } from '../site/dates.js'
import { useEffect, useMemo, useRef, useState } from 'react'
import { CollectionTile } from '../site/CollectionTile.jsx'
import { familyOf, groupFlags, shortTitle } from './relationships.js'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { SourceList, ExternalLink } from '../site/SourceList.jsx'
import { RelatedObjects } from '../pins/Photographs.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { DirectoryFilter, DirectorySearch, DirectoryStatus, DirectoryTools } from '../site/ui/Directory.jsx'
import { writeHistory } from '../site/browserHistory.js'
import {
  FLAGS, COMPONENTS, FLAG_CATEGORIES, ARTWORK_LABELS, EVIDENCE_LABELS, RECONSTRUCTION_LABELS,
  rasterReference, flagById, componentById, categoryLabel, relatedFlags, filterFlags, isVector
} from './catalogue.js'
import { assetUrl } from './assets.js'
import { readFlagPlace, flagPlaceParams, flagPlaceUrl } from './flagPlace.js'
import { downloadVectorBundle, downloadPieceBundle } from './downloads.js'
import './flags.css'

const DESCRIPTION = 'British Columbia’s flags, downloadable SVG artwork and original references.'
const formatLabel = (artwork) => artwork?.format?.toUpperCase() ?? 'Reference'
const indexParams = (place) => flagPlaceParams({ ...place, id: null, component: null })
const adoptionLabel = (flag) => flag.adoption?.date ? `Adopted ${formatDate(flag.adoption.date)}` : datesInText(flag.dateLabel)

const FlagImage = ({ file, title = '', className = '', eager = false, darkBackground = false }) => {
  const [failed, setFailed] = useState(false)
  const url = assetUrl(file)
  return <span className={`flags__image ${className}`} style={darkBackground ? { background: '#333b45' } : undefined}>
    {url && !failed
      ? <img src={url} alt={title} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
      : <span className="flags__missing">Preview unavailable — use the linked source.</span>}
  </span>
}

const ArtworkCredit = ({ artwork }) => <div className="flags__credit">
  <p>{datesInText(artwork.credit)}</p>
  <p>{artwork.licenseUrl ? <ExternalLink href={artwork.licenseUrl}>{artwork.license}</ExternalLink> : artwork.license}</p>
</div>

const FileLink = ({ item, label, className = 'button', filename }) => {
  const url = assetUrl(item.file)
  return url ? <a className={className} href={url} download={filename ?? item.file.split('/').at(-1)}>{label ?? `Download ${formatLabel(item)}`}</a> : null
}

const CollectionLink = ({ item }) => {
  const url = item.url
  if (!url) return null
  if (url.startsWith('?')) return <SiteLink to={Object.fromEntries(new URLSearchParams(url))}>{item.label}</SiteLink>
  return <ExternalLink href={url}>{item.label}</ExternalLink>
}

const FlagCard = ({ flag, place, family }) => <li className="flags__card">
  <CollectionTile as={SiteLink} to={flagPlaceParams({ ...place, id: flag.id })}
    label={family?.title ?? shortTitle(flag)} cover={<FlagImage file={flag.artwork.file} />}>
    <span className="flags__card-meta">
      {categoryLabel(flag.category)}
      {family && <span>{family.designs.length} designs</span>}
    </span>
  </CollectionTile>
</li>

const PieceCard = ({ piece, place }) => <li className="flags__card flags__card--piece">
  <CollectionTile as={SiteLink} to={flagPlaceParams({ ...place, id: null, tab: 'pieces', component: piece.id })}
    label={piece.title} cover={<FlagImage file={piece.file} darkBackground={piece.darkBackground} />}>
    <span className="flags__card-meta">{datesInText(piece.summary)}</span>
  </CollectionTile>
</li>

const DownloadSelection = ({ flags = [], pieces }) => {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const alive = useRef(true)
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])
  const vectorCount = pieces ? pieces.length : flags.filter((flag) => isVector(flag.artwork)).length
  const download = async () => {
    setBusy(true)
    setStatus('Preparing SVG files…')
    try {
      const bundle = pieces ? downloadPieceBundle : downloadVectorBundle
      await bundle(pieces ?? flags, (done, total) => { if (alive.current) setStatus(`Preparing SVG files: ${done} of ${total}…`) })
      if (alive.current) setStatus('SVG download prepared with sources and attribution.')
    } catch (error) {
      if (alive.current) setStatus(error.message || 'The download could not be prepared. Please try again.')
    } finally { if (alive.current) setBusy(false) }
  }
  return <div className="flags__export">
    <div className="flags__actions">
      <button type="button" className="button" disabled={!vectorCount || busy} onClick={download}>{busy ? 'Preparing…' : `Download ${pieces ? 'pieces' : 'SVGs'} (${vectorCount})`}</button>
    </div>
    {status && <p className="flags__download-status" role="status">{status}</p>}
  </div>
}

const FlagsIndex = ({ place, onFilter }) => {
  const filtered = useMemo(() => filterFlags(FLAGS, place), [place.query, place.category, place.format])
  const groups = groupFlags(filtered)
  const pieceQuery = place.query.toLocaleLowerCase().trim()
  const pieces = COMPONENTS.filter((piece) => `${piece.title} ${piece.summary ?? ''}`.toLocaleLowerCase().includes(pieceQuery))
  const isPieces = place.tab === 'pieces'
  return <div className="flags" role="region" aria-label="Flags of British Columbia">
    {isPieces && <header className="flags__header">
      <SiteLink to={{ view: 'flags' }}>← Flags</SiteLink>
      <h2>Source artwork</h2>
      <p>Individual symbols, lettering and coats of arms. Open an item to see its sources and related flags.</p>
    </header>}
    <DirectoryTools label={isPieces ? 'Find artwork' : 'Find flags'}>
      <DirectorySearch label={isPieces ? 'Search artwork' : 'Search flags'} value={place.query} placeholder={isPieces ? 'Symbol or organization' : 'Name, place or organization'} onChange={(query) => onFilter({ query })} />
      {!isPieces && <DirectoryFilter label="Type" value={place.category} onChange={(category) => onFilter({ category })}>
        <option value="all">All types</option>{FLAG_CATEGORIES.map((category) => {
          const count = groupFlags(FLAGS.filter((flag) => flag.category === category.id)).length
          return <option key={category.id} value={category.id} disabled={!count}>{category.label} ({count})</option>
        })}
      </DirectoryFilter>}
    </DirectoryTools>
    <DirectoryStatus count={isPieces ? `${pieces.length} items`
      : `${groups.length} ${groups.length === 1 ? 'collection' : 'collections'} · ${filtered.length} ${filtered.length === 1 ? 'design' : 'designs'}`}
      onClear={(place.query || (!isPieces && (place.category !== 'all' || place.format !== 'all'))) && (() => onFilter({ query: '', category: 'all', format: 'all' }))}>
      {isPieces ? <DownloadSelection pieces={pieces} /> : <DownloadSelection flags={filtered} />}
    </DirectoryStatus>
    {!isPieces && <h2 className="visually-hidden">Flags</h2>}
    {(isPieces ? pieces.length : groups.length) ? <ul className="flags__grid">
      {isPieces ? pieces.map((piece) => <PieceCard key={piece.id} piece={piece} place={place} />) :
        groups.map(({ key, cover, family }) => <FlagCard key={key} flag={cover} place={place} family={family} />)}
    </ul> : <div className="flags__empty"><h3>No matches</h3><p>Try a broader name or clear the filters.</p><button type="button" className="button" onClick={() => onFilter({ query: '', category: 'all', format: 'all' })}>Clear filters</button></div>}
  </div>
}

const Designs = ({ flag, place }) => {
  const family = familyOf(flag.id)
  if (!family) return null
  return <nav className="flags__designs" aria-label={family.title + ' designs'}>
    {family.designs.map(([id, label]) => <SiteLink key={id} to={flagPlaceParams({ ...place, id })}
      aria-current={flag.id === id ? 'page' : undefined}>
      <FlagImage file={flagById(id).artwork.file} />
      <span>{label}</span>
    </SiteLink>)}
  </nav>
}

const Components = ({ flag, place }) => !flag.components?.length ? null : <section className="panel flags__pieces" aria-labelledby="flag-pieces-title">
  <h3 id="flag-pieces-title">Related artwork</h3>
  <ul>{flag.components.map((reference, index) => {
    const component = componentById(reference.id)
    const piece = { ...component, ...reference }
    return <li key={reference.id ?? `${reference.file}-${index}`}>
      {piece.file && <FlagImage file={piece.file} darkBackground={piece.darkBackground} />}
      <div><h4>{component ? <SiteLink to={flagPlaceParams({ ...place, id: null, tab: 'pieces', component: component.id })}>{reference.label ?? component.title}</SiteLink> : reference.label ?? reference.title}</h4>
        <p>{datesInText(reference.notes ?? component?.summary)}</p>
        {piece.file && <FileLink item={piece} className="flags__text-link" label={`Download ${piece.format?.toUpperCase() ?? (piece.file.split('.').at(-1).toUpperCase())}`} />}
        {piece.sourceUrl && <span className="flags__piece-source"><ExternalLink href={piece.sourceUrl}>Source</ExternalLink></span>}
        {(piece.credit || piece.license) && <ArtworkCredit artwork={piece} />}
      </div>
    </li>
  })}</ul>
</section>

const FlagPreview = ({ flag }) => {
  const [showReference, setShowReference] = useState(false)
  const reference = rasterReference(flag)
  const artwork = showReference && reference ? reference : flag.artwork
  const rebuilt = !showReference && flag.reconstruction?.status === 'rebuilt'
  return <figure className="flags__hero">
    <FlagImage key={artwork.file} file={artwork.file} title={flag.title} eager darkBackground={artwork.darkBackground} />
    <figcaption>
      {reference && isVector(flag.artwork) && <div className="flags__compare" role="group" aria-label="Compare artwork">
        <button type="button" aria-pressed={!showReference} onClick={() => setShowReference(false)}>Vector</button>
        <button type="button" aria-pressed={showReference} onClick={() => setShowReference(true)}>Reference</button>
      </div>}
      {/* What the drawing is, whose it is and its terms stay under it; how it was made is behind the "i". */}
      <div className="ui-titled">
        <strong>{showReference ? reference.label ?? reference.title : ARTWORK_LABELS[artwork.kind]}</strong>
        {(artwork.method || rebuilt) && <InfoDialog title="How this artwork was made">
          {artwork.method && <p>{artwork.method}</p>}
          {rebuilt && <p>{datesInText(flag.reconstruction.notes)}</p>}
        </InfoDialog>}
      </div>
      <ArtworkCredit artwork={artwork} />
    </figcaption>
  </figure>
}

const FlagDetail = ({ flag, place }) => {
  const current = useRef(null)
  const connected = relatedFlags(flag)
  useEffect(() => { current.current?.focus({ preventScroll: true }) }, [flag.id])
  return <div className="flags flags--detail" role="region" aria-labelledby="flag-title">
    <Breadcrumbs label="Flags" currentRef={current} steps={[{ label: 'All flags', to: indexParams(place) }, { label: flag.title }]} />
    <div className="flags__detail-top">
      <FlagPreview key={flag.id} flag={flag} />
      <header className="flags__detail-intro">
        <p className="flags__eyebrow">{categoryLabel(flag.category)} · {EVIDENCE_LABELS[flag.evidence]}</p>
        <h2 id="flag-title">{flag.title}</h2>
        <Designs flag={flag} place={place} />
        {adoptionLabel(flag) && <p className="flags__date">{adoptionLabel(flag)}{flag.adoption?.source && <> · <ExternalLink href={flag.adoption.source.url}>{flag.adoption.source.title}</ExternalLink></>}</p>}
        {flag.dateNote && <p className="flags__date">{datesInText(flag.dateNote)}</p>}
        <p>{datesInText(flag.summary)}</p>
        <PlaceLinks view="flags" field="flag" id={flag.id} existing={flag.related} />
        <RelatedObjects place={{ view: 'flags', flag: flag.id }}
          label={flag.artwork.elements?.some((item) => item.file?.startsWith('pins/')) ? 'Shared pin artwork' : undefined} />
        <div className="flags__actions"><FileLink item={flag.artwork} className="button button--primary" filename={`${flag.id}.${flag.artwork.format}`} /></div>
        {flag.related?.length > 0 && <nav className="flags__related" aria-label="Related collection records">{flag.related.map((item, index) => <CollectionLink key={`${item.url}-${index}`} item={item} />)}</nav>}
      </header>
    </div>
    {connected.length > 0 && <section className="flags__connected">
      <h3>Related flags</h3>
      <ul className="flags__grid">{connected.map((item) => <FlagCard key={item.id} flag={item} place={place} />)}</ul>
    </section>}
    <div className="flags__detail-columns">
      <div>
        {flag.reconstruction?.missing?.length > 0 && <section className="panel flags__reconstruction" aria-labelledby="flag-reconstruction-title">
          <h3 id="flag-reconstruction-title">{RECONSTRUCTION_LABELS[flag.reconstruction.status] ?? 'Reconstruction notes'}</h3>
          <p>{datesInText(flag.reconstruction.notes)}</p>
          <h4>Still needed</h4>
          <ul>{flag.reconstruction.missing.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>}
        <Components flag={flag} place={place} />
      </div>
      <section className="panel flags__sources" aria-labelledby="flag-sources-title"><h3 id="flag-sources-title">Sources</h3><SourceList sources={flag.sources} /></section>
    </div>
    {flag.references?.length > 0 && <section className="flags__references" aria-labelledby="flag-references-title"><h3 id="flag-references-title">Reference images and originals</h3>
      <div className="flags__reference-grid">{flag.references.map((reference, index) => <figure key={`${reference.file}-${index}`}>
        {reference.file && <a href={assetUrl(reference.file)} target="_blank" rel="noreferrer">{/\.(svg|png|webp|gif|jpe?g)$/i.test(reference.file)
          ? <FlagImage file={reference.file} title={reference.label ?? reference.title} darkBackground={reference.darkBackground} />
          : <div className="flags__document"><span>{reference.file.split('.').at(-1).toUpperCase()}</span><strong>{reference.label ?? reference.title ?? 'Source document'}</strong><span>Open document ↗</span></div>}</a>}
        <figcaption><h4>{reference.label ?? reference.title}</h4>{reference.notes && <p>{datesInText(reference.notes)}</p>}{(reference.credit || reference.license) && <ArtworkCredit artwork={reference} />}{reference.sourceUrl && <ExternalLink href={reference.sourceUrl}>Source</ExternalLink>}{reference.file && <FileLink item={reference} label="Download reference" className="flags__text-link" />}</figcaption>
      </figure>)}</div>
    </section>}
  </div>
}

const ComponentDetail = ({ component, place }) => {
  const flags = FLAGS.filter((flag) => flag.components?.some((piece) => piece.id === component.id))
  const current = useRef(null)
  useEffect(() => { current.current?.focus({ preventScroll: true }) }, [component.id])
  return <div className="flags flags--detail" role="region" aria-labelledby="piece-title">
    <Breadcrumbs label="Source artwork" currentRef={current} steps={[{ label: 'All source artwork', to: flagPlaceParams({ tab: 'pieces', query: place.query }) }, { label: component.title }]} />
    <div className="flags__detail-top">
      <figure className="flags__hero"><FlagImage file={component.file} title={component.title} eager darkBackground={component.darkBackground} /><figcaption><ArtworkCredit artwork={component} /></figcaption></figure>
      <header className="flags__detail-intro"><p className="flags__eyebrow">{ARTWORK_LABELS[component.kind] ?? 'Reusable artwork'} · {component.format?.toUpperCase()}</p><h2 id="piece-title">{component.title}</h2><p>{datesInText(component.summary)}</p>
        <div className="flags__actions"><FileLink item={component} className="button button--primary" /></div>
        {component.method && <p className="flags__method">{component.method}</p>}
        <p className="flags__section-note">Use this artwork with the layout and colours documented for the particular flag. A component alone does not establish a flag design.</p>
        {component.related?.length > 0 && <nav className="flags__related" aria-label="Related artwork">{component.related.map((item, index) => <CollectionLink key={`${item.url}-${index}`} item={item} />)}</nav>}
      </header>
    </div>
    {flags.length > 0 && <section className="flags__component-flags"><h3>Related flags</h3><ul className="flags__grid">{flags.map((flag) => <FlagCard key={flag.id} flag={flag} place={{}} />)}</ul></section>}
    <section className="panel flags__sources"><h3>Sources</h3><SourceList sources={component.sources ?? [{ title: 'Artwork source', url: component.sourceUrl }].filter((source) => source.url)} /></section>
  </div>
}

export const FlagsView = () => {
  const [place, setPlace] = useState(readFlagPlace)
  const flag = flagById(place.id)
  const component = componentById(place.component)
  usePageTitle(flag?.title ?? component?.title ?? ((place.id || place.component) && 'Flag not found'), flag?.summary ?? component?.summary ?? DESCRIPTION)
  // App remounts the view for Back/Forward and SiteLink transitions; edits to filters replace
  // the current entry, so Back returns to the collection with its filters intact.
  const changeFilter = (patch) => {
    const next = { ...place, ...patch }
    setPlace(next)
    if (globalThis.location) writeHistory(flagPlaceUrl(globalThis.location.href, next), { replace: true })
  }
  if (flag) return <FlagDetail flag={flag} place={place} />
  if (component) return <ComponentDetail component={component} place={place} />
  if (place.id || place.component) return <div className="flags"><RecordNotFound noun={place.component ? 'Artwork piece' : 'Flag'}><SiteLink to={{ view: 'flags' }}>Browse all flags →</SiteLink></RecordNotFound></div>
  return <FlagsIndex place={place} onFilter={changeFilter} />
}
