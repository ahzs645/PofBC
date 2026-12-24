// The licence plates come from the PlateForge submodule (vendor/plateforge), through its embed entry
// points (vendor/plateforge/docs/embed.md). Its TypeScript is compiled by Vite, not by Node's test
// runner, so these check the joins rather than render: that the submodule is checked out with the
// files the aliases point at, and that every font it imports is installed here at the version its
// font manifest recorded, since the export checks each face's bytes against that manifest.
// PlateForge's own tests (src/embed/embed.test.ts) cover the region data and the layout; the last
// test here checks this view's timeline arithmetic (timeline.js).

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const PLATEFORGE = new URL('../../vendor/plateforge/', import.meta.url)
const EMBED = new URL('src/embed/', PLATEFORGE)
const checkedOut = existsSync(new URL('bc.ts', EMBED))

test('the PlateForge submodule is checked out with its embed entry points', () => {
  assert.ok(checkedOut, 'vendor/plateforge is empty or too old: run `git submodule update --init --recursive`')
  assert.ok(existsSync(new URL('index.ts', EMBED)))
  assert.ok(existsSync(new URL('model.ts', EMBED)))
})

test('vite.config.js aliases plateforge, plateforge/bc and plateforge/model to those entry points', () => {
  const config = readFileSync(new URL('../../vite.config.js', import.meta.url), 'utf8')
  assert.match(config, /vendor\/plateforge\/src\/embed\//)
  assert.match(config, /find: \/\^plateforge\\\/bc\$\/, replacement: plateforge\('bc\.ts'\)/)
  assert.match(config, /find: \/\^plateforge\$\/, replacement: plateforge\('index\.ts'\)/)
  assert.match(config, /find: \/\^plateforge\\\/model\$\/, replacement: plateforge\('model\.ts'\)/)
})

test('three.js loads only when a plate is shown in 3D', () => {
  const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8')
  assert.match(read('PlateViewer.jsx'), /lazy\(\(\) => import\('\.\/PlateModel\.jsx'\)\)/)
  for (const name of ['PlatesView.jsx', 'PlateCard.jsx', 'DecalsView.jsx', 'PlateViewer.jsx', 'PlatesTimeline.jsx']) {
    assert.doesNotMatch(read(name), /from '(three|plateforge\/model|\.\.\/badges\/.*|\.\/PlateModel\.jsx)'/)
  }
})

test('the plate page, the cards and the photograph comparison show the drawing embossed by the 3D shape', { skip: !checkedOut }, () => {
  const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8')
  for (const name of ['PlateCard.jsx', 'PlateViewer.jsx', 'RelatedPlateCards.jsx']) assert.match(read(name), /<PlateDrawing /, name)
  assert.match(readFileSync(new URL('src/ui/SpecimenOverlay.tsx', PLATEFORGE), 'utf8'), /<PlateDrawing /)
  // The light's code comes with the first plate lit, and needs no three.js.
  assert.match(readFileSync(new URL('src/ui/PlateDrawing.tsx', PLATEFORGE), 'utf8'), /import\('\.\/emboss'\)/)
  for (const name of ['src/ui/emboss.ts', 'src/model3d/light.ts', 'src/model3d/prepare.ts']) assert.doesNotMatch(readFileSync(new URL(name, PLATEFORGE), 'utf8'), /from '(three|.*\/three)'/)
})

test('every font package the embed imports is installed at PlateForge’s pinned version', { skip: !checkedOut }, () => {
  const fonts = readFileSync(new URL('src/templates/font-assets-core.ts', PLATEFORGE), 'utf8')
  const packages = [...new Set([...fonts.matchAll(/from "(@fontsource\/[^/]+)\//g)].map((match) => match[1]))]
  assert.ok(packages.length > 0, 'font-assets-core.ts imports no @fontsource packages')
  const ours = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8')).dependencies
  const theirs = JSON.parse(readFileSync(new URL('package.json', PLATEFORGE), 'utf8')).dependencies
  for (const name of packages) {
    assert.ok(theirs[name], `PlateForge does not pin ${name}`)
    assert.equal(ours[name], theirs[name], `${name}: package.json has ${ours[name] ?? 'nothing'}, PlateForge pins ${theirs[name]}`)
  }
})

test('the embed never imports the CJK font subsets', { skip: !checkedOut }, () => {
  const fonts = readFileSync(new URL('src/templates/fonts.ts', PLATEFORGE), 'utf8')
  assert.doesNotMatch(fonts, /from '\.\/font-assets'/)
  assert.doesNotMatch(readFileSync(new URL('src/templates/font-assets-core.ts', PLATEFORGE), 'utf8'), /noto-sans-(sc|jp|kr)/)
})

test('the timeline packs a family into lanes that never overlap, and steps between changes', async () => {
  const { changeYears, inUse, lanesOf, spanOf } = await import('./timeline.js')
  const design = (id, from, to) => ({ id, period: [from, to] })
  const formats = [design('a', 1913, 1917), design('b', 1915, 1915), design('c', 1918, 1923), design('d', 1916, 1930), design('e', 1924, 1924)]
  assert.deepEqual(spanOf(formats), [1913, 1930])
  const lanes = lanesOf(formats)
  assert.deepEqual(lanes.map((lane) => lane.map((f) => f.id)), [['a', 'c', 'e'], ['b', 'd']])
  for (const lane of lanes) for (let i = 1; i < lane.length; i += 1) assert.ok(lane[i - 1].period[1] < lane[i].period[0])
  assert.ok(inUse(formats[0], 1913) && inUse(formats[0], 1917) && !inUse(formats[0], 1918))
  // A design's first year, and the year after its last, within the span.
  assert.deepEqual(changeYears(formats, [1913, 1930]), [1913, 1915, 1916, 1918, 1924, 1925])
})

test('a plate with no known date stays off the timeline without breaking it', async () => {
  const { changeYears, inDecade, inUse, lanesOf, spanOf } = await import('./timeline.js')
  const undated = { id: 'undated' }, formats = [undated, { id: 'a', period: [1913, 1917] }]
  assert.deepEqual(spanOf(formats), [1913, 1917])
  assert.deepEqual(lanesOf(formats).flat().map((f) => f.id), ['a'])
  assert.deepEqual(changeYears(formats, [1913, 1917]), [1913])
  assert.equal(inUse(undated, 1913), false)
  assert.equal(inDecade(undated, 1910), false)
})
