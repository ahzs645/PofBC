export const OrganizationLinks = ({ body, className = 'gov-links', showCurrent = true, showReference = false }) => {
  const { officialUrl, officialUrlLabel, careers, careersSearch, reference, galleryStatus } = body
  const showWebsite = showCurrent && !(showReference && galleryStatus === 'historical')
  const careersLabel = careers?.label ?? (careers?.kind === 'shared' ? `Careers via ${careers.employer}` : 'Careers')
  const links = [
    showWebsite && officialUrl && { url: officialUrl, label: officialUrlLabel ?? 'Official website' },
    showWebsite && (careers?.url ? { url: careers.url, label: careersLabel } : careersSearch),
    showWebsite && careers?.internal,
    showWebsite && careers?.internal && { url: careers.source, label: 'City careers information' },
    showReference && reference
  ].filter(Boolean)
  if (links.length === 0) return null

  return (
    <p className={className}>
      {links.map(({ url, label }, index) => (
        <span key={label}>
          {index > 0 && ' · '}
          <a href={url} target="_blank" rel="noreferrer">{label}</a>
        </span>
      ))}
    </p>
  )
}
