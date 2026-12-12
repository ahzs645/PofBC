import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { unzipSync } from 'fflate'
import { createHash } from 'node:crypto'
import options from './vectorOptions.json' with { type: 'json' }
import { VECTOR_METHODS, VECTOR_REVIEW, vectorBundle, vectorFiles } from './vectorReview.js'

const root = new URL('../../public/', import.meta.url)
const read = (name) => readFileSync(new URL(name, root))

test('all 98 source comparisons retain their raster and underlying artwork', () => {
  assert.equal(VECTOR_REVIEW.length, 98)
  assert.deepEqual(VECTOR_REVIEW.map((row) => row.asset.id).sort(), Object.keys(options).sort())
  for (const { asset, option, basis } of VECTOR_REVIEW) {
    assert.ok(basis, `Missing basis for ${asset.file}`)
    assert.ok(!asset.isVector)
    for (const src of [asset, basis]) {
      assert.equal(createHash('sha256').update(read(src.file)).digest('hex'), src.sha256, src.id)
      if (src.preview) assert.ok(read(src.preview).length)
    }
    assert.ok(VECTOR_METHODS[option.kind] && option.note, asset.id)
    if (option.kind === 'existing') {
      assert.ok(basis.isVector)
      assert.equal(option.file, basis.file)
    } else {
      assert.match(option.file, /^identity-vectors\/[a-z0-9-]+\.svg$/)
      if (option.kind === 'conversion') assert.equal(basis.format, 'eps')
    }
  }
})

test('all vector options are local, self-contained SVG drawings with outlined text', () => {
  const files = vectorFiles(VECTOR_REVIEW)
  const derivatives = readdirSync(new URL('identity-vectors/', root)).map((name) => 'identity-vectors/' + name)
  assert.deepEqual(files.filter((name) => name.startsWith('identity-vectors/')).sort(), derivatives.sort())
  for (const name of files) {
    const svg = read(name).toString()
    assert.match(svg, /<(?:\w+:)?svg\b[^>]*\bviewBox=/, name)
    assert.match(svg, /<(?:\w+:)?path\b/, name)
    assert.doesNotMatch(svg, /<(?:\w+:)?(?:image|text|script|foreignObject)\b|\bhref="(?!#)|data:image|\son\w+=/i, name)
    assert.doesNotMatch(svg, /NaN|Infinity|undefined/, name)
    if (name.startsWith('identity-vectors/')) assert.match(svg, /<desc>.+Based on .+<\/desc>/, name)
  }
})

test('the ZIP preserves source bytes and indexes all comparisons for shared artwork', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url) => new Response(read(url.slice(1))))
  const bundle = await vectorBundle(VECTOR_REVIEW)
  const files = unzipSync(new Uint8Array(await bundle.arrayBuffer()))
  const index = JSON.parse(new TextDecoder().decode(files['comparisons.json']))
  assert.equal(index.length, VECTOR_REVIEW.length)
  assert.equal(Object.keys(files).length, vectorFiles(VECTOR_REVIEW).length + 1)
  for (const [i, row] of index.entries()) {
    assert.equal(row.source.sha256, VECTOR_REVIEW[i].asset.sha256)
    assert.equal(row.basedOn.file, VECTOR_REVIEW[i].basis.file)
    assert.deepEqual(Buffer.from(files[row.vector]), read(row.vector))
  }
})

test('the ZIP fails if the server substitutes HTML for an SVG', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('<html>Missing file</html>'))
  await assert.rejects(() => vectorBundle(VECTOR_REVIEW.slice(0, 1)), /\.svg/)
})
