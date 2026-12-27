import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { unzipSync } from 'fflate'
import { render, setFonts } from '../../artwork/bc-fire-emblems/src/engine.js'
import { FIRE_DEPARTMENTS } from './departments.js'

const read = (file) => readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8')
const publicFile = (name) => new URL(`../../public/fire-departments/${name}`, import.meta.url)
const drawings = JSON.parse(readFileSync(publicFile('emblem-specs.json'), 'utf8'))
const logos = FIRE_DEPARTMENTS.flatMap(({ logos }) => logos.filter(logo => logo.reconstruction))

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
