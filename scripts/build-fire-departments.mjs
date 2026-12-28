// Rebuild the fire department catalogue from the provincial hall snapshot and the reviewed identity
// research. No network access is needed. `--check` fails when the generated files are stale.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { imageSize } from 'image-size'
import { FIRE_DISPLAY } from '../src/fire/fireDisplay.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const area = resolve(root, 'research/fire/departments')
const read = (file) => JSON.parse(readFileSync(resolve(area, file), 'utf8'))
const fail = (message) => { throw new Error(message) }
const slug = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const https = (url) => typeof url === 'string' && /^https?:\/\//.test(url)

const snapshot = read('halls.json')
const roster = read('roster.json')
const overrides = read('overrides.json').departments
const RESEARCH_DIR = 'identity-2026-12-20'
const research = new Map()
for (const file of readdirSync(resolve(area, RESEARCH_DIR)).filter((name) => name.endsWith('.json')).sort()) {
  for (const row of read(`${RESEARCH_DIR}/${file}`)) {
    if (research.has(row.rosterName)) fail(`${row.rosterName}: researched twice`)
    research.set(row.rosterName, { ...row, batch: file.replace(/\.json$/, '') })
  }
}

export const OPERATOR_TYPES = {
  municipality: 'Municipal', 'regional-district': 'Regional district', 'improvement-district': 'Improvement district',
  society: 'Society', 'first-nation': 'First Nation', federal: 'Federal', 'airport-authority': 'Airport authority',
  industrial: 'Industrial', other: 'Other', unverified: 'Operator not yet verified'
}
const LOGO_STATUSES = ['collected', 'operator-logo-only', 'not-found', 'third-party-only', 'blocked', 'not-checked']
const STATUSES = ['active', 'renamed', 'merged', 'closed', 'unverified']
const KINDS = { crest: 'Crest', patch: 'Shoulder patch', badge: 'Badge', logo: 'Logo', wordmark: 'Wordmark', seal: 'Seal' }

// The Province abbreviates hall names. Until a department is researched, its name is the roster
// name written out; nothing else about it is inferred.
const spelledOut = (name) => name.replace(/\bVol\b/g, 'Volunteer').replace(/\bDept\b/g, 'Department').replace(/\bDist\b/g, 'District')
  .replace(/\bEmerg Resp\b/g, 'Emergency Response').replace(/\bIR\b/g, 'Indian Reserve').replace(/\s+/g, ' ').trim()

const hallById = new Map(snapshot.halls.map((hall) => [hall.id, hall]))
const assigned = new Map()
for (const row of roster.departments) {
  for (const id of row.hallIds) {
    if (!hallById.has(id)) fail(`${row.rosterName}: hall ${id} is not in the provincial snapshot`)
    if (assigned.has(id)) fail(`Hall ${id} is in both ${assigned.get(id)} and ${row.rosterName}`)
    assigned.set(id, row.rosterName)
  }
}
for (const hall of snapshot.halls) if (!assigned.has(hall.id)) fail(`Hall ${hall.id} (${hall.name}) belongs to no department`)
const rosterNames = new Set(roster.departments.map((row) => row.rosterName))
for (const name of research.keys()) if (!rosterNames.has(name)) fail(`Research for an unknown roster name: ${name}`)
for (const name of Object.keys(overrides)) if (!rosterNames.has(name)) fail(`Override for an unknown roster name: ${name}`)

// A roster row that research shows to be another department's hall is folded into that department.
const hallIdsOf = new Map(roster.departments.map((row) => [row.rosterName, [...row.hallIds]]))
const foldedNames = new Map()
for (const [name, override] of Object.entries(overrides)) {
  if (!override.partOf) continue
  if (!rosterNames.has(override.partOf) || overrides[override.partOf]?.partOf) fail(`${name}: partOf must name a department that is not itself folded`)
  if (!override.reason || !https(override.source?.url)) fail(`${name}: a folded roster row needs a reason and a source`)
  hallIdsOf.get(override.partOf).push(...hallIdsOf.get(name))
  hallIdsOf.delete(name)
  foldedNames.set(name, override)
}

// Where the operator is a municipality or a regional district whose own logos are in the gallery,
// the department links to them.
const { COLLECTED_COLLECTIONS } = await import('../src/gallery/collectedCollections.js')
const collections = new Set(COLLECTED_COLLECTIONS.map((collection) => collection.id))
const operatorCollection = (operator) => {
  if (!operator?.name) return null
  const bare = operator.name.replace(/^(The )?(Corporation of the )?(City|District|Town|Township|Village|Resort Municipality|Municipality|Regional Municipality|Island Municipality|District Municipality) of /i, '')
    .replace(/ (Regional Municipality|Municipality)$/i, '')
  const candidates = operator.type === 'municipality'
    ? [`collected-municipality-${slug(bare)}`, `collected-municipality-${slug(operator.name)}`]
    : operator.type === 'regional-district'
      ? [`collected-regional-district-${slug(operator.name.replace(/^Regional District of /i, '').replace(/ Regional District$/i, ''))}`]
      : []
  return candidates.find((id) => collections.has(id)) ?? null
}

const sha256 = (path) => createHash('sha256').update(readFileSync(path)).digest('hex')
const displayFor = (name, hash) => {
  const shown = FIRE_DISPLAY[name]
  if (shown?.source !== hash) fail(`${name}: display copies missing or out of date; run npm run build:fire-departments`)
  for (const theme of ['light', 'dark']) {
    if (!existsSync(resolve(root, 'public', shown[theme].file))) fail(`${name}: ${shown[theme].file} missing`)
  }
  return { light: shown.light, dark: shown.dark }
}

// A department may publish several versions of a crest, or keep a hall's own insignia.
// Match the exact source filename, never the order in the directory or the department slug.
const specs = JSON.parse(readFileSync(resolve(root, 'public/fire-departments/emblem-specs.json'), 'utf8'))
const unmatched = new Set(Object.keys(specs))
// A download can extend beyond the original frame to preserve an outer line.
// Place those extra margins outside the photograph for a registered overlay.
const comparisonFrame = ({ W, H, v: [ox, oy, span], box }) => {
  if (!box) return {}
  const pixels = Math.max(W, H) / span
  const [left, top, width, height] = box
  const frame = [W, H, W * ox + left * pixels, H * oy + top * pixels, width * pixels, height * pixels]
  return { frame: frame.map(n => +n.toFixed(4)) }
}
const reconstructionFor = (filename) => {
  const key = filename.slice(0, -extname(filename).length)
  if (!Object.hasOwn(specs, key)) return null
  if (!unmatched.delete(key)) fail(`${key}: ambiguous fire emblem reconstruction`)
  const file = `fire-departments/redraws/${key}.svg`
  const hash = sha256(resolve(root, 'public', file))
  return { key, file, sha256: hash, display: displayFor(`redraw-${key}.svg`, hash), ...comparisonFrame(specs[key].spec) }
}

const FORMATS = { '.png': 'png', '.jpg': 'jpg', '.jpeg': 'jpg', '.gif': 'gif', '.webp': 'webp', '.svg': 'svg', '.pdf': 'pdf' }
const logoRecord = (department, logo, index) => {
  const where = `${department.id}: ${logo.file}`
  const file = `fire-departments/logos/${logo.file}`
  const path = resolve(root, 'public', file)
  if (!existsSync(path)) fail(`${where}: file is not in public/fire-departments/logos`)
  const format = FORMATS[extname(logo.file)] ?? fail(`${where}: unknown format`)
  if (!KINDS[logo.kind]) fail(`${where}: unknown kind ${logo.kind}`)
  for (const key of ['sourceUrl', 'pageUrl']) if (!https(logo[key])) fail(`${where}: ${key} missing`)
  for (const key of ['publisher', 'description', 'retrieved']) if (!logo[key]) fail(`${where}: ${key} missing`)
  // A file lifted or cropped from a published document records that document's hash, and its page when the document is a PDF.
  if (logo.derivation && !/^[0-9a-f]{64}$/.test(logo.sourceDocument?.sha256 ?? '')) fail(`${where}: a derived file needs its source document's hash`)
  if (logo.derivation && /\.pdf(?:$|[?#])/i.test(logo.sourceUrl) && !(logo.sourceDocument.page > 0)) fail(`${where}: a file derived from a PDF needs the page it came from`)
  if (format === 'pdf') fail(`${where}: lift the emblem out of the PDF and record the derivation`)
  const hash = sha256(path)
  if (logo.sha256 !== hash) fail(`${where}: recorded SHA-256 does not match the file`)
  const text = format === 'svg' ? readFileSync(path, 'utf8') : ''
  // A bitmap inside an SVG is still a bitmap.
  const containsRaster = format === 'svg' ? /<image\b/i.test(text) : true
  const isVector = Boolean(logo.emblemIsVector) && format === 'svg' && !containsRaster
  let size = {}
  try { const { width, height } = imageSize(readFileSync(path)); size = { width, height } } catch { size = {} }
  const previewFile = format === 'svg' ? file : `fire-departments/previews/${logo.file.replace(/\.[a-z]+$/, '')}.webp`
  // A drawn emblem is shown, as the gallery shows its vectors, by display copies for the light and dark page
  // (scripts/build_collected_display.py --fire); the file itself stays the download.
  const display = format === 'svg' && !containsRaster ? displayFor(logo.file, hash) : null
  const reconstruction = reconstructionFor(logo.file)
  if (!existsSync(resolve(root, 'public', previewFile))) fail(`${where}: preview missing; run npm run build:fire-previews`)
  return {
    id: `${department.id}-${logo.kind}${index ? `-${index + 1}` : ''}`,
    label: logo.label ?? `${department.name} ${KINDS[logo.kind].toLowerCase()}`,
    kind: logo.kind, kindLabel: KINDS[logo.kind], description: logo.description,
    file, previewFile, format, isVector, containsRaster, bytes: statSync(path).size, sha256: hash, ...size,
    ...(display ? { display } : {}),
    ...(reconstruction ? { reconstruction } : {}),
    publisher: logo.publisher, sourceUrl: logo.sourceUrl, sourcePage: logo.pageUrl,
    ...(logo.locator ? { sourceLocator: logo.locator } : {}), observedDate: logo.retrieved,
    ...(logo.notes ? { notes: logo.notes } : {}),
    // An emblem lifted out of a published document keeps the document's address, hash and page.
    ...(logo.derivation ? { derivation: logo.derivation, sourceDocument: logo.sourceDocument } : {})
  }
}

const unique = (values) => [...new Set(values.filter(Boolean))]
const departments = []
for (const [rosterName, hallIds] of hallIdsOf) {
  const found = research.get(rosterName)
  const override = overrides[rosterName] ?? {}
  const name = override.name ?? found?.officialName ?? spelledOut(rosterName)
  const halls = hallIds.map((id) => hallById.get(id)).sort((a, b) => a.name.localeCompare(b.name, 'en-CA', { numeric: true }))
  const operator = override.operator ?? found?.operator ?? { name: '', type: 'unverified' }
  if (!OPERATOR_TYPES[operator.type]) fail(`${rosterName}: operator type ${operator.type}`)
  const status = override.status ?? found?.status ?? 'unverified'
  if (!STATUSES.includes(status)) fail(`${rosterName}: status ${status}`)
  const logoStatus = override.logoStatus ?? found?.logoStatus ?? 'not-checked'
  if (!LOGO_STATUSES.includes(logoStatus)) fail(`${rosterName}: logo status ${logoStatus}`)
  const regionalDistricts = unique(halls.map((hall) => hall.regionalDistrict))
  const department = {
    id: override.id ?? slug(name), name, rosterName,
    rosterNames: unique([rosterName, ...[...foldedNames].filter(([, folded]) => folded.partOf === rosterName).map(([folded]) => folded)]),
    researched: Boolean(found), status, ...((override.statusNote ?? found?.statusNote) ? { statusNote: override.statusNote ?? found.statusNote } : {}),
    operator: { name: operator.name ?? '', type: operator.type, typeLabel: OPERATOR_TYPES[operator.type] },
    ...(found?.operatorSource && https(found.operatorSource.url) ? { operatorSource: found.operatorSource } : {}),
    website: override.website ?? found?.website ?? null,
    region: override.region ?? regionalDistricts[0] ?? null,
    municipalities: unique(halls.map((hall) => hall.municipality)).sort(),
    communities: unique(halls.map((hall) => hall.locality)).sort(),
    halls: halls.map(({ id, name: hallName, address, locality, latitude, longitude, municipality, regionalDistrict }) => ({ id, name: hallName.replace(/\s+/g, ' ').trim(), address, locality, latitude, longitude, municipality, regionalDistrict })),
    logoStatus, logos: [],
    leads: [...(found?.leads ?? []), ...(override.leads ?? [])].map((lead) => (typeof lead === 'string' && lead.trim() ? lead : fail(`${rosterName}: each lead is one sentence of text`))),
    notes: unique([found?.notes, override.notes]),
    folded: [...foldedNames].filter(([, folded]) => folded.partOf === rosterName).map(([folded, { reason, source }]) => ({ rosterName: folded, reason, source })),
    links: override.links ?? []
  }
  if (!department.region) fail(`${rosterName}: no region; set one in overrides.json`)
  if (department.website !== null && !https(department.website)) fail(`${rosterName}: website`)
  // A folded row's emblem is normally the same one; where a hall has its own (`keepLogos`), it is kept.
  const hallLogos = [...foldedNames].filter(([, folded]) => folded.partOf === rosterName && folded.keepLogos)
    .flatMap(([folded]) => research.get(folded)?.logos ?? [])
  department.logos = [...(logoStatus === 'collected' ? found?.logos ?? [] : []), ...hallLogos]
    .map((logo, index) => logoRecord(department, logo, index))
  if (logoStatus === 'collected' && !department.logos.length) fail(`${rosterName}: collected without a file`)
  const gallery = operatorCollection(department.operator)
  if (gallery) department.operatorCollection = gallery
  departments.push(department)
}
departments.sort((a, b) => a.name.localeCompare(b.name, 'en-CA', { numeric: true }))
if (unmatched.size) fail(`Reconstructions without a published emblem: ${[...unmatched].join(', ')}`)
const ids = new Set()
for (const department of departments) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(department.id)) fail(`${department.rosterName}: id ${department.id}`)
  if (ids.has(department.id)) fail(`Duplicate department id ${department.id}; set an id in overrides.json`)
  ids.add(department.id)
}
const files = new Set(departments.flatMap((department) => department.logos.map((logo) => logo.file)))
for (const name of readdirSync(resolve(root, 'public/fire-departments/logos'))) {
  if (!files.has(`fire-departments/logos/${name}`)) fail(`public/fire-departments/logos/${name} is not used by any department`)
}

const data = {
  asOf: snapshot.source.recordsUpdated, retrieved: snapshot.source.retrieved, researched: '2026-12-20',
  rosterSource: { title: `${snapshot.source.title} (${snapshot.source.publisher})`, url: snapshot.source.url, licence: snapshot.source.licence, licenceUrl: snapshot.source.licenceUrl },
  geographySources: [snapshot.geography.regionalDistricts, snapshot.geography.municipalities].map(({ title, url }) => ({ title, url })),
  hallCount: snapshot.halls.length,
  departments
}
const banner = '// Generated by scripts/build-fire-departments.mjs from research/fire/departments. Do not edit by hand.\n'
const outputs = [
  ['src/fire/departmentData.js', `${banner}export const FIRE_DEPARTMENT_DATA = ${JSON.stringify(data, null, 2)}\n`],
  ['public/fire-departments/catalogue.json', `${JSON.stringify(data, null, 1)}\n`]
]
// The catalogue page lists every department by region, so coverage can be read without the site.
const EMBLEM_NOTES = { collected: null, 'operator-logo-only': 'Operator’s logo only', 'not-found': 'Not found on a first-party source', 'third-party-only': 'Seen on third-party pages only', blocked: 'Site refused automated requests', 'not-checked': 'Not yet researched' }
const cell = (text) => String(text ?? '').replace(/\|/g, '\\|')
const regions = [...new Set(departments.map((department) => department.region))].sort((a, b) => a.localeCompare(b, 'en-CA'))
const catalogue = [
  '# Fire departments of British Columbia: catalogue',
  '',
  `Generated by \`scripts/build-fire-departments.mjs\`. ${departments.length} departments, grouped from the ${snapshot.halls.length} fire halls in the Province’s [First Responders](${snapshot.source.url}) data (hall records updated ${snapshot.source.recordsUpdated}); ${departments.filter((department) => department.logos.length).length} have an emblem collected from a first-party source.`,
  '',
  ...regions.flatMap((region) => {
    const rows = departments.filter((department) => department.region === region)
    return [`## ${region}`, '', `${rows.length} departments, ${rows.filter((department) => department.logos.length).length} with an emblem.`, '',
      '| Department | Operator | Halls | Emblem |', '| --- | --- | ---: | --- |',
      ...rows.map((department) => `| [${cell(department.name)}](https://projects.ahmadjalil.com/PofBC/?view=fire-departments&fire=${department.id}) | ${cell(department.operator.name || department.operator.typeLabel)} | ${department.halls.length} | ${department.logos.length ? department.logos.map((logo) => `[${logo.kindLabel} · ${logo.format.toUpperCase()}](../../../public/${logo.file})`).join(', ') : EMBLEM_NOTES[department.logoStatus]} |`), '']
  })
].join('\n')
outputs.push(['research/fire/departments/CATALOGUE.md', catalogue])
const check = process.argv.includes('--check')
for (const [file, text] of outputs) {
  const path = resolve(root, file)
  if (check) {
    if (!existsSync(path) || readFileSync(path, 'utf8') !== text) fail(`${file} is stale; run npm run build:fire-departments`)
  } else {
    mkdirSync(dirname(path), { recursive: true })
    writeFileSync(path, text)
  }
}
const withLogos = departments.filter((department) => department.logos.length).length
console.log(`Fire departments: ${departments.length} from ${snapshot.halls.length} halls; ${departments.filter((department) => department.researched).length} researched; ${withLogos} with an emblem (${files.size} files).${check ? ' Up to date.' : ' Outputs written.'}`)
