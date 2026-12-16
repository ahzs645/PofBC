import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PARTIES, browseParties, PARTY_COUNTS, PARTY_GROUPS, partyAsset, partyById, partyHistory, partyIdFor, partySources, searchParties } from './parties.js'
import { PARTY_DISPLAY } from './partyDisplay.js'
import { PREMIERS } from '../government/timelineData.js'
import { ELECTION_RESULTS_2026 } from '../government/atlasData.js'

const publicDir = resolve(fileURLToPath(new URL('.', import.meta.url)), '../../public')

test('the roster keeps every party, including those without artwork', () => {
  assert.equal(PARTY_COUNTS.parties, 27)
  assert.equal(PARTY_COUNTS.withArtwork, 12)
  assert.equal(PARTY_COUNTS.files, 66)
  assert.equal(searchParties({ scope: 'all' }).length, 27)
  assert.equal(searchParties({ scope: 'artwork' }).length + searchParties({ scope: 'gaps' }).length, 27)
  for (const party of PARTIES.filter((entry) => !entry.files)) assert.ok(party.gaps.length || party.summary, `${party.id} explains its gap`)
})

test('every logo file and preview is served', () => {
  for (const party of PARTIES) {
    for (const design of party.designs) {
      for (const asset of design.assets) {
        assert.ok(existsSync(resolve(publicDir, asset.file)), asset.file)
        assert.ok(existsSync(resolve(publicDir, asset.preview)), asset.preview)
        for (const file of asset.companions) assert.ok(existsSync(resolve(publicDir, file)), file)
      }
    }
  }
})

test('pure vectors and mixed SVG sources remain distinguishable', () => {
  const vectors = new Map()
  for (const party of PARTIES) for (const design of party.designs) for (const asset of design.assets) {
    if (asset.vectorContent === 'mixed') {
      assert.match(readFileSync(resolve(publicDir, asset.file), 'utf8'), /<image\b/i)
      assert.equal(asset.vector.provenance, 'reconstruction')
      assert.notEqual(asset.vector.file, asset.file)
    }
    assert.ok(asset.vector, asset.id)
    vectors.set(asset.vector.file, asset.vector)
  }
  for (const vector of vectors.values()) {
    const svg = readFileSync(resolve(publicDir, vector.file), 'utf8')
    assert.match(svg, /<(?:path|polygon)\b/i, vector.file)
    assert.doesNotMatch(svg, /<(?:image|foreignObject)\b/i, vector.file)
    assert.ok(['published', 'third-party', 'reconstruction'].includes(vector.provenance))
    assert.ok(vector.sourceUrl.startsWith('https://') && vector.locator && vector.method)
  }
  assert.equal(partyAsset('bcl-2013-todays-horizontal').vectorContent, 'mixed')
  assert.equal(partyAsset('bcl-2009-sun-hybrid').vectorContent, 'mixed')
  assert.equal(partyAsset('bcl-2020-stacked-platform').vector.ground, 'dark')
  assert.notEqual(partyAsset('bcl-2020-stacked-platform').design, partyAsset('bcl-2018-opportunity').design)
  assert.equal(partyAsset('bcu-2023-bridge').vector.provenance, 'reconstruction')
})

test('designs run oldest first and group their colourways', () => {
  for (const party of PARTIES) {
    const dates = party.designs.map((design) => design.sortDate ?? '9999')
    assert.deepEqual(dates, [...dates].sort(), party.id)
    for (const design of party.designs) assert.ok(design.assets.every((asset) => asset.design === design.id), design.id)
  }
  assert.equal(partyById('bc-green').logo.design, 'bc-green-bc-greens')
  assert.ok(partyById('bc-ccf').logo, 'a party with only campaign specimens still has a cover')
  const ndp = partyById('bc-ndp')
  assert.equal(ndp.designs.at(-1).id, 'bc-ndp-sun-box-italic')
  assert.ok(ndp.designs.at(-1).assets.length >= 5, 'the italic sun-box keeps its specimen and four official files together')
})

test('lineages link parties that the sources connect', () => {
  const ccf = PARTY_GROUPS.find((group) => group.id === 'ccf-ndp')
  assert.deepEqual(ccf.parties, ['bc-ccf', 'bc-ndp'])
  for (const group of PARTY_GROUPS) for (const design of group.designs) assert.ok(partyAsset(design.representative), design.id)
})

test('a party’s history and sources are its own', () => {
  const united = partyById('bc-united')
  const history = partyHistory(united)
  assert.ok(history.some((event) => event.type === 'registered-name-change'))
  assert.ok(history.every((event) => event.parties.includes('bc-united')))
  for (const party of PARTIES) assert.ok(partySources(party).every((source) => /^https?:/.test(source.url)), party.id)
})

test('the government’s party names open a party page', () => {
  for (const premier of PREMIERS) assert.ok(partyById(partyIdFor(premier.party)), `premier party ${premier.party}`)
  for (const party of Object.keys(ELECTION_RESULTS_2026.parties)) assert.ok(partyById(partyIdFor(party)), `election party ${party}`)
})

test('search finds a party by an earlier name', () => {
  assert.ok(searchParties({ query: 'greens of british columbia' }).some((party) => party.id === 'bc-green'))
  assert.ok(searchParties({ query: 'democratic alliance', scope: 'all' }).length > 0)
})

test('vector browsing returns designs and their matching colourway', () => {
  const every = browseParties({ scope: 'designs' }).designs
  assert.equal(every.length, PARTY_COUNTS.designs)
  const vectors = browseParties({ scope: 'vectors' }).designs
  assert.equal(vectors.length, every.length)
  assert.ok(vectors.every(({ asset }) => asset.vector))
  const drawings = browseParties({ scope: 'reconstructions' }).designs
  assert.ok(drawings.length > 0 && drawings.length < every.length)
  assert.ok(drawings.every(({ asset }) => asset.vector.provenance === 'reconstruction'))
  const [result] = browseParties({ scope: 'vectors', query: 'OneBC reversed' }).designs
  assert.equal(result.asset.variant, 'reversed')
})

test('transparent print variants omit only the paper and keep the source available', () => {
  for (const id of ['bc-ndp-official-orange-eps', 'bc-ndp-official-white-eps', '2001-bcl-monogram-source']) {
    const { file } = PARTIES.flatMap(party => party.designs.flatMap(design => design.assets))
      .find(asset => asset.id === id).vector
    const { clear, light, dark } = PARTY_DISPLAY[file]
    const read = path => readFileSync(resolve(publicDir, path), 'utf8')
    assert.notEqual(clear, file)
    const original = read(file)
    const removed = original.match(/<path\b[^>]*\/>/g).filter(tag => !read(clear).includes(tag))
    assert.equal(removed.length, 1)
    assert.equal(read(clear), original.replace(removed[0], ''))
    for (const path of [light, dark]) assert.ok(!read(path).includes(removed[0]))
  }
})
