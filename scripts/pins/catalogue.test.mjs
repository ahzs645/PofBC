import { backingOf } from '../../src/backs/backOptions.js'
import { photoConstruction } from '../../src/pins/photoPin.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { DOMParser } from '@xmldom/xmldom'
import { Resvg } from '@resvg/resvg-js'
import { fileURLToPath } from 'node:url'
import { pinIds } from '../../src/pins/catalogue.js'
const root = fileURLToPath(new URL('../../public/pins/', import.meta.url))
const load = (f) => readFileSync(root + f)
const { items, sources, files, frames } = JSON.parse(load('catalogue.json'))
test('Collector links stay distinct from the main Pins gallery', () => {
  const ids = [...pinIds(), 'collection', ...items.map(({ id }) => id)]
  assert.equal(new Set(ids).size, ids.length)
})
test('Every supplied frame is accounted for and design links resolve', () => {
  assert.equal(Object.keys(files).length, 62)
  assert.deepEqual(Object.keys(files), Object.keys(frames))
  const ids = new Set(items.map((d) => d.id))
  assert.equal(ids.size, items.length)
  assert.equal(items.filter((d) => !d.study).length, 42)
  assert.deepEqual(
    items
      .map((o) => o.board)
      .filter(Boolean)
      .sort((a, b) => a - b),
    Array.from({ length: 14 }, (_, i) => i + 1)
  )
  for (const item of items) {
    for (const ref of item.sources) assert.match(sources[ref].url, /^https?:\/\//)
    for (const id of item.related) assert.ok(ids.has(id))
    assert.ok(item.sources.length)
    for (const f of [item.back, item.detail, item.reverse]) if (f) assert.ok(load(f).length)
    for (const view of item.views) {
      assert.ok(load('photos/' + view.name + '.jpg').length)
      assert.ok(load('checks/' + view.name + '.png').length)
      assert.ok(frames[view.ref[0]].some((x) => x.id === item.id))
      for (const alt of view.tests) assert.ok(load(alt.file).length)
    }
  }
})
test('All faces and comparison masters render as self-contained outlined vectors', () => {
  for (const dir of ['svg', 'tests', 'back', 'comparisons'])
    for (const name of readdirSync(root + dir)) {
      const text = load(dir + '/' + name).toString()
      assert.doesNotMatch(text, /<image|<text|<script|NaN|undefined|data-shared=|d="@|data:image/)
      const doc = new DOMParser({ onError: (_, msg) => assert.fail(name + msg) }).parseFromString(
        text,
        'image/svg+xml'
      )
      assert.equal(doc.documentElement.tagName, 'svg')
      const render = new Resvg(text, {
        fitTo: { mode: 'width', value: 120 },
        font: { loadSystemFonts: false }
      }).render()
      assert.ok(
        render.pixels.some((v, i) => i % 4 === 3 && v > 128),
        name
      )
    }
})
// A struck pin has a post unless its recipe, from a photograph of the back, gives it a bar pin.
const barOf = (item) =>
  item.kind === 'Enamel' &&
  backingOf(photoConstruction(item, load('svg/' + item.id + '.svg').toString())).fitting === 'bar-pin'

test('Each face has a textured GLB with independently named parts and internal binary data', () => {
  for (const item of items) {
    assert.equal(
      createHash('sha256')
        .update(load('svg/' + item.id + '.svg'))
        .digest('hex'),
      item.hash
    )
    const buf = load('models/' + item.id + '.glb')
    assert.equal(buf.toString('utf8', 0, 4), 'glTF')
    assert.equal(buf.readUInt32LE(4), 2)
    assert.equal(buf.readUInt32LE(8), buf.length)
    const end = 20 + buf.readUInt32LE(12)
    const gltf = JSON.parse(buf.toString('utf8', 20, end))
    assert.equal(gltf.buffers[0].byteLength, end < buf.length ? buf.length - end - 8 : 0)
    assert.ok(gltf.images.length > 0 && gltf.images.every((img) => img.bufferView != null && !img.uri))
    for (const k of [
      'Obverse',
      'Reverse',
      item.kind === 'Patch' ? 'Bound edge' : ['Button', 'Brooch'].includes(item.kind) || barOf(item) ? 'Wire' : 'Post'
    ])
      assert.ok(
        gltf.nodes.some((n) => n.name === k),
        item.id + ': ' + k
      )
  }
})

test('Quesnel preserves the individual letters in all three inscriptions', () => {
  for (const f of ['svg/quesnel.svg', 'comparisons/quesnel-metal.svg']) {
    const doc = new DOMParser().parseFromString(load(f).toString(), 'image/svg+xml')
    const groups = Array.from(doc.getElementsByTagName('g'))
    for (const name of ['GOLDPAN CITY', 'QUESNEL', 'BRITISH COLUMBIA • CANADA']) {
      const group = groups.find((k) => k.getAttribute('data-part') === name)
      assert.ok(group, name)
      const letters = Array.from(group.getElementsByTagName('g'))
        .map((k) => k.getAttribute('data-letter'))
        .join('')
      assert.equal(letters, name.replace(/[ •]/g, ''))
      if (name.includes('•')) assert.equal(group.getElementsByTagName('ellipse').length, 1)
    }
  }
})
test('The pan keeps the printed joins within GOLDPAN and the open space before CITY', () => {
  for (const f of ['svg/quesnel.svg', 'comparisons/quesnel-metal.svg']) {
    const doc = new DOMParser().parseFromString(load(f).toString(), 'image/svg+xml')
    const pan = Array.from(doc.getElementsByTagName('g')).find((g) => g.getAttribute('data-part') === 'GOLDPAN CITY')
    const groups = Array.from(pan.getElementsByTagName('g'))
    const words = groups.filter((g) => g.hasAttribute('data-word'))
    assert.deepEqual(words.map((g) => g.getAttribute('data-word')), ['GOLDPAN', 'CITY'])
    // Read the actual ink in the upright photo coordinates before the
    // outer placement transform. The P and A meet only over a small area.
    const glyphs = groups.filter((g) => g.hasAttribute('data-letter'))
    let previous
    const contacts = []
    for (const [i, glyph] of glyphs.entries()) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="400 240 240 360" fill-rule="evenodd">${glyph}</svg>`
      const { pixels } = new Resvg(svg, { fitTo: { mode: 'width', value: 960 } }).render()
      let count = 0
      let overlap = 0
      for (let k = 3; k < pixels.length; k += 4) {
        if (pixels[k] < 128) continue
        count++
        if (previous && previous[k] >= 128) overlap++
      }
      assert.ok(count > 1000, f + ' missing ' + glyph.getAttribute('data-letter'))
      if (overlap) contacts.push('GOLDPANCITY'.slice(i - 1, i + 1))
      previous = pixels
    }
    assert.deepEqual(contacts, ['OL', 'PA', 'AN'])
  }
})
test('The A and N in GOLDPAN have the photographed clearance to the gold border', () => {
  const doc = new DOMParser().parseFromString(load('svg/quesnel.svg').toString(), 'image/svg+xml')
  const pan = Array.from(doc.getElementsByTagName('g')).find((g) => g.getAttribute('data-part') === 'Gold pan')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="58 43 24 24">${pan}</svg>`
  const { pixels, width } = new Resvg(svg, { fitTo: { mode: 'width', value: 960 } }).render()
  // Start at the A apex and the left serif of N. Each step follows
  // the letter's outward normal by one pixel of the enlarged frame 43.
  for (const [letter, x, y, dx, dy, target] of [
    ['A', 68.278, 59.915, -0.2078, -0.11554, 16],
    ['N', 71.395, 56.477, -0.18723, -0.14673, 19]
  ]) {
    const at = (step) => {
      const col = Math.floor(((x + step * dx - 58) * width) / 24)
      const row = Math.floor(((y + step * dy - 43) * width) / 24)
      return 4 * (row * width + col)
    }
    assert.ok(pixels[at(-1)] < 100, letter + ' cap')
    for (let step = 1; step <= target - 2; step += 0.25)
      assert.ok(pixels[at(step) + 2] > 195, letter + ' white margin')
    const border = at(target + 2)
    assert.ok(pixels[border] > 200 && pixels[border + 2] < 140, letter + ' gold rim')
  }
})
test('Both rules and all printer lettering lie inside the mirrored brooch outline', () => {
  for (const item of items.filter((d) => d.kind === 'Brooch')) {
    const svg = load(item.reverse).toString()
    const render = (s) =>
      new Resvg(s, { fitTo: { mode: 'width', value: 1000 }, font: { loadSystemFonts: false } }).render().pixels
    const mask = render(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${item.w}" height="${item.h}"><path transform="translate(${item.w} 0) scale(-1 1)" d="${item.profile.cut}"/></svg>`
    )
    const ink = render(svg)
    let marks = 0,
      clipped = 0
    for (let i = 0; i < ink.length; i += 4) {
      // Resvg premultiplies colour by alpha at the edge of the stock.
      if (ink[i + 3] < 128 || ink[i + 1] * 255 > 170 * ink[i + 3]) continue
      marks++
      if (mask[i + 3] < 255) clipped++
    }
    assert.ok(marks > 4000, item.id)
    assert.equal(clipped, 0, item.id + ' cropped ink')
  }
})
