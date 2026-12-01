import directory from './organizationLinks.json' with { type: 'json' }

/** Attach reviewed current links to an existing atlas or related-body record. */
export const withOrganizationLinks = (body) => {
  const record = Object.hasOwn(directory.organizations, body.id) ? directory.organizations[body.id] : null
  if (!record) return body
  const careers = typeof record.careers === 'string'
    ? { ...directory.recruitment[record.careers], kind: 'shared' }
    : record.careers
  return {
    ...body,
    officialUrl: record.website?.url ?? body.officialUrl,
    officialUrlLabel: record.website?.label,
    careers
  }
}

export const ORGANIZATION_LINKS_CHECKED = directory.checked
