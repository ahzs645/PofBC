import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { unzipSync } from 'fflate'
import { render, setFonts } from '../../artwork/bc-fire-emblems/src/engine.js'
import portMoody from '../../artwork/bc-fire-emblems/src/edits3/142.js'
import { FIRE_DEPARTMENTS } from './departments.js'

const read = (file) => readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8')
const publicFile = (name) => new URL(`../../public/fire-departments/${name}`, import.meta.url)
const drawings = JSON.parse(readFileSync(publicFile('emblem-specs.json'), 'utf8'))
const logos = FIRE_DEPARTMENTS.flatMap(({ logos }) => logos.filter(logo => logo.reconstruction))

test('emblem overlays preserve the published canvas even where the export has a wider border', () => {
  for (const { width, height, reconstruction: { key, frame } } of logos) {
    const { W, H, v: [ox, oy, span], box } = drawings[key].spec
    assert.deepEqual([W, H], [width, height], key)
    if (!box) {
      assert.equal(frame, undefined, key)
      continue
    }
    assert.deepEqual(frame.slice(0, 2), [width, height], key)
    // Bring the origin and scale of the exported SVG back into source pixels.
    const [, , x, y, w, h] = frame
    const [left, top, sw, sh] = box
    const near = (a, b) => assert.ok(Math.abs(a - b) < .001, key)
    near(x - left * w / sw, ox * width)
    near(y - top * h / sh, oy * height)
    near(span * w / sw, Math.max(width, height))
    near(span * h / sh, Math.max(width, height))
  }
})

test('Port Moody Fire Rescue uses the shared city drawing between the original roundel and lettering', () => {
  const key = 'port-moody-fire-rescue--logo'
  const { spec } = JSON.parse(read('artwork/bc-fire-emblems/src/pass5.json'))[key]
  const before = spec.parts.slice()
  portMoody(spec)
  assert.deepEqual(spec.parts.slice(0, 5), before.slice(0, 5))
  assert.deepEqual(spec.parts.slice(6), before.slice(31))
  assert.deepEqual(spec.parts, drawings[key].spec.parts)
})

test('the studio, downloads and both themes refer to the same set of reconstructed emblems', () => {
  const keys = Object.keys(drawings).sort()
  assert.equal(keys.length, 205)
  assert.deepEqual(logos.map(logo => logo.reconstruction.key).sort(), keys)
  assert.deepEqual(readdirSync(publicFile('redraws/')).sort(), keys.map(key => key + '.svg').sort())
  const studio = readFileSync(publicFile('bc-fire-emblems-studio.html'), 'utf8')
  const items = JSON.parse(studio.split('const DATA={items:')[1].split(',fontNames:Object.fromEntries')[0])
  assert.deepEqual(items.map(item => item.key).sort(), keys)
  const archive = unzipSync(readFileSync(publicFile('bc-fire-emblems-svg.zip')))
  assert.deepEqual(Object.keys(archive).sort(), keys.map(key => `svg/${key}.svg`).sort())
  const fitted = JSON.parse(read('artwork/bc-fire-emblems/src/fitted.json'))
  setFonts(JSON.parse(read('artwork/bc-fire-emblems/src/fonts.json')))
  for (const logo of logos) {
    const { key, file, display, sha256 } = logo.reconstruction
    assert.equal(logo.file.split('/').pop().replace(/\.[^.]+$/, ''), key)
    const { department, spec, difference } = drawings[key]
    // The export step can widen the viewBox where the published file cropped the outer stroke.
    const { box, ...drawing } = spec
    assert.deepEqual(drawing, fitted[key].spec, key)
    assert.equal(difference, fitted[key].score, key)
    const svg = read('public/' + file)
    assert.doesNotMatch(svg, /<(?:image|text|script)\b/i, key)
    assert.doesNotMatch(svg, /NaN|undefined/, key)
    assert.equal(createHash('sha256').update(svg).digest('hex'), sha256, key)
    assert.ok(svg === render(spec, { title: department, box: 1, pretty: true }), key)
    assert.ok(Buffer.from(archive[`svg/${key}.svg`]).equals(Buffer.from(svg)), key)
    const item = items[fitted[key].i]
    assert.equal(item.key, key)
    assert.deepEqual(item.spec, spec, key)
    assert.match(item.pic, /^data:image\/webp;base64,/)
    for (const theme of ['light', 'dark']) {
      assert.ok(read('public/' + display[theme].file).startsWith('<svg'), key)
    }
  }
})
