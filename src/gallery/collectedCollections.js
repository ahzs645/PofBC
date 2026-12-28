// Downloaded artwork and supplied originals retain their own format and source.
// A date on a report is a sighting, never an inferred logo adoption date.
import { formatDate } from '../site/dates.js'
import { ALL_COLLECTED_BODIES, ALL_COLLECTED_SPECIMENS } from './collectedBodies.js'
import { COLLECTED_DISPLAY } from './collectedDisplay.js'
import { withScienceCouncilHistory } from './scienceCouncilHistory.js'
import { withLiquorHistory } from './liquorHistory.js'
import { RAILWAY_HISTORY } from './railwayHistoryData.js'
import { COLLECTED_PALETTES } from './collectedPalettes.js'
import { LOGO_BRAND_GUIDELINES } from './logoBrandGuidelines.js'
import documentedLogoSources from './documentedLogoSources.json' with { type: 'json' }
import { withVersionLabel } from './collectedVersionLabels.js'
import { coverCandidates, identityFirst, markRoleOf } from './markRoles.js'

export { ALL_COLLECTED_BODIES }

/** Municipal governments, shelved apart from the provincial bodies. */
export const isMunicipalBody = (body) => body.kind?.startsWith('municipal-') || body.kind === 'self-government-district'

/** Prefer a cover that can keep its source colours on the light page. */
const coverOf = (entries) => {
  const displayOf = ({ asset }) => COLLECTED_DISPLAY[asset.id]
  return (entries.find((entry) => displayOf(entry)?.light.recoloured === false) ??
    entries.find((entry) => displayOf(entry)) ?? entries[0])?.id
}

const isSourceVector = ({ asset }) => asset.isVector && !asset.containsRaster && !asset.reconstruction &&
  (asset.format === 'svg' || Boolean(COLLECTED_DISPLAY[asset.id]))

export const assetUrl = (path, base = import.meta.env?.BASE_URL ?? '/') =>
  `${base.replace(/\/?$/, '/')}${path.replace(/^\//, '')}`

const specimenMonths = 'January|February|March|April|May|June|July|August|September|October|November|December'.split('|')

/**
 * Only an explicit specimen date can date artwork. A sentence containing a year may describe a
 * reporting period, an upload, or an event inside an undated document. Keep such prose as context;
 * never shorten it to an invented "about YYYY" sighting. Dates retain their supplied precision.
 */
export const parseSpecimenDate = (value) => {
  if (typeof value !== 'string') return null
  const label = value.trim()
  const iso = label.match(/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/)
  if (iso) {
    const [, year, month, day] = iso
    if (month && (Number(month) < 1 || Number(month) > 12)) return null
    if (day) {
      const date = new Date(`${label}T00:00:00Z`)
      if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== label) return null
    }
    return { label, firstYear: Number(year), lastYear: Number(year) }
  }
  const fiscal = label.match(/^(?:FY\s*)?(\d{4})\/(\d{2}|\d{4})$/i)
  if (fiscal) {
    const firstYear = Number(fiscal[1])
    let lastYear = fiscal[2].length === 4 ? Number(fiscal[2]) : Math.floor(firstYear / 100) * 100 + Number(fiscal[2])
    if (fiscal[2].length === 2 && lastYear < firstYear) lastYear += 100
    return lastYear === firstYear + 1 ? { label, firstYear, lastYear } : null
  }
  const range = label.match(/^(\d{4})\s*[–—-]\s*(\d{4})$/)
  if (range) return Number(range[2]) >= Number(range[1])
    ? { label, firstYear: Number(range[1]), lastYear: Number(range[2]) } : null
  const months = specimenMonths.join('|')
  const named = label.match(new RegExp(`^(?:(?:c\\.\\s*|about\\s+)|(?:(?:${months})(?:[–—-](?:${months}))?|Spring|Summer|Autumn|Fall|Winter)\\s+)(\\d{4})$`, 'i'))
  return named ? { label, firstYear: Number(named[1]), lastYear: Number(named[1]) } : null
}

/**
 * The date a file gives its design. A later publication that reprints an old logo dates the reprint,
 * so its record carries `useDate`: the use the publication itself states, or null where it states
 * none. The publication's own date stays in `sourceDate` and the note.
 */
export const specimenDateOf = (asset) => 'useDate' in asset ? asset.useDate : asset.specimenDate ?? asset.sourceDate

const datesOf = (asset) => [specimenDateOf(asset), ...(asset.alsoSeen ?? []).map((seen) => seen.date)]
  .map(parseSpecimenDate).filter(Boolean)

const dateOrder = ({ label, lastYear }) => {
  const [, month, day = '0'] = label.match(/^\d{4}-(\d{2})(?:-(\d{2}))?$/) ?? []
  const namedMonth = label.match(/([A-Za-z]+)\s+\d{4}$/)?.[1]
  const monthOrder = Number(month ?? specimenMonths.findIndex((name) => name.toLowerCase() === namedMonth?.toLowerCase()) + 1)
  return lastYear * 10000 + monthOrder * 100 + Number(day)
}

const isUndatedWebsiteLogo = (asset) =>
  /^(official-website-|official-inline-)/.test(asset.evidenceType ?? '') &&
  !asset.sourcePage?.includes('web.archive.org/') && !parseSpecimenDate(asset.specimenDate ?? asset.sourceDate)

const currentSpecimens = ({ asset, versions }) => (versions ?? [asset])
  .filter((specimen) => !specimen.sourceReproduction && specimen.role !== 'historical')

/** Current-use evidence leads. Publication dates compare actual sightings of the design. */
const latestLogo = (entries) => entries.map((entry) => {
  const evidence = currentSpecimens(entry)
  const current = evidence.some((asset) => asset.role === 'current') ? 2 : Number(evidence.some(isUndatedWebsiteLogo))
  const latest = Math.max(0, ...evidence.flatMap(datesOf).map(dateOrder))
  const display = COLLECTED_DISPLAY[entry.asset.id]
  const preview = display?.light.recoloured === false ? 2 : Number(Boolean(display))
  return { id: entry.id, current, latest, preview }
}).filter(({ current, latest }) => current || latest)
  .sort((a, b) => b.current - a.current || b.latest - a.latest || b.preview - a.preview)[0]?.id

/** Put the cover first on an active collection's overview. Histories keep their own order. */
export const coverFirst = (entries, cover) => {
  const featured = entries.find(({ id }) => id === cover)
  return featured ? [featured, ...entries.filter((entry) => entry !== featured)] : entries
}

// These sources establish the active signature even when a later date belongs to a different
// layout, a standalone symbol, or an older design reproduced in a newer publication.
const VERIFIED_CURRENT_COVERS = {
  'airport-cyxt': 'airport-cyxt-signature',
  'bc-assessment': 'bc-assessment-svg',
  'bc-housing': 'vector-bc-housing-corporate-component-source-vector',
  'bc-infrastructure-benefits': 'vector-bcib-2025-tagline-reversed-source-vector',
  'bc-railway-company': 'bcrc-2024-letterhead',
  'first-nations-health-authority': 'vector-fnha-logo-colour',
  // The official 2026 logo kit's horizontal logo; the vertical is the same identity stacked.
  'forest-enhancement-society': 'source-forest-enhancement-society-fesbc-horizontal-eps',
  'interior-health': 'vector-interior-health-blue-horizontal-source-extraction',
  'municipality-prince-rupert': 'municipal-prince-rupert-community-assessment-2024',
  'municipality-gibsons': 'source-recovered-municipal-gibsons-website-logo',
  'municipality-fort-st-james': 'source-recovered-municipal-fort-st-james-website-logo',
  'northern-development-initiative-trust': 'source-expanded-northern-development-2023-stacked-reversed',
  'school-district-44': 'school-district-44-logo-current'
}

// Where several dated vectors survive, feature the body's own signature ahead of its campaigns.
const SHELF_SIGNATURES = {
  'airport-cyxt': 'airport-cyxt-advertising-signature-2024',
  'municipality-radium-hot-springs': 'recovered-radium-community-colour-2012',
  'municipality-gibsons': 'municipal-gibsons-annual-report-salmon-seal',
  'municipality-keremeos': 'keremeos-development-guide-2011',
  'tourism-prince-george': 'pg-moose-white-2015'
}

/** One or two sightings as given; more as their full year span. Retrieval dates are never used. */
const seenDates = (versions) => {
  const all = [...new Map(versions.flatMap(datesOf).map((date) => [date.label, date])).values()]
  // A bare year another date already covers says nothing more (1982/83 and 1983).
  const dates = all.filter((date) => !/^\d{4}$/.test(date.label) || !all.some((other) => other !== date && other.firstYear <= date.firstYear && other.lastYear >= date.lastYear))
    .sort((a, b) => a.firstYear - b.firstYear)
  if (dates.length < 3) return dates.map((date) => formatDate(date.label)).join(' and ')
  const [first, last] = [dates[0].firstYear, Math.max(...dates.map((date) => date.lastYear))]
  return first === last ? String(first) : `${first}–${last}`
}

/**
 * What dates a design that a later publication reproduces, or undefined for one no file reproduces.
 * The reproduction's date is its own, never the design's: what counts is when its other files were
 * seen, else the years the record gives for its historical use ("2005 · reproduced 2025"). A decade,
 * an era or a "before" is not a year, and leaves the design undated (null).
 */
const historicalDates = (versions) => {
  const reproductions = versions.filter((version) => version.sourceReproduction)
  if (!reproductions.length) return undefined
  const seen = seenDates(versions.filter((version) => !version.sourceReproduction))
  if (seen) return seen
  const recorded = reproductions.map(({ historicalDateLabel = '' }) => historicalDateLabel)
    .find((label) => /\b(?:1[89]|20)\d{2}\b(?!s)/.test(label) && !/\b(?:pre|before|until|not established)\b/i.test(label))
  return recorded ?? null
}

/** A note's first sentence, for a card: the rest is on the mark's own page. */
const firstSentence = (text = '') => {
  const end = String(text).search(/[.!?](?=\s+[A-Z“"(])/)
  return end < 0 ? text : String(text).slice(0, end + 1)
}

/** A body's files as one entry per design, each with its other colourways as versions, oldest first. */
const designsOf = (records) => {
  const assets = records.map(withVersionLabel)
  return assets.filter((asset) => !asset.variantOf).map((asset) => {
    const versions = [asset, ...assets.filter((each) => each.variantOf === asset.id)]
    return { asset, versions }
  }).map((design, order) => ({ ...design, order, year: Math.min(...design.versions.flatMap(datesOf).map((date) => date.firstYear)) }))
    // Undated designs keep their place after the dated ones.
    .sort((a, b) => (Number.isFinite(a.year) ? a.year : 9999) - (Number.isFinite(b.year) ? b.year : 9999) || a.order - b.order)
}

const paletteMaster = (asset, versions) => {
  const group = COLLECTED_PALETTES[asset.id]
  if (!group) return asset
  const master = versions.find((version) => version.id === group.masterId)
  if (!master?.isVector || master.format !== 'svg') {
    throw new Error(`Palette group ${asset.id} has no source SVG: ${group.masterId}`)
  }
  return master
}

/** Whether a redraw came from someone else: its record says so, or it was published on Commons. */
const redrawnElsewhere = (asset) => /^third-party/.test(asset.evidenceType ?? '') || /third-party/i.test(asset.dateNote ?? '') ||
  asset.publisher === 'Wikimedia Commons'

/**
 * The record that dates a design by its adoption, or nothing. Only two kinds of record count, and
 * each must give an exact day and a source to open (AGENTS.md, "Logo dates"):
 *  - `adoption`: { date, label?, note, source: { title, url } }, a decision to adopt the design,
 *    such as a council resolution or a guide that records one;
 *  - `adoptionDate` with `adoptionSource`: the body's own announcement of a new logo (the school
 *    districts), shown as announced rather than adopted.
 * A sighting (a publication, a website capture) or a file's own date never dates the design.
 */
export const adoptionOf = (asset) => {
  const record = asset.adoption ?? (asset.adoptionDate && asset.adoptionSource ? {
    date: asset.adoptionDate,
    announced: asset.adoptionDatePrecision === 'announcement',
    note: asset.adoptionDatePrecision === 'announcement'
      ? `${asset.publisher ?? 'The body'} announced the new logo on this day.`
      : `${asset.publisher ?? 'The body'} introduced the logo on this day.`,
    source: { title: asset.adoptionDatePrecision === 'announcement' ? 'Announcement of the new logo' : 'Record of the logo’s introduction', url: asset.adoptionSource }
  } : null)
  if (!record || !/^\d{4}-\d{2}-\d{2}$/.test(record.date) || !/^https:\/\//.test(record.source?.url ?? '')) return undefined
  return { ...record, label: record.label ?? formatDate(record.date), verb: record.announced ? 'Announced' : 'Adopted' }
}

/**
 * A collected file as a gallery entry; `timeline` places a program's specimen on its timeline, and
 * `owner` is the body it was collected for, kept when its collection holds a body's successors too.
 */
const collectedEntry = (design, timeline, owner, versions = [design]) => {
  // An explicitly matched source vector can represent the design without changing its URL.
  const preferredVector = versions.find((version) =>
    version.id === design.preferredVector && version.variantOf === design.id && isSourceVector({ asset: version }))
  const preferred = preferredVector ?? versions.find((version) =>
    version.id === design.preferredReconstruction && version.variantOf === design.id && version.reconstruction)
  const asset = preferred ?? design
  // A record of the design's adoption dates the design itself; the files' own dates are only
  // sightings of it (adoptionOf says what counts as such a record).
  const adoption = versions.map(adoptionOf).find(Boolean)
  const historical = adoption ? undefined : historicalDates(versions)
  const orderedVersions = preferred ? [preferred, ...versions.filter((version) => version !== preferred)] : versions
  // An anniversary, campaign, event, partner or decorative mark follows its body's identity (markRoles.js).
  const markRole = markRoleOf({ id: design.designId ?? design.id, asset: design, versions })
  return {
    id: design.designId ?? design.id,
    kind: 'collected',
    ...(markRole !== 'identity' ? { markRole } : {}),
    ...(timeline ? { timeline } : {}),
    ...(owner ? { owner } : {}),
    // A design seen in several places is named for the design where its record names one, else for
    // its publisher, when its versions are colourways; one whose other version is the image it was
    // redrawn or found in place of keeps its own name. A single file keeps its own label.
    label: COLLECTED_PALETTES[design.id]?.label ??
      (versions.length > 1 && !versions.some((version) => version.versionLabel === 'Published image') ? design.designLabel ?? design.publisher : design.label),
    // A card says what the mark is in a sentence; its full account, versions and sources are on its page.
    note: firstSentence(asset.evidenceType === 'raster-reconstruction' ? design.notes : asset.notes),
    // A publication reproducing historical artwork is dated as such, beside the use it records.
    years: adoption ? `${adoption.verb} ${adoption.label}` : asset.sourceReproduction && asset.historicalDateLabel && parseSpecimenDate(asset.specimenDate ?? asset.sourceDate)
      ? `${asset.historicalDateLabel} · reproduced ${formatDate(parseSpecimenDate(asset.specimenDate ?? asset.sourceDate).label)}`
      : seenDates(versions) ? `Seen ${seenDates(versions)}` : 'Logo dates unestablished',
    // The years that date it on a timeline, where a file of it is a later reproduction.
    ...(historical !== undefined ? { datedYears: historical } : {}),
    // A design can retain an EPS source ID while using its original SVG for the web viewer.
    // Palette choices share this geometry; the other source files remain available as evidence.
    asset: preferred ?? paletteMaster(design, versions),
    ...(documentedLogoSources[design.id] ? { documentedLogoSources: documentedLogoSources[design.id] } : {}),
    ...(LOGO_BRAND_GUIDELINES[design.id] ? { brandGuidelines: LOGO_BRAND_GUIDELINES[design.id] } : {}),
    ...(COLLECTED_PALETTES[design.id] ? { paletteGroup: COLLECTED_PALETTES[design.id] } : {}),
    ...(versions.length > 1 ? { versions: orderedVersions } : {}),
    identity: {
      provenance: asset.reconstruction ? (asset.provenance ?? (redrawnElsewhere(asset) ? 'third_party_reconstruction' : 'reconstructed')) : asset.supplied ? 'original_supplied'
        : asset.isVector && ['native-pdf-vector-extraction', 'native-pdf-vector-extraction-with-converted-gradients', 'website-colours-on-source-vector', 'publication-colours-on-source-vector', 'official-vector-master-conversion', 'official-inline-vector-extraction', 'adaptation-of-source-vector'].includes(asset.evidenceType)
          ? 'extracted_from_official_vector' : asset.isVector ? 'published_vector' : 'published_raster',
      fidelity: asset.fidelity ?? 'source compared',
      fidelityNote: asset.fidelityNote,
      applicability: adoption ? {
        kind: 'documented_adoption',
        date: adoption.date,
        source: adoption.source,
        years: adoption.label,
        note: [adoption.note, adoption.source && `Source: ${adoption.source.title}.`,
          seenDates(versions) && `Its files here are dated ${seenDates(versions)}.`].filter(Boolean).join(' ')
      } : {
        kind: seenDates(versions) ? 'dated_specimen' : 'unknown',
        years: seenDates(versions) || 'undated',
        note: seenDates(versions)
          ? ('useDate' in asset
              ? 'This is the use that a later publication reports for the logo, not a verified first use or adoption date. '
              : asset.sourceReproduction
              ? 'This dates the publication reproducing the historical artwork. The historical use is described separately; the reproduction date does not date the design’s adoption. '
              : 'This is the date of the cited specimen, not a verified first use or adoption date. ') + (asset.dateNote || '')
          : [asset.sourceDate ? `Source-date context: ${parseSpecimenDate(asset.sourceDate) ? formatDate(asset.sourceDate) : asset.sourceDate}. This does not establish a dated specimen.` : null,
              `Collected on ${formatDate(asset.observedDate)}. A retrieval date does not establish when the design was adopted.`, asset.dateNote].filter(Boolean).join(' '),
      },
      rights: asset.rights ?? {
        status: 'unresolved',
        note: 'The mark belongs to its respective owner. No permission to reproduce it here has been sought or documented.',
      },
    },
  }
}

const BODIES = new Map(ALL_COLLECTED_BODIES.map((body) => [body.id, body]))
const kindOf = (body) => ({
  'health-authority': 'health organization', 'crown-corporation': 'Crown corporation',
  'regional-authority': 'regional authority', 'service-brand': 'service identity',
  'public-institution': 'public institution', 'regional-body': 'regional public body',
  'independent-office': 'independent office',
  'municipal-city': 'city', 'municipal-district': 'district municipality', 'municipal-town': 'town', 'municipal-village': 'village'
}[body.kind] ?? body.kind?.replace(/-/g, ' ') ?? 'public identity')

/** A body's collected files as gallery entries. */
export const collectedEntriesOf = (bodyId) => designsOf(BODIES.get(bodyId)?.assets ?? [])
  .map(({ asset, versions }) => collectedEntry(asset, undefined, bodyId, versions))

/** Published specimens folded into a researched collection rather than a one-off timeline. */
export const specimenEntriesOf = (program, timeline) => designsOf(ALL_COLLECTED_SPECIMENS.find((each) => each.program === program)?.assets ?? [])
  .map(({ asset, versions }) => collectedEntry(asset, timeline, undefined, versions))

const collectionOf = (body) => {
  const entries = identityFirst(collectedEntriesOf(body.id))
  // The cover is one of the body's identity designs whenever it holds one; an anniversary, campaign,
  // event or decorative mark is never chosen over it, however recent (markRoles.js).
  const candidates = coverCandidates(entries)
  const secondary = new Set(entries.filter((entry) => !candidates.includes(entry)).map(({ id }) => id))
  const candidate = (id) => (id && !secondary.has(id) ? id : undefined)
  const namedCover = body.coverPolicy === 'verified-current' ? candidate(body.cover) : undefined
  const verifiedCover = body.current ? candidate(VERIFIED_CURRENT_COVERS[body.id]) ?? namedCover : undefined
  const sourceVectors = candidates.filter(isSourceVector)
  const vectors = sourceVectors.filter((entry) => !body.current || currentSpecimens(entry).length)
  const vectorCover = vectors.some(({ id }) => id === body.cover) ? body.cover
    : (body.current ? latestLogo(vectors) : undefined) ?? coverOf(vectors)
  const cover = verifiedCover ?? vectorCover ?? candidate(body.cover) ?? (body.current ? latestLogo(candidates) : undefined) ?? coverOf(candidates)
  // A gallery card can feature a dated historical vector while the district or government
  // record keeps its verified current signature. Keep an explicit selection
  // when a reconstruction is added to the current image.
  const coverEntry = entries.find((entry) => entry.id === cover)
  const shelfSpecimen = coverEntry && (!coverEntry.asset.isVector ||
    (coverEntry.asset.reconstruction && SHELF_SIGNATURES[body.id]))
    ? sourceVectors.find((entry) => entry.id === SHELF_SIGNATURES[body.id])?.id ?? coverOf(vectors) ?? coverOf(sourceVectors)
    : undefined
  const artworkSections = body.artworkSections?.map(({ marks, ...section }) => ({
    ...section, entries: marks.map((mark) => entries.find(({ id }) => id === mark)).filter(Boolean)
  }))
  return {
    id: `collected-${body.id}`,
    shelf: body.shelf ?? (isMunicipalBody(body) ? 'municipalities' : 'bodies'),
    // Service brands can have artwork without a corresponding legal organization in the atlas.
    graphNode: Object.hasOwn(body, 'graphNode') ? body.graphNode : body.id,
    fileCollection: true,
    ...(body.initiativeId ? { initiativeId: body.initiativeId } : {}),
    label: body.shortName || body.name,
    body: body.publicationDate ? 'Identity guide' : body.current ? kindOf(body).replace(/^./, (letter) => letter.toUpperCase()) : `Former ${kindOf(body)}`,
    years: body.publicationDate ?? body.yearsLabel ?? (body.from == null && body.to == null ? 'Dates unestablished' : `${body.from ?? '?'}–${body.current ? 'present' : body.to ?? '?'}`),
    intro: body.notes || 'Collected artwork, with its source recorded for each file.',
    cover,
    ...(shelfSpecimen && { shelfSpecimen }),
    ...(body.historyId ? { historyId: body.historyId } : {}),
    ...(body.fundingHistory ? { fundingHistory: body.fundingHistory } : {}),
    ...(body.eras ? { eras: body.eras.map(({ marks, ...era }) => ({
      ...era, entries: entries.filter((entry) => marks.includes(entry.id))
    })) } : {}),
    ...(artworkSections ? { artworkSections } : {}),
    entries: body.current ? coverFirst(entries, cover) : entries
  }
}

/** The college lines, oldest name first; each pair is a register renamed-to relation. */
export const REGISTER_CONTINUATIONS = [
  ['capilano-college', 'capilano-university'],
  ['emily-carr-institute-of-art-and-design', 'emily-carr-university'],
  ['kwantlen-college', 'kwantlen-university-college'],
  ['kwantlen-university-college', 'kwantlen-polytechnic-university'],
  ['cariboo-college', 'university-college-of-the-cariboo'],
  ['university-college-of-the-cariboo', 'thompson-rivers-university'],
  ['fraser-valley-college', 'university-college-of-the-fraser-valley'],
  ['university-college-of-the-fraser-valley', 'university-of-the-fraser-valley'],
  ['northwest-community-college', 'coast-mountain-college']
]

// The years of each name on a college line, as the register's notes give them (identity register,
// postsecondary subjects): the generated body records carry none. Emily Carr's institute name is
// dated "by 1995", with sources split between 1994 and 1995, so its start is left open.
const LINE_YEARS = {
  'capilano-college': { from: 1968, to: 2008 },
  'capilano-university': { from: 2008 },
  'emily-carr-institute-of-art-and-design': { from: null, to: 2008 },
  'emily-carr-university': { from: 2008 },
  'kwantlen-college': { from: 1981, to: 1995 },
  'kwantlen-university-college': { from: 1995, to: 2008 },
  'kwantlen-polytechnic-university': { from: 2008 },
  'cariboo-college': { from: 1970, to: 1991 },
  'university-college-of-the-cariboo': { from: 1991, to: 2005 },
  'thompson-rivers-university': { from: 2005 },
  'fraser-valley-college': { from: 1974, to: 1991 },
  'university-college-of-the-fraser-valley': { from: 1991, to: 2008 },
  'university-of-the-fraser-valley': { from: 2008 },
  // Renamed effective 18 June 2018 (news.gov.bc.ca 2018AEST0056).
  'northwest-community-college': { from: 1975, to: 2018 },
  'coast-mountain-college': { from: 2018 }
}

/**
 * Bodies that carried on as another under a new name, each with the body it became, as the
 * government history records them (historyData.js: the body's `became`, with no other body holding
 * logos here becoming the same one). Each line is shown as one collection — the last body's, under
 * which the earlier ones are an era each — rather than as a collection per name. BC Ferries' and
 * BC Transit's earlier names are eras of their researched histories instead (collections.js).
 *
 * Only one-to-one lines are folded. An amalgamation (several bodies becoming one, as the 2001 health
 * regions did) or a split (one body's work passing to several) is not a line of names: putting a
 * predecessor's logos on one successor's timeline would claim a single lineage the history does
 * not record, and would hide that the others shared it. Those bodies keep a collection each, and
 * their links stay in the government diagram. collectedCollections.test.js checks every fold.
 */
export const CONTINUATIONS = [
  ['pacific-great-eastern-railway', 'bc-railway-company'],
  ['bc-assets-and-land-corporation', 'land-and-water-bc'],
  ['oil-and-gas-commission', 'bc-energy-regulator'],
  ['partnerships-bc', 'infrastructure-bc'],
  // From research/identity/gallery-hierarchy-2026-11-27. BC Place Ltd. is not here: BC Development
  // Corporation also became BC Enterprise Corporation, an amalgamation the rule above keeps apart.
  ['industry-training-authority', 'skilledtradesbc'],
  ['bc-safety-authority', 'technical-safety-bc'],
  ['bc-innovation-council', 'innovate-bc'],
  // Colleges continued as universities. These are not in the government history; each is the
  // identity register's own renamed-to relation, checked by the same one-to-one rule against the
  // register (collectedCollections.test.js). BC Open University's operations passed to TRU in 2005,
  // a transfer rather than a rename, so it is not on TRU's line.
  ...REGISTER_CONTINUATIONS
]

const nameOf = (body) => body.shortName && body.shortName !== body.name ? `${body.name} (${body.shortName})` : body.name

/** A body's years under its own name, as an era of the line it belongs to. */
const nameEra = (body, from, to, next) => {
  const years = `${from ?? '?'}–${to ?? 'present'}`
  const sources = [...new Map(body.assets
    .filter((asset) => /^https:\/\//.test(asset.sourcePage || asset.sourceUrl || ''))
    .map((asset) => [asset.sourcePage || asset.sourceUrl, { title: asset.publisher, url: asset.sourcePage || asset.sourceUrl }])).values()]
  return {
    id: `name-${body.id}`,
    status: 'held',
    years,
    label: nameOf(body),
    note: body.eraNote ?? (next
      ? `The body under this name, until it became ${next.name} in ${to}. Its files are below, each with its own source and date.`
      : `The body under its present name. Its files are below, each with its own source and date.`),
    applicability: {
      kind: 'unknown',
      years,
      note: 'These are the body’s years under this name, not the dates of its logos: each file gives when it was seen.'
    },
    sources,
    entries: identityFirst(collectedEntriesOf(body.id))
  }
}

/** One collection for a line of names: the last body's, with an era for each name, oldest first. */
const lineCollection = (line) => {
  const bodies = line.map((id) => ({ ...BODIES.get(id), ...LINE_YEARS[id] }))
  const last = bodies.at(-1)
  const eras = bodies.map((body, at) => nameEra(body, at ? bodies[at - 1].to : body.from, at < bodies.length - 1 ? body.to : last.current ? null : last.to, bodies[at + 1]))
  const earlier = bodies.slice(0, -1)
  const own = collectionOf(last)
  // The present name's era leads with the cover, as a single name's collection does.
  if (last.current) eras[eras.length - 1] = { ...eras.at(-1), entries: coverFirst(eras.at(-1).entries, own.cover) }
  const collection = {
    ...own,
    graphNodes: [last.id, ...earlier.map((body) => body.id)],
    aliases: earlier.map((body) => `collected-${body.id}`),
    body: `${last.current ? kindOf(last).replace(/^./, (letter) => letter.toUpperCase()) : `Former ${kindOf(last)}`} · formerly ${earlier.map((body) => body.name).join(', then ')}`,
    years: `${bodies[0].from ?? '?'}–${last.current ? 'present' : last.to ?? '?'}`,
    intro: `One body under ${['', 'one', 'two', 'three', 'four'][bodies.length] ?? bodies.length} names: ${bodies.map((body) => body.name).join(', then ')}. ` +
      'Each name is an era below, with the artwork collected under it and its source recorded for each file. ' +
      'The years are the body’s, not its logos’.',
    entries: undefined,
    eras
  }
  if (last.id !== 'bc-railway-company') return collection

  // A named body can have several designs in use at once. The railway's researched design
  // groups replace the two generic name eras without changing any collection or artwork URL.
  const entries = new Map(eras.flatMap((era) => era.entries).map((entry) => [entry.id, entry]))
  const placed = new Set()
  const researchedEras = RAILWAY_HISTORY.eras.map(({ assetIds = [], ...era }) => ({
    ...era,
    entries: assetIds.map((id) => {
      if (!entries.has(id)) throw new Error(`Railway era ${era.id} names an unknown asset: ${id}`)
      if (placed.has(id)) throw new Error(`Railway asset is in more than one era: ${id}`)
      placed.add(id)
      return entries.get(id)
    })
  }))
  for (const id of entries.keys()) {
    if (!placed.has(id)) throw new Error(`Railway asset has no researched era: ${id}`)
  }
  return {
    ...collection,
    years: RAILWAY_HISTORY.years ?? collection.years,
    intro: RAILWAY_HISTORY.intro,
    eras: researchedEras,
    railwayHistory: RAILWAY_HISTORY
  }
}

/** Each body's line of names, oldest first, built from the links above. */
const LINES = (() => {
  const nextOf = new Map(CONTINUATIONS)
  const starts = CONTINUATIONS.map(([from]) => from).filter((id) => !CONTINUATIONS.some(([, to]) => to === id))
  return starts.map((start) => {
    const line = [start]
    while (nextOf.has(line.at(-1))) line.push(nextOf.get(line.at(-1)))
    return line
  })
})()
const HELD_LINES = LINES.filter((line) => line.every((id) => BODIES.get(id)?.assets.length))
const IN_A_LINE = new Set(HELD_LINES.flat())

export const COLLECTED_COLLECTIONS = [
  ...ALL_COLLECTED_BODIES.filter((body) => body.assets.length && !IN_A_LINE.has(body.id)).map(collectionOf).map(withLiquorHistory).map(withScienceCouncilHistory),
  ...HELD_LINES.map(lineCollection)
].sort((a, b) => ALL_COLLECTED_BODIES.findIndex((body) => `collected-${body.id}` === a.id) - ALL_COLLECTED_BODIES.findIndex((body) => `collected-${body.id}` === b.id))

/** The bodies a collection holds the logos of: its own, and those of any names it went by before. */
export const nodesOf = (collection) => collection.graphNodes ?? (collection.graphNode ? [collection.graphNode] : [])

// The one-off programs' published specimens (WorkBC, WelcomeBC, StrongerBC, Canada Starts Here, Where
// ideas work). They are not bodies of the inventory: each program's collection is not shelved, and
// its files are reached from the eras of its timeline (timelines.js), which they keep in view.
export const SPECIMEN_COLLECTIONS = ALL_COLLECTED_SPECIMENS.map(({ program, assets }) => ({
  id: `specimens-${program}`,
  shelf: 'specimens',
  fileCollection: true,
  label: assets[0]?.publisher ?? program,
  intro: 'Published vector specimens, each with its source recorded. A capture or document date is a sighting, not an adoption date.',
  entries: designsOf(assets).map(({ asset, versions }) => collectedEntry(asset, program, undefined, versions))
}))

export const COLLECTION_RESEARCH = new Map(ALL_COLLECTED_BODIES.map((body) => [body.id, body]))

export const researchLabel = (record) => {
  if (record?.status === 'source-found') return 'Source located · artwork wanted'
  if (record?.status === 'unresolved') return 'Wanted · searched'
  return 'Wanted'
}
