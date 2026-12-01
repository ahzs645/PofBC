import directory from './organizationLinks.json' with { type: 'json' }

/** Attach reviewed links to an existing organization or Gallery record. */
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
    careers,
    careersSearch: record.careersSearch,
    reference: record.reference,
    galleryStatus: record.galleryStatus
  }
}

export const ORGANIZATION_LINKS_CHECKED = directory.checked
