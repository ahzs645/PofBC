// The publications' vocabulary and the rules for reading a record. Pure: no Vite, no DOM, so the
// records can be checked in Node (catalogue.test.js) exactly as the site reads them.
//
// Each publication is a folder of its own, `books/<id>/`, holding `book.json` and its artwork; the
// folder's name is its id and its address. records.js finds the folders, so adding a book never
// means editing a shared list. README.md says how to add one.
//
// Three properties are kept apart on purpose: what kind of publication it is (`kind`: handbook,
// annual report…), how it is physically bound (`binding`), and its size. An annual report can be
// any binding, and a handbook any shape. Only a title, a source and a size are required; everything
// else can be filled in as it is found. Each surface says what its artwork is (`evidence`), so a
// generated spine is never passed off as a photographed one.
//
// Nothing is stored twice. A series is a file of its own, `series/<id>.json`, whose `defaults` every
// member inherits (publisher, size, binding, the notes and sources they share); a book names only
// what is its own. Artwork already kept elsewhere in the repository (a gallery package's
// reconstructions) is named by its path from the repository root, `/artwork/…`, not copied.

/** How a publication relates to the Province. A book can belong here without being published by it. */
export const RELATIONSHIPS = {
  'published-by': 'Published by',
  'printed-by': 'Printed by',
  'commissioned-by': 'Commissioned by',
  'supported-by': 'Supported by',
  about: 'About'
}

/**
 * Bindings the 3D view builds (bookModel.js). Others can be recorded (`ring-binder`, `spiral`,
 * `folded`, `unknown`); the 3D view shows them as a paperback block, and the page says so.
 */
export const BINDINGS = {
  paperback: { label: 'Paperback', detail: 'Perfect-bound: a card cover glued round a square spine.', built: true },
  hardcover: { label: 'Hardcover', detail: 'Case-bound: boards wider and taller than the pages, over a stiff spine.', built: true },
  stapled: { label: 'Stapled booklet', detail: 'Saddle-stitched: folded sheets stapled through the fold.', built: true },
  spiral: { label: 'Spiral bound', detail: 'Punched leaves on a wire or plastic coil.', built: false },
  'ring-binder': { label: 'Ring binder', detail: 'Loose leaves on rings between boards.', built: false },
  folded: { label: 'Folded sheet', detail: 'A map, brochure or leaflet folded into panels.', built: false },
  unknown: { label: 'Binding not recorded', detail: 'The binding has not been seen.', built: false }
}

/** What the artwork on a surface is. */
export const EVIDENCE = {
  photograph: 'Photograph',
  scan: 'Scan',
  reconstruction: 'Vector reconstruction',
  inferred: 'Inferred design',
  generated: 'Generated',
  missing: 'Not recorded'
}

/** How a size was arrived at. `unit` says what its numbers are: millimetres, or proportions only. */
export const MEASURE = {
  measured: 'Measured',
  estimated: 'Estimated',
  proportional: 'Proportions only'
}
export const UNITS = ['mm', 'proportional']

export const SURFACES = ['front', 'spine', 'back']
export const SURFACE_LABELS = { front: 'Front cover', spine: 'Spine', back: 'Back cover' }
export const RASTER = /\.(webp|png|jpe?g)$/i
const SURFACE_FILE = /\.(svg|webp|png|jpe?g)$/i
const DOWNLOAD_FILE = /\.(svg|webp|png|jpe?g|pdf|md)$/i
/** A raster surface's small copy, beside it in the book's folder (scripts/build_publication_thumbs.py). */
export const thumbFileOf = (surface, variantId) => `${surface}${variantId ? `.${variantId}` : ''}.thumb.webp`

/**
 * Artwork kept elsewhere in the repository that a record may name instead of copying it into its
 * folder: a path from the repository root, starting with "/". Only the folders here are served;
 * assets.js globs the same ones, so a new folder is added in both places.
 */
export const SHARED_ARTWORK = /^\/artwork\/recreation-conservation\/handbook_templates\/[^/]+\.svg$/
export const isShared = (file) => String(file ?? '').startsWith('/')

const FIELDS = new Set([
  'title', 'subtitle', 'authors', 'edition', 'kind', 'binding', 'when', 'year', 'dateNote', 'pageCount', 'series',
  'issuers', 'distribution', 'blurb', 'stock', 'pages', 'size', 'surfaces', 'wrap', 'notes', 'sources',
  'related', 'unlisted', 'artworkCode'
])

/** The first four-figure year in a date as written ("c. 1976", "1985–86"), or null. */
export const yearIn = (when) => {
  const match = String(when ?? '').match(/\b(1[6-9]\d\d|20\d\d)\b/)
  return match ? Number(match[1]) : null
}

/** What a series file holds. Its `defaults` may set any book field but these. */
const SERIES_FIELDS = new Set(['title', 'blurb', 'notes', 'sources', 'defaults'])
const NOT_INHERITED = new Set(['title', 'subtitle', 'edition', 'series', 'unlisted', 'wrap', 'artworkCode'])
/** Lists a book adds to rather than replaces: its own first, then the series'. */
const ADDED = ['notes', 'sources', 'related']

/**
 * A book's record with its series' defaults filled in. The book's own fields win; its notes,
 * sources and related links come first, then the series'. The series' title is the book's
 * series title unless the book gives one.
 */
export const withSeries = (raw, seriesById = {}) => {
  const series = raw.series?.id ? seriesById[raw.series.id] : null
  if (!series) return raw
  const base = series.defaults ?? {}
  const merged = { ...base, ...raw, series: { title: series.title, ...raw.series } }
  for (const key of ADDED) if (raw[key] || base[key]) merged[key] = [...(raw[key] ?? []), ...(base[key] ?? [])]
  return merged
}

/** Problems with a series file, in words. */
export const seriesProblems = (id, series) => {
  const problems = []
  for (const key of Object.keys(series)) if (!SERIES_FIELDS.has(key)) problems.push(`unknown field ${key}`)
  if (!series.title) problems.push('no title')
  for (const key of Object.keys(series.defaults ?? {})) {
    if (!FIELDS.has(key)) problems.push(`defaults: unknown field ${key}`)
    else if (NOT_INHERITED.has(key)) problems.push(`defaults: ${key} belongs to each book, not the series`)
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) problems.push('the file name must be lowercase words joined by hyphens')
  return problems
}

/** A record as the views read it: the folder's id, its series' defaults, and every list present even where empty. */
export const normaliseRecord = (id, book, seriesById) => normaliseOwn(id, withSeries(book, seriesById))

const normaliseOwn = (id, raw) => ({
  ...raw,
  id,
  authors: raw.authors ?? [],
  issuers: raw.issuers ?? [],
  notes: raw.notes ?? [],
  sources: raw.sources ?? [],
  related: raw.related ?? [],
  surfaces: raw.surfaces ?? {},
  binding: raw.binding ?? 'unknown',
  year: raw.year ?? yearIn(raw.when)
})

export const decadeOf = (record) => (record.year ? `${Math.floor(record.year / 10) * 10}s` : 'Undated')

/** The default order: by year (undated last), then series and its number, then title. */
export const compareRecords = (a, b) =>
  (a.year ?? 9999) - (b.year ?? 9999) ||
  (a.series?.id ?? '').localeCompare(b.series?.id ?? '') ||
  (a.series?.number ?? 0) - (b.series?.number ?? 0) ||
  a.title.localeCompare(b.title) ||
  a.id.localeCompare(b.id)

export const compareByTitle = (a, b) => a.title.localeCompare(b.title) || compareRecords(a, b)

export const compareBySeries = (a, b) =>
  Number(!a.series) - Number(!b.series) ||
  (a.series?.title ?? '').localeCompare(b.series?.title ?? '') ||
  (a.series?.number ?? Infinity) - (b.series?.number ?? Infinity) ||
  (a.artworkCode ?? '').localeCompare(b.artworkCode ?? '') || compareRecords(a, b)

export const SORTS = {
  series: { label: 'Series number', compare: compareBySeries },
  date: { label: 'Date', compare: compareRecords },
  title: { label: 'Title', compare: compareByTitle }
}

/** Everything a search matches against, lowercased. */
export const searchTextOf = (record) => [
  record.title, record.subtitle, ...(record.authors ?? []), record.edition, record.artworkCode, record.kind, record.when, record.series?.title, record.series?.number,
  BINDINGS[record.binding]?.label, ...record.issuers.map((issuer) => issuer.name)
].filter(Boolean).join(' ').toLowerCase()

/** Does a record match a search? Every word must appear somewhere in it. */
export const matchesQuery = (record, query) => {
  // Explicit handbook numbers are exact, even when other words are present. A plain
  // four-digit year or a title containing digits stays a normal search.
  const input = String(query ?? '').toLowerCase().trim()
  if (input === 'hb') return /^HB\d{2}[A-Z]$/.test(record.artworkCode)
  if (/^\d{1,2}$/.test(input)) return Number(input) === record.series?.number
  // The PDF, proof sheets and SVG exports use the same copy codes. A short code
  // like 5B must never match 15B. A pasted export filename also selects the copy.
  const copy = input.match(/^(?:hb\s*)?(\d{1,2})([a-z])(?:-[a-z0-9-]+-(?:front|spine|back|binding)(?:-inferred)?\.(?:svg|png))?$/)
  if (copy) return record.artworkCode === 'HB' + copy[1].padStart(2, '0') + copy[2].toUpperCase()
  const number = input.match(/(?:^|\s)(#\s*|no\.?\s*|hb\s*|handbook\s+(?:no\.?\s*)?)(\d{1,4})(?=\s|$)/)
  if (number && (Number(number[2]) !== record.series?.number || (number[1].startsWith('h') && record.kind !== 'Handbook'))) return false
  const words = (number ? input.replace(number[0], ' ') : input).split(/\s+/).filter(Boolean)
  if (!words.length) return true
  const text = searchTextOf(record)
  return words.every((word) => text.includes(word))
}

/**
 * The ways the index can be narrowed. Each reads one or more values off a record; a facet is only
 * offered once the collection holds two or more of its values.
 */
export const FACETS = [
  { key: 'kind', label: 'Kind', valuesOf: (record) => [record.kind].filter(Boolean) },
  { key: 'issuer', label: 'Issued by', valuesOf: (record) => record.issuers.map((issuer) => issuer.name) },
  { key: 'decade', label: 'Decade', valuesOf: (record) => [decadeOf(record)] },
  { key: 'binding', label: 'Binding', valuesOf: (record) => [BINDINGS[record.binding]?.label ?? record.binding] },
  { key: 'series', label: 'Series', valuesOf: (record) => [record.series?.title].filter(Boolean) },
  { key: 'artwork', label: 'Artwork', valuesOf: (record) => [
    record.surfaces.front?.file?.endsWith('.svg') && 'Vector cover',
    record.surfaces.front?.variants?.length && 'Alternate cover',
    record.surfaces.spine?.evidence === 'inferred' ? 'Inferred spine' :
      record.surfaces.spine?.file || record.wrap?.file ? 'Documented spine' : 'Spine unrecorded',
    record.surfaces.spine?.printed && 'Printed spine',
    record.surfaces.spine?.handwritten && 'Handwritten spine',
    record.surfaces.spine?.plain && record.surfaces.spine.evidence !== 'inferred' && 'Plain spine',
    record.surfaces.back?.evidence === 'inferred' ? 'Inferred back' :
      (record.surfaces.back?.file || record.wrap?.file) && 'Documented back',
    !record.surfaces.front?.file && !record.wrap?.file && 'Cover missing'
  ].filter(Boolean) }
]

/** Does a record pass every chosen facet? `filters` is `{ [facet key]: value }`. */
export const matchesFilters = (record, filters) => FACETS.every(({ key, valuesOf }) => !filters?.[key] || valuesOf(record).includes(filters[key]))

/** Each facet's values across some records, in order, for facets with two or more. */
export const facetOptions = (records) => FACETS
  .map((facet) => ({ ...facet, values: [...new Set(records.flatMap(facet.valuesOf))].sort() }))
  .filter(({ values, valuesOf }) => values.length > 1 && records.some(record => valuesOf(record).length < values.length))

/** How the shelf can be divided. A record with no value for the grouping goes under `other`. */
export const GROUPINGS = {
  decade: { label: 'Decade', of: (record) => record.year ? [decadeOf(record), decadeOf(record)] : null, other: 'Undated' },
  series: { label: 'Series', of: (record) => record.series ? [record.series.id, record.series.title] : null, other: 'Single publications' },
  issuer: { label: 'Issuer', of: (record) => record.issuers[0] ? [record.issuers[0].name, record.issuers[0].name] : null, other: 'Issuer not recorded' },
  none: { label: 'One shelf', of: () => ['all', 'All publications'], other: '' }
}

export const bylineOf = (record) => record.authors?.length ? new Intl.ListFormat('en-CA').format(record.authors) : ''

const byVolume = (a, b) => (a.series?.number ?? Infinity) - (b.series?.number ?? Infinity) || compareRecords(a, b)

/** Records in groups, each `{ id, title, records }`, in incoming order except for numbered series. */
export const groupRecords = (records, grouping) => {
  const rule = GROUPINGS[grouping] ?? GROUPINGS.none
  const groups = new Map()
  for (const record of records) {
    const [id, title] = rule.of(record) ?? ['~other', rule.other]
    if (!groups.has(id)) groups.set(id, { id, title, records: [] })
    groups.get(id).records.push(record)
  }
  // Numbered series read in volume order, including copies without dates. Keep separate
  // printings of the same number beside one another in date order.
  if (grouping === 'series') {
    for (const group of groups.values()) {
      if (group.id !== '~other') group.records.sort(byVolume)
    }
  }
  // The leftovers go last, whatever order the records came in.
  return [...groups.values()].sort((a, b) =>
    (a.id === '~other') - (b.id === '~other') || (grouping === 'series' ? b.records.length - a.records.length : 0))
}

/** The record's width, height and thickness as a ratio of its height, whatever its units. */
export const proportionsOf = ({ size }) => ({
  width: size.width / size.height,
  height: 1,
  thickness: size.thickness / size.height
})

/** The height in millimetres, when the size is in millimetres (measured or estimated). */
export const heightInMm = ({ size }) => (size.unit === 'mm' ? size.height : null)

/** The binding the 3D view builds for a record: its own, or a paperback block where it has none yet. */
export const modelBindingOf = (record) => (BINDINGS[record.binding]?.built ? record.binding : 'paperback')

/**
 * Where each surface's artwork comes from, and what it is. A surface with no file of its own is
 * cut from the flattened wrap when there is one; otherwise the views generate one (the spine, from
 * the title) or leave it plain, and say so. Files are named relative to the book's folder.
 */
export const surfacesOf = (record, selected = {}) => Object.fromEntries(SURFACES.map((name) => {
  const own = record.surfaces?.[name]
  const variant = own?.variants?.find((item) => item.id === selected[name])
  // A variant is a complete description of its artwork. Do not carry a photograph's crop or
  // evidence onto a replacement vector; the displayed file, its note and downloads change together.
  if (variant?.file) return [name, { ...variant, variantId: variant.id, from: 'file' }]
  if (own?.file) return [name, { ...own, from: 'file' }]
  if (record.wrap?.file) return [name, { file: record.wrap.file, crop: record.wrap.crop, evidence: record.wrap.evidence, from: 'wrap', note: `Cut from the flattened cover. ${record.wrap.note ?? ''}`.trim() }]
  if (name === 'spine') return [name, { evidence: 'generated', from: 'title', note: 'The spine is unconfirmed. The shelf and model use the title as a browsing label.' }]
  if (name === 'front') return [name, { evidence: 'missing', from: 'placeholder', note: own?.note ?? 'No cover artwork recorded yet.' }]
  return [name, { evidence: 'missing', from: 'plain', note: 'Back cover unrecorded. The model shows the paper colour.' }]
}))

/** A surface's source artwork and separately documented alternatives, in display order. */
export const surfaceChoicesOf = (record, name) => {
  const own = record.surfaces?.[name]
  if (!own?.file) return []
  return [
    { id: 'default', label: own.label ?? EVIDENCE[own.evidence] },
    ...(own.variants ?? []).map(({ id, label }) => ({ id, label }))
  ]
}

/** Every file the record exposes, including alternatives and their supporting downloads. */
export const filesOf = (record) => [...new Set([
  ...Object.values(record.surfaces ?? {}).flatMap((surface) => [surface, ...(surface.variants ?? [])])
    .flatMap((surface) => [surface.file, ...(surface.downloads ?? []).map((item) => item.file)]),
  record.wrap?.file
].filter(Boolean))]

/**
 * The parts of a flattened wrap, as fractions of its width (after any crop): back, then spine, then
 * front, sized by the record's own proportions (no bleed).
 */
export const wrapRegions = (record) => {
  const { width, thickness } = record.size
  const whole = width * 2 + thickness
  return {
    back: { x: 0, w: width / whole },
    spine: { x: width / whole, w: thickness / whole },
    front: { x: (width + thickness) / whole, w: width / whole }
  }
}

/** The other members of a record's series, with it, in order; none if it is in no series. */
export const seriesMembers = (record, records) => (record.series
  ? records.filter((other) => other.series?.id === record.series.id).sort(byVolume)
  : [])

/**
 * Copies of one numbered volume are the same book in different printings. A run of annual reports
 * numbers its members by year, so each stays a book of its own; so does anything unnumbered.
 */
const workOf = (record) => (record.series?.number == null ? record.id : `${record.series.id}#${record.series.number}`)

/** How much of a hexadecimal paper colour is colour: near 0 for the greys of a microfilmed cover. */
const colourOf = (stock) => {
  const channels = String(stock ?? '').match(/[a-f\d]{2}/gi)?.map((value) => parseInt(value, 16)) ?? [0]
  return Math.max(...channels) - Math.min(...channels)
}

/** Which printing stands for the book: a cover in colour first, then the most sides on record. */
const standing = (record) => (colourOf(record.stock) >= 40 ? 1.5 : 0) +
  Object.values(record.surfaces).filter((surface) => surface.file && surface.evidence !== 'inferred').length

/**
 * Records gathered into books, in incoming order: each `{ lead, printings }`, where `lead` is the
 * printing shown for the book. Pass only the records that match a search, and the lead matches too.
 */
export const worksOf = (records) => {
  const works = new Map()
  for (const record of records) {
    const key = workOf(record)
    if (!works.has(key)) works.set(key, [])
    works.get(key).push(record)
  }
  return [...works.values()].map((copies) => {
    const printings = copies.sort(compareBySeries)
    return { printings, lead: printings.reduce((best, record) => (standing(record) > standing(best) ? record : best)) }
  })
}

/** Problems with a record, in words. An empty list means it can be shown. */
export const recordProblems = (record) => {
  const problems = []
  for (const key of Object.keys(record)) if (!FIELDS.has(key) && key !== 'id') problems.push(`unknown field ${key}`)
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(record.id ?? '')) problems.push('the folder name must be lowercase words joined by hyphens')
  if (!record.title) problems.push('no title')
  if (record.artworkCode != null && (typeof record.artworkCode !== 'string' || !/^[A-Z][A-Z0-9]+$/.test(record.artworkCode))) problems.push('artworkCode needs an uppercase letter followed by uppercase letters or digits')
  if (record.authors != null && (!Array.isArray(record.authors) || record.authors.some(name => typeof name !== 'string' || !name.trim()))) problems.push('authors must be a list of names')
  if (!record.sources?.length) problems.push('no source')
  for (const source of record.sources ?? []) if (!source.label || !/^https?:\/\//.test(source.href ?? '')) problems.push('a source needs a label and a web address')
  const { size } = record
  if (!size || !(size.width > 0 && size.height > 0 && size.thickness > 0)) problems.push('size needs a width, height and thickness above zero')
  if (size && !MEASURE[size.measure]) problems.push(`unknown measure ${size.measure}`)
  if (size && !UNITS.includes(size.unit)) problems.push(`size unit must be one of ${UNITS.join(', ')}`)
  if (size?.unit === 'proportional' && size.measure !== 'proportional') problems.push('a size in proportions only must have measure "proportional"')
  if (record.binding && !BINDINGS[record.binding]) problems.push(`unknown binding ${record.binding}`)
  if (record.year !== null && record.year !== undefined && !Number.isInteger(record.year)) problems.push('year must be a whole year')
  if (record.series && !(record.series.id && record.series.title)) problems.push('a series needs an id and a title')
  for (const issuer of record.issuers ?? []) {
    if (!issuer.name) problems.push('an issuer needs a name')
    if (!RELATIONSHIPS[issuer.relationship]) problems.push(`unknown relationship ${issuer.relationship}`)
  }
  for (const [name, surface] of Object.entries(record.surfaces ?? {})) {
    if (!SURFACES.includes(name)) problems.push(`unknown surface ${name}`)
    if (surface.variants != null && !Array.isArray(surface.variants)) {
      problems.push(`${name}: variants must be a list`)
      continue
    }
    const ids = new Set(['default'])
    for (const version of [surface, ...(surface.variants ?? [])]) {
      if (!version || typeof version !== 'object' || Array.isArray(version)) {
        problems.push(`${name}: a variant must be an artwork object`)
        continue
      }
      const label = version === surface ? name : `${name} variant ${version.id ?? '(unnamed)'}`
      if (version !== surface) {
        if (typeof version.id !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(version.id) || ids.has(version.id)) problems.push(`${label}: needs a unique lowercase id other than default`)
        ids.add(version.id)
        if (!version.label) problems.push(`${label}: needs a label`)
        if (!version.file || !SURFACE_FILE.test(version.file)) problems.push(`${label}: needs an SVG or raster image file`)
        if (!surface.file) problems.push(`${label}: needs a primary surface file`)
      }
      if (!EVIDENCE[version.evidence]) problems.push(`${label}: unknown evidence ${version.evidence}`)
      if (version.evidence === 'inferred') {
        if (!['spine', 'back'].includes(name) || version.file !== name + '-inferred.svg' || !version.note?.trim()) problems.push(label + ': an inference needs a labelled SVG and a note')
        if (version.printed || version.handwritten) problems.push(label + ': inferred lettering cannot be recorded as observed')
      }
      if (version.modelCode != null && (version.evidence !== 'inferred' || !/^HB\d{2}[A-Z]$/.test(version.modelCode) || version.modelCode === record.artworkCode)) {
        problems.push(label + ': modelCode identifies a different handbook used for an inference')
      }
      if (version.plain != null && (!['back', 'spine'].includes(name) || !version.file || typeof version.plain !== 'boolean')) problems.push(label + ': plain is a flag for a recorded spine or back')
      if (version.handwritten != null && (name !== 'spine' || !version.file || typeof version.handwritten !== 'boolean' || (version.handwritten && version.plain))) problems.push(label + ': handwritten is a flag for a recorded spine with writing')
      if (version.printed != null && (name !== 'spine' || !version.file || typeof version.printed !== 'boolean' || (version.printed && (version.handwritten || version.plain)))) problems.push(label + ': printed is a flag for a spine with publisher lettering')
      if (version.stock != null && !/^#[0-9a-f]{6}$/i.test(version.stock)) problems.push(label + ': use a six-digit hex colour for stock')
      if (version.orientation && !['upright', 'horizontal'].includes(version.orientation)) problems.push(`${label}: orientation is upright or horizontal`)
      if (version.crop && (!['x', 'y', 'w', 'h'].every((key) => Number.isFinite(version.crop[key])) || version.crop.w <= 0 || version.crop.h <= 0)) problems.push(`${label}: a crop needs finite x, y, w and h, with positive width and height`)
      if (version.downloads != null && !Array.isArray(version.downloads)) problems.push(`${label}: downloads must be a list`)
      else for (const item of version.downloads ?? []) {
        if (!item?.label || !DOWNLOAD_FILE.test(item?.file ?? '')) problems.push(`${label}: a download needs a label and an image, PDF or Markdown file`)
      }
    }
  }
  // Invalid lists have already been reported above; avoid hiding those messages behind a TypeError.
  const validLists = Object.values(record.surfaces ?? {}).every((surface) =>
    (surface.variants == null || Array.isArray(surface.variants)) &&
    [surface, ...(Array.isArray(surface.variants) ? surface.variants : [])].every((version) => version && typeof version === 'object' &&
      (version.downloads == null || (Array.isArray(version.downloads) && version.downloads.every((item) => item && typeof item === 'object')))))
  for (const file of validLists ? filesOf(record) : []) {
    if (isShared(file) && !SHARED_ARTWORK.test(file)) problems.push(`${file} is outside the shared artwork folders (catalogue.js SHARED_ARTWORK)`)
  }
  for (const link of record.related ?? []) if (!link.label || !link.to?.view) problems.push('a related link needs a label and a view')
  return problems
}
