import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import opentype from 'opentype.js'
import { fillCertificate, SAMPLE } from './certificate.js'

const load = (name) => readFileSync(new URL(`../../public/certificates/${name}`, import.meta.url))
const master = new DOMParser().parseFromString(load('certificate-of-training-1961-reconstruction.svg').toString(), 'image/svg+xml')
const font = opentype.parse(load('VictoriaPen-Regular.ttf').buffer)
const render = (changes) => fillCertificate(master, font, { ...SAMPLE, ...changes })
const serialize = (node) => new XMLSerializer().serializeToString(node)
const field = (svg, name) => Array.from(svg.getElementsByTagName('g')).find((node) => node.getAttribute('data-field') === name)

test('the sample uses pen outlines, the original printed century and a raised ordinal', () => {
  const svg = render()
  assert.match(serialize(svg), /aria-label=", 19"/)
  assert.equal(field(svg, 'recipient').getAttribute('aria-label'), SAMPLE.recipient)
  assert.equal(field(svg, 'day').getElementsByTagName('path').length, 3)
  assert.equal(field(svg, 'minister'), undefined)
  assert.ok(svg.ownerDocument.getElementById('facsimile-label'))
  assert.ok(svg.ownerDocument.getElementById('certificate-dogwood-seal'))
  for (const use of Array.from(svg.getElementsByTagName('use'))) {
    assert.ok(+use.getAttribute('height') > 0 && +use.getAttribute('width') > 0, 'border must survive PDF conversion')
  }
})

test('personalization preserves accents, escapes labels and replaces the complete year', () => {
  const svg = render({ recipient: 'Zoe\u0308 & D’Arcy <A>', year: '2026', day: '2nd', minister: 'R. Noël' })
  const output = serialize(svg)
  assert.match(output, /Zoë &amp; D’Arcy &lt;A&gt;/)
  assert.match(output, /aria-label="2026"/)
  assert.match(output, /R. Noël/)
  assert.doesNotMatch(output, /aria-label=", 19"|GIBAULT|<text\b|NaN|Infinity/)
  assert.ok(master.getElementById('historic-recipient-and-date'))
  assert.match(serialize(master), /aria-label=", 19"/)
})

test('long names fit, empty fields stay blank and unsupported letters are reported', () => {
  const name = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789'
  const path = field(render({ recipient: name }), 'recipient').firstChild
  const scale = Number(path.getAttribute('transform').match(/scale\(([^)]+)\)/)[1])
  const width = font.getAdvanceWidth(name, font.unitsPerEm) * scale
  assert.ok(width > 373 && width <= 374.001)
  const blank = render({ recipient: ' ', day: '', month: '', year: '' })
  assert.equal(blank.ownerDocument.getElementById('personalized-lettering').childNodes.length, 0)
  assert.throws(() => render({ recipient: 'Test 🌱' }), /🌱/)
})
