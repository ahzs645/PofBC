import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { GALLERY_COLLECTIONS } from '../gallery/collections.js'
import { PLATE_MARKS, markOnPlate, platesWithMark } from './plateMarks.js'

const root = new URL('../../', import.meta.url)
const read = (path) => readFileSync(new URL(path, root))

test('the BC Parks plates are lettered from the logo the gallery shows', () => {
  const { source, letters } = JSON.parse(read('vendor/plateforge/src/templates/bc/bc-parks-wordmark.json'))
  assert.equal(createHash('sha256').update(read(source.file)).digest('hex'), source.sha256)
  assert.equal(letters.map(({ char }) => char).join(''), 'BCParks')
  for (const file of [source.file, 'artwork/bc-parks/bc-parks-2023.svg']) {
    const svg = read(file).toString()
    for (const { char, d } of letters) assert.ok(svg.includes(`d="${d}"`), `${char} is not in ${file}`)
  }
})

test('a plate and its logo lead to each other', () => {
  const plates = read('vendor/plateforge/src/regions/canada/bc-specialty.ts').toString()
  for (const tie of PLATE_MARKS) {
    const collection = GALLERY_COLLECTIONS.find(({ id }) => id === tie.collection)
    const held = new Set(JSON.stringify(collection).match(/"id":"[^"]+"/g).map((id) => id.slice(6, -1)))
    for (const mark of tie.marks) {
      assert.ok(held.has(mark), `${mark} is not in ${tie.collection}`)
      assert.deepEqual(platesWithMark(tie.collection, mark), tie.plates)
    }
    for (const plate of tie.plates) {
      assert.ok(plates.includes(`'${plate}'`), `PlateForge has no plate ${plate}`)
      assert.equal(markOnPlate(plate).to.logos, tie.collection)
    }
  }
  assert.equal(markOnPlate('1953'), undefined)
  assert.deepEqual(platesWithMark('bc-parks', 'bcp-1971-spirals'), [])
})
