import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { DOMParser } from '@xmldom/xmldom'
import { PINS, PIN_SERIES } from '../catalogue.js'
import { constructionProblems } from '../construction.js'
import { ANNIVERSARY_1987_CONSTRUCTION, ANNIVERSARY_1987_PIN } from './anniversary1987.js'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const parse = (raw) => new DOMParser().parseFromString(raw, 'image/svg+xml')
const drawing = read('./forest-service-75-years-1987.svg')
const document = parse(drawing)
const treeParameters = JSON.parse(read('../../../artwork/pins/forest-service-75-years-1987/tree-pattern.json'))
const elements = (parent, tag) => [...parent.getElementsByTagName(tag)]
const close = (actual, expected, message) => assert.ok(Math.abs(actual - expected) < 0.000001, `${message}: ${actual} ≈ ${expected}`)

// Match the builder's json.dumps(sort_keys=True), including ASCII escapes and separators.
const canonicalParameters = (value) => {
  if (Array.isArray(value)) return `[${value.map(canonicalParameters).join(', ')}]`
  if (value && typeof value === 'object') return `{${Object.keys(value).sort().map((key) => `${canonicalParameters(key)}: ${canonicalParameters(value[key])}`).join(', ')}}`
  return JSON.stringify(value).replace(/[^\x00-\x7f]/g, (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`)
}

test('the anniversary button reuses every path of the shared Forest Service oval', () => {
  const source = parse(read('./three-billionth-tree-1993.svg')).getElementById('tbt-forest-service')
  const emblem = document.getElementById('fs75-emblem')
  const paths = (element) => [...element.getElementsByTagName('path')].map((path) => path.getAttribute('d'))
  assert.equal(paths(source).length, 22)
  assert.deepEqual(paths(emblem), paths(source))
  assert.doesNotMatch(drawing, /<(?:image|text|foreignObject)\b/i)
  for (const [, href] of drawing.matchAll(/(?:xlink:)?href="([^"]+)"/g)) assert.match(href, /^#fs75-/)
  const ids = [...drawing.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1])
  assert.equal(new Set(ids).size, ids.length)
  assert.ok(ids.every((id) => id.startsWith('fs75-')))
  assert.match(drawing, /viewBox="0 0 1000 1000"/)
})

test('the forest pattern keeps one master tree and ten reusable row patterns', () => {
  const defs = document.getElementById('fs75-definitions')
  const trees = document.getElementById('fs75-trees')
  const master = document.getElementById('fs75-tree-master')
  assert.equal(master.tagName, 'path')
  assert.equal(master.parentNode, defs, 'the master remains a definition, not a painted tree')
  assert.equal(elements(document, 'path').filter((path) => path.getAttribute('d') === master.getAttribute('d')).length, 1, 'tree geometry must not be copied')
  assert.equal(elements(trees, 'path').length, 0, 'visible rows must not contain individually drawn trees')
  assert.equal(trees.getAttribute('data-pattern-source'), 'tree-pattern.json')

  const patterns = elements(document, 'pattern')
  assert.equal(patterns.length, 10)
  assert.equal(patterns.length, treeParameters.rows.length)
  let sharedUses = 0
  for (const [index, pattern] of patterns.entries()) {
    const rowId = `fs75-tree-row-${String(index + 1).padStart(2, '0')}`
    assert.equal(pattern.parentNode, defs)
    assert.equal(pattern.getAttribute('patternUnits'), 'userSpaceOnUse')
    assert.equal(pattern.getAttribute('overflow'), 'hidden')
    assert.equal(elements(pattern, 'path').length, 0)
    const uses = elements(pattern, 'use')
    assert.equal(uses.length, treeParameters.repeat.tileRepeats)
    for (const use of uses) {
      assert.equal(use.getAttribute('href'), '#fs75-tree-master')
      assert.equal(use.getAttributeNS('http://www.w3.org/1999/xlink', 'href'), '#fs75-tree-master')
      assert.equal(use.getAttribute('fill'), treeParameters.fill)
    }
    sharedUses += uses.length
    const row = document.getElementById(rowId)
    assert.equal(row.tagName, 'rect')
    assert.equal(row.parentNode, trees)
    assert.equal(row.getAttribute('fill'), `url(#${pattern.getAttribute('id')})`)
  }
  assert.equal(elements(document, 'use').filter((use) => use.getAttribute('href') === '#fs75-tree-master').length, sharedUses)
  assert.equal(elements(trees, 'rect').length, treeParameters.rows.length + 1, 'finite rows plus the lower solid field')

  assert.equal(trees.getAttribute('clip-path'), 'url(#fs75-face-clip)')
  assert.equal(trees.hasAttribute('transform'), false, 'the forest uses the drawing frame directly')
  const clip = document.getElementById('fs75-face-clip')
  assert.equal(clip.parentNode, defs)
  const circles = elements(clip, 'circle')
  assert.equal(circles.length, 1)
  assert.deepEqual(['cx', 'cy', 'r'].map((name) => Number(circles[0].getAttribute(name))), [500, 500, 500])
})

test('tree parameters, normalized row geometry and build provenance stay coherent', () => {
  const { source, target, repeat, rows, solidFrom } = treeParameters
  const view = PINS['forest-service-75-years-1987'].view
  assert.equal(treeParameters.schemaVersion, 1)
  assert.deepEqual(target, { x: view.x, y: view.y, width: view.w, height: view.h })
  assert.deepEqual(document.documentElement.getAttribute('viewBox').split(/\s+/).map(Number), [view.x, view.y, view.w, view.h])
  assert.equal(document.getElementById('fs75-trees').getAttribute('fill'), treeParameters.fill)
  const digest = createHash('sha256').update(canonicalParameters(treeParameters)).digest('hex')
  assert.equal(document.getElementById('fs75-provenance').getAttribute('data-tree-pattern-sha256'), digest, 'rebuild the SVG after changing tree-pattern.json')

  const sx = target.width / source.width
  const sy = target.height / source.height
  for (const [index, row] of rows.entries()) {
    const suffix = String(index + 1).padStart(2, '0')
    const band = document.getElementById(`fs75-tree-row-${suffix}`)
    const pattern = document.getElementById(`fs75-tree-pattern-${suffix}`)
    close(Number(band.getAttribute('x')), target.x, `${suffix} band x`)
    close(Number(band.getAttribute('y')), target.y + row.top * sy, `${suffix} band top`)
    close(Number(band.getAttribute('width')), target.width, `${suffix} band width`)
    close(Number(band.getAttribute('height')), (row.crownHeight + row.trunkHeight) * sy, `${suffix} finite band height`)
    close(Number(pattern.getAttribute('y')), Number(band.getAttribute('y')), `${suffix} tile top`)
    close(Number(pattern.getAttribute('x')), target.x + (repeat.phase + repeat.pitch * (row.phase - 0.5)) * sx, `${suffix} stagger`)
    close(Number(pattern.getAttribute('width')), repeat.pitch * repeat.tileRepeats * sx, `${suffix} repeat period`)
    assert.ok(Number(pattern.getAttribute('height')) >= target.height, 'vertical copies stay outside the finite painted row')
    for (const use of elements(pattern, 'use')) {
      const scale = /scale\(([-\d.]+)\s+([-\d.]+)\)/.exec(use.getAttribute('transform'))
      assert.ok(scale, `${suffix} shares the master through a scale transform`)
      close(Number(scale[1]), row.width * sx, `${suffix} crown width`)
      close(Number(scale[2]), row.crownHeight * sy, `${suffix} crown height`)
    }
  }
  const ground = document.getElementById('fs75-tree-ground')
  close(Number(ground.getAttribute('y')), target.y + solidFrom * sy, 'lower solid field top')
  close(Number(ground.getAttribute('height')), target.height - solidFrom * sy, 'lower solid field height')
})

test('the new button is discoverable, has its photographed fastening and retains evidence figures', () => {
  const id = 'forest-service-75-years-1987'
  assert.equal(PINS[id].series, 'forest-service')
  assert.ok(PIN_SERIES.find((series) => series.id === 'forest-service').pins.includes(id))
  assert.deepEqual(constructionProblems(ANNIVERSARY_1987_CONSTRUCTION), [])
  assert.equal(ANNIVERSARY_1987_CONSTRUCTION.fittingStyle, 'brooch-pin')
  assert.equal(ANNIVERSARY_1987_CONSTRUCTION.diameterStatus, 'illustrative')
  const { parts, regions, order } = ANNIVERSARY_1987_PIN
  assert.deepEqual([...regions].sort(), order.slice(1).sort())
  assert.ok(regions.indexOf('body') < regions.indexOf('emblem'), 'background target stays behind the emblem')
  // Pattern fills make each finite row a broad hit area, including its transparent gaps.
  // useHotspots appends regions in this order, so the foreground ink gets pointer priority.
  for (const foreground of ['emblem', 'anniversary', 'slogan']) {
    assert.ok(regions.indexOf('trees') < regions.indexOf(foreground), `tree target stays behind ${foreground}`)
    assert.ok(['shape', 'letters'].includes(parts[foreground].hit))
  }
  assert.equal(parts.trees.hit, 'shape')
  for (const region of regions) assert.ok(document.getElementById(parts[region].layer.slice(1)))
  const figures = Object.values(parts).flatMap((part) => part.panel.blocks ?? []).map((block) => block.figure).filter(Boolean)
  assert.deepEqual(figures, ['front-photo', 'back-photo'])
  for (const name of ['front', 'back']) {
    const image = readFileSync(new URL(`../../../artwork/pins/forest-service-75-years-1987/reference-${name}.webp`, import.meta.url))
    assert.equal(image.toString('ascii', 0, 4), 'RIFF')
    assert.equal(image.toString('ascii', 8, 12), 'WEBP')
  }
  const links = parts.emblem.panel.blocks.flatMap((block) => block.links ?? [])
  assert.ok(links.some(({ to }) => to.view === 'internal' && to.internal === 'forests' && to['internal-logo'] === 'forest-service'))
})
