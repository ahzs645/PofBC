// Exercise the production download functions, at the deployed base, with real local assets.
// Only the browser save gesture and HTTP transport are replaced; ZIP bytes and metadata
// are checked end to end. This does not claim to test browser download UI.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { unzipSync, strFromU8 } from 'fflate'
import { createServer } from 'vite'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const server = await createServer({
  root, configFile: false, base: '/PofBC/',
  optimizeDeps: { noDiscovery: true, entries: [] },
  server: { middlewareMode: true }, appType: 'custom'
})
const original = { fetch: globalThis.fetch, document: globalThis.document, createObjectURL: URL.createObjectURL }
const blobs = new Map()
const saved = []
const localFile = (file) => resolve(root, /^(src|artwork)\//.test(file) ? file : `public/${file}`)
const jsonValue = (value) => JSON.parse(JSON.stringify(value))

try {
  const { FLAGS, COMPONENTS, isVector, catalogueExport } = await server.ssrLoadModule('/src/flags/catalogue.js')
  const { assetUrl } = await server.ssrLoadModule('/src/flags/assets.js')
  const { downloadVectorBundle, downloadPieceBundle, downloadCatalogue } = await server.ssrLoadModule('/src/flags/downloads.js')
  const vectors = FLAGS.filter((flag) => isVector(flag.artwork))
  const filesByUrl = new Map([...vectors.map((flag) => flag.artwork), ...COMPONENTS].map((item) => [assetUrl(item.file), item.file]))
  let requests = 0
  const fetchLocal = async (url) => {
    requests++
    const file = filesByUrl.get(url)
    assert.ok(file, `Download requested an unknown asset: ${url}`)
    return new Response(readFileSync(localFile(file)), { headers: { 'content-type': 'image/svg+xml' } })
  }
  globalThis.fetch = fetchLocal
  URL.createObjectURL = (blob) => {
    const url = original.createObjectURL(blob)
    blobs.set(url, blob)
    return url
  }
  const attach = (anchor) => { anchor.attached = true }
  globalThis.document = {
    body: { append: attach, appendChild: attach },
    createElement: (tag) => {
      assert.equal(tag, 'a')
      return {
        click() {
          assert.ok(this.attached && this.download, 'Save gesture must have a filename and attached anchor')
          const blob = blobs.get(this.href)
          assert.ok(blob instanceof Blob, 'Save gesture must point to the generated Blob')
          saved.push({ name: this.download, blob })
        },
        remove() { this.attached = false }
      }
    }
  }
  const readSaved = async (name) => {
    const download = saved.at(-1)
    assert.equal(download?.name, name)
    return new Uint8Array(await download.blob.arrayBuffer())
  }
  const assertAttribution = (text, item) => {
    for (const value of [item.title, item.credit, item.license, item.sourceUrl, ...(item.sources ?? []).map((source) => source.url)].filter(Boolean)) {
      assert.ok(text.includes(value), `Attribution omits ${value}`)
    }
  }

  const flagProgress = []
  await downloadVectorBundle(FLAGS, (done, total) => flagProgress.push([done, total]))
  const flagZip = unzipSync(await readSaved('pofbc-flags-svg.zip'))
  assert.deepEqual(Object.keys(flagZip).sort(), [...vectors.map((flag) => `artwork/${flag.id}.svg`), 'catalogue.json', 'ATTRIBUTION.md'].sort())
  assert.deepEqual(flagProgress.at(-1), [vectors.length, vectors.length])
  const bundledCatalogue = JSON.parse(strFromU8(flagZip['catalogue.json']))
  assert.equal(bundledCatalogue.counts.vectors, vectors.length)
  assert.equal(bundledCatalogue.counts.rasters, 0)
  assert.deepEqual(bundledCatalogue.records.map((record) => record.id), vectors.map((flag) => flag.id))
  for (const flag of vectors) {
    const file = `artwork/${flag.id}.svg`
    assert.deepEqual(Buffer.from(flagZip[file]), readFileSync(localFile(flag.artwork.file)), `${flag.id}: zipped artwork changed`)
    assert.deepEqual(bundledCatalogue.records.find((record) => record.id === flag.id), jsonValue({ ...flag, bundleFile: file }), `${flag.id}: provenance changed`)
    assertAttribution(strFromU8(flagZip['ATTRIBUTION.md']), { ...flag.artwork, title: flag.title, sources: flag.sources })
  }

  const pieceProgress = []
  await downloadPieceBundle(COMPONENTS, (done, total) => pieceProgress.push([done, total]))
  const pieceZip = unzipSync(await readSaved('pofbc-flag-pieces-svg.zip'))
  assert.deepEqual(Object.keys(pieceZip).sort(), [...COMPONENTS.map((piece) => `pieces/${piece.id}.svg`), 'components.json', 'ATTRIBUTION.md'].sort())
  assert.deepEqual(pieceProgress.at(-1), [COMPONENTS.length, COMPONENTS.length])
  const bundledPieces = JSON.parse(strFromU8(pieceZip['components.json']))
  assert.equal(bundledPieces.components.length, COMPONENTS.length)
  for (const piece of COMPONENTS) {
    const file = `pieces/${piece.id}.svg`
    assert.deepEqual(Buffer.from(pieceZip[file]), readFileSync(localFile(piece.file)), `${piece.id}: zipped piece changed`)
    assert.deepEqual(bundledPieces.components.find((item) => item.id === piece.id), jsonValue({ ...piece, bundleFile: file }), `${piece.id}: provenance changed`)
    assertAttribution(strFromU8(pieceZip['ATTRIBUTION.md']), piece)
  }

  const rebuilt = FLAGS.find((flag) => flag.reconstruction?.status === 'rebuilt')
  const raster = { ...rebuilt, artwork: rebuilt.references.find((item) => item.kind === 'raster') }
  await downloadVectorBundle([vectors[0], raster])
  const selectionZip = unzipSync(await readSaved('pofbc-flags-svg.zip'))
  assert.equal(Object.keys(selectionZip).filter((name) => name.endsWith('.svg')).length, 1, 'Filtered download included a raster or unrelated vector')
  downloadCatalogue([vectors[0], raster])
  const recordExport = JSON.parse(strFromU8(await readSaved('pofbc-flags-catalogue.json')))
  assert.deepEqual(recordExport, jsonValue(catalogueExport([vectors[0], raster])), 'JSON export lost its selection or provenance')

  const savedBeforeFailure = saved.length
  const requestsBeforeFailure = requests
  await assert.rejects(downloadVectorBundle([raster]), /no SVG files/)
  await assert.rejects(downloadPieceBundle([]), /no artwork pieces/)
  await assert.rejects(downloadPieceBundle([{ ...COMPONENTS[0], file: '../invalid.svg' }]), /Artwork is unavailable/)
  assert.equal(requests, requestsBeforeFailure, 'Empty or invalid selections should not request files')
  for (const run of [() => downloadVectorBundle([vectors[0]]), () => downloadPieceBundle([COMPONENTS[0]])]) {
    globalThis.fetch = async () => new Response('Missing', { status: 404 })
    await assert.rejects(run(), /Could not download.*404/)
    globalThis.fetch = async () => new Response('<!doctype html><html><svg></svg></html>')
    await assert.rejects(run(), /not an SVG/)
    globalThis.fetch = async () => { throw new Error('Network unavailable') }
    await assert.rejects(run(), /Network unavailable/)
  }
  assert.equal(saved.length, savedBeforeFailure, 'Failed downloads must not save a partial or misleading archive')
  console.log(`Flag downloads checked: ${vectors.length} complete SVGs, ${COMPONENTS.length} SVG pieces, original bytes and provenance, filtered selection, JSON export, and failure handling.`)
} finally {
  globalThis.fetch = original.fetch
  if (original.document === undefined) delete globalThis.document
  else globalThis.document = original.document
  URL.createObjectURL = original.createObjectURL
  for (const url of blobs.keys()) URL.revokeObjectURL(url)
  await server.close()
}
