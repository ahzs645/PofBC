import { test } from 'node:test'
import assert from 'node:assert/strict'
import { GUIDE_BRANDS, GUIDE_TOOL_PLACE_KEYS, guideBrandForBook, guideManualParams, guideToolParams, readGuideTool } from './guideTools.js'

test('opening a manual page preserves its book, page and appropriate historical brand', () => {
  const params = guideToolParams({ bookId: 'hydro', pageId: 'H16', mode: 'manual' })
  assert.deepEqual(readGuideTool(new URLSearchParams(params).toString()), {
    tool: 'builder', brandId: 'bc-hydro-1983', mode: 'manual', bookId: 'hydro', pageId: 'H16', diagramId: undefined
  })
  assert.deepEqual(guideManualParams(readGuideTool(new URLSearchParams(params).toString())), { view: 'guides', guide: 'hydro', page: 'H16' })
})

test('all Province books have template entry points, while the site-only park page keeps its existing viewer', () => {
  for (const book of ['general', 'reproduction', 'sign', 'vehicle', 'policy-1982']) assert.equal(guideBrandForBook(book)?.id, 'bc-province-1977')
  assert.equal(guideBrandForBook('park-symbols-1971'), null)
  assert.equal(readGuideTool('?view=guides&guide=sign&page=S05'), null)
})

test('changing brand discards a book belonging to the other brand, and invalid tool modes stay closed', () => {
  const params = guideToolParams({ brandId: 'bc-province-1977', bookId: 'hydro', pageId: 'H16', mode: 'unknown' })
  assert.equal(params.guide, undefined)
  assert.equal(params.page, undefined)
  assert.equal(params['guide-mode'], 'adaptive')
  assert.equal(readGuideTool('?guide-tool=unknown'), null)
})

test('connected links keep the diagram selection and only use fixed pack locations', () => {
  const params = guideToolParams({ tool: 'connected', brandId: 'bc-province-1977', diagramId: 'gu-card' })
  assert.equal(readGuideTool(new URLSearchParams(params).toString()).diagramId, 'gu-card')
  assert.equal(params['guide-mode'], undefined)
  assert.ok(GUIDE_TOOL_PLACE_KEYS.includes('connected'))
  assert.ok(GUIDE_BRANDS.every(({ id, packUrl }) => packUrl === `https://projects.ahmadjalil.com/builds/configs/brandkit/${id}.zip`))
})
