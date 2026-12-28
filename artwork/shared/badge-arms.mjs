// Reuse the paths already extracted for the fire departments. An index is the
// zero-based position of a painted top-level element after excluding <defs>.
// Keep groups intact and pin the source before making a positional selection.
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import selections from './badge-arms.json' with { type: 'json' }
import catalogue from '../../public/fire-departments/catalogue.json' with { type: 'json' }

const root = new URL('../../', import.meta.url)
const file = path => new URL(path, root)
const digest = text => createHash('sha256').update(text).digest('hex')
const xml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
const svgNS = 'http://www.w3.org/2000/svg'
const departments = catalogue.departments.flatMap(department =>
  department.logos.map(logo => ({ fire: department.id, logo })))

function extract(source, spec) {
  const document = new DOMParser().parseFromString(source, 'image/svg+xml')
  const top = Array.from(document.documentElement.children)
  const painted = top.filter(node => node.tagName !== 'defs')
  const definitions = top.filter(node => node.tagName === 'defs').flatMap(node => Array.from(node.children))
  const byId = new Map(definitions.map(node => [node.getAttribute('id'), node]))
  const [x, y, width, height] = document.documentElement.getAttribute('viewBox').split(/\s+/).map(Number)
  const [left, upper, w, h] = spec.viewBox
  if (left < x || upper < y || left + w > x + width || upper + h > y + height) throw Error('Bad crop ' + spec.id)
  const serializer = new XMLSerializer()
  const serialize = node => serializer.serializeToString(node).replace(' xmlns="' + svgNS + '"', '')
  const selected = painted.filter((node, index) => spec.ranges.some(([a, b]) => a <= index && index <= b))
  const body = selected.map(serialize).join('\n')
  if ((body.match(/<path\b/g) ?? []).length !== spec.paths) throw Error('Recheck path counts for ' + spec.id)
  const referenced = new Set()
  const collect = text => {
    for (const [, id] of text.matchAll(/url\(#([^)]+)\)/g)) {
      if (referenced.has(id)) continue
      referenced.add(id)
      const node = byId.get(id)
      if (!node) throw Error('Missing definition ' + id)
      collect(serialize(node))
    }
  }
  collect(body)
  const used = definitions.filter(node => referenced.has(node.getAttribute('id')))
  const defs = used.length ? '<defs>\n' + used.map(serialize).join('\n') + '\n</defs>\n' : ''
  const svg = `<svg xmlns="${svgNS}" width="${w}" height="${h}" viewBox="${spec.viewBox.join(' ')}" role="img" aria-labelledby="title desc" fill="#000000">
<title id="title">${xml(spec.title)}</title>
<desc id="desc">Source paths from ${spec.badge}. ${xml(spec.detail)}</desc>
${defs}<g id="arms" data-source="${spec.badge}">
${body}
</g>
</svg>\n`
  if (/<(?:image|text|use|script|foreignObject)\b|\bhref=|\bon\w+=/i.test(svg)) throw Error('Check source elements ' + spec.id)
  const rect = [+(left - x).toFixed(4), +(upper - y).toFixed(4), w, h]
  return { svg, crop: { width, height, rect } }
}

export function badgeArms(spec) {
  const { fire, logo } = departments.find(({ logo }) => logo.id === spec.badge)
  const source = readFileSync(file('public/' + logo.file), 'utf8')
  if (!logo.isVector || logo.containsRaster || logo.sha256 !== spec.sha256 || digest(source) !== spec.sha256) {
    throw Error('Recheck the source and selection for ' + spec.badge)
  }
  const { svg, crop } = extract(source, spec)
  const [, , w, h] = spec.viewBox
  const method = 'Selected ' + spec.paths.toLocaleString('en-CA') + ' painted paths from the archived PDF extraction, keeping the original coordinates, inks and clipping.'
  const asset = {
    id: spec.id, markRole: 'agency', label: spec.title, designLabel: spec.title, versionLabel: 'Arms from the badge',
    file: 'identity-collected/badge-arms/' + spec.id + '.svg', format: 'svg',
    isVector: true, containsRaster: false, supplied: false, reconstruction: false,
    publisher: logo.publisher, sourcePage: logo.sourcePage, sourceUrl: logo.sourceUrl,
    sourceLocator: logo.sourceLocator + '. Selected the arms on PDF page ' + logo.sourceDocument.page + '.',
    sourceDocument: logo.sourceDocument, evidenceType: 'native-pdf-vector-extraction',
    observedDate: logo.observedDate, ...(spec.date ? { sourceDate: spec.date } : {}),
    sourceGround: spec.ground ? 'dark' : 'light', darkBackground: Boolean(spec.ground),
    bytes: Buffer.byteLength(svg), sha256: digest(svg), notes: spec.notes,
    fidelityNote: method + ' ' + spec.detail, extraction: { method, width: w, height: h },
    badgeDetail: {
      fire, specimen: logo.id, file: logo.file, crop, frame: [w, h, 0, 0, w, h],
      ...(spec.ground ? { paper: spec.ground } : {}), note: spec.detail,
    },
    downloads: [{ file: logo.file, label: 'Download full badge SVG' }],
  }
  return { body: spec.body, asset, svg }
}

export function updateBadgeArms(write = false) {
  const register = file('src/gallery/sharedArtworkSources.json')
  const input = readFileSync(register, 'utf8')
  const inventory = JSON.parse(input)
  if (write) mkdirSync(file('public/identity-collected/badge-arms/'), { recursive: true })
  for (const spec of selections) {
    const { body, asset, svg } = badgeArms(spec)
    const assets = inventory.additions[body] ??= []
    const index = assets.findIndex(record => record.id === asset.id)
    if (index < 0) assets.push(asset)
    else assets[index] = asset
    const output = file('public/' + asset.file)
    if (write) writeFileSync(output, svg)
    else if (readFileSync(output, 'utf8') !== svg) throw Error('Stale artwork ' + asset.id)
  }
  const result = JSON.stringify(inventory, null, 2) + '\n'
  if (write) writeFileSync(register, result)
  else if (result !== input) throw Error('Stale shared artwork metadata')
}

if (process.argv[1] === fileURLToPath(import.meta.url)) updateBadgeArms(process.argv.includes('--write'))
