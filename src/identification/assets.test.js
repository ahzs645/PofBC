import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { DOMParser } from '@xmldom/xmldom'
import { unzipSync, strFromU8 } from 'fflate'
import { IDENTIFICATION_CARDS } from './catalogue.js'

const root = fileURLToPath(new URL('../../', import.meta.url))
const read = (path) => readFileSync(root + path)
const asset = (path) => read('public/' + path)
const doc = (bytes) => new DOMParser().parseFromString(typeof bytes === 'string' ? bytes : Buffer.from(bytes).toString('utf8'), 'image/svg+xml')
const nodes = (document, tag = '*') => Array.from(document.getElementsByTagName(tag))
const byId = (document, id) => nodes(document).find((node) => node.getAttribute('id') === id)
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex')

test('all four source crops and SVG dimensions preserve the declared registration', () => {
  assert.deepEqual(IDENTIFICATION_CARDS.map((card) => card.id), ['leighton', 'sinclair', 'lenfesty', 'fowkes'])
  for (const card of IDENTIFICATION_CARDS) {
    assert.equal(hash(asset(card.reference.path)), card.evidence.referenceSha256)
    assert.equal(card.evidence.sizeStatus, 'assumed-unmeasured')
    assert.equal(card.evidence.issueDate, null)
    const { x, y, width, height } = card.reference.insert
    for (const path of [card.frontPath, card.outlinedPath, card.blankPath]) {
      const svg = doc(asset(path))
      assert.equal(svg.documentElement.getAttribute('viewBox'), `0 0 ${width} ${height}`)
      assert.equal(svg.documentElement.getAttribute('width'), '90mm')
      assert.equal(byId(svg, 'source-coordinate-plane').getAttribute('transform'), `translate(${-x} ${-y})`)
    }
    assert.ok(Math.abs(card.heightMm - 90 * height / width) < 0.000001)
  }
})

test('Leighton is genuinely vector and reuses the held engraving path geometry', () => {
  const card = IDENTIFICATION_CARDS.find((item) => item.id === 'leighton')
  const svg = doc(asset(card.outlinedPath))
  assert.equal(nodes(svg, 'image').length, 0)
  assert.equal(nodes(svg, 'text').length, 0)
  assert.ok(byId(svg, 'signatures'))
  const source = doc(read(card.armsSource.path))
  const paths = (element) => nodes(element, 'path').map((node) => node.getAttribute('d')).sort()
  assert.deepEqual(paths(byId(svg, 'coat-of-arms')), paths(source))
})

test('blank studies remove portraits, personal inscriptions and signature drawings', () => {
  for (const card of IDENTIFICATION_CARDS) {
    const svg = doc(asset(card.blankPath))
    assert.equal(nodes(svg, 'image').length, 0)
    assert.equal(nodes(svg, 'text').length, 0)
    assert.equal(byId(svg, 'pofbc-field-name'), undefined)
    assert.equal(byId(svg, 'pofbc-field-number'), undefined)
    assert.equal(byId(svg, 'signatures'), undefined)
  }
})

test('Lenfesty’s uncertain overprint remains separate from the paper insert', () => {
  const card = IDENTIFICATION_CARDS.find((item) => item.id === 'lenfesty')
  assert.equal(card.evidence.laminatePlacement, 'hypothesis')
  assert.equal(byId(doc(asset(card.frontPath)), 'coat-of-arms'), undefined)
  const film = doc(asset(card.laminatePath))
  assert.ok(byId(film, 'coat-of-arms'))
  assert.equal(nodes(film, 'image').length, 0)
  assert.equal(nodes(film, 'text').length, 0)
  assert.equal(byId(film, 'paper'), undefined)
  assert.ok(byId(doc(asset(card.frontPath)), 'photo-background-reconstruction'))
})

test('portable packages retain editable field identities, portraits, fonts and film without reference scans', () => {
  for (const card of IDENTIFICATION_CARDS) {
    const archive = unzipSync(asset(card.packagePath))
    const manifest = JSON.parse(strFromU8(archive['manifest.json']))
    assert.equal(manifest.format, 'template-printer-package')
    assert.equal(manifest.version, 1)
    assert.deepEqual(Object.keys(manifest.sides), ['front'])
    assert.deepEqual(manifest.sides.front.mappings, [])
    assert.ok(archive['NOTICE.md'])
    assert.ok(archive['fonts/GUST-FONT-LICENSE.txt'])
    assert.ok(archive['fonts/CourierPrime-OFL.txt'])
    assert.ok(Object.keys(archive).every((path) => !path.includes('reference')))
    assert.equal(hash(archive['front.svg']), hash(asset(card.frontPath)))
    const svg = doc(archive['front.svg'])
    for (const field of manifest.sides.front.fields) {
      const node = byId(svg, field.sourceId)
      assert.ok(node, `${card.id}: missing ${field.sourceId}`)
      assert.equal(node.getAttribute('data-field-id'), field.id)
      assert.equal(field.wrapWidth, undefined, 'textLength keeps these fields on one line')
      if (field.type === 'text') {
        assert.ok(field.sourceId.startsWith('pofbc-field-'), 'avoid DOM named-property clobbering')
        assert.equal(node.textContent, manifest.sampleData[field.id])
        assert.ok(Number.isFinite(field.fontSize) && field.fontSize > 0)
      } else {
        assert.match(manifest.sampleData.photo, /^data:image\/png;base64,/)
      }
    }
    for (const font of manifest.fonts) {
      assert.ok(archive[font.file])
      assert.equal(font.mimeType, `font/${font.file.split('.').at(-1)}`)
      const original = card.fonts.find((item) => item.family === font.name)
      assert.ok(original)
      assert.equal(hash(archive[font.file]), original.sha256)
      assert.ok(existsSync(root + 'public/' + original.path))
    }
    assert.equal(manifest.laminate.version, 1)
    assert.equal(manifest.laminate.insertRadiusMm, card.cornerRadiusMm)
    const { version, frontArtworkFile, ...physicalDefaults } = manifest.laminate
    assert.deepEqual(physicalDefaults, card.laminateDefaults, 'original package and host use the same presentation defaults')
    if (card.laminatePath) {
      assert.equal(hash(archive[manifest.laminate.frontArtworkFile]), hash(asset(card.laminatePath)))
    } else {
      assert.equal(manifest.laminate.frontArtworkFile, undefined)
    }
  }
})
