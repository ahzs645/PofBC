// Resolve an artwork edition first, then a comparison source within that edition.
// Returning the original source object keeps its registered box, caption and identity intact.
const NO_SOURCES = Object.freeze([])

export const resolveReference = (config, editionId, requestedSourceId) => {
  const edition = config?.editions?.[editionId] ?? config
  const sources = Array.isArray(edition?.sources) ? edition.sources : NO_SOURCES
  const selected = sources.length
    ? sources.find(({ id }) => id === requestedSourceId)
      ?? sources.find(({ id }) => id === edition.defaultId)
      ?? sources[0]
    : edition
  const reference = selected?.src && selected?.box ? selected : null
  // Existing unlabelled references retain "Original". A named guide is always a reference.
  const named = Array.isArray(edition?.sources) || Boolean(reference?.label)
  return {
    reference,
    sources,
    sourceId: reference?.id ?? null,
    label: reference?.label ?? (named ? 'Reference' : 'Original'),
    named
  }
}
