// A logo directory with a view of its own (siblingDirectories.js), as a section of the gallery's
// first page: the same heading, "View all" and four cards as the gallery's own categories.
import { CollectionTile } from '../site/CollectionTile.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { assetUrl } from './collectedCollections.js'
import { logoScale } from './tileArt.js'

export function SiblingDirectory({ directory: { id, label, to, sample }, theme }) {
  return (
    <section className="gallery__shelf gallery__category gallery__sample" aria-labelledby={`category-${id}`}>
      <div className="gallery__category-head">
        <h2 id={`category-${id}`} className="gallery__category-title">{label}</h2>
        <SiteLink className="gallery__see-all" aria-label={`View all ${label}`} to={to}>
          View all <span aria-hidden="true">→</span>
        </SiteLink>
      </div>
      <div className="gallery__collections">
        {sample.map((record) => (
          <CollectionTile key={record.id} as={SiteLink} to={record.to} label={record.label} aria-label={`Open ${record.label}`}
            cover={(
              <span className="gallery__art gallery__art--cover" data-ground="page">
                <img className="gallery__collected-image gallery__collected-image--clean" src={assetUrl(record.art[theme === 'dark' ? 'dark' : 'light'])}
                  data-plate={record.plate && record.plate === theme ? '' : undefined} alt="" loading="lazy" style={{ '--logo-scale': logoScale(record.aspect) }} />
              </span>
            )} />
        ))}
      </div>
    </section>
  )
}
