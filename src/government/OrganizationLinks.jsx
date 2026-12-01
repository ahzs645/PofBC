export const OrganizationLinks = ({ body, className = 'gov-links' }) => {
  const { officialUrl, officialUrlLabel, careers } = body
  if (!officialUrl && !careers?.url) return null

  return (
    <p className={className}>
      {officialUrl && <a href={officialUrl} target="_blank" rel="noreferrer">{officialUrlLabel ?? 'Official website'}</a>}
      {officialUrl && careers?.url && ' · '}
      {careers?.url && (
        <a href={careers.url} target="_blank" rel="noreferrer">
          {careers.label ?? (careers.kind === 'shared' ? `Careers via ${careers.employer}` : 'Careers')}
        </a>
      )}
    </p>
  )
}
