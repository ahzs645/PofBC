/** Keep the occurrence IDs, even when two sightings share the same photo. */
export const photosOf = (patch) => {
  const photos = new Map()
  for (const { id, sourceUrl } of patch.sightings ?? []) {
    const photo = id.replace(/-O\d+$/, '')
    if (!photos.has(photo)) photos.set(photo, { photo, sourceUrl: null, ids: [] })
    const group = photos.get(photo)
    group.ids.push(id)
    group.sourceUrl ??= sourceUrl
  }
  // Older manifests can retain a link on the design alone. Attribute it
  // to a particular image only when the primary occurrence matches.
  for (const group of photos.values()) {
    if (group.ids.includes(patch.id)) group.sourceUrl ??= patch.sourceUrl
  }
  return [...photos.values()]
}

/** A single image, or a separate primary source absent from the list. */
export const primaryLink = (patch, photos) => {
  if (photos.length <= 1) return patch.sourceUrl ?? photos[0]?.sourceUrl ?? null
  return photos.some((p) => p.sourceUrl === patch.sourceUrl) ? null : patch.sourceUrl
}

/** Selected crops can only borrow the source of their own occurrence. */
export const selectedLink = (patch, source) =>
  source.url ?? patch.sightings?.find(({ id }) => id === source.occurrenceId)?.sourceUrl ??
  (patch.id === source.occurrenceId ? patch.sourceUrl : null)
