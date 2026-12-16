import { useEffect, useMemo, useRef, useState } from 'react'
import { Breadcrumbs } from '../site/Breadcrumbs.jsx'
import { SourceList, ExternalLink } from '../site/SourceList.jsx'
import { RelatedObjects } from '../pins/Photographs.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { documentTitle, setDocumentMeta } from '../site/documentMeta.js'
import { writeHistory } from '../site/browserHistory.js'
import {
  FLAGS, COMPONENTS, FLAG_CATEGORIES, ARTWORK_LABELS, EVIDENCE_LABELS, RECONSTRUCTION_LABELS,
  rasterReference, flagById, componentById, categoryLabel, collectionCounts, filterFlags, isVector
} from './catalogue.js'
import { assetUrl } from './assets.js'
import { readFlagPlace, flagPlaceParams, flagPlaceUrl } from './flagPlace.js'
import { downloadCatalogue, downloadVectorBundle, downloadPieceBundle } from './downloads.js'
import './flags.css'

const DESCRIPTION = 'British Columbia’s flags, downloadable SVG artwork and original references.'
const formatLabel = (artwork) => artwork?.format?.toUpperCase() ?? 'Reference'
const indexParams = (place) => flagPlaceParams({ ...place, id: null, component: null })
const adoptionLabel = (flag) => flag.adoption?.date ? `Adopted ${flag.adoption.date}` : flag.dateLabel

const FlagImage = ({ file, title = '', className = '', eager = false, darkBackground = false }) => {
  const [failed, setFailed] = useState(false)
  const url = assetUrl(file)
  return <div className={`flags__image ${className}`} style={darkBackground ? { background: '#333b45' } : undefined}>
    {url && !failed
      ? <img src={url} alt={title} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
      : <span className="flags__missing">Preview unavailable — use the linked source.</span>}
  </div>
}

const ArtworkCredit = ({ artwork }) => <div className="flags__credit">
  <p>{artwork.credit}</p>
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

const FlagCard = ({ flag, place }) => <li className="flags__card">
  <SiteLink to={flagPlaceParams({ ...place, id: flag.id })} className="flags__card-link">
    <FlagImage file={flag.artwork.file} />
    <div className="flags__card-copy">
      <div className="flags__card-meta"><span>{categoryLabel(flag.category)}</span><span className="flags__format" data-vector={isVector(flag.artwork) || undefined}>{formatLabel(flag.artwork)}</span></div>
      <h3>{flag.title}</h3>
      <p>{ARTWORK_LABELS[flag.artwork.kind] ?? 'Reference artwork'}{flag.components?.length ? ' · Pieces available' : ''}</p>
      {adoptionLabel(flag) && <p className="flags__date">{adoptionLabel(flag)}</p>}
    </div>
  </SiteLink>
</li>

const PieceCard = ({ piece, place }) => <li className="flags__card flags__card--piece">
  <SiteLink to={flagPlaceParams({ ...place, id: null, tab: 'pieces', component: piece.id })} className="flags__card-link">
    <FlagImage file={piece.file} darkBackground={piece.darkBackground} />
    <div className="flags__card-copy">
      <div className="flags__card-meta"><span>Reusable artwork</span><span className="flags__format" data-vector={piece.format === 'svg' || undefined}>{piece.format?.toUpperCase()}</span></div>
      <h3>{piece.title}</h3><p>{ARTWORK_LABELS[piece.kind] ?? 'Reusable vector'}</p><p>{piece.summary}</p>
    </div>
  </SiteLink>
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
      {!pieces && <button type="button" className="button button--ghost" onClick={() => downloadCatalogue(flags)}>Export catalogue</button>}
    </div>
    {status && <p className="flags__download-status" role="status">{status}</p>}
  </div>
}

const FlagsIndex = ({ place, onFilter }) => {
  const filtered = useMemo(() => filterFlags(FLAGS, place), [place.query, place.category, place.format])
  const counts = collectionCounts()
  const pieceQuery = place.query.toLocaleLowerCase().trim()
  const pieces = COMPONENTS.filter((piece) => `${piece.title} ${piece.summary ?? ''}`.toLocaleLowerCase().includes(pieceQuery))
  const isPieces = place.tab === 'pieces'
  return <main className="flags" aria-label="Flags of British Columbia">
    {!isPieces && <header className="flags__header">
      <dl className="flags__counts">
        <div><dt>Flags</dt><dd>{counts.flags}</dd></div>
        <div><dt>Vectors</dt><dd>{counts.vectors}</dd></div>
        <div><dt>Reconstructions</dt><dd>{counts.reconstructions}</dd></div>
      </dl>
    </header>}
    <nav className="flags__tabs" aria-label="Flag collection sections">
      <SiteLink className={!isPieces ? 'is-active' : undefined} aria-current={!isPieces ? 'page' : undefined} to={flagPlaceParams({ tab: 'flags' })}>Flags{isPieces && <span>{counts.flags}</span>}</SiteLink>
      <SiteLink className={isPieces ? 'is-active' : undefined} aria-current={isPieces ? 'page' : undefined} to={flagPlaceParams({ tab: 'pieces' })}>Artwork pieces <span>{COMPONENTS.length}</span></SiteLink>
    </nav>
    {isPieces && <p className="flags__section-note">Symbols and lettering used on the flags, with sources.</p>}
    <div className="flags__filters">
      <label className="flags__search">Search {isPieces ? 'pieces' : 'flags'}<input type="search" value={place.query} onChange={(event) => onFilter({ query: event.target.value })} placeholder={isPieces ? 'Symbol or organization' : 'Name, place or organization'} /></label>
      {!isPieces && <>
        <label>Type<select value={place.category} onChange={(event) => onFilter({ category: event.target.value })}>
          <option value="all">All types</option>{FLAG_CATEGORIES.map((category) => {
            const count = FLAGS.filter((flag) => flag.category === category.id).length
            return <option key={category.id} value={category.id} disabled={!count}>{category.label} ({count})</option>
          })}
        </select></label>
        <label>Artwork<select value={place.format} onChange={(event) => onFilter({ format: event.target.value })}>
          <option value="all">All artwork</option><option value="vector">Vectors available</option><option value="raster">With raster reference</option><option value="reconstruction">Reconstructed vectors</option><option value="pieces">With reusable pieces</option>
        </select></label>
      </>}
    </div>
    <div className="flags__results-bar"><p role="status">{isPieces ? `${pieces.length} artwork pieces` : filtered.length === FLAGS.length ? '' : `${filtered.length} of ${FLAGS.length} flags`}</p>{isPieces ? <DownloadSelection pieces={pieces} /> : <DownloadSelection flags={filtered} />}</div>
    {(isPieces ? pieces.length : filtered.length) ? <ul className="flags__grid">
      {isPieces ? pieces.map((piece) => <PieceCard key={piece.id} piece={piece} place={place} />) : filtered.map((flag) => <FlagCard key={flag.id} flag={flag} place={place} />)}
    </ul> : <div className="flags__empty"><h3>No matches</h3><p>Try a broader name or clear the filters.</p><button type="button" className="button" onClick={() => onFilter({ query: '', category: 'all', format: 'all' })}>Clear filters</button></div>}
    <footer className="flags__footer"><p>Source vectors, community drawings and reconstructions are identified separately. Open a flag to compare its SVG with the available source images. Grant and publication dates describe their sources.</p></footer>
  </main>
}

const Components = ({ flag, place }) => !flag.components?.length ? null : <section className="panel flags__pieces" aria-labelledby="flag-pieces-title">
  <h3 id="flag-pieces-title">Pieces for this flag</h3>
  <ul>{flag.components.map((reference, index) => {
    const component = componentById(reference.id)
    const piece = { ...component, ...reference }
    return <li key={reference.id ?? `${reference.file}-${index}`}>
      {piece.file && <FlagImage file={piece.file} darkBackground={piece.darkBackground} />}
      <div><h4>{component ? <SiteLink to={flagPlaceParams({ ...place, id: null, tab: 'pieces', component: component.id })}>{reference.label ?? component.title}</SiteLink> : reference.label ?? reference.title}</h4>
        <p>{reference.notes ?? component?.summary}</p>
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
  return <figure className="flags__hero">
    <FlagImage key={artwork.file} file={artwork.file} title={flag.title} eager darkBackground={artwork.darkBackground} />
    <figcaption>
      {reference && isVector(flag.artwork) && <div className="flags__compare" role="group" aria-label="Compare artwork">
        <button type="button" aria-pressed={!showReference} onClick={() => setShowReference(false)}>Vector</button>
        <button type="button" aria-pressed={showReference} onClick={() => setShowReference(true)}>Reference</button>
      </div>}
      <div aria-live="polite">
        {showReference ? reference.label ?? reference.title : ARTWORK_LABELS[artwork.kind]} · {formatLabel(artwork)}
        <ArtworkCredit artwork={artwork} />
      </div>
    </figcaption>
  </figure>
}

const FlagDetail = ({ flag, place }) => {
  const current = useRef(null)
  useEffect(() => { current.current?.focus({ preventScroll: true }) }, [flag.id])
  return <main className="flags flags--detail" aria-labelledby="flag-title">
    <Breadcrumbs label="Flags" currentRef={current} steps={[{ label: 'Flags', to: indexParams(place) }, { label: flag.title }]} />
    <div className="flags__detail-top">
      <FlagPreview key={flag.id} flag={flag} />
      <header className="flags__detail-intro">
        <p className="flags__eyebrow">{categoryLabel(flag.category)} · {EVIDENCE_LABELS[flag.evidence]}</p>
        <h2 id="flag-title">{flag.title}</h2>
        {adoptionLabel(flag) && <p className="flags__date">{adoptionLabel(flag)}{flag.adoption?.source && <> · <ExternalLink href={flag.adoption.source.url}>{flag.adoption.source.title}</ExternalLink></>}</p>}
        {flag.dateNote && <p className="flags__date">{flag.dateNote}</p>}
        <p>{flag.summary}</p>
        <RelatedObjects place={{ view: 'flags', flag: flag.id }} />
        <div className="flags__actions"><FileLink item={flag.artwork} className="button button--primary" filename={`${flag.id}.${flag.artwork.format}`} /><button type="button" className="button" onClick={() => downloadCatalogue([flag])}>Download record</button></div>
        {flag.artwork.method && <p className="flags__method">{flag.artwork.method}</p>}
        {flag.related?.length > 0 && <nav className="flags__related" aria-label="Related collection records">{flag.related.map((item, index) => <CollectionLink key={`${item.url}-${index}`} item={item} />)}</nav>}
      </header>
    </div>
    <div className="flags__detail-columns">
      <div>
        {flag.reconstruction && <section className="panel flags__reconstruction" aria-labelledby="flag-reconstruction-title">
          <h3 id="flag-reconstruction-title">{RECONSTRUCTION_LABELS[flag.reconstruction.status] ?? 'Reconstruction notes'}</h3>
          <p>{flag.reconstruction.notes}</p>
          {flag.reconstruction.missing?.length > 0 && <><h4>Still needed</h4><ul>{flag.reconstruction.missing.map((item) => <li key={item}>{item}</li>)}</ul></>}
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
        <figcaption><h4>{reference.label ?? reference.title}</h4>{reference.notes && <p>{reference.notes}</p>}{(reference.credit || reference.license) && <ArtworkCredit artwork={reference} />}{reference.sourceUrl && <ExternalLink href={reference.sourceUrl}>Source</ExternalLink>}{reference.file && <FileLink item={reference} label="Download reference" className="flags__text-link" />}</figcaption>
      </figure>)}</div>
    </section>}
  </main>
}

const ComponentDetail = ({ component, place }) => {
  const flags = FLAGS.filter((flag) => flag.components?.some((piece) => piece.id === component.id))
  const current = useRef(null)
  useEffect(() => { current.current?.focus({ preventScroll: true }) }, [component.id])
  return <main className="flags flags--detail" aria-labelledby="piece-title">
    <Breadcrumbs label="Artwork pieces" currentRef={current} steps={[{ label: 'Artwork pieces', to: flagPlaceParams({ tab: 'pieces', query: place.query }) }, { label: component.title }]} />
    <div className="flags__detail-top">
      <figure className="flags__hero"><FlagImage file={component.file} title={component.title} eager darkBackground={component.darkBackground} /><figcaption><ArtworkCredit artwork={component} /></figcaption></figure>
      <header className="flags__detail-intro"><p className="flags__eyebrow">{ARTWORK_LABELS[component.kind] ?? 'Reusable artwork'} · {component.format?.toUpperCase()}</p><h2 id="piece-title">{component.title}</h2><p>{component.summary}</p>
        <div className="flags__actions"><FileLink item={component} className="button button--primary" /></div>
        {component.method && <p className="flags__method">{component.method}</p>}
        <p className="flags__section-note">Use this artwork with the layout and colours documented for the particular flag. A component alone does not establish a flag design.</p>
        {component.related?.length > 0 && <nav className="flags__related" aria-label="Related artwork">{component.related.map((item, index) => <CollectionLink key={`${item.url}-${index}`} item={item} />)}</nav>}
      </header>
    </div>
    {flags.length > 0 && <section className="flags__component-flags"><h3>Flags with this piece</h3><ul className="flags__grid">{flags.map((flag) => <FlagCard key={flag.id} flag={flag} place={{}} />)}</ul></section>}
    <section className="panel flags__sources"><h3>Sources</h3><SourceList sources={component.sources ?? [{ title: 'Artwork source', url: component.sourceUrl }].filter((source) => source.url)} /></section>
  </main>
}

export const FlagsView = () => {
  const [place, setPlace] = useState(readFlagPlace)
  const flag = flagById(place.id)
  const component = componentById(place.component)
  useEffect(() => {
    setDocumentMeta({ title: documentTitle(flag?.title ?? component?.title, 'Flags'), description: flag?.summary ?? component?.summary ?? DESCRIPTION })
  }, [flag, component])
  // App remounts the view for Back/Forward and SiteLink transitions; edits to filters replace
  // the current entry, so Back returns to the collection with its filters intact.
  const changeFilter = (patch) => {
    const next = { ...place, ...patch }
    setPlace(next)
    if (globalThis.location) writeHistory(flagPlaceUrl(globalThis.location.href, next), { replace: true })
  }
  if (flag) return <FlagDetail flag={flag} place={place} />
  if (component) return <ComponentDetail component={component} place={place} />
  if (place.id || place.component) return <main className="flags flags__empty"><h2>Record not found</h2><p>This address does not identify a flag or artwork piece in the collection.</p><SiteLink to={{ view: 'flags' }} className="button">Browse the flags collection</SiteLink></main>
  return <FlagsIndex place={place} onFilter={changeFilter} />
}
