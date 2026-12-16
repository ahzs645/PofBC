import { SiteLink } from '../site/navigation.jsx'
import { groupFlags } from './relationships.js'
import { assetUrl } from './assets.js'
import backlinks from './backlinks.json' with { type: 'json' }
import '../pins/objectLinks.css'

// Read the small generated index on other pages, without loading the register.
export function RelatedFlags({ view, id, mark }) {
  const flags = backlinks[view + '/' + id]?.filter((link) => !mark || !link.mark || link.mark === mark)
  if (!flags?.length) return null
  return <nav className="object-links" aria-label="Related flags">
    <strong>Related flags</strong>
    <div>{groupFlags(flags).map(({ cover: flag, family }) => <SiteLink key={flag.id} to={{ view: 'flags', flag: flag.id }}>
      <img src={assetUrl(flag.file)} loading="lazy" alt="" />
      <span>{family ? family.title + ' · ' + family.designs.length + ' designs' : flag.title}</span>
    </SiteLink>)}</div>
  </nav>
}
