import { useRef, useState } from 'react'
import { downloadBlob } from '../export/exportLogo.js'
import { ArtworkReview, ReviewFilter, reviewLabels, useArtworkReview } from '../site/ArtworkReview.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { assetUrl } from './collectedCollections.js'
import { VECTOR_METHODS, VECTOR_REVIEW, vectorBundle, vectorFiles } from './vectorReview.js'
import './vectorReview.css'

const filename = (path) => path.split('/').pop()

const sourceLink = (item) => [item.sourceUrl, item.sourcePage].find((url) => /^https?:\/\//.test(url))
const Comparison = ({ row, enlarge, status }) => {
  const { name, asset, option, basis } = row
  return (
    <article className="vector-card">
      <header>
        <h3>{name}</h3>
        <p className="gallery__note">{asset.label}{enlarge && ' · ' + reviewLabels[status || 'pending']}</p>
      </header>
      <div className="vector-card__pair">
        <figure>
          <figcaption>{asset.format === 'svg' ? 'Hybrid SVG' : asset.format.toUpperCase()}</figcaption>
          <img loading="lazy" src={assetUrl(asset.preview || asset.file)} alt={asset.label} data-dark={asset.darkBackground || undefined} />
        </figure>
        <figure>
          <figcaption>{VECTOR_METHODS[option.kind]}</figcaption>
          <img loading="lazy" src={assetUrl(option.file)} alt={`${name} · ${VECTOR_METHODS[option.kind]}`} data-dark={option.dark} />
        </figure>
      </div>
      <div>
        <p className="gallery__note"><strong>Method</strong> · {option.note}</p>
        <p className="vector-card__basis">
          {sourceLink(asset) && <a href={sourceLink(asset)} target="_blank" rel="noreferrer">Original reference</a>}
          {asset.sourceLocator && ' · ' + asset.sourceLocator}
          {sourceLink(basis) && sourceLink(basis) !== sourceLink(asset) && <>
            {' · '}<a href={sourceLink(basis)} target="_blank" rel="noreferrer">Vector reference</a>
            {basis.sourceLocator && ' · ' + basis.sourceLocator}
          </>}
        </p>
        <p className="vector-card__basis">
          Based on <a href={assetUrl(basis.file)} download>{filename(basis.file)}</a>
          {basis.creator && ` · ${basis.creator}`}
          {basis.license_url && <> · <a href={basis.license_url}>{basis.license}</a></>}
        </p>
      </div>
      <div className="row gallery__asset-downloads">
        <a className="button" href={assetUrl(option.file)} download>Download SVG</a>
        <a className="button button--ghost" href={assetUrl(asset.file)} download>Source file</a>
        {enlarge && <button className="button button--ghost" type="button" onClick={enlarge}>Enlarge</button>}
      </div>
    </article>
  )
}

export const VectorReview = ({ onHome }) => {
  const [query, setQuery] = useState('')
  const [method, setMethod] = useState('')
  const [queue, setQueue] = useState([])
  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState('')
  const review = useArtworkReview('logos')
  const selected = queue[index]
  const dialog = useRef(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const needle = query.trim().toLowerCase()
  const rows = VECTOR_REVIEW.filter(({ name, shortName, asset, option }) =>
    (!method || option.kind === method) &&
    (!status || status === (review.records[asset.id]?.status || 'pending')) &&
    [name, shortName, asset.label, asset.file].some((value) => value?.toLowerCase().includes(needle))
  )
  const open = (at) => {
    setQueue(rows)
    setIndex(at)
    dialog.current.showModal()
    dialog.current.scrollTop = 0
  }
  const step = (by) => {
    if (!queue[index + by]) return
    setIndex(index + by)
    dialog.current.scrollTop = 0
  }
  const count = vectorFiles(rows).length
  const download = async () => {
    setError('')
    setBusy(true)
    try {
      downloadBlob(await vectorBundle(rows), 'bc-logo-vectors.zip')
    } catch {
      setError('The ZIP could not be completed. Retry or download an individual SVG below.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="gallery vector-review">
      <nav className="gallery__crumbs" aria-label="Gallery">
        <button type="button" className="gallery__back" onClick={onHome}>← All logos</button>
        <span aria-hidden="true">/</span><span aria-current="page">Raster review</span>
        <SiteLink to={{ view: 'badges', review: 'artwork' }}>Review badges</SiteLink>
      </nav>
      <header className="gallery__collection-head">
        <div>
          <h2 className="gallery__collection-heading">Raster and vector comparisons</h2>
          <p className="gallery__note">
            This review includes archived scans. Compare each source on the left with its SVG on the right.
            Adaptations, traces and redraws are reconstructions. Check approximations and partial artwork
            against a better source before use.
          </p>
        </div>
        <button className="button" type="button" disabled={busy || !count} onClick={download}>
          {busy ? 'Preparing ZIP…' : `Download ZIP · ${count} SVG${count === 1 ? '' : 's'}`}
        </button>
      </header>
      {error && <p role="alert">{error}</p>}
      <div className="vector-review__tools">
        <input type="search" aria-label="Search logos" placeholder="Search names or files" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select aria-label="Vector method" value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="">All methods</option>
          {Object.entries(VECTOR_METHODS).map(([key, label]) =>
            <option value={key} key={key}>{label} ({VECTOR_REVIEW.filter(({ option }) => option.kind === key).length})</option>
          )}
        </select>
        <ReviewFilter value={status} onChange={setStatus} />
        <button type="button" className="button" disabled={!rows.length} onClick={() => open(0)}>Review results</button>
        <span role="status">{rows.length} of {VECTOR_REVIEW.length} specimens</span>
      </div>
      {!rows.length && <p className="gallery__intro">No matches. Try a shorter name or clear the filters.</p>}
      <div className="gallery__list">
        {rows.map((row, at) => (
          <Comparison key={row.asset.id} row={row} status={review.records[row.asset.id]?.status} enlarge={() => open(at)} />
        ))}
      </div>
      <dialog ref={dialog} aria-label="Enlarged comparison" onClose={() => setQueue([])} onKeyDown={(e) => {
        if (e.target.closest('input, select, textarea') || e.metaKey || e.ctrlKey || e.altKey) return
        if (e.key === 'ArrowLeft') step(-1)
        if (e.key === 'ArrowRight') step(1)
      }}>
        <nav aria-label="Comparison results">
          <button className="button" type="button" onClick={() => dialog.current.close()}>Close</button>
          <span aria-live="polite">{index + 1} of {queue.length}</span>
          <button className="button" type="button" disabled={!index} onClick={() => step(-1)}>Previous</button>
          <button className="button" type="button" disabled={!queue[index + 1]} onClick={() => step(1)}>Next</button>
        </nav>
        {selected && <div className="vector-review__detail">
          <Comparison row={selected} />
          <ArtworkReview review={review} id={selected.asset.id} />
        </div>}
      </dialog>
    </div>
  )
}
