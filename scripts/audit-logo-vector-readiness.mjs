#!/usr/bin/env node
// Inventory the application catalogues and inspect held artwork structurally.
// This does not certify that every vector matches its historical reference.
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { GALLERY_COLLECTIONS, entriesOf } from '../src/gallery/collections.js'
import { allCollectedAssets } from '../src/gallery/collectedBodies.js'
import { IDENTITY_COVERAGE } from '../src/gallery/identityCoverage.js'
import { PARTY_DATA } from '../src/parties/partyData.js'
import { FOREST_LOGOS, variantsFor } from '../src/internal/forestLogos.js'
import { POSTERS, listedPosterIds } from '../src/posters/catalogue.js'
import { PINS, pinIds } from '../src/pins/catalogue.js'
import { CARDS, cardIds } from '../src/cards/catalogue.js'
import { SIGNS, signIds } from '../src/signs/catalogue.js'
import { CROWN_MARKS } from '../src/assets/crownMarks.js'
import { renderSuppliedSvg } from '../src/gallery/renderSupplied.js'
import { renderOneOffSvg } from '../src/gallery/renderOneOff.js'
import { renderHydroSvg } from '../src/hydro/renderHydroSvg.js'
import { hydroDefaults } from '../src/hydro/hydroLayout.js'
import { renderCurrentHydroSvg, renderHydroMarkSvg } from '../src/hydro/hydroMarks.js'
import { renderFlagSvg } from '../src/flag/renderFlagSvg.js'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const asOf = process.argv.find((arg) => arg.startsWith('--date='))?.slice(7) ?? '2026-11-28'
const output = path.resolve(ROOT, process.argv.find((arg) => arg.startsWith('--out='))?.slice(6) ?? `research/identity/vector-readiness-${asOf}`)
const sourceCommit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim()
const workingTreeChanges = execFileSync('git', ['status', '--porcelain'], { cwd: ROOT, encoding: 'utf8' }).trim().split('\n').filter(Boolean)
const visualTriageFile = path.join(output, 'visual-triage.json')
const visualTriage = fs.existsSync(visualTriageFile) ? JSON.parse(fs.readFileSync(visualTriageFile, 'utf8')) : null
const visualTriageEntries = Array.isArray(visualTriage) ? visualTriage
  : Array.isArray(visualTriage?.entries) ? visualTriage.entries
    : visualTriage?.entries && typeof visualTriage.entries === 'object' ? Object.entries(visualTriage.entries).map(([id, record]) => ({ id, ...record })) : []
const reviewMap = new Map(visualTriageEntries.map((entry) => [entry.id, entry]))
const countBy = (items, key) => Object.fromEntries([...items.reduce((map, item) => {
  const value = typeof key === 'function' ? key(item) : item[key]
  map.set(value ?? 'unknown', (map.get(value ?? 'unknown') ?? 0) + 1)
  return map
}, new Map()).entries()].sort(([a], [b]) => String(a).localeCompare(String(b))))
const unique = (items, key) => [...new Map(items.map((item) => [key(item), item])).values()]
const sha = (input) => crypto.createHash('sha256').update(input).digest('hex')
const exists = (file) => fs.existsSync(path.resolve(ROOT, file))
const textOf = (record) => [record.label, record.title, record.notes, record.note, record.fidelityNote,
  record.evidenceType, record.description, ...(record.comments ?? [])].filter(Boolean).join(' ')
const sourceOf = (record) => ({
  publisher: record.publisher ?? null,
  url: record.sourceUrl ?? record.source?.url ?? record.sourcePage ?? null,
  page: record.sourcePage ?? null,
  locator: record.sourceLocator ?? record.source?.locator ?? null,
  specimenDate: record.specimenDate ?? record.sourceDate ?? record.dateLabel ?? null,
})

/** SVG tag inspection is deliberately conservative: any image tag disqualifies path-only status. */
export function inspectSvg(xml) {
  const document = xml.replace(/<!--[\s\S]*?-->/g, '')
  const tags = [...document.matchAll(/<([\w.-]+:)?([\w.-]+)\b/g)].map((match) => match[2].toLowerCase())
  const counts = countBy(tags, (name) => name)
  // Poppler uses feImage with a fragment href to composite local vector groups.
  // Those filters are not embedded raster images (e.g. Surrey's four feathers).
  const filterImages = [...document.matchAll(/<(?:[\w.-]+:)?feImage\b[^>]*>/gi)]
  const nonlocalFilterImages = filterImages.filter(([tag]) => {
    const href = tag.match(/(?:href|xlink:href)\s*=\s*["']([^"']+)["']/i)?.[1]
    return !href?.startsWith('#')
  }).length
  const images = (counts.image ?? 0) + nonlocalFilterImages
  const text = counts.text ?? 0
  const geometry = ['path', 'rect', 'circle', 'ellipse', 'polygon', 'polyline', 'line', 'use'].reduce((n, name) => n + (counts[name] ?? 0), 0)
  const externalUse = [...document.matchAll(/<(?:[\w.-]+:)?use\b[^>]*(?:href|xlink:href)\s*=\s*["']([^"']+)["']/gi)]
    .some((match) => !match[1].startsWith('#'))
  const foreignObjects = counts.foreignobject ?? 0
  const bitmapCss = /url\(\s*["']?data:image\/(?!svg\+xml)/i.test(document)
  return {
    kind: !counts.svg && !geometry && !images ? 'invalid-or-empty-svg'
      : images || bitmapCss ? (geometry || text ? 'mixed-vector-raster-svg' : 'bitmap-wrapper-svg')
        : foreignObjects || externalUse ? 'svg-with-external-or-html-content'
          : geometry ? (text ? 'vector-with-live-text' : 'path-only-svg')
            : text ? 'live-text-svg' : 'empty-svg',
    geometryElements: geometry, pathElements: counts.path ?? 0, imageElements: images,
    liveTextElements: text, foreignObjects, externalUse, bitmapCss,
    internalVectorFilterImages: filterImages.length - nonlocalFilterImages,
  }
}

const fileCache = new Map()
function inspectFile(file, format) {
  const relative = String(file ?? '')
  if (fileCache.has(relative)) return fileCache.get(relative)
  const absolute = path.resolve(ROOT, relative)
  if (!relative || !fs.existsSync(absolute)) return { kind: 'file-not-present', file: relative }
  const bytes = fs.readFileSync(absolute)
  const extension = String(format ?? path.extname(relative).slice(1)).toLowerCase()
  const base = { file: relative, bytes: bytes.length, sha256: sha(bytes) }
  let result
  if (extension === 'svg') result = { ...base, ...inspectSvg(bytes.toString('utf8')) }
  else if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'tif', 'tiff', 'avif', 'bmp'].includes(extension)) result = { ...base, kind: 'raster-image' }
  else if (['eps', 'ps', 'ai', 'pdf'].includes(extension)) result = { ...base, kind: 'vector-container-not-certified', note: 'A vector-capable container is not proof that the logo is vector. Inspect or convert native logo objects separately.' }
  else result = { ...base, kind: 'other-format' }
  fileCache.set(relative, result)
  return result
}
const pureVector = (structure) => ['path-only-svg', 'vector-with-live-text', 'live-text-svg', 'vector-renderer-with-live-text'].includes(structure.kind)
const sourceProvenances = new Set(['original_supplied', 'published_vector', 'extracted_from_official_vector', 'extracted_from_published_artwork'])
function originOf(record, identity = {}) {
  const provenance = identity.provenance ?? record.provenance ?? null
  if (provenance === 'synthetic_name_variant') return 'generated-name-variant'
  if (record.reconstruction || ['reconstructed', 'third_party_reconstruction'].includes(provenance)) return 'reconstruction'
  if (record.assetClass === 'third-party-vector') return 'third-party-vector'
  const evidence = record.evidenceType ?? ''
  if (/adaptation-of-source-vector|website-colours-on-source-vector|publication-colours-on-source-vector|adapted-from-supplied-vector/i.test(evidence)) return 'source-derived-treatment'
  const source = sourceOf(record)
  const hasSourceLocator = Boolean(source.url || record.sourceFile || source.locator)
  const explicitSource = /^(?:native-|official-|original-source-vector|original-period-logo-in-primary-document|published-vector|supplied-native-vector|supplied-original-vector|supplied-pdf-vector-selection)/i.test(evidence)
  const recordedExtraction = /native.*(?:path|vector)|original.*(?:path|vector)|selected original filled path|filled paths form the entire logo/i.test(textOf(record))
  const recordedWebsite = record.sourceKind === 'district-website' && Boolean(source.url)
  // isVector is a file-capability flag, never evidence of who authored the geometry.
  if (sourceProvenances.has(provenance) ||
    (record.assetClass === 'official-original' && hasSourceLocator) ||
    (explicitSource && (hasSourceLocator || record.supplied === true)) ||
    (record.isVector === true && hasSourceLocator && (recordedExtraction || recordedWebsite)) ||
    (record.assetClass === 'source-extraction' && hasSourceLocator && recordedExtraction)) return 'source-recorded'
  return 'source-or-method-unverified'
}
function methodFlags(record) {
  const text = textOf(record)
  const statements = text.split(/(?<=[.!?])\s+/)
  const traceReview = statements.filter((sentence) => {
    const positive = sentence.replace(/(?:no|not|without|never|rather than|nothing)\s+(?:automatic(?:ally)?\s+|auto[- ]?|bitmap\s+|raster\s+|image\s+|photograph\s+|contour\s+|warped\s+or\s+)?trac(?:e[ds]?|ing)?/gi, '')
    return /potrace|vtracer|autotrac|automatic(?:ally)?\s+trac|image[- ]trac|raster[- ]trac|\btraced\b|outline fitted automatically|bitmap.contour fitting|skeletonised centrelines/i.test(positive)
  })
  const fontStatements = text.replace(/\b(?:no|without|neither)\b[^.;!?]*\b(?:(?:font|typeface) substitution|substitut(?:e|ed) (?:font|lettering|typeface))\b/gi, '')
  return {
    traceMethodReview: traceReview,
    fontQualification: /font substitution|substitut(?:e|ed) (?:font|lettering|typeface)|typeface (?:is )?(?:not verified|unidentified)|font (?:is )?(?:unverified|unidentified)/i.test(fontStatements),
    manualConstructionRecorded: /manual|geometric reconstruction|measured.*(?:curves|geometry|ellipse|strokes)|rebuilt.*(?:letters|geometry|shapes)|typeset|newly set|glyph/i.test(text),
  }
}
function inspectAsset(record, { file = `public/${record.file}`, identity = {}, structure } = {}) {
  const physical = structure ?? inspectFile(file, record.format)
  const origin = originOf(record, identity)
  const flags = methodFlags(record)
  return {
    id: record.id, label: record.label ?? record.title ?? record.id, file,
    format: record.format?.toLowerCase() ?? path.extname(file).slice(1),
    metadataIsVector: record.isVector ?? null, reconstruction: Boolean(record.reconstruction), origin,
    evidenceType: record.evidenceType ?? record.assetClass ?? identity.provenance ?? null,
    variantOf: record.variantOf ?? null, reconstructionOf: record.reconstructionOf ?? null,
    source: sourceOf(record), structure: physical, method: flags,
    notes: record.fidelityNote ?? record.notes ?? record.note ?? identity.fidelityNote ?? null,
    metadataConflict: record.isVector === true && !pureVector(physical) && !['vector-container-not-certified', 'file-not-present'].includes(physical.kind),
  }
}
function statusFor(assets) {
  if (assets.some((asset) => pureVector(asset.structure) && asset.origin === 'source-recorded')) return 'source-vector-held'
  if (assets.some((asset) => pureVector(asset.structure) && asset.origin === 'source-derived-treatment')) return 'source-derived-vector-held'
  if (assets.some((asset) => pureVector(asset.structure) && asset.origin === 'reconstruction')) return 'reconstructed-vector-held'
  if (assets.some((asset) => pureVector(asset.structure) && asset.origin === 'generated-name-variant')) return 'generated-name-variant'
  if (assets.some((asset) => pureVector(asset.structure) && asset.origin === 'third-party-vector')) return 'third-party-vector-held'
  if (assets.some((asset) => pureVector(asset.structure))) return 'vector-provenance-unverified'
  if (assets.some((asset) => ['mixed-vector-raster-svg', 'bitmap-wrapper-svg'].includes(asset.structure.kind))) return 'mixed-or-bitmap-svg-only'
  if (assets.some((asset) => asset.structure.kind === 'vector-container-not-certified')) return 'vector-container-unverified'
  if (assets.some((asset) => asset.structure.kind === 'raster-image')) return 'raster-only'
  if (assets.some((asset) => asset.structure.kind === 'external-renderer')) return 'external-renderer-not-inspected'
  return 'artwork-not-available-for-inspection'
}
function recommendation(status, record, assets) {
  const words = textOf(record) + ' ' + assets.map((a) => a.notes ?? '').join(' ')
  if (status === 'source-vector-held') return { route: 'retain-and-verify-matching-source', basis: 'A structurally vector file and source provenance are recorded. Review symbol, lettering, layout and historical treatment before treating it as the matching master.' }
  if (status === 'source-derived-vector-held') return { route: 'verify-derived-treatment-against-reference', basis: 'Source paths are held but the recorded version changes colour, spacing or composition. Keep it identified as a derived treatment and verify the exact target; it is not an unchanged official master.' }
  if (status === 'reconstructed-vector-held') return { route: assets.some((asset) => asset.origin === 'reconstruction' && asset.method.traceMethodReview.length) ? 'review-recorded-tracing-method' : 'review-existing-reconstruction', basis: 'Vector reconstruction already exists. Its component method, font qualifications and reference overlay still determine fidelity.' }
  if (status === 'generated-name-variant') return { route: 'find-published-lockup', basis: 'A generated name arrangement is not evidence that the named body used this exact logo.' }
  if (status === 'third-party-vector-held') return { route: 'verify-third-party-against-primary-source', basis: 'Vector geometry exists but an official master or primary publication should validate its details.' }
  if (status === 'vector-container-unverified') return { route: 'inspect-logo-region-and-preserve-native-objects', basis: 'Inspect EPS/PDF/AI objects and convert native paths if the logo itself is vector; file extension alone is insufficient.' }
  if (status === 'external-renderer-not-inspected') return { route: 'inspect-linked-repository', basis: 'This view uses a separately versioned drawing package; its contents are outside this checkout inventory.' }
  if (status === 'mixed-or-bitmap-svg-only') return { route: 'separate-vector-parts-and-rebuild-raster-components', basis: 'The held SVG includes bitmap content. Retain verified native parts and assess each remaining component separately.' }
  if (/coat.of.arms|\bcrest\b|herald|engraved|antlers|eagle|heron|deer|griffin|rider|\bseal\b/i.test(words)) return { route: 'source-search-then-component-reconstruction', basis: 'Metadata indicates detailed figurative or heraldic artwork. Find a larger authoritative reference; rebuild named components and lettering, then review regional overlays. Complexity is inferred from metadata, not a completed visual assessment.' }
  if (/wordmark|lettering|typograph|sans.serif|serif|letterhead|monogram|geometric|roundel|spiral|circle|triangle/i.test(words)) return { route: 'source-search-then-type-and-geometry-study', basis: 'Metadata suggests type or regular geometry. Identify the actual face or reusable glyphs, measure spacing and proportions, and overlay a component reconstruction. Suitability is provisional until the image is reviewed.' }
  return { route: 'source-search-and-visual-triage', basis: 'Search the linked publisher, identity manuals and dated publications first. Review the reference before deciding whether clean geometry, typography or illustration can be reconstructed reliably.' }
}

const galleryEntries = GALLERY_COLLECTIONS.flatMap((collection) => entriesOf(collection).map((entry) => ({ collection, entry })))
const records = unique([...allCollectedAssets(), ...galleryEntries.flatMap(({ entry }) => entry.versions ?? (entry.asset ? [entry.asset] : []))], (record) => `${record.id}|${record.file}`)
const sourceAssets = records.map((record) => inspectAsset(record))
const byAssetKey = new Map(sourceAssets.map((asset) => [`${asset.id}|${asset.file.replace(/^public\//, '')}`, asset]))

let currentRenderer, currentRendererError
try { currentRenderer = (await import('../src/current/currentMarks.js')).renderCurrentSvg } catch (error) { currentRendererError = error.message }
function renderEntry(entry) {
  if (entry.kind === 'supplied') return renderSuppliedSvg({ id: entry.mark }).svg
  if (entry.kind === 'artwork') return renderOneOffSvg({ id: entry.mark }).svg
  if (entry.kind === 'hydro') return renderHydroSvg(hydroDefaults(entry.preset), { metadata: false }).svg
  if (entry.kind === 'hydro-mark') return entry.mark === '1990' ? renderHydroMarkSvg({ id: 'bc-hydro-1990' }).svg : renderCurrentHydroSvg({ variant: entry.variant }).svg
  if (entry.kind === 'flag') return renderFlagSvg({ ...entry.draw }).svg
  if (entry.kind === 'current' && currentRenderer) return currentRenderer({ text: entry.text })
  throw new Error(currentRendererError ?? 'Renderer or generated dependency unavailable')
}
const rendererAssets = []
const gallery = galleryEntries.map(({ collection, entry }) => {
  let assets
  if (entry.asset) assets = (entry.versions ?? [entry.asset]).map((record) => byAssetKey.get(`${record.id}|${record.file}`) ?? inspectAsset(record))
  else {
    let structure
    try { const svg = renderEntry(entry); structure = { ...inspectSvg(svg), sha256: sha(svg), inspection: 'rendered-default-svg' } }
    catch (error) { structure = { kind: 'renderer-not-built', reason: error.message } }
    const record = { id: `rendered:${entry.id}`, label: entry.label, format: 'svg', notes: entry.identity?.fidelityNote, description: CROWN_MARKS[entry.mark]?.description }
    const asset = inspectAsset(record, { file: `renderer:${entry.kind}/${entry.mark ?? entry.id}`, identity: entry.identity, structure })
    rendererAssets.push(asset); assets = [asset]
  }
  const status = statusFor(assets)
  const visualReviews = unique([entry.id, ...assets.map((asset) => asset.id)].map((id) => reviewMap.get(id)).filter(Boolean), (review) => review.id)
  const sourceVectorAvailableBehindNonvectorDefault = assets.some((asset) => pureVector(asset.structure) && asset.origin === 'source-recorded') && !pureVector(assets.find((asset) => asset.id === entry.asset?.id)?.structure ?? assets[0]?.structure ?? {})
  return {
    id: entry.id, collection: collection.id, collectionLabel: collection.label, shelf: collection.shelf ?? null,
    owner: entry.owner ?? collection.graphNode ?? null, label: entry.label, kind: entry.kind,
    markRole: entry.markRole ?? 'identity', years: entry.years ?? null,
    galleryUrl: `https://projects.ahmadjalil.com/PofBC/?view=gallery&logos=${encodeURIComponent(collection.id)}&mark=${encodeURIComponent(entry.id)}`,
    status, assetIds: assets.map((asset) => asset.id), vectorAssets: assets.filter((asset) => pureVector(asset.structure)).map((asset) => asset.id),
    defaultAssetId: entry.asset?.id ?? assets[0]?.id,
    defaultStructure: assets.find((asset) => asset.id === entry.asset?.id)?.structure.kind ?? assets[0]?.structure.kind,
    sourceVectorAvailableBehindNonvectorDefault,
    recommendation: sourceVectorAvailableBehindNonvectorDefault
      ? { route: 'verify-exact-source-variant-match', basis: 'A source vector exists behind a nonvector default. The source may differ in layout, colour, lettering or historical treatment. Compare those details before promoting it; its presence does not close the exact default-artwork gap.' }
      : recommendation(status, { ...entry, notes: entry.identity?.fidelityNote }, assets),
    ...(visualReviews.length ? { visualReviews } : {}),
  }
})

const partyAssets = PARTY_DATA.assets.map((record) => inspectAsset(record))
const partyAssetMap = new Map(partyAssets.map((asset) => [asset.id, asset]))
const parties = unique(PARTY_DATA.assets.map((asset) => ({ id: asset.design, party: asset.party })), (asset) => `${asset.party}|${asset.id}`).map((design) => {
  const raw = PARTY_DATA.assets.filter((asset) => asset.design === design.id && asset.party === design.party)
  const assets = raw.map((record) => partyAssetMap.get(record.id))
  const status = statusFor(assets)
  return { ...design, label: raw[0].title, status, assetIds: assets.map((asset) => asset.id), recommendation: recommendation(status, raw[0], assets) }
})
const forestAssets = []
const componentDocuments = []
const forestRuntimeRoot = 'vendor/forestoval'
const forestRuntimeFiles = [
  `${forestRuntimeRoot}/bc-ministry-primitives-v5/data/art.json`,
  `${forestRuntimeRoot}/bc-ministry-primitives-v5/src/primitives.js`,
  `${forestRuntimeRoot}/bc-ministry-primitives-v5/src/engine.js`,
  `${forestRuntimeRoot}/shared-primitives/live-lettering/src/runtime.ts`,
  `${forestRuntimeRoot}/shared-primitives/live-lettering/src/fonts.ts`,
  `${forestRuntimeRoot}/shared-primitives/live-lettering/src/badges/airtanker.ts`,
  'src/internal/ForestArtwork.jsx',
  `${forestRuntimeRoot}/README.md`,
]
const forestRuntimeSvgFiles = [
  'bc-ministry-v5/crest/frame.svg', 'bc-ministry-v5/scenes/tree.svg',
  'bc-ministry-v5/scenes/tree-parts/mountain-ridge.svg', 'bc-ministry-v5/scenes/tree-parts/mountain-base.svg',
  'airtanker-operations/lower-band.svg', 'airtanker-operations/wings-pair.svg', 'airtanker-operations/diamond.svg',
].map((file) => `${forestRuntimeRoot}/shared-primitives/${file}`)
forestRuntimeSvgFiles.push(`${forestRuntimeRoot}/airtanker-operations/airtanker-operations-editable.svg`)
const forestRuntime = {
  vendoredFromCommit: exists(`${forestRuntimeRoot}/README.md`) ? fs.readFileSync(path.resolve(ROOT, forestRuntimeRoot, 'README.md'), 'utf8').match(/`([a-f0-9]{40})`/)?.[1] ?? null : null,
  storage: 'Tracked vendored runtime, not a git submodule.',
  method: 'Inspected native artwork fragments and referenced SVG primitives, plus the live-text renderer and PofBC integration. This is source inspection, not a browser render of every variant.',
  sourceFiles: forestRuntimeFiles.map((file) => ({ file, ...(exists(file) ? { sha256: sha(fs.readFileSync(path.resolve(ROOT, file))) } : { missing: true }) })),
  components: [], svgFiles: forestRuntimeSvgFiles.map((file) => inspectFile(file, 'svg')),
  fontQualification: 'The renderer uses supplied Kabel Black where available and documented substitute faces otherwise; exported lettering stays live text and names fonts without embedding their binaries. A portable outlined export needs separate font verification.',
}
if (exists(forestRuntimeFiles[0])) {
  const art = JSON.parse(fs.readFileSync(path.resolve(ROOT, forestRuntimeFiles[0]), 'utf8'))
  forestRuntime.components = Object.entries(art).filter(([, value]) => typeof value === 'string' && value.includes('<'))
    .map(([id, fragment]) => {
      const xml = `<svg xmlns="http://www.w3.org/2000/svg">${fragment}</svg>`
      componentDocuments.push({ id: `${forestRuntimeFiles[0]}#${id}`, xml })
      return { id, sha256: sha(fragment), ...inspectSvg(xml) }
    })
}
forestRuntime.sourceComponentsNative = forestRuntime.sourceFiles.every((file) => !file.missing)
  && forestRuntime.components.length > 0
  && [...forestRuntime.components, ...forestRuntime.svgFiles].every(pureVector)
const forests = FOREST_LOGOS.map((record) => {
  const versions = variantsFor(record)
  const variants = unique([...(versions.colours ?? []), ...(versions.studies ?? []), ...(versions.related ?? [])], (variant) => `${variant.id}|${variant.artwork}`)
  const assets = variants.map((variant) => {
    const file = variant.artwork ? `src/internal/${variant.artwork}` : `renderer:forestoval/${record.id}/${variant.id}`
    const structure = variant.artwork ? undefined : forestRuntime.sourceComponentsNative ? {
      kind: 'vector-renderer-with-live-text', inspection: 'vendored-source-components-and-live-text-renderer',
      package: forestRuntimeRoot, renderedInThisAudit: false, recipe: variant.recipe,
      composition: variant.composition ?? null, imageElements: 0, hasLiveText: true,
      note: forestRuntime.fontQualification,
    } : { kind: 'external-renderer', package: forestRuntimeRoot, reason: 'The vendored runtime or native component files are unavailable or not all pure vector.' }
    const asset = inspectAsset({ id: `forest:${record.id}:${variant.id}`, label: `${record.name}: ${variant.name}`, format: 'svg', reconstruction: true, notes: [variant.note, ...record.comments].join(' ') },
      { file, structure })
    if (!variant.artwork) {
      asset.method.fontQualification = true
      asset.method.fontNote = forestRuntime.fontQualification
    }
    forestAssets.push(asset); return asset
  })
  const status = statusFor(assets)
  return { id: record.id, label: record.name, status, assetIds: assets.map((asset) => asset.id), sources: record.sources, recommendation: recommendation(status, record, assets) }
})

const patcherRoot = 'vendor/patcher/library/'
const patcherAssets = [], patcherEntries = [], patcherDocuments = [], patcherChecksumFailures = []
const patcherPinnedCommit = execFileSync('git', ['ls-tree', 'HEAD', 'vendor/patcher'], { cwd: ROOT, encoding: 'utf8' }).trim().match(/^160000 commit (\w+)/)?.[1] ?? null
const patcher = { inspected: false, pinnedCommit: patcherPinnedCommit, manifest: `${patcherRoot}manifest.json` }
if (exists(patcher.manifest) && exists('vendor/patcher/src/library-join.js')) {
  const manifest = JSON.parse(fs.readFileSync(path.resolve(ROOT, patcher.manifest), 'utf8'))
  const checkoutCommit = execFileSync('git', ['-C', 'vendor/patcher', 'rev-parse', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim()
  const checkoutChanges = execFileSync('git', ['-C', 'vendor/patcher', 'status', '--porcelain'], { cwd: ROOT, encoding: 'utf8' }).trim()
  const { joinSvg, unwrapBlock } = await import('../vendor/patcher/src/library-join.js')
  const blocks = new Map(manifest.shared.blocks.map((block) => [block.id, unwrapBlock(block.id, fs.readFileSync(path.resolve(ROOT, patcherRoot, block.file), 'utf8'))]))
  const paths = Object.assign({}, ...manifest.shared.bundles.map((bundle) => JSON.parse(fs.readFileSync(path.resolve(ROOT, patcherRoot, bundle.file), 'utf8'))))
  for (const organisation of manifest.orgs) for (const record of organisation.patches) {
    const file = `${patcherRoot}${record.svg}`
    const stored = fs.readFileSync(path.resolve(ROOT, file), 'utf8')
    const joined = joinSvg(stored, { block: (id) => blocks.get(id), path: (id) => paths[id] })
    const digest = sha(joined), byteLength = Buffer.byteLength(joined)
    const hashMatches = digest === record.sha256, bytesMatch = byteLength === record.bytes
    if (!hashMatches || !bytesMatch) patcherChecksumFailures.push({ id: record.id, hashMatches, bytesMatch })
    const structure = {
      ...inspectSvg(joined), file, bytes: byteLength, sha256: digest,
      storedBytes: Buffer.byteLength(stored), storedSha256: sha(stored),
      inspection: 'rejoined-shared-native-parts', manifestHashMatches: hashMatches, manifestBytesMatch: bytesMatch,
    }
    patcherDocuments.push({ id: `${file}#rejoined`, xml: joined })
    const asset = inspectAsset({ id: `patcher:${record.id}`, label: record.label, format: 'svg', isVector: true,
      reconstruction: true, evidenceType: 'reference-based-reconstruction', publisher: manifest.source.name,
      sourceUrl: record.sourceUrl, notes: record.limitations }, { file, structure })
    asset.qualityLabel = record.quality
    asset.sourceSightings = record.sightings
    asset.suppliedArtwork = record.supplied?.svg ? `vendor/patcher/${record.supplied.svg}` : null
    patcherAssets.push(asset)
    const status = statusFor([asset])
    patcherEntries.push({ id: record.id, label: record.label, organisation: organisation.id, organisationLabel: organisation.name,
      collection: record.collection, medium: record.medium, group: record.group ?? null, variant: record.variant ?? null,
      status, assetIds: [asset.id], recommendation: recommendation(status, { notes: record.limitations }, [asset]) })
  }
  Object.assign(patcher, {
    inspected: true, manifestSha256: sha(fs.readFileSync(path.resolve(ROOT, patcher.manifest))),
    checkoutCommit, checkoutMatchesPinned: checkoutCommit === patcherPinnedCommit, checkoutDirty: Boolean(checkoutChanges),
    source: manifest.source, organisations: manifest.orgs.length, records: patcherEntries.length,
    cardsWithVariantsCollapsed: new Set(patcherEntries.map((entry) => entry.group ?? entry.id)).size,
    variantGroups: manifest.variants.length, byCollection: countBy(patcherEntries, 'collection'),
    byStatus: countBy(patcherEntries, 'status'), byStructure: countBy(patcherAssets, (asset) => asset.structure.kind),
    sharedBlocks: blocks.size, sharedPaths: Object.keys(paths).length, checksumFailures: patcherChecksumFailures,
    method: 'Rejoined every library SVG using the package joiner and its shared native blocks/paths; checked full bytes and SHA-256 against the manifest, scanned structure and parsed each resulting SVG.',
    limitation: 'The package identifies these as reference-based reconstructions, not authenticated issue artwork. Native paths alone do not establish a manual or non-tracing construction method. Individual recorded limitations remain attached; this audit does not recertify all patch photographs or lettering. These catalogue entries overlap other PofBC logo collections and must not be added as unique visual identities.',
  })
} else patcher.reason = 'The pinned Patcher submodule is not hydrated; run git submodule update --init vendor/patcher to inspect its finite catalogue.'

function walk(directory) {
  if (!exists(directory)) return []
  return fs.readdirSync(path.resolve(ROOT, directory), { withFileTypes: true }).flatMap((item) => {
    const child = `${directory}/${item.name}`
    return item.isDirectory() ? walk(child) : [child]
  })
}
const appliedFiles = ['posters', 'signs', 'cards', 'pins', 'publications'].flatMap((area) => walk(`src/${area}`).filter((file) => file.endsWith('.svg')).map((file) => ({ area, ...inspectFile(file, 'svg') })))
const appliedCatalogues = [
  ['posters', POSTERS, listedPosterIds()], ['signs', SIGNS, signIds()], ['cards', CARDS, cardIds()], ['pins', PINS, pinIds()],
].map(([area, catalogue, listed]) => ({ area, records: Object.values(catalogue).map((record) => ({
  id: record.id, title: record.title, listed: listed.includes(record.id), made: record.made ?? null,
  declaredFormat: record.format ?? record.exportFormat ?? null, series: record.series,
  note: 'Application or publication item; it may repeat a gallery logo. Catalogue construction labels are not a new logo authenticity finding.',
})) }))
const unfilledSubjects = IDENTITY_COVERAGE.filter((subject) => !subject.hasArtwork).map((subject) => ({
  id: subject.id, label: subject.label, family: subject.family, state: subject.state,
  current: subject.current ?? null, note: subject.note, nextAction: subject.nextAction,
  sources: subject.sources ?? [],
}))
const allAssets = [...sourceAssets, ...rendererAssets, ...partyAssets, ...forestAssets, ...patcherAssets]
const xmlFiles = [...new Set([...allAssets.map((asset) => asset.file), ...appliedFiles.map((asset) => asset.file), ...forestRuntimeSvgFiles]
  .filter((file) => file.endsWith('.svg') && exists(file)))].sort()
const xmlValidation = JSON.parse(execFileSync('python3', ['-c', `
import json, sys, xml.etree.ElementTree as ET
data = json.load(sys.stdin)
files, documents = data["files"], data["documents"]
failures = []
for file in files:
    try:
        ET.parse(file)
    except Exception as error:
        failures.append({"file": file, "error": str(error)})
for document in documents:
    try:
        ET.fromstring(document["xml"])
    except Exception as error:
        failures.append({"file": document["id"], "error": str(error)})
print(json.dumps({"filesChecked": len(files), "joinedAndComponentDocumentsChecked": len(documents), "failures": failures,
    "method": "Python xml.etree.ElementTree parsed every available registered SVG source, applied-artwork SVG, rejoined Patcher drawing and ForestOval component; this verifies XML well-formedness, not visual fidelity."}))
`], { cwd: ROOT, input: JSON.stringify({ files: xmlFiles, documents: [...componentDocuments, ...patcherDocuments] }), encoding: 'utf8' }))
const summary = {
  asOf, sourceCommit,
  xmlValidation,
  snapshot: { baseCommit: sourceCommit, inspectedState: 'working-tree', workingTreeDirty: workingTreeChanges.length > 0,
    catalogueAndAssetDigest: sha(JSON.stringify({ gallery, assets: allAssets.map(({ structure, ...asset }) => ({ ...asset, structure })) })),
    note: 'The base commit identifies repository ancestry. The audit reads the working tree, including new files; its content digest identifies these catalogue and inspected-asset records.' },
  visualTriage: visualTriage ? {
    file: path.relative(ROOT, visualTriageFile), method: visualTriage.method ?? null,
    records: visualTriageEntries.length, matchedGalleryEntries: gallery.filter((entry) => entry.visualReviews?.length).length,
    unmatchedReviewIds: visualTriageEntries.filter((review) => !gallery.some((entry) => entry.visualReviews?.some((match) => match.id === review.id))).map((review) => review.id),
  } : { records: 0, matchedGalleryEntries: 0, note: 'No separate visual-triage input was supplied; this run records metadata and structure only.' },
  gallery: { collections: GALLERY_COLLECTIONS.length, designEntries: gallery.length, uniqueDesignIds: new Set(gallery.map((entry) => entry.id)).size,
    byKind: countBy(gallery, 'kind'), byStatus: countBy(gallery, 'status'), byRoute: countBy(gallery, (entry) => entry.recommendation.route),
    byRole: countBy(gallery, 'markRole'), sourceVectorBehindNonvectorDefault: gallery.filter((entry) => entry.sourceVectorAvailableBehindNonvectorDefault).length },
  collectedAssets: { records: sourceAssets.length, byStructure: countBy(sourceAssets, (asset) => asset.structure.kind), byOrigin: countBy(sourceAssets, 'origin') },
  generatedGalleryAssets: { records: rendererAssets.length, byStructure: countBy(rendererAssets, (asset) => asset.structure.kind) },
  politicalParties: { roster: PARTY_DATA.parties.length, partiesWithArtwork: new Set(PARTY_DATA.assets.map((asset) => asset.party)).size, designs: parties.length, files: partyAssets.length, byStatus: countBy(parties, 'status'), byStructure: countBy(partyAssets, (asset) => asset.structure.kind) },
  forestDepartmental: { designs: forests.length, variants: forestAssets.length, byStatus: countBy(forests, 'status'), byStructure: countBy(forestAssets, (asset) => asset.structure.kind),
    sourceComponentsInspected: forestRuntime.sourceComponentsNative, dynamicVariantsInspectedFromSource: forestAssets.filter((asset) => asset.structure.kind === 'vector-renderer-with-live-text').length,
    note: 'Tracked ForestOval source components and live-text construction were inspected. Dynamic variants were not individually browser-rendered by this audit. They remain reference reconstructions with font qualifications.' },
  patcher,
  appliedArtwork: { catalogues: Object.fromEntries(appliedCatalogues.map((item) => [item.area, { all: item.records.length, listed: item.records.filter((record) => record.listed).length }])), svgFilesInspected: appliedFiles.length, byStructure: countBy(appliedFiles, 'kind') },
  identityRegister: { subjects: IDENTITY_COVERAGE.length, noAcceptedGalleryArtwork: unfilledSubjects.length, byState: countBy(unfilledSubjects, 'state') },
  validation: {
    missingFiles: allAssets.filter((asset) => asset.structure.kind === 'file-not-present').map((asset) => ({ id: asset.id, file: asset.file })),
    unavailableRenderers: allAssets.filter((asset) => asset.structure.kind === 'renderer-not-built').map((asset) => ({ id: asset.id, reason: asset.structure.reason })),
    vectorMetadataConflicts: allAssets.filter((asset) => asset.metadataConflict).map((asset) => ({ id: asset.id, file: asset.file, structure: asset.structure.kind })),
    traceMethodReview: allAssets.filter((asset) => ['reconstruction', 'generated-name-variant'].includes(asset.origin) && asset.method.traceMethodReview.length).map((asset) => ({ id: asset.id, file: asset.file, statements: asset.method.traceMethodReview })),
    liveTextAssets: allAssets.filter((asset) => (asset.structure.liveTextElements ?? 0) > 0 || asset.structure.hasLiveText).map((asset) => ({ id: asset.id, file: asset.file, textElements: asset.structure.liveTextElements ?? null, inspectedFromRendererSource: asset.structure.kind === 'vector-renderer-with-live-text' })),
    patcherChecksumFailures,
  },
  limits: [
    'Design counts follow application IDs, not a visual deduplication. Shared drawings and historical colourways can occupy multiple catalogue entries.',
    'Source-vector-held means source provenance is recorded and the SVG structure was inspected. It is not a fresh visual authenticity or exact-match certification of every logo.',
    'Automatic SVG inspection conservatively rejects every image-containing SVG as path-only, including legitimate mixed layouts.',
    'EPS, AI and PDF containers require separate native-object or logo-region inspection; this script never assumes vector geometry from an extension.',
    'Reconstruction recommendations are metadata triage. Fonts, curves, source quality and historical variants still need individual reference comparisons.',
    'ForestOval is a tracked vendored runtime: its native components and live-text construction are inspected, without claiming a browser render or exact-reference comparison of every variant.',
    patcher.inspected ? patcher.limitation : patcher.reason,
    'The main provincial generator can create arbitrary ministry/name/colour/lockup combinations. These are not enumerated as an infinite set of distinct historical logos.',
    'No adoption date is inferred from upload, specimen, filename or capture dates.',
  ],
}

const inventory = { asOf, sourceCommit, gallery, assets: sourceAssets, rendererAssets, politicalPartyDesigns: parties, politicalPartyAssets: partyAssets, forestDesigns: forests, forestAssets, forestRuntime, patcherEntries, patcherAssets, appliedCatalogues, appliedSvgFiles: appliedFiles, unfilledSubjects }
const escapeCell = (value) => String(value ?? '').replace(/\|/g, '\\|').replace(/\s+/g, ' ')
const statusTable = (counts) => `| Status | Count |\n|---|---:|\n${Object.entries(counts).map(([status, count]) => `| ${status} | ${count} |`).join('\n')}`
const queue = gallery.filter((entry) => !['source-vector-held', 'reconstructed-vector-held', 'generated-name-variant', 'third-party-vector-held'].includes(entry.status)
  || entry.recommendation.route === 'review-recorded-tracing-method' || entry.sourceVectorAvailableBehindNonvectorDefault)
summary.followupQueue = { designEntries: queue.length, byRoute: countBy(queue, (entry) => entry.recommendation.route) }
const markdown = `# Logo vector readiness audit\n\nAs of ${asOf}. Base commit: \`${sourceCommit}\`. The inspected state is the working tree, including this batch’s additions. The snapshot digest in \`summary.json\` identifies the catalogue and inspected asset records.\n\n## What was counted\n\nThe imported application has **${gallery.length} gallery design entries in ${GALLERY_COLLECTIONS.length} collections**, backed by ${sourceAssets.length} collected source/version records and ${rendererAssets.length} rendered generator/supplied entries. School districts, municipalities, regional districts, airports, public bodies and program specimens are included through the gallery's own catalogue adapters.\n\n${statusTable(summary.gallery.byStatus)}\n\n${summary.visualTriage.records ? `A separate visual triage reviews ${summary.visualTriage.records} source candidates and is attached to ${summary.visualTriage.matchedGalleryEntries} matching gallery entries. ${summary.visualTriage.method ?? ""}\n\n` : ""}These are distinct application entries, not a claim that each is a different visual design. A colourway or historical sibling is checked within its own design, and a successor body's vector does not fill a predecessor's gap.\n\n## Other collections\n\n| Area | Coverage |\n|---|---|\n| Political parties | ${parties.length} design groups, ${partyAssets.length} source files, ${summary.politicalParties.partiesWithArtwork} parties with artwork in a ${PARTY_DATA.parties.length}-party roster |\n| Forest departmental logos | ${forests.length} design records, ${forestAssets.length} selectable variants; tracked ForestOval components and its live-text construction inspected |\n| Posters, signs, cards and pins | ${appliedCatalogues.map((item) => `${item.area}: ${item.records.length}`).join('; ')}; these applied objects may repeat gallery logos |\n| Applied SVG source files | ${appliedFiles.length} files structurally inspected, including publication covers |\n| Identity subjects without accepted gallery artwork | ${unfilledSubjects.length} of ${IDENTITY_COVERAGE.length} subjects; these are source-discovery gaps, not a raster-to-vector queue |\n| Patches | ${patcher.inspected ? `${patcher.records} native SVG library entries (${patcher.byCollection.patches} patches, ${patcher.byCollection.badges} badges), ${patcher.cardsWithVariantsCollapsed} cards after variant grouping; all rejoined files match their manifest hashes` : patcher.reason} |\n| Provincial generator | Finite gallery examples inspected; arbitrary generated combinations are not counted as distinct historical logos |\n\n## File inspection\n\n${statusTable(summary.collectedAssets.byStructure)}\n\nAn SVG with an \`image\` element remains mixed or bitmap-containing. Path-only structure is checked independently from provenance. Source-derived recolourings and rearrangements have their own category and are not counted as unchanged source masters. Internal SVG filter references to vector groups are not counted as raster images. Official-original metadata is not sufficient by itself; native-source matches still require the symbol, lettering, layout and period to agree with the reference. Files with live text need their named fonts or outlined exports. EPS/PDF/AI containers remain unverified until the logo's own objects are inspected.\n\n## Recreate without automatic tracing\n\n1. Search the recorded publisher, its downloadable brand kit, official website assets and dated PDF/EPS publications. Preserve native paths when available.\n2. For lettering, identify the face, compare distinctive glyphs, and fit words with documented tracking, widths and baselines. A substitute font must remain labelled as a substitute.\n3. Rebuild regular symbols from meaningful components: circles, repeated arcs, mirrored elements, measured strokes and reusable glyphs.\n4. Rebuild detailed illustration by named parts with controlled Bézier curves. Avoid turning printing or embroidery noise into hundreds of contour nodes.\n5. Align the reconstruction to a clean reference and compare overlays, silhouettes, spacing and regional details. A pixel score supports review; it does not prove official geometry or an adoption date.\n6. Keep the source and reconstruction as separate versions and record the unresolved parts.\n\nEvery queued gallery design has a route and reason in \`inventory.json\`. Automated routes are metadata triage; the separate visual reviews remain explicitly identified. The queue includes existing traced reconstructions and source vectors whose match to the default raster remains unresolved. It is not a claim that all ${queue.length} queued designs can be recreated exactly.\n\n## Validation findings\n\n- ${summary.validation.missingFiles.length} referenced files absent from the checkout.\n- ${summary.validation.unavailableRenderers.length} generator entries could not be rendered because a dependency/build output was unavailable.\n- ${summary.validation.vectorMetadataConflicts.length} files marked vector but found to contain bitmap or otherwise non-pure structure.\n- ${summary.validation.traceMethodReview.length} reconstruction records disclose tracing or bitmap contour/centreline fitting and need method review.\n- ${summary.validation.liveTextAssets.length} inspected assets or native renderer variants contain live text.\n- ${patcher.inspected ? `${patcher.records} Patcher drawings rejoined and checked; ${patcherChecksumFailures.length} manifest checksum/byte mismatches. All remain reference-based reconstructions with their recorded limitations.` : patcher.reason}\n- ${summary.gallery.sourceVectorBehindNonvectorDefault} gallery entries have a structurally vector, source-recorded version behind a non-vector default. These are review candidates, not automatic promotion instructions.\n\n## Files and reproduction\n\n- [report.html](report.html): interactive gallery audit and the acquired/reconstructed vector batch.\n- [summary.json](summary.json): exact totals, validation exceptions and limitations.\n- [inventory.json](inventory.json): every gallery entry, every inspected source/version, separate party, departmental and Patcher catalogues, applied SVG files, source links and unfilled subjects.\n- [queue.md](queue.md): readable list of unresolved gallery designs with their source file, visual assessment and route.\n- [visual-triage.json](visual-triage.json): the separately recorded thumbnail reviews of ${summary.visualTriage.records} source candidates.\n- [acquisitions.json](acquisitions.json): the source evidence, methods and qualifications for the vector batch added with this audit.\n- [xml-validation.json](xml-validation.json): XML parse results for ${xmlValidation.filesChecked} SVG files and ${xmlValidation.joinedAndComponentDocumentsChecked} rejoined/component documents (${xmlValidation.failures.length} failures).\n\nRun \`node scripts/audit-logo-vector-readiness.mjs\` from a checkout with artwork files hydrated, Node.js and Python 3 available. Run the project's CleanBC artwork build first when generated CleanBC files are absent. Hydrate the pinned Patcher submodule to reproduce its separate finite-catalogue inspection. Optional \`--date=YYYY-MM-DD\` and \`--out=relative/path\` choose an output snapshot.\n\n## Limits\n\n${summary.limits.map((item) => `- ${item}`).join('\n')}\n`
const queueMarkdown = `# Gallery source and reconstruction queue\n\n${queue.length} design entries need source discovery, reconstruction, method review, or an exact source-version comparison. Thumbnail review is identified in the assessment column; remaining routes are provisional metadata triage. See the README for method and limits.\n\n| Collection | Design | Current status | Proposed next step | Assessment | Source reference |\n|---|---|---|---|---|---|\n${queue.map((entry) => {
  const asset = sourceAssets.find((candidate) => entry.assetIds.includes(candidate.id))
  const visual = entry.visualReviews?.[0]
  const route = /^(verify|review|separate|inspect)/.test(entry.recommendation.route) ? entry.recommendation.route : visual?.route ?? entry.recommendation.route
  const assessment = visual ? `Thumbnail review: ${visual.reason}` : `Metadata triage: ${entry.recommendation.basis}`
  return `| ${escapeCell(entry.collectionLabel)} | [${escapeCell(entry.label)}](${entry.galleryUrl}) | ${entry.status} | ${route} | ${escapeCell(assessment)} | ${asset?.source.url ? `[Source](${asset.source.url})` : 'Source locator in inventory'} |`
}).join('\n')}\n`
fs.mkdirSync(output, { recursive: true })
for (const [file, content] of [['summary.json', JSON.stringify(summary, null, 2) + '\n'], ['inventory.json', JSON.stringify(inventory, null, 2) + '\n'], ['xml-validation.json', JSON.stringify(xmlValidation, null, 2) + '\n'], ['README.md', markdown], ['queue.md', queueMarkdown]]) fs.writeFileSync(path.join(output, file), content)
console.log(JSON.stringify({ output: path.relative(ROOT, output), gallery: summary.gallery, collectedAssets: summary.collectedAssets, parties: summary.politicalParties, forest: summary.forestDepartmental, applied: summary.appliedArtwork, exceptions: Object.fromEntries(Object.entries(summary.validation).map(([key, values]) => [key, values.length])) }, null, 2))
