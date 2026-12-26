import { diagnostic } from './listing-check.mjs'
import listingResults from './listing-results.json' with { type: 'json' }
import leads from './leads.json' with { type: 'json' }
import { leadArt } from './leads.mjs'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import jpeg from 'jpeg-js'
import files from './frames.json' with { type: 'json' }
import { root, inputFile, render, sample, evidence, check } from './check.mjs'
import { designs, svg, patcher, flag, lottery, move, ferries, p } from './drawing.mjs'
import { face } from './sheet.mjs'
import { model, reverseArt } from './model.mjs'
import { pinModel } from './pinModel.mjs'
import { profile, series, variantFor } from './profiles.mjs'
import { inspectOutline } from './outline.mjs'
import { FLAG } from '../../src/assets/flagMark.js'
import reviews from './reviews.json' with { type: 'json' }
import sources from './research.json' with { type: 'json' }
import imprints from './imprints.json' with { type: 'json' }

const write = (name, data) => writeFileSync(root + name, data)
for (const dir of ['photos', 'checks', 'models', 'svg', 'back', 'tests', 'outlines', 'comparisons'])
  mkdirSync(root + dir, { recursive: true })
const ids = {
  matsqui: ['p0', 'p1'],
  abbotsford: ['p2'],
  sheriff: ['p4', 'p5'],
  delta: ['p7', 'p6'],
  vpd: ['p9', 'p10', 'p11', 'p25'],
  surrey: ['p3'],
  westvan: ['p8'],
  rupert: ['p12']
}
const assets = [],
  frames = {},
  usedSources = {}
const cite = (ref, id, role) => {
  const key = ref[0]
  ;(frames[key] ??= []).push({ id, role, ref })
}
function photo(ref, id, role) {
  if (!ref) return
  cite(ref, id, role)
  const file = 'photos/' + id + '-' + role + '.jpg'
  if (existsSync(inputFile(ref[0]))) {
    const width = ref[3],
      height = ref[4]
    write(file, jpeg.encode({ width, height, data: sample(ref, width, height) }, 96).data)
  }
  if (!existsSync(root + file)) throw Error('Missing ' + file)
  return file
}
const boardPhoto = photo([13, 0, 208, 281, 197], 'board', 'display')
const pairings = {
  'fall-love': 'fall-friends',
  'fall-friends': 'fall-love',
  'board-2': 'matsqui-enamel',
  'matsqui-enamel': 'board-2',
  'board-5': 'west-van',
  'board-6': 'delta',
  'board-7': 'vpd-arms'
}
function tests(d) {
  const out = []
  if (d.alternative) out.push([d.alternative.title, d.alternative.content])
  const variant = variantFor(d.id)
  const targets = Object.keys(variant?.members || {}).filter((x) => x !== d.id)
  if (pairings[d.id] && !targets.includes(pairings[d.id])) targets.push(pairings[d.id])
  for (const id of targets) {
    const other = designs.find((x) => x.id === id)
    if (!other) throw Error('Missing comparison ' + id)
    out.push([
      other.title,
      move(0, 0, face(other).split('</desc>')[1].replace('</svg>', ''), d.w / other.w, d.h / other.h)
    ])
  }
  if (d.test === 'S56-O05')
    for (const [id, w, h] of [
      ['S56-O04', 73, 79],
      ['S56-O05', 77, 70]
    ]) {
      out.push([
        'Patcher • ' + id,
        move(0, 0, patcher(id).split('</metadata>')[1].replace('</svg>', ''), d.w / w, d.h / h)
      ])
    }
  // Preserve every translation, shear and scale of the original symbol.
  // Only the geometry inside the marked group changes in this comparison.
  for (const [label, pattern, replacement] of [
    [
      'Province flag substituted for BCLC',
      /<g data-part="BCLC [^"]+">(<g transform="[^"]+"[^>]*>).*?<\/g><\/g><\/g>/s,
      flag(0, 0, 23.812, 17.874)
    ],
    [
      'BCLC substituted for Province flag',
      /<g data-part="Province • flagMark.js">(<g transform="[^"]+"[^>]*>).*?<\/g><\/g>/s,
      lottery(0, 0, FLAG.width, FLAG.height)
    ]
  ])
    if (pattern.test(d.content)) {
      const content = d.content.replace(pattern, (_, transform) => transform + replacement + '</g>')
      out.push([label, p(d.edge, d.base) + content])
    }
  if (d.id === 'ferries') out.push(['Ferries • original proportions', move(5, 99, ferries, 0.194)])
  return out
}
function evaluate(d, comp, name, reg) {
  const extra = svg(d.w, d.h, name, comp)
  if (extra.includes('data-shared=')) throw Error(name)
  const file = 'tests/' + reg.name + '-' + createHash('sha256').update(name).digest('hex').slice(0, 6) + '.svg'
  write(file, extra)
  const photo = jpeg.decode(readFileSync(root + 'photos/' + reg.name + '.jpg'))
  const { map, ...stats } = check(render(extra, reg.width).pixels, photo.data, reg.width, reg.height)
  return { name, file, ...stats }
}
const stamps = {}
for (const [frame, points] of [
  [62, imprints.referencePoints],
  ...imprints.matches.map((x) => [x.frame, x.fitted])
]) {
  const [x, y, a, b, c, f] = points
  const reg = [frame, x, y, a, b, a + c - x, b + f - y, c, f]
  const file = 'photos/stamp-' + frame + '.jpg'
  if (existsSync(inputFile(frame)))
    write(file, jpeg.encode({ width: 425, height: 93, data: sample(reg, 425, 93) }, 97).data)
  stamps[frame] = file
}
function addSource(s) {
  const existing = Object.keys(sources).find((k) => sources[k].url === s.url)
  if (existing) return existing
  const key = 's' + createHash('sha256').update(s.url).digest('hex').slice(0, 10)
  sources[key] = s
  return key
}
if (Object.keys(reviews).length !== designs.length) throw Error('Review inventory needs an update')
for (const d of designs) {
  const { sources: more, ...review } = reviews[d.id]
  if (!review.shape || !review.finding || !review.dimension) throw Error('Missing review ' + d.id)
  const variant = variantFor(d.id)
  const physical = profile(d)
  const supplement = diagnostic(d, listingResults[d.id])
  if (supplement) write(supplement.stats.diagram, supplement.diagram)
  const copy = d.id === 'quesnel' ? diagnostic(d, listingResults['quesnel-grid'], 'quesnel-grid') : null
  if (copy) write(copy.stats.diagram, copy.diagram)
  const comparisons = []
  for (const lead of leads.filter((l) => l.parent === d.id)) {
    const study = leadArt(lead, d)
    if (!study) continue
    const file = 'comparisons/' + lead.id + '.svg'
    if (/NaN|undefined|<image|<text/.test(study)) throw Error(lead.id + ' bad comparison')
    write(file, study)
    comparisons.push({ ...lead, file })
  }
  const { content, edge, base, front, also = [], back, detail, alternative, sources: refs = [], test, ...meta } = d
  const art = face(d)
  if (!art || /NaN|undefined|<image|<text/.test(art)) throw Error(d.id + ' bad SVG')
  write('svg/' + d.id + '.svg', art)
  const reverse = reverseArt(d)
  if (reverse) write('back/' + d.id + '.svg', reverse)
  const views = [front, ...also].map((ref, i) => {
    cite(ref, d.id, i ? 'additional view' : 'front')
    const reg = evidence(d, art, ref, i)
    return {
      ...reg,
      outline: inspectOutline(d, reg),
      tests: tests(d).map(([name, s]) => evaluate(d, s, name, reg))
    }
  })
  const records = refs.flatMap((k) => ids[k] || [k])
  if (d.board && d.id !== 'matsqui-enamel') meta.displayPosition = d.board
  if (d.id.startsWith('special-')) records.push('t15')
  if (d.kind === 'Button')
    records.push(
      ...(physical.circular ? ['construction-round', 'construction-large'] : ['construction-square']),
      'construction-size'
    )
  if (d.kind === 'Patch') records.push('construction-textile')
  for (const s of more || []) records.push(addSource(s))
  for (const { parent, id, ...src } of leads.filter((l) => l.parent === d.id)) records.push(addSource(src))
  if (supplement)
    records.push(
      addSource({
        url: supplement.stats.url,
        title: d.title + ' • listing photograph',
        note: 'Larger listing image used to inspect the perimeter.'
      })
    )
  if (d.id === 'matsqui-enamel') records.push(addSource(reviews['board-2'].sources[0]))
  for (const key of records) {
    if (!sources[key]) throw Error(key)
    usedSources[key] = sources[key]
  }
  const quality = d.id.startsWith('board-') ? 'Miniature' : d.study ? 'Thumbnail' : 'Reconstruction'
  const group = d.id.startsWith('board-')
    ? '1989 display'
    : d.kind === 'Patch' || d.id.startsWith('matsqui')
      ? 'Public services'
      : d.org === 'Tourism British Columbia'
        ? 'Campaigns'
        : d.kind === 'Button' || d.kind === 'Brooch'
          ? 'Places & travel'
          : 'Provincial marks & events'
  assets.push({
    ...meta,
    listing: supplement?.stats,
    otherCopy: copy?.stats,
    comparisons,
    review,
    profile: physical,
    series: variant?.name,
    edition: variant?.members[d.id],
    alternative: alternative ? views[0].tests[0].file : null,
    quality,
    group,
    views,
    parts: [
      ...new Set(Array.from(content.matchAll(/data-part="([^"]+)"/g), (m) => m[1].replaceAll('&amp;', '&')))
    ],
    sources: [...new Set(records)],
    maker: d.maker || 'Maker unknown',
    scale: d.scale || 'Illustrative width',
    reverse: reverse ? 'back/' + d.id + '.svg' : null,
    back: photo(back, d.id, 'back'),
    detail: photo(detail, d.id, 'detail'),
    backRef: back,
    detailRef: detail,
    hash: createHash('sha256').update(art).digest('hex')
  })
  // A pin's model follows its finished record: its size, its outline and what its back shows.
  const file = root + 'models/' + d.id + '.glb'
  if (!process.env.SKIP_MODELS || !existsSync(file))
    writeFileSync(file, d.kind === 'Patch' ? model(d, art) : pinModel(assets.at(-1), art, reverse))
  console.log(d.id, views[0].supported, views[0].covered)
}
for (const d of assets) {
  d.related = assets
    .filter(
      (a) =>
        a.id !== d.id &&
        ((d.series && a.series === d.series) ||
          a.id === pairings[d.id] ||
          (a.family && a.family === d.family) ||
          (a.imprint && d.imprint) ||
          (a.org === d.org && a.org !== 'Tourism British Columbia'))
    )
    .map((a) => a.id)
}
const record = { items: assets, series, files, frames, boardPhoto, stamps, imprints, sources: usedSources }
if (Object.keys(frames).length !== 62)
  throw Error('Missing photos ' + Array.from({ length: 62 }, (_, i) => i + 1).filter((x) => !frames[x]))
write('catalogue.json', JSON.stringify(record, null, 2) + '\n')
const csv = (name, rows) =>
  write(
    name,
    rows.map((row) => row.map((v) => '"' + String(v ?? '').replaceAll('"', '""') + '"').join(',')).join('\r\n') +
      '\r\n'
  )
csv('inventory.csv', [
  [
    'ID',
    'Title',
    'Subject',
    'Kind',
    'Level',
    'Design family',
    'Campaign / context',
    'Maker evidence',
    'Width mm',
    'Basis',
    'Front frames',
    'Back',
    'Detail',
    'Notes',
    'Sources',
    'Vector',
    '3D',
    'Height mm',
    'Outline',
    'Construction',
    'Mount',
    'Hardware evidence',
    'Width evidence',
    'Finding',
    'Series',
    'Variant',
    'Additional comparisons',
    'Listing near edge %',
    'Listing reference'
  ],
  ...assets.map((d) => [
    d.id,
    d.title,
    d.org,
    d.kind,
    d.quality,
    d.family,
    d.era,
    d.maker,
    d.size,
    d.scale,
    d.views.map((v) => v.ref[0]).join(' '),
    d.backRef?.[0],
    d.detailRef?.[0],
    d.notes,
    d.sources.map((k) => sources[k].url).join(' '),
    'svg/' + d.id + '.svg',
    'models/' + d.id + '.glb',
    d.profile.height,
    d.review.shape,
    d.profile.construction,
    d.profile.fastening,
    d.profile.basis,
    d.review.dimension,
    d.review.finding,
    d.series,
    d.edition,
    d.comparisons.map((c) => c.file).join(' '),
    d.listing?.support,
    d.listing?.url
  ])
])
csv('shape-checks.csv', [
  [
    'ID',
    'Frame',
    'Status',
    'Near edge % of perimeter',
    'Detectable % of perimeter',
    'Median offset px',
    '90th percentile px',
    'Tolerance px',
    'Search radius px',
    'Padded photo',
    'Outline',
    'Photograph source'
  ],
  ...assets.flatMap((d) =>
    d.views.map((v) => {
      const o = v.outline
      return [
        d.id,
        v.ref[0],
        o.status,
        o.support,
        o.detected,
        o.median,
        o.p90,
        o.tolerance,
        o.range,
        o.photo,
        o.overlay,
        'Uploaded frame'
      ]
    })
  ),
  ...assets.flatMap((d) =>
    [d.listing, d.otherCopy].filter(Boolean).map((o) => {
      return [
        d.id,
        o === d.otherCopy ? 'Second copy' : 'Listing',
        o.status,
        o.support,
        o.detected,
        o.median,
        o.p90,
        o.tolerance,
        o.range,
        '',
        o.diagram,
        o.url
      ]
    })
  )
])
csv('comparisons.csv', [
  ['ID', 'Related catalogue ID', 'Title', 'Role', 'Source', 'Notes', 'Study SVG'],
  ...leads.map((l) => [
    l.id,
    l.parent,
    l.title,
    l.role,
    l.url,
    l.note,
    assets.find((a) => a.id === l.parent).comparisons.find((c) => c.id === l.id)?.file
  ])
])
csv('sources.csv', [
  ['Reference', 'Source type', 'Object IDs', 'Title', 'URL', 'Evidence and limitations'],
  ...Object.entries(usedSources).map(([k, s]) => [
    k,
    s.role || (s.url.includes('ebay.') ? 'Listing or comparison' : 'Context or record'),
    assets
      .filter((d) => d.sources.includes(k))
      .map((d) => d.id)
      .join(' '),
    s.title,
    s.url,
    s.note
  ])
])
csv('overlays.csv', [
  [
    'ID',
    'Frame',
    'Width px',
    'Height px',
    'Tolerance px',
    'Drawing',
    'Art edges near photo %',
    'Photo edges near art %'
  ],
  ...assets.flatMap((d) =>
    d.views.flatMap((v) =>
      [v, ...v.tests].map((test, i) => [
        d.id,
        v.ref[0],
        v.width,
        v.height,
        v.tolerance,
        i ? test.name : 'Reconstruction',
        v.width < 40 ? '' : test.supported,
        v.width < 40 ? '' : test.covered
      ])
    )
  )
])
console.log(
  'Total',
  assets.length,
  'Sources',
  Object.keys(usedSources).length,
  'Photos',
  Object.keys(frames).length
)
