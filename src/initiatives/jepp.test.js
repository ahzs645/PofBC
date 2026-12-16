import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { COLLECTED_DISPLAY } from '../gallery/collectedDisplay.js'
import { initiativeDisplayId } from './initiativeArtwork.js'
import { imagesOf } from './initiativeModel.js'
import { INITIATIVES, loadInitiative } from './initiatives.js'

const read = (path) => readFileSync(new URL('../../public/' + path, import.meta.url))

test('the two July 1993 reconstructions are standalone vectors paired with their individual cover scans', async () => {
  const detail = await loadInitiative('jepp')
  const marks = detail.sections.find(({ id }) => id === 'marks').records
  assert.deepEqual(marks.map(({ id }) => id), ['jepp-cover', 'pep-cover'])
  assert.equal(detail.hero.image.file, imagesOf(marks[0])[0].file)
  for (const item of marks) {
    const [drawing, scan] = imagesOf(item)
    assert.equal(item.compareSpecimens, true)
    assert.equal(drawing.evidenceType, 'vector-reconstruction')
    assert.equal(scan.evidenceType, 'printed-source-crop')
    assert.equal(scan.file, drawing.file.replace('.svg', '-cover.png'))
    assert.equal(read(scan.file).toString('ascii', 1, 4), 'PNG')
    assert.equal(drawing.sourcePage, 2)
    assert.equal(scan.sourceId, drawing.sourceId)
    const svg = read(drawing.file).toString()
    assert.match(svg, /<pattern /)
    assert.match(svg, /<path /)
    assert.doesNotMatch(svg, /<(?:image|text|foreignObject|script)\b|data:|NaN|Infinity/)
    for (const [, id] of svg.matchAll(/href="#([^"]+)"/g)) assert.ok(svg.includes('id="' + id + '"'))
    const display = COLLECTED_DISPLAY[initiativeDisplayId(drawing)]
    assert.equal(display.light.recoloured, false)
    assert.equal(display.dark.recoloured, true)
  }
})

test('initiative cover vectors have a display copy for each theme or an explicit reverse', () => {
  for (const { cover } of INITIATIVES) {
    if (!cover?.file.endsWith('.svg')) continue
    if (cover.darkFile) {
      assert.match(read(cover.darkFile).toString(), /<svg\b/)
      continue
    }
    const display = COLLECTED_DISPLAY[initiativeDisplayId(cover)]
    for (const theme of ['light', 'dark']) assert.ok(display?.[theme]?.file, cover.file + ' ' + theme)
  }
})
