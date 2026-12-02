import { postingLinks } from '../careers/postingLinks.js'

export const OrganizationLinks = ({ body, className = 'gov-links', showCurrent = true, showReference = false }) => {
  const { officialUrl, officialUrlLabel, careers, careersSearch, reference, galleryStatus } = body
  const showWebsite = showCurrent && !(showReference && galleryStatus === 'historical')
  const careersLabel = careers?.label ?? (careers?.kind === 'shared' ? `Careers via ${careers.employer}` : 'Careers')
  const boards = postingLinks(careers)
  const links = [
    showWebsite && officialUrl && { url: officialUrl, label: officialUrlLabel ?? 'Official website' },
    ...(showWebsite ? boards : []),
    showWebsite && !boards.length && (careers?.url ? { url: careers.url, label: careersLabel } : careersSearch),
    showReference && reference
  ].filter(Boolean)
  if (links.length === 0) return null

  return (
    <p className={className}>
      {links.map(({ url, label }, index) => (
        <span key={url}>
          {index > 0 && ' · '}
          <a href={url} target="_blank" rel="noreferrer">{label}</a>
        </span>
      ))}
    </p>
  )
}
