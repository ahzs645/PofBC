import { SiteLink } from '../site/navigation.jsx'
import { ExternalLink } from '../site/SourceList.jsx'
import { ARTWORK_LABELS, artworkKind, logoForRecord } from './artwork.js'
import deltaBadge from '../arms/artwork/cha-2322-badge-2.webp'

const sourcePath = (file) => `${import.meta.env.BASE_URL}${file}`
export const Preview = ({ record }) => {
  const logo = logoForRecord(record)
  const file = logo ? sourcePath(logo.file) : record.id === 'delta-police' ? deltaBadge : null
  return file && <span className="police-art__preview" data-ground={logo?.sourceGround}>
    <img loading="lazy" src={file} alt="" />
  </span>
}

export function PoliceArtwork({ record }) {
  const art = record.artwork
  const logo = logoForRecord(record)
  const label = ARTWORK_LABELS[artworkKind(record)]
  return <section className="police__detail-section police-art" aria-labelledby="police-identity-title">
    <Preview record={record} />
    <div>
      <h4 id="police-identity-title">Identity and artwork · {label}</h4>
      <p className="police__muted">{art.note}</p>
      <div className="police__actions">
        {art.galleryCollection && <SiteLink to={{ view: 'gallery', logos: art.galleryCollection }}>Collected artwork</SiteLink>}
        {logo && <a download href={sourcePath(logo.file)}>Download {logo.format.toUpperCase()}</a>}
        {art.relatedMark && <SiteLink to={{ view: 'gallery', logos: art.relatedMark.collection, mark: art.relatedMark.id }}>{art.relatedMark.label}</SiteLink>}
        {art.armsHolder && <SiteLink to={{ view: 'arms', holder: art.armsHolder }}>Arms and badge</SiteLink>}
        {record.identitySubject && <SiteLink to={{ view: 'gallery', subject: record.identitySubject }}>Identity register</SiteLink>}
        {art.url && <ExternalLink href={art.url}>Artwork source</ExternalLink>}
      </div>
    </div>
  </section>
}

export function ArtworkIndex({ results, onSelect }) {
  const records = results.filter((record) => record.artwork.armsHolder || record.artwork.file)
  const shared = results.find((record) => record.category === 'rcmp')
  if (!records.length) return shared ? <section className="police-art-index">
    <h3>Shared RCMP identity</h3>
    <p>RCMP directory entries share one national signature.</p>
    <PoliceArtwork record={shared} />
  </section> : null
  const vectors = records.filter((record) => artworkKind(record) === 'vector').length
  return <section className="police-art-index" aria-label="Artwork in these results">
    <h3>Police artwork</h3>
    <p>{records.length} {records.length === 1 ? 'record' : 'records'} with artwork · {vectors} with source vectors</p>
    <div className="police-art-index__grid">
      {records.map((record) => <button type="button" key={record.id} onClick={() => onSelect(record.id)}>
        <Preview record={record} />
        <strong>{record.shortName || record.name}</strong>
        <span>{ARTWORK_LABELS[artworkKind(record)]}</span>
      </button>)}
    </div>
  </section>
}
