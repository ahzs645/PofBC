// The patch library comes from the Patcher submodule (vendor/patcher/library). These check that it
// is there and hangs together as the Patches view expects: every patch filed under exactly one
// organization, every organization under a sector the view lists, and every patch joining back from
// its stored file and shared parts into the atlas's drawing (or the supplied one), byte for byte.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { RETIRED_PATCHES } from './retiredPatches.js'

const LIBRARY = new URL('../../vendor/patcher/library/', import.meta.url)
const MANIFEST = new URL('manifest.json', LIBRARY)
const JOIN = new URL('../src/library-join.js', LIBRARY)

test('the Patcher submodule is checked out', () => {
  assert.ok(existsSync(MANIFEST), 'vendor/patcher is empty: run `git submodule update --init --recursive`')
})

const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : null
const read = (path) => readFileSync(new URL(path, LIBRARY), 'utf8')

test('every organization belongs to a listed sector and counts its own designs by collection', { skip: !manifest }, () => {
  const sectors = new Set(manifest.sectors.map((sector) => sector.id))
  const collections = new Set(manifest.collections.map((collection) => collection.id))
  for (const org of manifest.orgs) {
    assert.ok(sectors.has(org.sector), `${org.id}: unknown sector ${org.sector}`)
    assert.ok(org.patches.length > 0, `${org.id}: empty`)
    for (const id of collections) assert.equal(org.counts[id], org.patches.filter((p) => p.collection === id).length, `${org.id}: ${id} count`)
  }
  assert.equal(manifest.summary.orgs, manifest.orgs.length)
})

test('badges are their own collection, and what orgs.json leaves out stays out', { skip: !manifest }, () => {
  const designs = manifest.orgs.flatMap((org) => org.patches)
  assert.ok(manifest.collections.some((c) => c.id === 'badges'), 'the library has no badges collection')
  for (const design of designs) {
    const badge = /badge/i.test(design.medium)
    assert.equal(design.collection, badge ? 'badges' : 'patches', `${design.id} (${design.medium})`)
  }
  const warden = designs.find((design) => design.id === 'S01-O01')
  assert.equal(warden.medium, 'Metal badge')
  assert.equal(warden.finish, 'Worn copper tone')
  const kept = new Set(designs.map((d) => d.id))
  for (const gone of manifest.excluded) assert.ok(!kept.has(gone.id), `${gone.id} is excluded but still in the library`)
  // Another photograph of a kept design is merged into it, not listed twice.
  for (const { id, into } of manifest.merged) {
    assert.ok(!kept.has(id), `${id} is merged into ${into} but still listed`)
    assert.ok(designs.find((d) => d.id === into)?.merged.includes(id), `${into} doesn't record ${id}`)
  }
  // The Province's identity, BC Timber Sales and the corporate logos are not patches.
  const orgs = new Set(manifest.orgs.map((org) => org.id))
  for (const id of ['province-of-bc', 'bc-timber-sales', 'bc-transit', 'icbc']) assert.ok(!orgs.has(id), `${id} should be left out`)
})

test('every patch is filed once, under its own folder, and nothing is left unsorted', { skip: !manifest }, () => {
  const ids = manifest.orgs.flatMap((org) => org.patches.map((patch) => patch.id))
  assert.equal(new Set(ids).size, ids.length, 'a patch is listed twice')
  assert.equal(ids.length, manifest.summary.designs)
  assert.equal(manifest.summary.unsorted, 0, 'some patches matched no organization in orgs.json')
  for (const org of manifest.orgs) {
    for (const patch of org.patches) {
      assert.ok(patch.svg.startsWith(`${org.id}/`), `${patch.id}: filed outside ${org.id}/`)
      assert.ok(existsSync(new URL(patch.svg, LIBRARY)), `${patch.id}: ${patch.svg} is missing`)
      assert.ok(patch.preview && existsSync(new URL(patch.preview, LIBRARY)), `${patch.id}: preview missing`)
    }
  }
})

test('every patch joins back into the atlas drawing, byte for byte', { skip: !manifest }, async () => {
  const { joinSvg, unwrapBlock } = await import(JOIN)
  const blockFile = new Map(manifest.shared.blocks.map((block) => [block.id, block.file]))
  const bundleFile = new Map(manifest.shared.bundles.map((bundle) => [bundle.name, bundle.file]))
  for (const org of manifest.orgs) {
    for (const patch of org.patches) {
      // Only the parts the manifest says this patch needs, as the view fetches them.
      const blocks = new Map(patch.blocks.map((id) => [id, unwrapBlock(id, read(blockFile.get(id)))]))
      const paths = Object.assign({}, ...patch.bundles.map((name) => JSON.parse(read(bundleFile.get(name)))))
      const joined = Buffer.from(joinSvg(read(patch.svg), { block: (id) => blocks.get(id), path: (id) => paths[id] }), 'utf8')
      assert.equal(joined.length, patch.bytes, `${patch.id}: size`)
      assert.equal(createHash('sha256').update(joined).digest('hex'), patch.sha256, `${patch.id}: SHA-256`)
    }
  }
})

test('variant groups name designs in the library, each in one group, in one collection', { skip: !manifest }, () => {
  const designs = new Map(manifest.orgs.flatMap((org) => org.patches.map((p) => [p.id, p])))
  for (const group of manifest.variants) {
    assert.ok(group.members.length > 1, `${group.id}: a group needs two variants`)
    for (const { id, name } of group.members) {
      assert.equal(designs.get(id)?.group, group.id, `${id} should be in ${group.id}`)
      assert.equal(designs.get(id).variant, name)
    }
    assert.equal(new Set(group.members.map(({ id }) => designs.get(id).collection)).size, 1, `${group.id} spans collections`)
  }
  // The scenic arch and its integrated Ranger edition are one card.
  assert.deepEqual(manifest.variants.find((g) => g.id === 'parks-scenic-arch')?.members.map((m) => m.id), ['S30-O04', 'S27-O04'])
})

test('atlas entries absorbed into a supplied design are gone, and the design says so', { skip: !manifest }, () => {
  const designs = new Map(manifest.orgs.flatMap((org) => org.patches.map((p) => [p.id, p])))
  for (const { id, into } of manifest.absorbed) {
    assert.ok(!designs.has(id), `${id} is absorbed into ${into} but still listed`)
    assert.ok(designs.get(into)?.supplied, `${into} isn't a supplied design`)
    assert.ok(designs.get(into).absorbs.includes(id), `${into} doesn't record ${id}`)
  }
  // The atlas's Forest Service and Wildfire Service ovals are PofBC's Forest Ovals, one card per design.
  const ovals = ['forest-service-oval', 'forests-oval', 'long-ministry-oval', 'forest-service-green-gold']
  for (const id of ovals) assert.ok(manifest.variants.some((g) => g.id === id), `${id} is missing`)
  for (const id of ['R22-O01', 'R13-O01', 'S43-O01', 'S58-O05', 'S47-O01']) assert.ok(manifest.absorbed.some((a) => a.id === id), `${id} should be absorbed`)
  assert.ok(!manifest.orgs.some((org) => org.id === 'bc-wildfire-service'), 'every Wildfire Service oval is a Forest Oval variant now')
})

test('Forest Service history identifies events and printed use without imposing object date bounds', async () => {
  const { historyOf } = await import('./patchHistory.js')
  const eras = (label, group) => historyOf({ label, group }).notes.map((n) => n.era)
  assert.deepEqual(eras('British Columbia / Lands Department / Forest Service'), ['Branch established 1912 · wording seen May 1922'])
  assert.deepEqual(eras('Forest Service / British Columbia / Parks — tree oval'), ['Parks administration · 1939, 1948 and 1957'])
  assert.deepEqual(eras('Forest Service / British Columbia — tree oval · Airtanker Operations'), ['Wording seen by May 1922', 'Airtanker conversions recorded in 1958'])
  assert.deepEqual(eras('BC / Forests, Lands and Natural Resource Operations — wildlife oval · Full colour'), [])
  assert.deepEqual(eras('British Columbia / Ministry of Forests — wildlife oval'), ['1976 reorganization · 1979 legislation'])
  assert.deepEqual(eras('British Columbia / Wildfire Service'), ['Wildfire Act introduced in 2003'])
  const notes = historyOf({ label: 'Forest Service / British Columbia — Airtanker Operations' }).notes
  assert.ok(notes.find((note) => note.id === 'forest-service').sources.some((source) => source.url.includes('subdocumentId=21445')))
  assert.ok(notes.find((note) => note.id === 'airtanker').sources.some((source) => source.url.endsWith('/timeline.asp')))
  const lands = historyOf({ label: 'British Columbia / Lands Department / Forest Service' }).notes[0]
  assert.equal(lands.sources.length, 2)
  for (const label of ['Forest Service', 'Lands Department', 'Forest Service / Parks', 'Ministry of Forests', 'Wildfire Service']) {
    for (const note of historyOf({ label }).notes) assert.ok(note.sources.length && note.sources.every((source) => source.title && source.url.startsWith('https://')))
  }
  assert.equal(historyOf({ label: 'x', group: 'forests-oval' }).logo?.id, 'forests')
  for (const id of ['S45-O01', 'S48-O01']) {
    const history = historyOf({ id, label: 'x' })
    assert.equal(history.logo?.id, 'forest-service-emblem')
    assert.deepEqual(history.notes, [], 'sharing the emblem must not add a specimen date')
  }
  assert.equal(historyOf({ id: 'unrelated-patch', label: 'map and tree' }).logo, null)
  assert.deepEqual(historyOf({ id: 'unrelated-patch', label: 'map and tree' }).specimens, [])
  assert.deepEqual(historyOf({ id: 'unrelated-patch', label: 'map and tree' }).relatedSpecimens, [])
})

test('Centenary badge photographs remain qualified family links, independently of wording notes', async () => {
  const { historyOf } = await import('./patchHistory.js')
  const patch = { id: 'S51-O01', label: 'x', sightings: [{ id: 'S51-O01', sourceUrl: 'https://example.test/original' }] }
  const before = structuredClone(patch)
  const history = historyOf(patch)
  assert.deepEqual(history.notes, [])
  assert.deepEqual(history.specimens, [], 'undated family photographs are not listing-year specimens')
  assert.deepEqual(history.relatedSpecimens.map((entry) => entry.galleryId), [265, 431])
  assert.ok(history.relatedSpecimens.every((entry) => entry.relation === 'related-family'))
  assert.match(history.relatedSpecimens[0].era, /Retrieved: March 2003/)
  assert.match(history.relatedSpecimens[1].era, /Manufacture date unknown/)
  assert.deepEqual(patch, before, 'related photographs must not alter sightings or merge identities')
})

test('the UBC Patrol shield is dated by its listing, as a specimen and not as an adoption', async () => {
  const { historyOf } = await import('./patchHistory.js')
  const { notes, specimens } = historyOf({ id: 'S56-O57', label: 'University / British Columbia / Patrol — upper shield' })
  assert.deepEqual(notes, [])
  assert.equal(specimens.length, 1)
  assert.match(specimens[0].text, /University of British Columbia patch - 1999/)
  assert.match(specimens[0].era, /^Listed as 1999$/)
  assert.match(specimens[0].source.url, /^https:\/\/github\.com\/ahzs645\/patcher\//)
})

test('each available source crop belongs to its design and retains its own medium', { skip: !manifest }, () => {
  const crops = JSON.parse(readFileSync(new URL('./sourceCrops.json', import.meta.url)))
  const publicRoot = new URL('../../public/', import.meta.url)
  for (const patch of manifest.orgs.flatMap((org) => org.patches)) {
    const record = crops[patch.id]
    const sources = record?.sources ?? []
    const ids = [...sources.map((s) => s.id), ...(record?.unavailable ?? [])]
    // A sighting PofBC files elsewhere (retiredPatches.js: the Airtanker decal is a sticker) needs no crop here.
    for (const sighting of patch.sightings) assert.ok(ids.includes(sighting.id) || RETIRED_PATCHES[sighting.id], sighting.id)
    if (record) assert.ok(sources.length, patch.id)
    for (const source of sources) {
      assert.ok(existsSync(new URL(source.crop, publicRoot)), source.crop)
      assert.ok(source.size.every((n) => n > 0), source.id)
    }
  }
  const cap = crops['S15-O01'].sources
  assert.equal(cap.find((s) => s.id === 'S15-O01').medium, 'Metal badge')
  assert.equal(cap.find((s) => s.id === 'S28-O07').medium, 'Printed depiction')
  const predator = manifest.orgs.flatMap((org) => org.patches).find((patch) => patch.id === 'MC03-O01')
  assert.equal(predator.medium, 'Printed depiction')
})

test('corrected uniform identities are filed with their source organizations', { skip: !manifest }, () => {
  const expected = [
    ['S56-O48', 'sfu', 'Simon Fraser University'],
    ['S56-O59', 'uvic', 'University of Victoria'],
    ['S56-O47', 'justice-institute', 'Police College'],
    ['S56-O23', 'expo-86', 'Emergency'],
    ['S56-O24', 'expo-86', 'Security']
  ]
  for (const [id, organization, wording] of expected) {
    const patch = manifest.orgs.find((org) => org.id === organization)?.patches.find((p) => p.id === id)
    assert.ok(patch?.label.includes(wording), id)
    assert.equal(patch.medium, 'Cloth patch')
  }
})


test('Police College preserves the four intentional artwork colours through its embroidery profile', { skip: !manifest }, () => {
  const profile = JSON.parse(read('profiles.json'))['S56-O47'];
  const palette = ['#28316f', '#bac0b8', '#dbd9c0', '#8bb9c9'];
  assert.deepEqual(profile.params.fixedPalette.map(hex => hex.toLowerCase()), palette);
  assert.equal(profile.params.groundColor.toLowerCase(), palette[0]);
  assert.equal(profile.params.borderColor.toLowerCase(), palette[2]);
  const drawing = read('justice-institute/S56-O47.svg').toLowerCase();
  for (const colour of palette) assert.ok(drawing.includes(colour), `Missing artwork colour ${colour}`);
});

test('PofBC’s redrawn and added designs match their recorded hashes, and every added sighting has its crop', { skip: !manifest }, () => {
  const here = (path) => new URL(path, import.meta.url)
  const hash = (text) => createHash('sha256').update(text).digest('hex')
  const overrides = JSON.parse(readFileSync(here('./overrides/overrides.json'), 'utf8'))
  const inLibrary = new Map(manifest.orgs.flatMap((org) => org.patches.map((p) => [p.id, org.id])))
  for (const [id, record] of Object.entries(overrides)) {
    assert.ok(inLibrary.has(id), `${id}: an override needs a library design`)
    const svg = readFileSync(here(`./overrides/${id}.svg`), 'utf8')
    assert.equal(hash(svg), record.sha256, `${id}: sha256`)
    assert.equal(Buffer.byteLength(svg), record.bytes, `${id}: bytes`)
    assert.ok(existsSync(here(`./overrides/${id}.webp`)), `${id}: preview`)
  }
  const additions = JSON.parse(readFileSync(here('./additions/additions.json'), 'utf8'))
  const crops = JSON.parse(readFileSync(here('./sourceCrops.json'), 'utf8'))
  const publicRoot = new URL('../../public/', import.meta.url)
  const added = new Map()
  for (const [orgId, patches] of Object.entries(additions.orgs)) {
    assert.ok([...manifest.orgs, ...additions.newOrgs].some((org) => org.id === orgId), `${orgId}: unknown organization`)
    for (const patch of patches) {
      assert.ok(!inLibrary.has(patch.id) && !added.has(patch.id), `${patch.id}: id already used`)
      added.set(patch.id, patch)
      const svg = readFileSync(here(`./additions/${patch.id}.svg`), 'utf8')
      assert.equal(hash(svg), patch.sha256, `${patch.id}: sha256`)
      assert.equal(Buffer.byteLength(svg), patch.bytes, `${patch.id}: bytes`)
      assert.ok(existsSync(here(`./additions/${patch.id}.webp`)), `${patch.id}: preview`)
      assert.ok(manifest.collections.some((c) => c.id === patch.collection), `${patch.id}: collection`)
      assert.ok(patch.label && patch.medium && patch.limitations, `${patch.id}: label, medium and limitations`)
      const sources = crops[patch.id]?.sources ?? []
      for (const sighting of patch.sightings) assert.ok(sources.some((s) => s.id === sighting.id), `${patch.id}: no crop for ${sighting.id}`)
      for (const source of sources) assert.ok(existsSync(new URL(source.crop, publicRoot)), source.crop)
    }
  }
  for (const org of additions.newOrgs) {
    assert.ok(!manifest.orgs.some((known) => known.id === org.id), `${org.id}: the library has it now`)
    assert.ok(org.name && org.description && manifest.sectors.some((sector) => sector.id === org.sector), org.id)
    assert.ok(additions.orgs[org.id]?.length, `${org.id}: empty`)
  }
  for (const [groupId, members] of Object.entries(additions.joins)) {
    const group = manifest.variants.find((entry) => entry.id === groupId)
    assert.ok(group, `${groupId}: not a library card`)
    for (const { id, name } of members) {
      assert.equal(added.get(id)?.group, groupId, id)
      assert.equal(added.get(id).variant, name)
      assert.ok(!group.members.some((member) => member.name === name), `${name}: already an edition of ${groupId}`)
    }
  }
  for (const group of additions.variants) {
    assert.ok(!manifest.variants.some((g) => g.id === group.id), `${group.id}: group id already used`)
    for (const member of group.members) assert.equal(added.get(member.id)?.group, group.id, `${member.id}: not in ${group.id}`)
  }
  const families = JSON.parse(read('template-families.json')).families
  for (const [familyId, members] of Object.entries(additions.families ?? {})) {
    const family = families.find((f) => f.id === familyId)
    assert.ok(family, `${familyId}: unknown template family`)
    for (const id of members) assert.equal(added.get(id)?.collection, manifest.orgs.flatMap((org) => org.patches).find((p) => p.id === family.members[0])?.collection, id)
  }
})

test('an added patch without a source image tells its own story and leads somewhere on the site', async () => {
  const { isPlace } = await import('../../scripts/pins/archive/links.mjs')
  const additions = JSON.parse(readFileSync(new URL('./additions/additions.json', import.meta.url), 'utf8'))
  const pins = new Set(JSON.parse(readFileSync(new URL('../../public/pins/archive.json', import.meta.url), 'utf8')).map(({ id }) => id))
  const plain = Object.values(additions.orgs).flat().filter((patch) => !patch.sightings.length)
  assert.equal(plain.length, 9)
  for (const { id, about, links } of plain) {
    assert.ok(about.length > 60, id)
    assert.doesNotMatch(about, /—| - |photograph|seller|listing/i, id)
    for (const { label, to } of links) assert.ok(to.view === 'pins' ? pins.has(to.pin) : to.view === 'government' || isPlace({ ...to, mark: undefined }), `${id}: ${label}`)
    assert.ok(links.length, id)
  }
})
