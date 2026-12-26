// Rebuild the First Nations catalogue from the shared registry's pinned copy and the logo research in
// research/first-nations. No network access is needed. `--check` fails when the generated files are stale.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { imageSize } from 'image-size'
import { FIRE_DEPARTMENT_DATA } from '../src/fire/departmentData.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const area = resolve(root, 'research/first-nations')
const read = (file) => JSON.parse(readFileSync(resolve(area, file), 'utf8'))
const fail = (message) => { throw new Error(message) }
const web = (url) => typeof url === 'string' && /^https?:\/\//.test(url)

const RESEARCHED = '2026-12-25'
// The facts about each Nation belong to ahzs645/bcdatamapper, which PGMaps reads too. This is a copy.
const pin = read('registry/pin.json')
for (const [name, hash] of Object.entries(pin.files)) {
  if (createHash('sha256').update(readFileSync(resolve(area, 'registry', name))).digest('hex') !== hash) {
    fail(`research/first-nations/registry/${name} was edited here. Correct it in ${pin.repository} (${pin.folder}), then run npm run sync:first-nations`)
  }
}
const { source: federalSource, councilNames, bands } = read('registry/federal-first-nations.json')
// Peoples and alliances are in the registry too; the view lists the governments.
const records = read('registry/nation-registry.json').filter(({ government }) => government).map((entry) => ({
  id: entry.id, name: entry.canonical, kind: entry.government, bandNumber: entry.bandNumber, partOf: entry.partOf, treaty: entry.treaty,
  aliases: entry.aliases ?? [], languages: entry.language?.split('; ') ?? [], website: entry.website ?? null, acknowledgement: entry.guidance ?? []
}))
const { identities } = read(`identity-${RESEARCHED}.json`)
const bandByNumber = new Map(bands.map((band) => [band.number, band]))
const identityById = new Map(identities.map((identity) => [identity.id, identity]))

const KINDS = { logo: 'Logo', emblem: 'Emblem', wordmark: 'Wordmark', banner: 'Banner' }
const STATUSES = ['collected', 'site-blocked', 'file-blocked', 'unreachable', 'not-found', 'no-site']
const FORMATS = { '.png': 'png', '.jpg': 'jpg', '.gif': 'gif', '.webp': 'webp', '.svg': 'svg' }

// The federal listing abbreviates; the registry gives each council's name as its own site writes it.
const councilName = (name) => (councilNames[name] ?? name).replace(/'/g, '’')

// A language is recorded with the dialect names a Nation's community uses; the filter groups them.
const languageGroup = (name) => name.startsWith('Halkomelem') ? 'Halkomelem' : name.startsWith('Northern Straits') ? 'Northern Straits Salish'
  : name.startsWith('Tsilhqot') ? 'Tsilhqot’in (Chilcotin)' : name

const sha256 = (path) => createHash('sha256').update(readFileSync(path)).digest('hex')
const logoRecord = (nation, logo, index) => {
  const where = `${nation.id}: ${logo.file}`
  const file = `first-nations/logos/${logo.file}`
  const path = resolve(root, 'public', file)
  if (!existsSync(path)) fail(`${where}: file is not in public/first-nations/logos`)
  const format = FORMATS[extname(logo.file)] ?? fail(`${where}: unknown format`)
  if (!KINDS[logo.kind]) fail(`${where}: unknown kind ${logo.kind}`)
  if (!['light', 'dark'].includes(logo.ground)) fail(`${where}: ground ${logo.ground}`)
  for (const key of ['sourceUrl', 'pageUrl']) if (!web(logo[key])) fail(`${where}: ${key} missing`)
  for (const key of ['publisher', 'retrieved']) if (!logo[key]) fail(`${where}: ${key} missing`)
  const hash = sha256(path)
  if (logo.sha256 !== hash) fail(`${where}: recorded SHA-256 does not match the file`)
  const text = format === 'svg' ? readFileSync(path, 'utf8') : ''
  if (/<script|<foreignObject|\son[a-z]+\s*=/i.test(text)) fail(`${where}: the SVG carries a script`)
  // A bitmap inside an SVG is still a bitmap.
  const containsRaster = format === 'svg' ? /<image\b/i.test(text) : true
  let size = {}
  try { const { width, height } = imageSize(readFileSync(path)); size = { width: Math.round(width), height: Math.round(height) } } catch { size = {} }
  const previewFile = format === 'svg' ? file : `first-nations/previews/${logo.file.replace(/\.[a-z]+$/, '')}.webp`
  if (!existsSync(resolve(root, 'public', previewFile))) fail(`${where}: preview missing; run npm run build:first-nations`)
  return {
    id: `${nation.id}-${logo.kind}${index ? `-${index + 1}` : ''}`,
    label: logo.label ?? `${nation.name} ${KINDS[logo.kind].toLowerCase()}`,
    kind: logo.kind, kindLabel: KINDS[logo.kind], ground: logo.ground,
    file, previewFile, format, isVector: !containsRaster, containsRaster, bytes: statSync(path).size, sha256: hash, ...size,
    publisher: logo.publisher, sourceUrl: logo.sourceUrl, sourcePage: logo.pageUrl, observedDate: logo.retrieved,
    ...(logo.note ? { notes: logo.note } : {})
  }
}

// A Nation that runs its own fire department links to it.
const plain = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, '').toLowerCase()
const fireByOperator = new Map()
for (const { id, name, operator } of FIRE_DEPARTMENT_DATA.departments) {
  if (operator.type === 'first-nation') fireByOperator.set(plain(operator.name), [...(fireByOperator.get(plain(operator.name)) ?? []), { id, name }])
}

// By any of its names, so a corrected spelling upstream does not drop the link.
const fireDepartmentsOf = ({ name, aliases }) => [...new Set([name, ...aliases].map(plain))].flatMap((key) => fireByOperator.get(key) ?? [])

const ids = new Set(records.map((record) => record.id))
if (ids.size !== records.length) fail('Two records share an id')
for (const { id } of identities) if (!ids.has(id)) fail(`Logo research for ${id}, which is not in the registry`)
const seen = new Set()
const nations = records.map((record) => {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(record.id)) fail(`id ${record.id}`)
  const identity = identityById.get(record.id) ?? fail(`${record.id} is in the registry but has no logo research; add it to identity-${RESEARCHED}.json`)
  if (!STATUSES.includes(identity.status)) fail(`${record.id}: status ${identity.status}`)
  if (record.website !== null && !web(record.website)) fail(`${record.id}: website`)
  if (record.partOf && !ids.has(record.partOf)) fail(`${record.id}: part of an unknown record`)
  const band = bandByNumber.get(record.bandNumber)
  if (record.bandNumber) {
    if (seen.has(record.bandNumber)) fail(`Band ${record.bandNumber} is recorded twice`)
    seen.add(record.bandNumber)
  }
  const nation = {
    id: record.id, name: record.name, kind: record.kind, aliases: record.aliases,
    ...(record.bandNumber ? { bandNumber: record.bandNumber } : {}), ...(band ? { federalName: band.name } : {}),
    languages: record.languages, languageGroups: [...new Set(record.languages.map(languageGroup))],
    tribalCouncils: (band?.tribalCouncils ?? []).map(councilName),
    ...(record.partOf ? { partOf: record.partOf } : {}), ...(record.treaty ? { treaty: record.treaty } : {}),
    website: record.website, acknowledgement: record.acknowledgement,
    fireDepartments: fireDepartmentsOf(record),
    logoStatus: identity.status, ...(identity.note ? { logoNote: identity.note } : {}), logos: []
  }
  nation.logos = (identity.logos ?? []).map((logo, index) => logoRecord(nation, logo, index))
  if ((identity.status === 'collected') !== nation.logos.length > 0) fail(`${record.id}: ${identity.status} with ${nation.logos.length} files`)
  return nation
})
for (const { number, name } of bands) if (!seen.has(number)) fail(`${name} (${number}) in the federal listing has no record`)
for (const nation of nations) for (const { url } of nation.acknowledgement) if (!web(url)) fail(`${nation.id}: acknowledgement source`)

// Names beginning with a letter outside the alphabet (ʔaq̓am, ʕaaḥuusʔatḥ) sort by the first letter in it.
const sortKey = (name) => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ʔʕɁʷ'’‘ʼ]/g, '').replace(/ə/g, 'e').replace(/θ/g, 'th').replace(/ɬ|ł/g, 'l').replace(/^[^\p{L}]+/u, '').toLowerCase()
nations.sort((a, b) => sortKey(a.name).localeCompare(sortKey(b.name), 'en-CA') || a.id.localeCompare(b.id))

const files = new Set(nations.flatMap((nation) => nation.logos.map((logo) => logo.file)))
for (const name of readdirSync(resolve(root, 'public/first-nations/logos'))) {
  if (!files.has(`first-nations/logos/${name}`)) fail(`public/first-nations/logos/${name} is not used by any record`)
}

const data = {
  researched: RESEARCHED,
  notice: 'Each logo belongs to the Nation that published it. Ask the Nation before using it.',
  federalSource: { title: `${federalSource.title} (${federalSource.publisher})`, url: federalSource.url, licence: federalSource.licence, licenceUrl: federalSource.licenceUrl, recordsUpdated: federalSource.recordsUpdated },
  nations
}
const banner = '// Generated by scripts/build-first-nations.mjs from research/first-nations. Do not edit by hand.\n'
// Each Nation's main logo by registry id, for PGMaps. `ground` is the background it was drawn for.
const mainLogos = {
  notice: data.notice,
  nations: Object.fromEntries(nations.filter(({ logos }) => logos.length).map(({ id, logos }) => {
    const { label, previewFile, ground, width, height } = logos.find(({ isVector }) => isVector) ?? logos[0]
    return [id, { label, file: previewFile, ground, width, height }]
  }))
}
const NOTES = { 'site-blocked': 'Site refused automated requests', 'file-blocked': 'Site refused the logo file', unreachable: 'Site could not be opened', 'not-found': 'No logo found on its site', 'no-site': 'No working site found' }
const cell = (text) => String(text ?? '').replace(/\|/g, '\\|')
const held = nations.filter((nation) => nation.logos.length)
const catalogue = [
  '# First Nations in British Columbia: catalogue', '',
  `Generated by \`scripts/build-first-nations.mjs\`. ${nations.length} records; ${held.length} have a logo collected from the Nation’s own site (${files.size} files).`, '',
  data.notice, '',
  '| Nation | Language | Logo |', '| --- | --- | --- |',
  ...nations.map((nation) => `| [${cell(nation.name)}](https://projects.ahmadjalil.com/PofBC/?view=first-nations&nation=${nation.id}) | ${cell(nation.languages.join('; '))} | ${nation.logos.length ? nation.logos.map((logo) => `[${logo.kindLabel} · ${logo.format.toUpperCase()}](../../public/${logo.file})`).join(', ') : NOTES[nation.logoStatus]} |`),
  ''
].join('\n')
const outputs = [
  ['src/nations/nationData.js', `${banner}export const NATION_DATA = ${JSON.stringify(data, null, 2)}\n`],
  ['public/first-nations/catalogue.json', `${JSON.stringify(data, null, 1)}\n`],
  ['public/first-nations/logos.json', `${JSON.stringify(mainLogos)}\n`],
  ['research/first-nations/CATALOGUE.md', catalogue]
]
const check = process.argv.includes('--check')
for (const [file, text] of outputs) {
  const path = resolve(root, file)
  if (check) {
    if (!existsSync(path) || readFileSync(path, 'utf8') !== text) fail(`${file} is stale; run npm run build:first-nations`)
  } else {
    mkdirSync(dirname(path), { recursive: true })
    writeFileSync(path, text)
  }
}
console.log(`First Nations: ${nations.length} records; ${held.length} with a logo (${files.size} files); ${nations.filter((nation) => nation.fireDepartments.length).length} with a fire department.${check ? ' Up to date.' : ' Outputs written.'}`)
