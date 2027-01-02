import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Box3 } from 'three'
import { DOMParser } from '@xmldom/xmldom'
import { describe, plaques, plaqueSeries, plaqueCards } from './signs.js'
import { asSvg, draw } from './drawing.js'
import { buildPlaque } from './model.js'
import { families, idFor } from './design.js'

const anniversary = readFileSync(new URL('../../../public/identity-collected/bc-150-years/bc-150-years.svg', import.meta.url), 'utf8')
const records = Object.values(plaques)

test('retain both inventories, shared sites, evidence states and editions', () => {
  assert.equal(records.length, 183)
  assert.equal(new Set(plaqueSeries.signs).size, records.length)
  assert.equal(records.filter(r => r.point).length, 174)
  assert.equal(records.filter(r => r.old).length, 139)
  assert.deepEqual(records.filter(r => !r.text).map(r => r.key), ['137', '143', '147'])
  assert.deepEqual(records.filter(r => r.reading === 'partial').map(r => r.key), ['136'])
  assert.deepEqual(Object.keys(families).map(f => records.filter(r => r.family === f).length), [68, 36, 20, 19, 7, 2, 3, 1, 1, 26])
  const pass = plaques[idFor('37')]
  assert.equal(pass.face, '1969')
  assert.equal(pass.old, '41')
  assert.equal(pass.wordsPerLine.length, 11)
  assert.equal(plaques[idFor('57')].key, '57')
  assert.notEqual(plaques[idFor('38')].catalogueText, plaques[idFor('38')].text)
  assert.match(plaques[idFor('165')].text, /Hənʎəmdᶻi/)
})

test('every face is portable vector artwork with named geometry and readable evidence', () => {
  for (const r of records) {
    const id = idFor(r.key)
    const d = draw(r, anniversary)
    const svg = asSvg(r, d)
    const card = plaqueCards[id]
    const { parts, regions, spec } = describe(r, d)
    assert.ok(spec.evidence.length, id)
    assert.equal(r.text.length > 0, regions.includes('inscription'), id)
    assert.equal(card.view.h, d.h)
    assert.doesNotMatch(svg, /NaN|undefined|Infinity|<(text|image|foreignObject)\b/)
    assert.doesNotMatch(r.text, /\?\?|�/)
    if (r.family === 'unknown') assert.ok(!parts.footer && !parts.crest)
    if (r.family === 'bc150') assert.ok(svg.includes('M31.2411072,7.983197'))
    if (r.wordsPerLine) assert.equal(r.wordsPerLine.reduce((a, b) => a + b), r.text.split(' ').length)
    for (const { id: layer, pieces } of d.sections) {
      assert.ok(pieces.length, id + ' ' + layer)
      assert.ok(pieces.every(p => p.at.every(Number.isFinite) && p.z >= 0 && p.rise > 0 && p.fill))
      assert.ok(svg.includes('id="' + parts[layer].layer.slice(1) + '"'))
    }
  }
})

test('flat castings in metres retain counters, fit bounds and return from the exploded view', t => {
  // The input to SVGLoader contains only inline paths, never CSS or gradients.
  class PathParser extends DOMParser {
    parseFromString (...args) {
      const doc = super.parseFromString(...args)
      doc.querySelectorAll = q => {
        assert.ok(['style', 'linearGradient, radialGradient'].includes(q))
        return []
      }
      return doc
    }
  }
  const previous = globalThis.DOMParser
  globalThis.DOMParser = PathParser
  t.after(() => { if (previous) globalThis.DOMParser = previous; else delete globalThis.DOMParser })
  for (const key of ['37', '3', '47', '57', '106', '127', '132', '147', '137', '9', '174', 'H57']) {
    const r = plaques[idFor(key)]
    const d = draw(r, anniversary)
    const { spec } = describe(r, d)
    const model = buildPlaque(spec)
    const bounds = () => new Box3().setFromObject(model.root, true)
    const b = bounds()
    assert.ok(Math.abs(b.min.z) < 1e-6 && b.max.z > 0.015 && b.max.z < 0.06, key)
    assert.ok(Math.abs(b.min.x + d.w * d.scale / 2) < 0.001 && Math.abs(b.max.y - d.h * d.scale) < 0.001, key)
    const pt = model.toDrawing(model.world(50, 60))
    assert.ok(Math.abs(pt.x - 50) < 1e-6 && Math.abs(pt.y - 60) < 1e-6)
    assert.equal(model.root.getObjectByName('post'), undefined)
    model.applyPose({ explode: 1 })
    assert.ok(bounds().max.z > b.max.z + 0.08, key)
    model.applyPose({ explode: 0 })
    assert.deepEqual(bounds(), b)
    if (key === '37') {
      const letters = model.root.getObjectByName('name').children
      assert.strictEqual(letters[4].geometry, letters[7].geometry)
      assert.ok(letters[2].geometry.index.count > 60)
    }
  }
})
