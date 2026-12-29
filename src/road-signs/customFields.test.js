import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { Resvg } from '@resvg/resvg-js'
import { build } from 'esbuild'

// Match the site's Vite alias for the TypeScript submodule.
const { outputFiles: [bundle] } = await build({
  stdin: {
    contents: "export { customFields } from './customFields.js'; export * from 'sheetmetalsigns/roads'",
    resolveDir: fileURLToPath(new URL('.', import.meta.url))
  },
  bundle: true, format: 'esm', write: false,
  alias: { 'sheetmetalsigns/roads': fileURLToPath(new URL('../../vendor/sheetmetalsigns/src/roads.ts', import.meta.url)) }
})
const { customFields, roadSections, roadFields, findRoadSign, roadColors } =
  await import('data:text/javascript;base64,' + Buffer.from(bundle.contents).toString('base64'))

test('editing a field leaves every other sample alone, including those on inset signs', () => {
  let count = 0
  for (const sign of roadSections.flatMap(({ signs }) => signs)) {
    const fields = roadFields(sign)
    assert.deepEqual(customFields(sign), [], sign.id)
    const original = Object.fromEntries(fields.map(({ key, example }) => [key, ' ' + example + ' ']))
    assert.deepEqual(customFields(sign, original), [], sign.id)
    const boxes = []
    for (const { key, example } of fields) {
      const id = sign.id + ' ' + key
      assert.deepEqual(customFields(sign, { [key]: ' ' }), [], id)
      const short = example === '7' ? '3' : '7'
      for (const value of [short, 'W'.repeat(40), 'Way 3']) {
        const edits = customFields(sign, { ...original, [key]: value })
        assert.equal(edits.length, 1, id)
        const [{ key: changed, x, y, width, height, fill, svg }] = edits
        assert.equal(changed, key, id)
        assert.match(fill, /^#[\da-f]{6}$/i, id)
        assert.ok(x >= 0 && y >= 0 && x + width <= sign.width && y + height <= sign.height, id)
        assert.equal(svg.match(/<path /g)?.length, value.replaceAll(' ', '').length, id)
        const drawing = '<svg xmlns="http://www.w3.org/2000/svg" width="' + sign.width + '" height="' + sign.height + '">' + svg + '</svg>'
        const ink = new Resvg(drawing, { font: { loadSystemFonts: false } }).getBBox()
        assert.ok(ink?.width > 0 && ink.height > 0, id)
        assert.ok(ink.x >= x && ink.y >= y && ink.x + ink.width <= x + width && ink.y + ink.height <= y + height, id)
        if (value === short) {
          for (const b of boxes) assert.ok(x >= b.right || y >= b.bottom || x + width <= b.x || y + height <= b.y, id)
          boxes.push({ x, y, right: x + width, bottom: y + height })
        }
      }
      count++
    }
  }
  assert.equal(count, 170)
})

test('an edit retains the panel colour and rejects missing glyphs', () => {
  assert.equal(customFields(findRoadSign('C-128-x'), { number: '40' })[0].fill, roadColors.white)
  assert.equal(customFields(findRoadSign('P-113'), { number: '1' })[0].fill, roadColors.green)
  assert.equal(customFields(findRoadSign('PS-001-Te'), { time: '9AM-4PM' })[0].fill, '#e1e319')
  assert.equal(customFields(findRoadSign('PS-008-Ta'), { distance: '300 m' })[0].fill, '#ffee00')
  assert.throws(() => customFields(findRoadSign('SA-W10'), { text: '漢' }), /cannot be lettered/)
  const tab = findRoadSign('SA-W21')
  const nested = customFields(tab, { text: 'Maker', text2: 'Carver' })
  assert.deepEqual(customFields(tab, { text: ' Maker ', text2: 'CARVER' }), [nested[0]])
  assert.equal(nested.length, 2)
  assert.ok(nested[0].x + nested[0].width < nested[1].x)
})
