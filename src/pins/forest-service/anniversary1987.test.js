import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { DOMParser } from '@xmldom/xmldom'
import { PINS, PIN_SERIES } from '../catalogue.js'
import { constructionProblems } from '../construction.js'
import { ANNIVERSARY_1987_CONSTRUCTION, ANNIVERSARY_1987_PIN } from './anniversary1987.js'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const parse = (raw) => new DOMParser().parseFromString(raw, 'image/svg+xml')
const drawing = read('./forest-service-75-years-1987.svg')
const document = parse(drawing)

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
  assert.ok(regions.indexOf('trees') < regions.indexOf('slogan'), 'tree target stays behind the lettering')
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
