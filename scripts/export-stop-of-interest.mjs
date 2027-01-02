// node scripts/export-stop-of-interest.mjs <output-directory> [37 57 H57 ...]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { DOMParser } from '@xmldom/xmldom'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { draw, asSvg } from '../src/signs/stop-of-interest/drawing.js'
import { describe, plaques } from '../src/signs/stop-of-interest/signs.js'
import { idFor } from '../src/signs/stop-of-interest/design.js'
import { buildPlaque } from '../src/signs/stop-of-interest/model.js'

// The model feeds the SVG loader only solid, inline paths. There are no
// stylesheet or gradient nodes. The Node XML reader lacks CSS selectors.
globalThis.DOMParser = class extends DOMParser {
  parseFromString (...args) {
    const doc = super.parseFromString(...args)
    doc.querySelectorAll = query => {
      if (!['style', 'linearGradient, radialGradient'].includes(query)) throw new Error(query)
      return []
    }
    return doc
  }
}
globalThis.FileReader = class {
  async readAsArrayBuffer (blob) {
    this.result = await blob.arrayBuffer()
    this.onloadend()
  }
}

const [, , dest, ...keys] = process.argv
if (!dest) throw new Error('Provide an output folder')
const source = readFileSync(new URL('../public/identity-collected/bc-150-years/bc-150-years.svg', import.meta.url), 'utf8')
const selected = keys.length ? keys.map(key => {
  const record = plaques[idFor(key)]
  if (!record) throw new Error('Unknown Stop of Interest ID ' + key)
  return record
}) : Object.values(plaques)
const index = []
mkdirSync(dest, { recursive: true })
for (const record of selected) {
  const drawing = draw(record, source)
  const { spec } = describe(record, drawing)
  const { root } = buildPlaque(spec)
  const file = record.key.padStart(3, '0') + '-' + record.title.replace(/[^a-zA-Z0-9]+/g, '-').replace(/-$/, '')
  const svg = asSvg(record, drawing)
  const glb = await new GLTFExporter().parseAsync(root, { binary: true })
  writeFileSync(join(dest, file + '.svg'), svg)
  writeFileSync(join(dest, file + '.glb'), new Uint8Array(glb))
  index.push({
    file, title: record.title, key: record.key, family: record.family, reading: record.reading,
    status: record.status, faceYear: record.face ?? null, modelNotes: spec.scaleNote,
    source: spec.evidence
  })
  console.log(file, glb.byteLength)
}
writeFileSync(join(dest, 'index.json'), JSON.stringify(index, null, 2) + '\n')
