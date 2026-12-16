import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { FLAGS, COMPONENTS, FLAG_CATEGORIES, ARTWORK_LABELS, flagById, componentById, combineFlagRecords, filterFlags, collectionCounts, catalogueExport, isVector } from './catalogue.js'

const root = fileURLToPath(new URL('../../', import.meta.url))
const filePath = (file) => `${root}${/^(src|artwork)\//.test(file) ? file : `public/${file}`}`
const https = (value) => { try { return new URL(value).protocol === 'https:' } catch { return false } }

test('each catalogue entry has distinct identity, artwork provenance and a public source', () => {
  assert.ok(FLAGS.length > 0)
  assert.equal(new Set(FLAGS.map((flag) => flag.id)).size, FLAGS.length)
  for (const flag of FLAGS) {
    assert.match(flag.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, flag.id)
    assert.ok(flag.title && flag.organization && flag.summary, flag.id)
    assert.ok(FLAG_CATEGORIES.some(({ id }) => id === flag.category), `${flag.id}: category`)
    assert.ok(['official', 'documented', 'reported', 'proposed'].includes(flag.evidence), `${flag.id}: evidence`)
    assert.ok(ARTWORK_LABELS[flag.artwork.kind], `${flag.id}: artwork classification`)
    assert.ok(flag.artwork.credit && flag.artwork.license && flag.artwork.method, `${flag.id}: provenance`)
    assert.ok(https(flag.artwork.sourceUrl), `${flag.id}: artwork source`)
    assert.ok(flag.sources.length && flag.sources.every((source) => source.title && https(source.url)), `${flag.id}: public sources`)
    if (flag.evidence === 'official') assert.ok(flag.sources.some((source) => source.type === 'primary'), `${flag.id}: official claim needs primary evidence`)
  }
})

test('every preview, original and reusable piece resolves to a real local file with a matching hash', () => {
  const items = [...COMPONENTS]
  for (const flag of FLAGS) items.push(flag.artwork, ...(flag.artwork.elements ?? []), ...(flag.references ?? []), ...(flag.components ?? []))
  for (const item of items.filter((item) => item.file)) {
    assert.ok(!item.file.startsWith('/') && !item.file.includes('..') && !/^[a-z]+:/i.test(item.file), item.file)
    assert.ok(existsSync(filePath(item.file)), `Missing ${item.file}`)
    if (item.sha256) assert.equal(createHash('sha256').update(readFileSync(filePath(item.file))).digest('hex'), item.sha256, `Changed source ${item.file}`)
  }
})

test('all SVG flags contain vector geometry rather than raster wrappers or active/external content', () => {
  for (const flag of FLAGS.filter((flag) => isVector(flag.artwork))) {
    const svg = readFileSync(filePath(flag.artwork.file), 'utf8')
    assert.match(svg, /<svg[\s>]/i, flag.id)
    assert.match(svg, /<(?:path|rect|polygon|polyline|circle|ellipse|use)[\s>]/i, flag.id)
    assert.doesNotMatch(svg, /<(?:image|script|foreignObject)\b/i, `${flag.id}: raster or active content`)
    assert.doesNotMatch(svg, /(?:^|\s)(?:xlink:)?href\s*=\s*["'](?:https?:|\/\/|data:|javascript:)/i, `${flag.id}: external rendering dependency`)
    assert.doesNotMatch(svg, /\bon(?:load|error|click)\s*=/i, `${flag.id}: active event handler`)
  }
})

test('every named reconstruction piece exists, and component records stay separate from flag counts', () => {
  assert.equal(new Set(COMPONENTS.map((component) => component.id)).size, COMPONENTS.length)
  for (const flag of FLAGS) {
    for (const piece of flag.components ?? []) if (piece.id) assert.ok(componentById(piece.id), `${flag.id}: ${piece.id}`)
    if (flag.artwork.kind === 'reconstruction') assert.ok(flag.artwork.method && flag.references?.length, `${flag.id}: reconstruction needs reference and method`)
  }
  for (const component of COMPONENTS) assert.ok(!flagById(component.id), `${component.id}: component incorrectly counted as a flag`)
})

test('reviewed SVG matches retain the official record, source illustration and old link', () => {
  const official = { id: 'official', title: 'Example', artwork: { file: 'official.webp', format: 'webp', kind: 'raster' }, sources: [{ title: 'Register', url: 'https://example.org/register' }] }
  const vector = { id: 'community', title: 'Example SVG', artwork: { file: 'community.svg', format: 'svg', kind: 'published-vector' }, sources: [{ title: 'Drawing', url: 'https://example.org/svg' }] }
  const [joined] = combineFlagRecords([official, vector], [{ primaryId: 'official', alternateId: 'community', note: 'Reviewed same design.' }])
  assert.equal(joined.id, 'official')
  assert.equal(joined.artwork.file, 'community.svg')
  assert.equal(joined.references[0].file, 'official.webp')
  assert.equal(joined.sources.length, 2)
  assert.deepEqual(joined.aliases, ['community'])
  assert.throws(() => combineFlagRecords([official], [{ primaryId: 'official', alternateId: 'missing' }]), /Unknown reviewed flag match/)
})

test('flags with similar names are never automatically merged', () => {
  const records = [{ id: 'flag-current', title: 'Example' }, { id: 'flag-historical', title: 'Example' }]
  assert.equal(combineFlagRecords(records).length, 2)
})

test('filters combine names, type and actual artwork format and leave sources intact', () => {
  const examples = [
    { id: 'a', title: 'Société du Nord', organization: 'Example', category: 'institutional', artwork: { format: 'svg', kind: 'published-vector' }, components: [{ id: 'piece' }] },
    { id: 'b', title: 'Société du Nord historical', category: 'historical', artwork: { format: 'webp', kind: 'raster' } },
    { id: 'c', title: 'Embedded image', category: 'institutional', artwork: { format: 'svg', kind: 'raster', containsRaster: true } }
  ]
  assert.deepEqual(filterFlags(examples, { query: 'societe NORD', category: 'institutional', format: 'vector' }).map((flag) => flag.id), ['a'])
  assert.deepEqual(filterFlags(examples, { format: 'raster' }).map((flag) => flag.id), ['b', 'c'])
  assert.deepEqual(filterFlags(examples, { format: 'pieces' }).map((flag) => flag.id), ['a'])
  assert.equal(examples.length, 3)
})

test('counts reconcile and exported records keep provenance and needed components', () => {
  const counts = collectionCounts()
  assert.equal(counts.flags, counts.vectors + counts.rasters)
  const withPieces = FLAGS.find((flag) => flag.components?.some((piece) => piece.id))
  const exported = catalogueExport([withPieces])
  assert.equal(exported.counts.flags, 1)
  assert.deepEqual(exported.records[0].sources, withPieces.sources)
  for (const reference of withPieces.components.filter((piece) => piece.id)) assert.ok(exported.components.some((piece) => piece.id === reference.id))
})

test('the reviewed redraws retain their exact references and contain standalone, outlined geometry', () => {
  const drawings = JSON.parse(readFileSync(root + 'src/flags/data/rebuilt.json', 'utf8'))
  const byReference = new Set(filterFlags(FLAGS, { format: 'raster' }).map((flag) => flag.id))
  assert.equal(collectionCounts().rasters, 0)
  assert.ok(Object.keys(drawings).length > 0)
  for (const [id, drawing] of Object.entries(drawings)) {
    const flag = flagById(id)
    assert.equal(flag.artwork.kind, 'reconstruction', id)
    assert.equal(flag.references[0].sha256, drawing.referenceSha256, id)
    assert.equal(flag.references[0].kind, 'raster', id)
    assert.ok(byReference.has(id), id)
    const svg = readFileSync(filePath(flag.artwork.file), 'utf8')
    assert.ok(svg.includes(`viewBox="0 0 ${drawing.width} ${drawing.height}"`), id)
    assert.doesNotMatch(svg, /<(?:[\w-]+:)?(?:image|text|foreignObject|script)\b|data:image/i, id)
    const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])
    const uniqueIds = new Set(ids)
    assert.equal(uniqueIds.size, ids.length, id)
    for (const [, target] of svg.matchAll(/(?:href="|url\()#([^)"]+)/g)) {
      assert.ok(uniqueIds.has(target), `${id} has a broken reference to #${target}`)
    }
  }
})
