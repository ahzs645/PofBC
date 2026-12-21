import { datesInText } from '../site/dates.js'
import { assetUrl } from './collectedCollections.js'

/** Dated objects are context; they do not count as accepted corporate logo artwork. */
export const IdentityHistoricalArtifacts = ({ artifacts = [] }) => {
  if (!artifacts.length) return null
  return <section className="identity-historical-artifacts" aria-labelledby="identity-historical-artifacts">
    <h3 id="identity-historical-artifacts" className="identity-heading">Historical artifacts</h3>
    {artifacts.map((artifact) => <figure key={artifact.id} className="identity-artifact">
      <a className="identity-artifact__image" href={assetUrl(artifact.file)} target="_blank" rel="noreferrer" aria-label={`Open image: ${artifact.label}`}>
        <img src={assetUrl(artifact.file)} alt={`${artifact.label}, issued by ${artifact.issuer}`} width={artifact.width} height={artifact.height} loading="lazy" decoding="async" />
      </a>
      <figcaption>
        <h4>{artifact.label}</h4>
        <p className="identity-artifact__date"><time dateTime={artifact.date}>{datesInText(artifact.dateLabel)}</time> · {artifact.period}</p>
        <p>{datesInText(artifact.note)}</p>
        <p className="identity-muted">{datesInText(artifact.credit)}</p>
        <div className="identity-actions">
          <a className="identity-action" href={artifact.sourceUrl} target="_blank" rel="noreferrer">Open archival record</a>
          <a className="identity-action" href={assetUrl(artifact.file)} download>Download original {artifact.format.toUpperCase()}</a>
        </div>
      </figcaption>
    </figure>)}
  </section>
}
