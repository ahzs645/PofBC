// Optional integration check. Requires Playwright and Chromium.
// npm run check:grants:browser -- [http://localhost:4173/PofBC/]
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFile } from 'node:fs/promises'
import { createServer } from 'vite'
import review from '../research/grants/federal-check.json' with { type: 'json' }

const { chromium } = createRequire(import.meta.url)('playwright')
const browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {})
let server
try {
  let base = process.argv[2]
  if (!base) {
    server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0 } })
    await server.listen()
    base = server.resolvedUrls.local[0]
  }
  const context = await browser.newContext({ viewport: { width: 1280, height: 850 } })
  const page = await context.newPage()
  const errors = []
  const files = []
  page.on('pageerror', error => errors.push(error.message))
  context.on('request', req => {
    if (req.url().endsWith('.json.gzip') && req.url().includes('/grants/')) files.push(req.url().split('/').at(-1))
  })
  const status = n => page.locator('.directory-status').getByText(
    n.toLocaleString('en-CA') + (n === 1 ? ' reference' : ' references'), { exact: true }
  ).waitFor()
  const button = name => page.getByRole('button', { name, exact: true })
  const choose = async (name, option) => {
    await page.getByRole('combobox', { name, exact: true }).click()
    await page.getByRole('option', { name: option, exact: true }).click()
  }
  const download = async kind => {
    const pending = page.waitForEvent('download')
    await button('Download ' + kind).click()
    return readFile(await (await pending).path(), 'utf8')
  }
  const row = page.locator('.grants__row')
  const input = page.getByRole('searchbox', { name: 'Search federal grants' })
  const home = new URL('?view=grants', base).href
  const ref = '235-2021-2022-Q4-00107'
  const total = review.matchedReferences
  // A failed download must be retriable, without reloading the whole site.
  await context.route('**/grants/index.json.gzip', route => route.fulfill({ status: 503 }), { times: 1 })
  await page.goto(home)
  await button('Try again').click()
  await status(total)
  assert.deepEqual(files, ['index.json.gzip', 'index.json.gzip'])
  assert.equal(await row.count(), 36)
  await button('Show more disclosures').click()
  await page.waitForFunction(() => document.querySelectorAll('.grants__row')[36] === document.activeElement)
  await row.nth(40).click()
  await page.locator('.grants__history').waitFor()
  await page.goBack()
  await page.waitForFunction(() => document.querySelectorAll('.grants__row')[40] === document.activeElement)
  assert.equal(await row.count(), 72)
  await page.getByRole('button', { name: /^2020, / }).click()
  await status(22301)
  await choose('Start year', '2022')
  await choose('Department', 'Agriculture and Agri-Food Canada')
  await button('More filters').click()
  await choose('Recipient type', 'Government')
  await choose('Version', 'Amended (1 or higher)')
  await input.fill('flood recovery victoria')
  await status(1)
  await page.reload()
  await status(1)
  assert.equal(await input.inputValue(), 'flood recovery victoria')
  const csv = await download('CSV')
  assert.equal(csv.trimEnd().split('\r\n').length, 2)
  assert.ok(csv.includes(ref) && csv.includes(',120000000,'))
  await row.click()
  await page.locator('.grants__history').waitFor()
  const record = JSON.parse(await download('JSON'))
  assert.equal(record.ref, ref)
  assert.equal(record.cents, 12000000000)
  assert.equal(record.versions.length, 4)
  assert.equal(record.versions.at(-1).end, '2025-03-31')
  assert.equal(record.source.canOpenerIds.length, 2)
  await page.getByRole('link', { name: 'Search results' }).click()
  await status(1)
  await button('Clear filters').click()
  await status(total)
  assert.equal(page.url(), home)
  await page.setViewportSize({ width: 320, height: 780 })
  if (!await page.getByRole('combobox', { name: 'Sources', exact: true }).isVisible()) {
    await button('More filters').click()
  }
  await choose('Sources', 'Multiple CanOpener records')
  await status(641)
  assert.equal(new URL(page.url()).searchParams.get('grant-sources'), 'multiple')
  await page.reload()
  await status(641)
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth))
  await choose('Sources', 'Two federal publishers')
  await status(297)
  await button('Clear filters').click()
  await status(total)
  await page.getByRole('link', { name: 'BC Hydro', exact: true }).click()
  await status(21)
  await row.first().click()
  await page.locator('.grants__history').waitFor()
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth))
  assert.equal(await page.locator('.grants__related a[href*="mode=money"]').count(), 1)
  await page.locator('.grants__related a[href*="salaries"]').click()
  await page.locator('a[href*="grant-body=employer%3Abc-hydro"]').first().click()
  await status(21)
  await page.goto(home + '&grant=unknown')
  await page.getByRole('heading', { name: 'Federal disclosure not found' }).waitFor()
  assert.deepEqual(errors, [])
  console.log('Grant worker, retry, lazy files, history, filters, exports, mobile links and unknown disclosure passed.')
} finally {
  await browser.close()
  await server?.close()
}
