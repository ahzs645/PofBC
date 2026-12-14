import { Disclosure } from '../site/Disclosure.jsx'
import { VECTOR_METHODS, VECTOR_REVIEW } from './vectorReview.js'
import { useState } from 'react'
import { adoptionOf, assetUrl, parseSpecimenDate } from './collectedCollections.js'
import { collectedDetailPreview, defaultCollectedAsset } from './tileArt.js'
import { PreviewBackground } from './PreviewBackground.jsx'
import { ProgramPlacement } from './ProgramPlacement.jsx'
import { useSiteTheme } from '../site/useTheme.js'
import { CollectedPaletteView } from './CollectedPaletteView.jsx'
import { holdScrollFrom } from '../site/holdScroll.js'
import sourceChecks from './logoSourceChecks.json' with { type: 'json' }

// A check can be a failed request or a different design. Keep these findings
// separate from the selectable artwork and from the dates of published sightings.
const LogoSourceChecks = ({ designId }) => {
  const review = sourceChecks[designId]
  if (!review) return null
  const directory = 'identity-collected/logo-review'
  return (
    <Disclosure summary={`Source review · ${review.findings.length} findings`}>
      <div className="row gallery__asset-downloads">
        <a href={assetUrl(`${directory}/BC-16-revised-comparisons.pdf#page=${review.page}`)} target="_blank" rel="noreferrer">
          Compare revisions (PDF, p. {review.page})
        </a>
        <a href={assetUrl(`${directory}/BC-16-source-checks.csv`)} download>Download all 73 findings (CSV)</a>
      </div>
      <dl className="gallery__asset-source">
        {review.findings.map(({ relation, label, finding, url, file }) => (
          <div key={url}>
            <dt>{relation}</dt>
            <dd>
              <a href={url} target="_blank" rel="noreferrer">{label}</a>
              <br />{finding}
              {file && <><br /><a href={assetUrl(file)} download>Download archived {file.split('.').pop().toUpperCase()}</a></>}
            </dd>
          </div>
        ))}
      </dl>
    </Disclosure>
  )
}

/** A recovered mark is displayed in its source format; raster files stay raster. */
export const CollectedMarkView = ({ entry }) => entry.paletteGroup
  ? <CollectedPaletteView entry={entry} />
  : <SourceMarkView entry={entry} />

const SourceMarkView = ({ entry }) => {
  const [version, setVersion] = useState(() => {
    const requested = new URLSearchParams(globalThis.location?.search ?? '').get('mark')
    // A design link opens its default artwork. Individual alternate versions remain selectable.
    if (requested === entry.id || (requested && requested === entry.asset.reconstructionOf)) return null
    return entry.versions?.find((each) => each.id === requested)?.id ?? null
  })
  const { name: siteTheme } = useSiteTheme()
  const [white, setWhite] = useState(false)
  const theme = white ? 'light' : siteTheme
  const asset = entry.versions?.find((each) => each.id === version) ?? defaultCollectedAsset(entry, theme)
  const option = VECTOR_REVIEW.find((row) => row.asset.id === asset.id)?.option
  const specimenDate = parseSpecimenDate(asset.specimenDate ?? asset.sourceDate)
  const adoption = adoptionOf(asset) ?? entry.versions?.map(adoptionOf).find(Boolean)
  const dateLabel = adoption ? `${adoption.verb} ${adoption.label}${specimenDate ? ` · this file ${specimenDate.label}` : ''}`
    : !specimenDate ? 'Logo dates unestablished'
    : asset.reconstructionDate ? `Reconstructed ${asset.reconstructionDate} · specimen dated ${specimenDate.label}`
    : asset.sourceReproduction && asset.historicalDateLabel ? `${asset.historicalDateLabel} · reproduced ${specimenDate.label}`
    : `Seen ${specimenDate.label}`
  const { display, file, ground, themed } = collectedDetailPreview(asset, theme, Boolean(version))
  const artworkType = asset.isVector ? 'Vector artwork' : asset.format === 'svg' ? 'Contains bitmap artwork' : 'Image'
  const vectorAdaptation = asset.evidenceType === 'adaptation-of-source-vector'
  const extractedArtwork = Boolean(asset.extraction?.pdfBounds || asset.extraction?.method)
  const colourSource = {
    'website-colours-on-source-vector': 'website',
    'publication-colours-on-source-vector': 'publication'
  }[asset.evidenceType]
  const downloadLabel = colourSource ? `Download ${colourSource}-colour` : asset.reconstruction ? 'Download reconstruction'
    : vectorAdaptation ? 'Download' : extractedArtwork ? 'Download source artwork' : 'Download original'
  const downloadNote = colourSource ? `The SVG download uses the ${colourSource} colours.` : asset.reconstruction
    ? 'The download is the reconstruction, not original artwork.'
    : vectorAdaptation ? 'The SVG download uses this version’s inks on a transparent canvas.'
    : extractedArtwork ? `The source artwork is available to download as ${asset.format.toUpperCase()}.` : 'The original file is available to download as published.'
  const preview = (
    <PreviewBackground white={white} onToggle={() => setWhite(!white)}>
      <div className={`gallery__recovered-preview${themed ? ' gallery__recovered-preview--clean' : ''}`}
        data-transparent={asset.previewBackground === 'transparent' || undefined}
        data-dark={!themed && asset.darkBackground || undefined}>
        <img src={assetUrl(file)} alt={asset.pose ? `${entry.label}, ${asset.pose}` : entry.label} data-preview-ground={ground ?? (white && !themed && asset.darkBackground ? 'dark' : undefined)} />
      </div>
    </PreviewBackground>
  )
  return (
    <section className="gallery__recovered">
      <header className="gallery__head">
        <div>
          <h2>{entry.label}</h2>
          <p className="gallery__note">{dateLabel}</p>
        </div>
        <span className="gallery__asset-format">{asset.format.toUpperCase()} · {asset.reconstruction ? 'Reconstruction · ' : ''}{artworkType}</span>
      </header>
      {entry.versions && (
        <div className="segmented" role="group" aria-label="Version">
          {entry.versions.map((each) => (
            <button
              key={each.id}
              type="button"
              aria-pressed={each.id === asset.id}
              onClick={(event) => {
                if (each.id !== asset.id) holdScrollFrom(event)
                setVersion(each.id)
              }}
            >
              {each.versionLabel}
            </button>
          ))}
        </div>
      )}
      {asset.referenceDetail ? (
        <div className="gallery__reference-pair">
          <figure>
            <figcaption>Reconstruction</figcaption>
            {preview}
          </figure>
          <figure>
            <figcaption>Published detail</figcaption>
            <a className="gallery__recovered-preview" href={asset.sourceUrl} target="_blank" rel="noreferrer" aria-label={`Open published source for ${entry.label}`}>
              <img src={asset.referenceDetail.url ?? assetUrl(asset.referenceDetail.file)} alt={`Published reference for ${entry.label}`} />
            </a>
          </figure>
        </div>
      ) : preview}
      <p>{asset.notes}</p>
      <div className="row gallery__asset-downloads">
        <a className="button" href={assetUrl(asset.file)} download>{downloadLabel} {asset.format.toUpperCase()}</a>
        {display && !display.plate && (
          <a className="button button--ghost" href={assetUrl(display.file)} download>Download displayed SVG</a>
        )}
        {(asset.downloads ?? []).map((extra) => (
          <a key={extra.file} className="button button--ghost" href={assetUrl(extra.file)} download>{extra.label}</a>
        ))}
        {!asset.isVector && asset.preview && asset.preview !== asset.file && (
          <a className="button button--ghost" href={assetUrl(asset.preview)} download>Download PNG preview</a>
        )}
      </div>
      {option && (
        <Disclosure summary={<> Vector option · {VECTOR_METHODS[option.kind]}</>}>
          <div className="gallery__recovered-preview" data-dark={option.dark}>
            <img loading="lazy" src={assetUrl(option.file)} alt={VECTOR_METHODS[option.kind]} />
          </div>
          <p className="gallery__note">{option.note}</p>
          <a href={assetUrl(option.file)} download>Download vector option (SVG)</a>
        </Disclosure>
      )}
      <ProgramPlacement asset={asset} />
      <LogoSourceChecks designId={entry.id} />
      {entry.documentedLogoSources?.length > 0 && (
        <section aria-label="Logo history and alternate layouts">
          <h3>Logo history and alternate layouts</h3>
          <p>These links open published specimens. Dates describe the sources, not when a logo was adopted.</p>
          <dl className="gallery__asset-source">
            {entry.documentedLogoSources.map(({ label, relation, date, format, note, url, downloadFile }) => (
              <div key={url}>
                <dt>{relation}{date && ` · ${date}`}</dt>
                <dd><a href={url} target="_blank" rel="noreferrer">{label}</a> · {format}<br />{note}{downloadFile && <><br /><a href={assetUrl(downloadFile)} download>Download existing SVG</a></>}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      <dl className="gallery__asset-source">
        <div><dt>Source</dt><dd>{asset.publisher}{asset.sourceFile ? ` · ${asset.sourceFile}` : ''}</dd></div>
        <div><dt>Collected</dt><dd>{asset.observedDate}</dd></div>
        {!specimenDate && asset.sourceDate && <div><dt>Source-date context</dt><dd>{asset.sourceDate}</dd></div>}
        <div><dt>Artwork</dt><dd>{asset.reconstruction && 'Reconstruction. '}{asset.fidelityNote}</dd></div>
        {asset.creator && <div><dt>Credit</dt><dd>{asset.creator}</dd></div>}
        {asset.license && <div><dt>Source licence</dt><dd>{asset.license_url ? <a href={asset.license_url} target="_blank" rel="noreferrer">{asset.license}</a> : asset.license}</dd></div>}
        {asset.previewNote && <div><dt>Preview</dt><dd>{asset.previewNote}</dd></div>}
        {display && (
          <div><dt>Shown</dt><dd>{display.preserveCanvas
            ? 'The full artwork is shown with its original margins.'
            : display.fillsHoles
            ? `Trimmed to the logo and, for the ${theme === 'dark' ? 'dark' : 'light'} preview, with the openings knocked out of it filled in, as the publisher prints them, rather than showing the page through.`
            : asset.pose && display.palette
            ? 'The dark preview keeps the original colours and adds a fine edge around the darkest shapes.'
            : display.palette
            ? `Trimmed to the logo and, for the ${theme === 'dark' ? 'dark' : 'light'} preview, redrawn in colours that keep the parts distinct.`
            : display.recoloured
            ? `Trimmed to the logo and, for the ${theme === 'dark' ? 'dark' : 'light'} preview, with ink that would disappear into it reversed or ${theme === 'dark' ? 'lightened' : 'darkened'}.`
            : display.plate
              ? 'Trimmed to the logo and shown in its own colours on a plate, as its overlapping parts cannot be recoloured apart.'
              : 'Trimmed to the logo, in its own colours.'}{display.dropsGround ? ' The filled background behind it is left out; the original file keeps it.' : ''}{display.field ? ' Parts that would vanish into the page are set on a white field cut to the logo’s own outline, standing in for the paper it was printed on.' : ''} {downloadNote}</dd></div>
        )}
        {asset.sourcePage && <div><dt>Publication</dt><dd><a href={asset.sourcePage} target="_blank" rel="noreferrer">View source publication or page</a>{asset.sourceLocator ? ` · ${asset.sourceLocator}` : ''}</dd></div>}
        {entry.brandGuidelines && <div><dt>Brand guidelines</dt><dd><a href={entry.brandGuidelines.url} target="_blank" rel="noreferrer">{entry.brandGuidelines.title}</a></dd></div>}
        {(asset.alsoSeen ?? []).filter((seen) => seen.label && seen.source).map((seen) => (
          <div key={seen.source}><dt>Also published in</dt><dd><a href={seen.source} target="_blank" rel="noreferrer">{seen.label}</a></dd></div>
        ))}
        {asset.sourceUrl && asset.sourceUrl !== asset.sourcePage && <div><dt>{asset.reconstruction ? 'Source reference' : 'Original file'}</dt><dd><a href={asset.sourceUrl} target="_blank" rel="noreferrer">View the source file</a></dd></div>}
      </dl>
    </section>
  )
}
