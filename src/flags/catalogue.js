// The flag register keeps a flag, its available drawing, and the evidence for it separate.
// Community SVGs can become the preferred artwork without replacing the registrar's illustration
// or turning a heraldic grant, a photograph or a file date into an adoption date.
import { collectionLinks, connectedDesigns, familyOf } from './relationships.js'
import existing from './data/existing.json' with { type: 'json' }
import imported from './data/imported.json' with { type: 'json' }
import tourism from './data/tourism.json' with { type: 'json' }
import pieces from './data/components.json' with { type: 'json' }
import rebuilt from './data/rebuilt.json' with { type: 'json' }
import matches from './data/matches.json' with { type: 'json' }

export const FLAG_CATEGORIES = [
  { id: 'provincial', label: 'Provincial' },
  { id: 'historical', label: 'Historical' },
  { id: 'municipal', label: 'Municipal' },
  { id: 'regional', label: 'Regional' },
  { id: 'indigenous', label: 'Indigenous' },
  { id: 'institutional', label: 'Institutions' },
  { id: 'maritime', label: 'Maritime' },
  { id: 'commemorative', label: 'Commemorative' },
  { id: 'tourism', label: 'Tourism' }
]

export const ARTWORK_LABELS = {
  'source-vector': 'Publisher artwork',
  'published-vector': 'Contributor drawing',
  reconstruction: 'Independent reconstruction',
  raster: 'Raster reference'
}
export const EVIDENCE_LABELS = {
  official: 'Official record', documented: 'Documented depiction', reported: 'Reported use', proposed: 'Proposal'
}
export const RECONSTRUCTION_LABELS = {
  rebuilt: 'About this reconstruction', 'not-needed': 'Vector available', ready: 'Pieces available', partial: 'Some pieces available',
  'needs-reference': 'Further reference needed'
}

export const categoryLabel = (id) => FLAG_CATEGORIES.find((category) => category.id === id)?.label ?? id
export const isVector = (artwork) => artwork?.format === 'svg' && artwork.containsRaster !== true && artwork.kind !== 'raster'
const unique = (items, key) => [...new Map(items.map((item) => [key(item), item])).values()]

/** Only explicitly reviewed matches are joined. Similar names alone never merge different flags. */
export const combineFlagRecords = (records, reviewedMatches = []) => {
  const byId = new Map(records.map((record) => [record.id, { ...record }]))
  for (const match of reviewedMatches) {
    const primary = byId.get(match.primaryId)
    const alternate = byId.get(match.alternateId)
    if (!primary || !alternate) throw new Error(`Unknown reviewed flag match: ${match.primaryId} / ${match.alternateId}`)
    const useAlternate = isVector(alternate.artwork) && !isVector(primary.artwork)
    const reference = useAlternate ? primary.artwork : alternate.artwork
    byId.set(primary.id, {
      ...primary,
      artwork: useAlternate ? alternate.artwork : primary.artwork,
      aliases: [...(primary.aliases ?? []), alternate.id, ...(alternate.aliases ?? [])],
      sources: unique([...(primary.sources ?? []), ...(alternate.sources ?? [])], (source) => source.url),
      sourceRecords: [...(primary.sourceRecords ?? []), {
        id: alternate.id, title: alternate.title, organization: alternate.organization,
        dateLabel: alternate.dateLabel, evidence: alternate.evidence, sources: alternate.sources,
        note: match.note
      }, ...(alternate.sourceRecords ?? [])],
      references: unique([
        ...(primary.references ?? []), ...(alternate.references ?? []),
        { ...reference, label: useAlternate ? 'Official source illustration' : (alternate.title ?? 'Alternate source drawing'), notes: [match.note, useAlternate ? primary.dateLabel : alternate.dateLabel].filter(Boolean).join(' ') }
      ], (item) => item.file),
      components: unique([...(primary.components ?? []), ...(alternate.components ?? [])], (item) => item.id ?? item.file ?? item.sourceUrl ?? item.label),
      reconstruction: useAlternate
        ? { status: 'not-needed', notes: 'A published vector is available. The official illustration is retained for comparison.', missing: [] }
        : primary.reconstruction,
      vectorMatchNote: match.note
    })
    byId.delete(alternate.id)
  }
  return [...byId.values()]
}

// Describe the design on a flag page. Original file details travel with the reference.
const designNotes = {
  'commons-quesnel-flag': 'Quesnel’s Goldpan City emblem appears on a yellow field. The waterwheel, gold pan and lettered scroll share their outlines with the Quesnel pin.',
  'commons-powell-river-flag-5653240331': 'A photograph documents this civic arms flag. Folds obscure portions of the arms and lettering.',
  'commons-duncan-flag-2012': 'Five fish surround a view of City Hall and Mount Prevost on a green and blue field.',
  'commons-flag-of-hudson-s-hope-british-columbia': 'Curved white bands cross the green, blue and yellow fields above the district’s lettering.',
  'commons-flag-of-prince-rupert-british-columbia': 'The red arch comes from the city logo. Two smaller arches complete the rainbow between the mountains. The city’s stacked wordmark appears here on one line. Dates of use are uncertain.',
  'commons-flag-of-kamloops-canada': 'The city arms sit beneath the curved city name on a red and white flag.',
  'commons-flag-of-surrey-canada': 'Blue waves on a white field meet the white waves on Surrey’s civic shield.',
  'commons-port-clements-flag': 'The village’s round maple leaf emblem sits between two red panels.',
  'commons-flag-of-victoria-canada': 'Victoria’s coat of arms and motto appear on a light blue field.',
  'commons-ca-bckst': 'The regional district’s mountain and wordmark sit between two green bands.',
  'spirit-of-bc-campaign-flag': 'The Olympic-era campaign flag pairs four colourful figures with the Spirit of BC name. The same artwork appears in a stacked arrangement on the pin.',
  'spirit-of-bc-community-committees-flag': 'This version adds a rule and the words “Community Committees” below the campaign name. It shares the pin’s four figures and lettering.'
}

// Keep each source file intact. A changed reference needs review before reusing its drawing.
const withReconstruction = (flag) => {
  const drawing = rebuilt[flag.id]
  const original = flag.artwork
  if (!drawing || isVector(original)) return flag
  const { referenceSha256, elements = [], ...geometry } = drawing
  if (referenceSha256 !== original.sha256) throw new Error(`Changed flag reference for ${flag.id}`)
  const shareAlike = [...elements, original].find((item) => item.license?.startsWith('CC BY-SA'))
  const credits = ['PofBC reconstruction', ...elements.map((item) => item.credit)].join(' · ')
  const extraSources = elements.map((item) => ({
    title: `Vector artwork · ${item.credit}`, url: item.sourceUrl, type: 'artwork'
  }))
  const reference = {
    ...original, label: flag.heraldryId ? 'Register illustration' : 'Original reference',
    notes: original.method
  }
  return {
    ...flag,
    summary: designNotes[flag.id] ?? flag.summary,
    artwork: {
      ...geometry, file: `flags/reconstructed/${flag.id}.svg`, format: 'svg', kind: 'reconstruction',
      containsRaster: false, sourceUrl: original.sourceUrl, credit: credits,
      license: shareAlike?.license ?? 'Underlying artwork retains its original rights. See the reference credits.',
      licenseUrl: shareAlike?.licenseUrl ?? null, elements
    },
    sources: unique([...flag.sources, ...extraSources], (item) => item.url),
    references: unique([reference, ...(flag.references ?? [])], (item) => item.file),
    reconstruction: {
      status: 'rebuilt', missing: [],
      notes: 'This independent drawing interprets the published reference. Colours, proportions and fine details may differ from the original flag.'
    }
  }
}

const categoryOrder = (id) => FLAG_CATEGORIES.findIndex((category) => category.id === id)
export const FLAGS = combineFlagRecords([...existing, ...imported, ...tourism], matches)
  .map(withReconstruction)
  .map((flag) => {
    // A component used in a new drawing can already be catalogued for another flag.
    const components = [...(flag.components ?? [])]
    for (const element of flag.artwork.elements ?? []) {
      const piece = pieces.find((item) => item.sourceUrl === element.sourceUrl)
      if (piece && !components.some((item) => item.id === piece.id)) {
        components.push({ id: piece.id, label: piece.title, notes: 'Source artwork used in this drawing.' })
      }
    }
    const family = familyOf(flag.id)
    return {
      ...flag, related: collectionLinks(flag),
      ...(components.length && { components }),
      ...(family && { family: family.title, variants: family.designs.map(([id]) => id) })
    }
  })
  .sort((a, b) => categoryOrder(a.category) - categoryOrder(b.category) || a.title.localeCompare(b.title, 'en-CA'))
export const COMPONENTS = pieces
export const flagById = (id) => FLAGS.find((flag) => flag.id === id || flag.aliases?.includes(id)) ?? null
export const componentById = (id) => COMPONENTS.find((component) => component.id === id) ?? null

export const relatedFlags = (flag) => {
  const ids = new Set(connectedDesigns(flag.id))
  const componentIds = new Set((flag.components ?? []).map((piece) => piece.id).filter(Boolean))
  return FLAGS.filter((other) => other.id !== flag.id && !flag.variants?.includes(other.id) &&
    (ids.has(other.id) || other.components?.some((piece) => componentIds.has(piece.id))))
}

const searchable = (value) => String(value ?? '').normalize('NFKD').replace(/\p{M}/gu, '').toLocaleLowerCase('en-CA')
const searchText = (item) => searchable([
  item.title, item.family, item.organization, item.summary, item.dateLabel, categoryLabel(item.category),
  ...(item.tags ?? []), ...(item.sources ?? []).map((source) => source.title)
].filter(Boolean).join(' '))

export const rasterReference = (flag) => flag.references?.find((item) =>
  /\.(webp|png|gif|jpe?g)$/i.test(item.file ?? ''))

export const filterFlags = (flags, { query = '', category = 'all', format = 'all' } = {}) => {
  const terms = searchable(query).trim().split(/\s+/).filter(Boolean)
  return flags.filter((flag) => {
    if (category !== 'all' && flag.category !== category) return false
    if (format === 'vector' && !isVector(flag.artwork)) return false
    if (format === 'raster' && isVector(flag.artwork) && !rasterReference(flag)) return false
    if (format === 'reconstruction' && flag.artwork.kind !== 'reconstruction') return false
    if (format === 'pieces' && !(flag.components?.length)) return false
    return terms.every((term) => searchText(flag).includes(term))
  })
}

export const collectionCounts = (flags = FLAGS) => ({
  flags: flags.length,
  vectors: flags.filter((flag) => isVector(flag.artwork)).length,
  rasters: flags.filter((flag) => !isVector(flag.artwork)).length,
  reconstructions: flags.filter((flag) => flag.artwork.kind === 'reconstruction').length,
  withPieces: flags.filter((flag) => flag.components?.length).length
})

/** A reproducible, readable export: filenames and provenance remain alongside every drawing. */
export const catalogueExport = (flags = FLAGS) => ({
  schemaVersion: 1,
  title: 'Flags of British Columbia — PofBC',
  repository: 'https://github.com/ahzs645/PofBC',
  description: 'Source vectors, published community drawings, labelled reconstructions and raster references. Each item retains its own credit and reuse terms.',
  counts: collectionCounts(flags),
  records: flags,
  components: COMPONENTS.filter((component) => flags.some((flag) => flag.components?.some((piece) => piece.id === component.id)))
})
