import { useSiteTheme } from '../site/useTheme.js'
import { COLLECTED_DISPLAY } from '../gallery/collectedDisplay.js'
import { ArtworkComparison } from '../site/ArtworkComparison.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { ExternalLink } from '../site/SourceList.jsx'
import { artworkKind, artworkLabel, logoForRecord, reconstructionFor } from './artwork.js'
import deltaBadge from '../arms/artwork/cha-2322-badge-2.webp'

const sourcePath = (file) => `${import.meta.env.BASE_URL}${file}`
const displayFile = (record, theme) => {
  const logo = logoForRecord(record)
  const drawing = reconstructionFor(record)
  if (record.id === 'sub-independent-investigations-office' && theme === 'dark') {
    return COLLECTED_DISPLAY['iio-white-2013'].dark.file
  }
  const id = drawing ? `redrawn-${logo?.id}`
    : record.id === 'new-westminster-police' ? 'new-westminster-police-official-crest-vector'
      : logo?.id ?? logo?.file.split('/').pop().replace(/\.svg$/, '')
  return COLLECTED_DISPLAY[id]?.[theme].file ?? drawing ?? logo?.file
}
export const Preview = ({ record }) => {
  const { name } = useSiteTheme()
  const file = displayFile(record, name)
  return file && <span className="police-art__preview">
    <img loading="lazy" src={sourcePath(file)} alt="" />
  </span>
}

export function PoliceArtwork({ record }) {
  const { name } = useSiteTheme()
  const art = record.artwork
  const logo = logoForRecord(record)
  const drawing = reconstructionFor(record)
  const original = logo ? sourcePath(logo.file) : record.id === 'delta-police' ? deltaBadge : null
  const label = artworkLabel(record)
  return <section className="police__detail-section police-art" aria-labelledby="police-identity-title">
    {drawing
      ? <ArtworkComparison key={drawing} title={record.name} drawing={sourcePath(drawing)}
          preview={sourcePath(displayFile(record, name))} reference={original} reverse={logo?.sourceGround === 'dark'} />
      : <Preview record={record} />}
    <div>
      <h4 id="police-identity-title">Identity and artwork · {label}</h4>
      <p className="police__muted">{art.note}</p>
      {drawing && <p className="police__muted">{record.id === 'nelson-police'
        ? 'The crest is 122 pixels wide in the source. The shield and lettering are approximations.'
        : 'The drawing follows the original image. Small details and shading are approximate.'}</p>}
      <div className="police__actions">
        {drawing && <a download href={sourcePath(drawing)}>Download reconstructed SVG</a>}
        {original && <a download href={original}>Download {drawing && 'original '}{logo?.format.toUpperCase() ?? 'WEBP'}</a>}
        {art.galleryCollection && <SiteLink to={{ view: 'gallery', logos: art.galleryCollection }}>Collected artwork</SiteLink>}
        {record.id === 'saanich-police' && <SiteLink to={{ view: 'gallery', logos: art.galleryCollection, mark: 'saanich-police-horizontal' }}>Horizontal crest and name</SiteLink>}
        {art.relatedMark && <SiteLink to={{ view: 'gallery', logos: art.relatedMark.collection, mark: art.relatedMark.id }}>{art.relatedMark.label}</SiteLink>}
        {art.armsHolder && <SiteLink to={{ view: 'arms', holder: art.armsHolder }}>Arms and badge</SiteLink>}
        {record.identitySubject && <SiteLink to={{ view: 'gallery', subject: record.identitySubject }}>Identity register</SiteLink>}
        {art.url && <ExternalLink href={art.url}>Artwork source</ExternalLink>}
      </div>
      {record.id === 'port-moody-police' && <p className="police__muted">
        The <ExternalLink href="https://www.portmoodypolice.com/media/kgbo3an1/2024-2026-port-moody-police-strategic-plan.pdf#page=1">strategic plan cover</ExternalLink> uses a different colour treatment.{' '}
        <a download href={sourcePath('identity-collected/police/port-moody-plan.svg')}>Download the cover crest SVG</a>
      </p>}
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
  const drawings = records.filter(reconstructionFor).length
  return <section className="police-art-index" aria-label="Artwork in these results">
    <h3>Police artwork</h3>
    <p>{records.length} {records.length === 1 ? 'record' : 'records'} with artwork · {vectors} with source vectors · {drawings} with reconstructions</p>
    <div className="police-art-index__grid">
      {records.map((record) => <button type="button" key={record.id} onClick={() => onSelect(record.id)}>
        <Preview record={record} />
        <strong>{record.shortName || record.name}</strong>
        <span>{artworkLabel(record)}</span>
      </button>)}
    </div>
  </section>
}
