import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { GALLERY_COLLECTIONS, entriesOf } from '../src/gallery/collections.js'
import { RECREATED_LOGOS } from '../src/gallery/recreatedLogos.js'
import { MANIFEST, composeAll } from './build-recreated-logos.mjs'

const at = (file) => new URL(`../${file}`, import.meta.url)

test('the recreated versions are what the script composes from the held vectors', async () => {
  const composed = await composeAll()
  assert.deepEqual(Object.fromEntries(Object.entries(composed).map(([id, { record }]) => [id, record])), RECREATED_LOGOS, `${MANIFEST} is current`)
  for (const [id, { file, text }] of Object.entries(composed)) {
    assert.equal(readFileSync(at(`public/${file}`), 'utf8'), text, id)
    assert.equal(createHash('sha256').update(text).digest('hex'), RECREATED_LOGOS[id].sha256, id)
    assert.doesNotMatch(text, /<image\b|<text\b/, `${id} is drawn from the held vector's own paths`)
  }
})

test('each was laid over the published version it stands beside, and says so', () => {
  const entries = GALLERY_COLLECTIONS.flatMap(entriesOf)
  for (const [id, { comparison, vector }] of Object.entries(RECREATED_LOGOS)) {
    assert.equal(comparison.source, id)
    assert.ok(comparison.overlap >= 0.84, `${id}: ${comparison.overlap}`)
    assert.ok(comparison.strayed <= 0.001, `${id}: ${comparison.strayed}`)
    const entry = entries.find(({ versions }) => versions?.some((version) => version.id === `recreated-${id}`))
    const version = entry.versions.find((each) => each.id === `recreated-${id}`)
    assert.deepEqual([version.recreated, version.reconstruction, version.provenance, version.derivedFrom], [true, true, 'recreated', vector])
    // The published image stays beside it, and a held source vector is never replaced as the default.
    assert.ok(entry.versions.some((each) => each.id === id), id)
    if (entry.preferredVector) assert.notEqual(entry.asset.id, version.id)
  }
})
