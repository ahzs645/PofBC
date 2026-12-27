// Loaded on demand. Process one book at a time so a small device never has to keep
// every uncompressed SVG in memory. A failed request cancels the entire download.
import { Zip, ZipDeflate, strToU8 } from 'fflate'
import { BINDING_ORDER, handbookFile, unfoldHandbook } from './handbook.js'

export const handbookArchive = async (records, read, progress, signal) => {
  const chunks = []
  let finished = false
  const zip = new Zip((error, bytes, last) => {
    if (error) throw error
    chunks.push(bytes)
    finished = last
  })
  const add = (name, data) => {
    const file = new ZipDeflate(name, { level: 5 })
    zip.add(file)
    file.push(strToU8(data), true)
  }
  const catalogue = []
  for (const record of records) {
    const artwork = await read(record, signal)
    signal?.throwIfAborted()
    const { artworkCode, id, title, edition, authors, when, sources, surfaces, size } = record
    const entries = {}
    const full = unfoldHandbook(record, artwork)
    for (const side of BINDING_ORDER) {
      const file = 'artwork/' + handbookFile(record, side)
      const { evidence, note, modelCode, plain, printed, handwritten } = surfaces[side]
      entries[side] = { file, evidence, note, modelCode, plain, printed, handwritten }
      add(file, artwork[side])
    }
    const binding = 'bindings/' + handbookFile(record, 'binding')
    add(binding, full)
    catalogue.push({ artworkCode, id, title, edition, authors, when, sources, size, surfaces: entries, binding })
    progress(catalogue.length)
  }
  add('catalogue.json', JSON.stringify(catalogue, null, 2) + '\n')
  zip.end()
  if (!finished) throw Error('Incomplete archive')
  return new Blob(chunks, { type: 'application/zip' })
}
