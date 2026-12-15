import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { decode } from 'fast-png'
import { Resvg } from '@resvg/resvg-js'
import { heightAt, sizeOptions, sizedSvg, scaleModel } from '../../src/pins/size.js'
import { measure } from './outline.mjs'
const root = new URL('../../public/pins/', import.meta.url)
const load = (f) => readFileSync(new URL(f, root))
const { items, series } = JSON.parse(load('catalogue.json'))
const lookup = (id) => items.find((d) => d.id === id)
test('Every edition can be compared with every other member of its set', () => {
  const ids = new Set()
  for (const s of series) {
    const members = Object.keys(s.members)
    assert.ok(members.length > 1)
    for (const id of members) {
      const d = lookup(id)
      assert.ok(!ids.has(id))
      ids.add(id)
      assert.equal(d.series, s.name)
      assert.equal(d.edition, s.members[id])
      for (const k of members)
        if (k !== id) {
          assert.ok(d.related.includes(k))
          for (const v of d.views)
            assert.ok(
              v.tests.some((t) => t.name === lookup(k).title),
              id + ' vs ' + k
            )
        }
    }
  }
  assert.equal(ids.size, 22)
  assert.deepEqual(
    items.filter((d) => d.board).map((d) => d.board),
    Array.from({ length: 14 }, (_, i) => i + 1)
  )
  assert.equal(lookup('matsqui-enamel').board, undefined)
  assert.equal(items.length, 60)
  for (const id of ['safety', 'fossil', 'together', 'vessel']) assert.equal(lookup(id), undefined)
  assert.ok(items.every((d) => !d.fragment))
})
test('A synthetic contour distinguishes true, displaced, faint and cropped edges', () => {
  const points = Array.from({ length: 256 }, (_, i) => [
    80 + 50 * Math.cos((i * Math.PI) / 128),
    80 + 50 * Math.sin((i * Math.PI) / 128)
  ])
  const sample = (radius, fill = 'black', bg = 'white') => {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="' +
      bg +
      '"/><circle cx="80" cy="80" r="' +
      radius +
      '" fill="' +
      fill +
      '"/></svg>'
    const { width, height, pixels } = new Resvg(svg).render()
    return measure({ width, height, data: pixels }, points, 100)
  }
  assert.ok(sample(50).support > 98)
  assert.ok(sample(53).support < 5)
  assert.equal(sample(50, '#fbfbfb').support, null)
  assert.equal(sample(50, 'black', 'none').support, null)
})
test('Each view has its own padded and registered perimeter proof', () => {
  let n = 0
  for (const d of items) {
    assert.ok(d.review.shape && d.review.finding && d.review.dimension, d.id)
    for (const v of d.views) {
      const o = v.outline
      const img = decode(load(o.photo))
      assert.equal(img.width, v.width + 2 * o.pad)
      assert.equal(img.height, v.height + 2 * o.pad)
      const svg = load(o.overlay).toString()
      assert.ok(svg.includes('viewBox="0 0 ' + img.width + ' ' + img.height + '"'))
      assert.equal((svg.match(/M/g) || []).length, 257)
      if (d.board) assert.equal(o.support, null)
      if (o.support != null) assert.ok(o.support <= o.detected && o.median <= o.p90 && o.p90 <= o.range)
      n++
    }
  }
  assert.equal(n, 65)
})
test('All profiles export to scale, including the larger sizes, without modifying catalogue models', () => {
  const parse = (buf) => {
    assert.equal(buf.readUInt32LE(8), buf.length)
    const end = 20 + buf.readUInt32LE(12)
    return { root: JSON.parse(buf.subarray(20, end)).nodes[0], bin: buf.subarray(end) }
  }
  for (const d of items) {
    const bytes = load('models/' + d.id + '.glb')
    const original = parse(bytes)
    const art = load('svg/' + d.id + '.svg').toString()
    for (const { mm } of [...sizeOptions(d), { mm: 300 }, { mm: 10 }, { mm: 58.37 }]) {
      const svg = sizedSvg(d, mm, art)
      assert.ok(svg.includes('width="' + mm + 'mm"'))
      assert.ok(svg.includes('height="' + heightAt(d, mm).toFixed(3) + 'mm"'))
      assert.ok(sizedSvg(d, mm).includes('d="' + d.profile.cut + '"'))
      const glb = parse(
        Buffer.from(scaleModel(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length), mm / d.size))
      )
      assert.ok(Math.abs(glb.root.scale[0] * d.size * 1000 - mm) < 1e-6)
      assert.equal(glb.root.scale[0], glb.root.scale[1])
      assert.equal(glb.root.scale[2], original.root.scale[2])
      assert.ok(glb.bin.equals(original.bin))
    }
  }
  assert.equal(sizeOptions(lookup('special-red')).at(-1).mm, 152.4)
  assert.throws(() => sizedSvg(lookup('parks'), -1))
})

test('Every miniature and the selected larger listing photos have separate evidence', () => {
  const { sources } = JSON.parse(load('catalogue.json'))
  const urls = new Set(Object.values(sources).map((s) => s.url))
  const extra = items.flatMap((d) => [d.listing, d.otherCopy].filter(Boolean))
  assert.equal(extra.length, 28)
  assert.equal(new Set(extra.map((d) => d.diagram)).size, 28)
  for (const o of extra) {
    assert.ok(urls.has(o.url), o.url)
    assert.match(o.signature, /^[0-9a-f]{64}$/)
    assert.ok(o.support !== null && o.support <= o.detected && o.detected <= 100)
    assert.equal(
      (
        load(o.diagram)
          .toString()
          .match(/M[-.0-9]/g) || []
      ).length,
      256
    )
  }
  const board = items.filter((d) => d.board)
  assert.equal(new Set(board.map((d) => d.listing.image)).size, 1)
  assert.ok(board.every((d) => d.listing.shortSide > 40 && d.scale === 'Illustrative width'))
  assert.equal(items.filter((d) => d.scale !== 'Illustrative width').length, 34)
  assert.equal(lookup('gap').size, 76.2)
})
test('Online comparisons have separate, self-contained artwork and traceable parent records', () => {
  const studies = items.flatMap((d) => d.comparisons)
  assert.equal(studies.length, 8)
  assert.equal(new Set(studies.map((d) => d.id)).size, 8)
  for (const c of studies) {
    const d = lookup(c.parent)
    assert.ok(!lookup(c.id) && d.comparisons.includes(c))
    assert.ok(c.note && c.url.startsWith('https://'))
    const svg = load(c.file).toString()
    assert.doesNotMatch(svg, /<(?:image|text|script)\b/)
    assert.ok(new Resvg(svg).render().pixels.some((x, i) => i % 4 === 3 && x > 0))
    assert.notEqual(svg, load('svg/' + c.parent + '.svg').toString())
  }
})
