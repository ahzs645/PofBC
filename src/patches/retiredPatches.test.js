import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { FOREST_LOGOS } from '../internal/forestLogos.js'
import { STICKERS } from '../stickers/catalogue.js'
import { GENERATED_COLOURWAYS, RETIRED_PATCHES, retiredPatchUrl } from './retiredPatches.js'

const MANIFEST = new URL('../../vendor/patcher/library/manifest.json', import.meta.url)
const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : null

test('an old link to the yellow-sky patch opens the internal Forests logo', () => {
  for (const id of ['FO-yellow-sky', 'FO-yellow-sky-cream', 'FO-yellow-sky-dark', 'S05-O01']) {
    const url = retiredPatchUrl(`https://example.test/PofBC/?view=patches&patch=${id}&org=bc-forest-service&q=oval`)
    assert.equal(url?.search, '?view=internal&internal=forests&internal-logo=forest-service-yellow-sky', id)
  }
  assert.equal(retiredPatchUrl('https://example.test/?view=badges&patch=FO-yellow-sky')?.searchParams.get('view'), 'internal')
  assert.equal(retiredPatchUrl('https://example.test/?view=gallery&patch=FO-yellow-sky'), null)
  assert.equal(retiredPatchUrl('https://example.test/?view=patches'), null)
})

test('a dropped green-and-gold recolour opens the full-colour patch', () => {
  for (const id of ['FO-green-gold-black', 'FO-green-gold-black-gold']) {
    assert.equal(retiredPatchUrl(`https://example.test/?view=patches&patch=${id}&family=x`)?.search, '?view=patches&patch=FO-green-gold')
  }
  assert.equal(retiredPatchUrl('https://example.test/?view=patches&patch=FO-green-gold-light-band'), null)
})

test('a generated Forest Oval recolour opens its full-colour patch', () => {
  for (const [base, names] of Object.entries(GENERATED_COLOURWAYS)) {
    for (const name of names) assert.equal(retiredPatchUrl(`https://example.test/?view=patches&patch=${base}-${name}`)?.search, `?view=patches&patch=${base}`)
  }
  // The black-and-white tree oval has a source image (R12-O01), and stays.
  assert.equal(retiredPatchUrl('https://example.test/?view=patches&patch=FO-forest-service-black'), null)
})

test('the airtanker decal and the one-colour Wildfire Management emblem open as stickers', () => {
  for (const [id, sticker] of [['R01-O01', 'forest-service-airtanker-operations'], ['FO-wildfire-management-black', 'forest-service-wildfire-management']]) {
    assert.equal(retiredPatchUrl(`https://example.test/?view=patches&patch=${id}&org=bc-forest-service`)?.search, `?view=stickers&sticker=${sticker}`)
  }
  // The sewn patches stay.
  for (const id of ['FO-airtanker', 'FO-wildfire-management']) assert.equal(retiredPatchUrl(`https://example.test/?view=patches&patch=${id}`), null)
})

test('each redirect leads somewhere that exists, and no redirect leads to a retired id', { skip: !manifest }, () => {
  // Patcher's library may still carry a retired id; src/patches/library.js hides every one.
  const patches = new Set(manifest.orgs.flatMap((org) => org.patches.map(({ id }) => id)))
  for (const to of Object.values(RETIRED_PATCHES)) {
    if (to.view === 'internal') assert.ok(FOREST_LOGOS.some((logo) => logo.id === to['internal-logo']), to['internal-logo'])
    else if (to.view === 'stickers') assert.ok(STICKERS[to.sticker], to.sticker)
    else assert.ok(patches.has(to.patch) && !RETIRED_PATCHES[to.patch], to.patch)
  }
})
