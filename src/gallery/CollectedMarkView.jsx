import { ArtworkComparison } from '../site/ArtworkComparison.jsx'
import { RelatedArtwork } from './RelatedArtwork.jsx'
import { additionalSources } from './artworkRelationships.js'
import { comparisonFor } from './comparisonSources.js'
import frames from './reconstructionFrames.json' with { type: 'json' }

import { datesInText, formatDate } from '../site/dates.js'
import { Disclosure } from '../site/Disclosure.jsx'
import { InfoDialog } from '../site/ui/InfoDialog.jsx'
import { useState } from 'react'
import { adoptionOf, assetUrl, parseSpecimenDate, specimenDateOf } from './collectedCollections.js'
import { collectedDetailPreview, defaultCollectedAsset } from './tileArt.js'
import { PreviewBackground } from './PreviewBackground.jsx'
import { ProgramPlacement } from './ProgramPlacement.jsx'
import { useSiteTheme } from '../site/useTheme.js'
import { CollectedPaletteView } from './CollectedPaletteView.jsx'
import { holdScrollFrom } from '../site/holdScroll.js'
import vectorOptions from './vectorOptions.json' with { type: 'json' }
import logoSources from './logoSources.json' with { type: 'json' }

const PublishedSources = ({ designId }) => {
  const sources = [...(logoSources[designId] ?? []), ...additionalSources(designId)]
    .filter(({ url }, index, rows) => rows.findIndex(row => row.url === url) === index)
  if (!sources.length) return null
  return (
    <Disclosure summary="Published sources">
      <dl className="gallery__asset-source">
        {sources.map(({ relation, label, url, file }) => (
          <div key={url}>
            <dt>{relation}</dt>
            <dd>
              <a href={url} target="_blank" rel="noreferrer">{datesInText(label)}</a>
              {file && <><br /><a href={assetUrl(file)} download>Download archived {file.split('.').pop().toUpperCase()}</a></>}
            </dd>
          </div>
        ))}
      </dl>
    </Disclosure>
  )
}

/**
 * A collected mark. For a logo held in several layouts or colours, `setup` is the version open,
 * `choices` its controls and `title` the logo's name; one held as a single entry has its own.
 */
export const CollectedMarkView = ({ entry, setup, choices, title }) => entry.paletteGroup
  ? <CollectedPaletteView key={entry.id} entry={entry} choices={choices} title={title} />
  : <SourceMarkView entry={entry} setup={setup} choices={choices} title={title} />

/** How the file was made and what the preview does to it, for the "i" beside the name. */
export const AboutArtwork = ({ asset, display, theme }) => (
  <dl className="gallery__facts">
    <div><dt>Artwork</dt><dd>{asset.preliminary ? 'Preliminary drawing. ' : asset.reconstruction && !asset.recreated && 'Reconstruction. '}{datesInText(asset.fidelityNote)}</dd></div>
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
          : 'Trimmed to the logo, in its own colours.'}{display.dropsGround ? ' The filled background behind it is left out; the original file keeps it.' : ''}{display.field ? ' Parts that would vanish into the page are set on a white field cut to the logo’s own outline, standing in for the paper it was printed on.' : ''}</dd></div>
    )}
  </dl>
)

const SourceMarkView = ({ entry, setup, choices, title }) => {
  const [chosen, setVersion] = useState(() => {
    const params = new URLSearchParams(globalThis.location?.search ?? '')
    const requested = params.get('mark')
    // A design link opens its default artwork. Individual alternate versions remain selectable.
    if (params.get('mark-file') !== '1' && (requested === entry.id || (requested && requested === entry.asset.reconstructionOf))) return null
    return entry.versions?.find((each) => each.id === requested)?.id ?? null
  })
  const version = setup ? setup.version : chosen
  const { name: siteTheme } = useSiteTheme()
  const [white, setWhite] = useState(false)
  const theme = white ? 'light' : siteTheme
  const asset = entry.versions?.find((each) => each.id === version) ?? defaultCollectedAsset(entry, theme)
  const { drawing: reconstruction, original, frameId, frame, crop, paper, reverse, note: comparisonNote } = comparisonFor(entry, asset) ?? {}
  const study = !entry.asset.isVector && vectorOptions[asset.id]
  const specimenDate = parseSpecimenDate(specimenDateOf(asset))
  // A reprint's own date, beside the use it reports.
  const reprintDate = asset.sourceReproduction && asset.historicalDateLabel && parseSpecimenDate(asset.specimenDate ?? asset.sourceDate)
  const adoption = adoptionOf(asset) ?? entry.versions?.map(adoptionOf).find(Boolean)
  const dateLabel = adoption ? `${adoption.verb} ${adoption.label}${specimenDate ? ` · this file ${formatDate(specimenDate.label)}` : ''}`
    : reprintDate && 'useDate' in asset ? `${asset.historicalDateLabel} · reproduced ${formatDate(reprintDate.label)}`
    : !specimenDate ? 'Logo dates unestablished'
    : asset.reconstructionDate ? `Reconstructed ${formatDate(asset.reconstructionDate)} · specimen dated ${formatDate(specimenDate.label)}`
    : reprintDate ? `${asset.historicalDateLabel} · reproduced ${formatDate(reprintDate.label)}`
    : `Seen ${formatDate(specimenDate.label)}`
  const { display, file, ground, themed } = collectedDetailPreview(asset, theme, Boolean(version))
  const redrawing = asset.recreated ? 'Recreated from the held artwork' : 'Reconstruction'
  const artworkType = asset.isVector ? 'Vector artwork' : asset.format === 'svg' ? 'Contains bitmap artwork' : 'Image'
  const vectorAdaptation = asset.evidenceType === 'adaptation-of-source-vector'
  const extractedArtwork = Boolean(asset.extraction?.pdfBounds || asset.extraction?.method)
  const colourSource = {
    'website-colours-on-source-vector': 'website',
    'publication-colours-on-source-vector': 'publication'
  }[asset.evidenceType]
  const downloadLabel = asset.preliminary ? 'Download preliminary drawing' : colourSource ? `Download ${colourSource}-colour` : asset.recreated ? 'Download recreated logo' : asset.reconstruction ? 'Download reconstruction'
    : vectorAdaptation ? 'Download' : extractedArtwork ? 'Download source artwork' : 'Download original'
  const downloadNote = asset.preliminary ? 'This drawing is an approximation. Select the published image to compare it.'
    : colourSource ? `The SVG download uses the ${colourSource} colours.` : asset.recreated
    ? 'Composed from the unaltered parts of the held vector. It is not a file the publisher supplied.' : asset.reconstruction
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
          <div className="ui-titled">
            <h2>{title ?? entry.label}</h2>
            <InfoDialog title="About this artwork">
              <AboutArtwork asset={asset} display={display} theme={theme} />
            </InfoDialog>
          </div>
          <p className="gallery__note">{title && title !== entry.label && `${entry.label} · `}{dateLabel}</p>
        </div>
        <span className="gallery__asset-format">{asset.format.toUpperCase()} · {asset.preliminary ? 'Preliminary drawing · ' : asset.reconstruction ? `${redrawing} · ` : ''}{artworkType}</span>
      </header>
      {choices ?? (entry.versions && (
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
      ))}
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
      <p>{datesInText(asset.notes)}</p>
      <RelatedArtwork id={entry.id} />
      {reconstruction?.references?.map(({ label, url }) => <p className="gallery__note" key={url}>
        <a href={url} target="_blank" rel="noreferrer">{datesInText(label)}</a>
      </p>)}
      {original && (frame || frames[frameId]) && <Disclosure summary={reconstruction.badgeDetail ? 'Compare the arms with the full badge'
        : original.url ? 'Compare the reconstruction with its reference'
        : reconstruction.reconstruction ? 'Compare the reconstruction with the published image'
          : reconstruction.comparedWith ? 'Compare the original outlines with the printed page'
            : 'Compare the colour adaptation with the published image'}>
        {() => <>
          <p className="gallery__note">{datesInText(reconstruction.versionLabel)} · {datesInText(original.versionLabel)}</p>
          {comparisonNote && <p className="gallery__note">{datesInText(comparisonNote)}</p>}
          <ArtworkComparison key={frameId} source title={entry.label} initialMode="overlay" {...(frame ? { frame, crop, paper } : frames[frameId])}
            reverse={reverse} drawing={assetUrl(reconstruction.file)} reference={original.url ?? assetUrl(original.file)} />
        </>}
      </Disclosure>}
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
      {display && <p className="gallery__note">{downloadNote}</p>}
      {study && (
        <p className="gallery__note">
          <a href={assetUrl(study.file)} download>Download vector study (SVG)</a> · {datesInText(study.note)}
        </p>
      )}
      <ProgramPlacement asset={asset} />
      <PublishedSources designId={entry.id} />
      {entry.documentedLogoSources?.length > 0 && (
        <section aria-label="Logo history and alternate layouts">
          <h3>Logo history and alternate layouts</h3>
          <p>These links open published specimens. Dates describe the sources, not when a logo was adopted.</p>
          <dl className="gallery__asset-source">
            {entry.documentedLogoSources.map(({ label, relation, date, format, note, url, downloadFile }) => (
              <div key={url}>
                <dt>{relation}{date && ` · ${datesInText(date)}`}</dt>
                <dd><a href={url} target="_blank" rel="noreferrer">{label}</a> · {format}<br />{note}{downloadFile && <><br /><a href={assetUrl(downloadFile)} download>Download existing SVG</a></>}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      <dl className="gallery__asset-source">
        <div><dt>Source</dt><dd>{asset.publisher}{asset.sourceFile ? ` · ${asset.sourceFile}` : ''}</dd></div>
        <div><dt>Collected</dt><dd>{formatDate(asset.observedDate)}</dd></div>
        {!specimenDate && asset.sourceDate && <div><dt>Source-date context</dt><dd>{parseSpecimenDate(asset.sourceDate) ? formatDate(asset.sourceDate) : asset.sourceDate}</dd></div>}
        {asset.sourceCreator && <div><dt>Original artwork</dt><dd>{asset.sourceCreator}</dd></div>}
        {asset.creator && <div><dt>Credit</dt><dd>{asset.creator}</dd></div>}
        {asset.license && <div><dt>Source licence</dt><dd>{asset.license_url ? <a href={asset.license_url} target="_blank" rel="noreferrer">{asset.license}</a> : asset.license}</dd></div>}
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
