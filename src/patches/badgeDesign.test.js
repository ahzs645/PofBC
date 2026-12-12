import { studyCatalogue } from './studyCatalogue.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import { unzipSync } from 'fflate'
import { badgeBundle } from './badgeBundle.js'
import { joinSvg, unwrapBlock } from '../../vendor/patcher/src/library-join.js'
import { badgeFamilies, badgeRecipe, buildBadge, emptyDesign, readBadge, restoreDesign, templateNames } from './badgeDesign.js'

Object.assign(globalThis, { DOMParser, XMLSerializer })
const root = new URL('../../vendor/patcher/library/', import.meta.url)
const read = (path) => readFileSync(new URL(path, root), 'utf8')
const manifest = JSON.parse(read('manifest.json'))
const badges = studyCatalogue(manifest).orgs.flatMap((o) => o.patches).filter((p) => p.collection === 'badges')
function load(patch) {
  if (patch.archived) {
    const svg = readFileSync(new URL('./study-bases/' + patch.id + '.svg', import.meta.url), 'utf8')
    assert.equal(createHash('sha256').update(svg).digest('hex'), patch.sha256)
    return readBadge(svg, patch)
  }
  const paths = Object.assign({}, ...patch.bundles.map((name) => JSON.parse(read(manifest.shared.bundles.find((b) => b.name === name).file))))
  return readBadge(joinSvg(read(patch.svg), {
    block: (id) => unwrapBlock(id, read(manifest.shared.blocks.find((b) => b.id === id).file)),
    path: (id) => paths[id]
  }), patch)
}

// Geometry tests can also run on a clean checkout before generating font assets.
const outlines = new URL('../fonts/generated/outlines.js', import.meta.url)
const font = existsSync(outlines) ? await import(outlines) : null
const glyphs = Object.fromEntries(Array.from({ length: 94 }, (_, i) => [i + 33, 'M0 -700H600V0H0Z']))
const faces = font ? { ...font.default, standIn: font.standIn } : { bold: { glyphs, unitsPerEm: 1000 } }
const models = badges.map(load)

test('every badge has its original photo, family, overlay crop and unaltered base drawing', () => {
  assert.equal(models.length, 14)
  assert.equal(new Set(models.map((m) => m.meta.templateId)).size, 7)
  for (const model of models) {
    const { meta, patch } = model
    const photo = readFileSync(new URL('../../public/badge-references/' + patch.id + '.jpg', import.meta.url))
    assert.equal(createHash('sha256').update(photo).digest('hex'), meta.sourceSha256, patch.id)
    assert.equal(badgeFamilies[patch.family], meta.templateId, patch.id)
    assert.equal(templateNames[meta.templateId], model.family)
    assert.ok(model.observation && model.inks.length && model.layers.length >= 3, patch.id)
    assert.match(patch.sourceUrl, /^https:\/\/drive.google.com\//)
    const [left, top, right, bottom] = meta.bbox
    assert.ok(left >= 0 && right > left && top >= 0 && bottom > top)
    assert.equal(buildBadge(model, emptyDesign(), faces), model.svg)
  }
})

for (const model of models) test(model.patch.id + ' exports outlined captions and replays the same study', () => {
  const edits = emptyDesign()
  edits.evidence = 'Reference & notes <sample>'
  edits.layout.motif = { x: -7, y: 4, scale: 85 }
  edits.colours[model.inks[0]] = '#ff0066'
  const captions = model.runs.map((run, i) => run.serial ? '0098' : 'FIELD & TEAM ' + i)
  captions.forEach((value, i) => { edits.captions[i] = value })
  const svg = buildBadge(model, edits, faces)
  assert.doesNotMatch(svg, /<(?:image|text)\b|NaN|Infinity|undefined|data:image/i)
  assert.match(svg, /scale\(0\.85\)/)
  assert.match(svg, /(?:fill|stroke|stop-color|color)="#ff0066"/)
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
  const groups = Array.from(doc.getElementsByTagName('g')).filter((g) => g.hasAttribute('data-caption'))
  assert.deepEqual(new Set(groups.map((g) => g.getAttribute('data-caption'))), new Set(captions))
  for (const group of groups) assert.equal(group.getElementsByTagName('path').length, group.getAttribute('data-caption').replaceAll(' ', '').length)
  const recipe = JSON.parse(doc.getElementsByTagName('metadata')[0].textContent)
  assert.deepEqual(recipe, badgeRecipe(model, edits, faces))
  assert.equal(buildBadge(model, restoreDesign(model, recipe, faces), faces), svg)
  assert.throws(() => restoreDesign(model, recipe, { ...faces, standIn: !faces.standIn }), /typeface/)
  assert.equal(buildBadge(model, emptyDesign(), faces), model.svg)
  const hidden = buildBadge(model, { ...emptyDesign(), hidden: ['lettering', 'number'] }, faces)
  assert.doesNotMatch(hidden, /data-caption=/)
  assert.match(hidden, /data-layer="frame"/)
})

test('recipes reject a different specimen, stale drawing, invalid edits and an empty layer stack', () => {
  const model = models[0]
  const recipe = badgeRecipe(model, emptyDesign(), faces)
  assert.throws(() => restoreDesign(model, { ...recipe, edits: { hidden: [], layout: { motif: { scale: -1 } } } }), /position/)
  assert.throws(() => restoreDesign(models[1], recipe), /matching badge/)
  assert.throws(() => restoreDesign(model, { ...recipe, basisSha256: 'old' }), /matching badge/)
  assert.throws(() => restoreDesign(model, { ...recipe, edits: { hidden: model.layers.map(([key]) => key) } }), /visible/)
  assert.throws(() => restoreDesign(model, { ...recipe, edits: { hidden: [], captions: { 0: '<bad>' } } }), /lettering/)
  assert.throws(() => restoreDesign(model, { ...recipe, edits: { hidden: [], colours: { [model.inks[0]]: ['#eeeeee'] } } }), /colour/)
})

test('every sighting has a reference and each embedded photo matches its recorded hash', () => {
  const files = new Set()
  for (const { patch, references } of models) {
    assert.deepEqual(references.map((r) => r.id), patch.sightings.map((s) => s.id))
    for (const ref of references) {
      assert.equal(ref.sourceUrl, patch.sightings.find((s) => s.id === ref.id).sourceUrl)
      if (ref.id === 'S32-O01') { assert.equal(ref.file, undefined); continue }
      const photo = readFileSync(new URL('../../public/badge-references/' + ref.file, import.meta.url))
      assert.equal(createHash('sha256').update(photo).digest('hex'), ref.sha256)
      assert.ok(ref.crop[0] < ref.crop[2] && ref.crop[1] < ref.crop[3])
      files.add(ref.file)
    }
  }
  assert.equal(files.size, 18)
})

test('the badge ZIP keeps original SVGs and studies separate and omits review notes and images', async () => {
  const { patch } = models[0]
  const edits = { ...emptyDesign(), captions: { 0: 'STUDY' } }
  const records = { [patch.id]: { basis: patch.sha256, edits, notes: 'private notes' } }
  const bundle = await badgeBundle(models, records, faces)
  const files = unzipSync(new Uint8Array(await bundle.arrayBuffer()))
  const text = (path) => new TextDecoder().decode(files[path])
  const index = JSON.parse(text('badges.json'))
  assert.equal(index.length, models.length)
  assert.equal(Object.keys(files).length, models.length * 2 + 2)
  for (const [i, row] of index.entries()) {
    assert.equal(text(row.original), models[i].svg)
    const recipe = JSON.parse(text(row.recipe))
    const settings = restoreDesign(models[i], recipe, faces)
    assert.equal(buildBadge(models[i], settings, faces), text(row.study || row.original))
    assert.equal(Boolean(row.study), i === 0)
    assert.doesNotMatch(text(row.recipe), /private notes/)
  }
})
