// Exercise the real application under its deployment subpath, including reverse organization
// links and downloaded bytes. Requires Playwright and Chromium, as the other browser checks do.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { createServer } from 'vite'
import { SURVEY_MARKERS } from '../src/survey-markers/catalogue.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = resolve(root, 'tmp/survey-marker-checks')
mkdirSync(output, { recursive: true })
const require = createRequire(import.meta.url)
const { chromium } = require('playwright')
const executablePath = process.env.CHROMIUM_EXECUTABLE_PATH ?? (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)
const report = { specimens: [], downloads: [], screenshots: [], errors: [] }
const server = await createServer({ root, base: '/PofBC/', server: { host: '127.0.0.1', port: 5186, strictPort: true } })
let browser
let page
const hash = (data) => createHash('sha256').update(data).digest('hex')
try {
  await server.listen()
  browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  const context = await browser.newContext({ viewport: { width: 1440, height: 1100 }, colorScheme: 'light', reducedMotion: 'reduce', acceptDownloads: true })
  page = await context.newPage()
  page.on('pageerror', (error) => report.errors.push({ url: page.url(), message: error.message }))
  const origin = 'http://127.0.0.1:5186/PofBC/'
  const go = async (params = {}) => {
    await page.goto(`${origin}?${new URLSearchParams({ view: 'survey-markers', ...params })}`)
    await page.locator(params.marker ? '.pv-sheet svg' : '.posters__card').first().waitFor()
  }
  const screenshot = async (name) => {
    // Let the viewer's short entry transitions settle; capture only the viewport for its modal.
    await page.waitForTimeout(500)
    await page.screenshot({ path: resolve(output, name), fullPage: !(await page.locator('dialog[open]').count()) })
    report.screenshots.push(name)
  }
  const fit = async () => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'page must fit viewport')

  await go()
  assert.equal(await page.locator('.posters__card').count(), new Set(SURVEY_MARKERS.map(({ family }) => family)).size)
  const imageFailures = await page.locator('.posters__card img').evaluateAll(async (images) => {
    await Promise.all(images.map((image) => { image.loading = 'eager'; return image.decode().catch(() => {}) }))
    return images.filter((image) => !image.naturalWidth).map((image) => image.src)
  })
  assert.deepEqual(imageFailures, [])
  await fit()
  await screenshot('collection-light.png')
  await page.getByRole('button', { name: 'Switch to dark mode', exact: true }).click()
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')
  await screenshot('collection-dark.png')

  for (const marker of SURVEY_MARKERS) {
    await go({ marker: marker.id })
    assert.equal(await page.locator('.pv-sheet svg path').count() > 10, true, marker.id)
    await page.getByRole('button', { name: 'About', exact: true }).click()
    await page.getByText('British Columbia · photographic reconstruction', { exact: true }).waitFor()
    const mono = page.getByRole('link', { name: 'Monochrome · SVG', exact: false })
    assert.equal(await mono.getAttribute('href'), `/PofBC/${marker.monoFile}`)
    for (const file of [marker.file, marker.monoFile]) {
      const response = await page.request.get(`${origin}${file}`)
      assert.equal(response.status(), 200, file)
      assert.equal(hash(await response.body()), hash(readFileSync(resolve(root, 'public', file))), `${file}: served bytes`)
      report.downloads.push(file)
    }
    await page.getByRole('tab', { name: 'Crown', exact: true }).click()
    assert.ok(new URL(page.url()).searchParams.get('part') === 'crown', 'part has a shareable URL')
    await page.getByRole('heading', { name: 'The crown on this face', exact: true }).waitFor()
    await page.getByRole('tab', { name: 'Organizations', exact: true }).click()
    await page.getByRole('heading', { name: 'Who this marker relates to', exact: true }).waitFor()
    assert.ok(await page.locator('.pv-panel .pv-link-card').count() > 0, marker.id)
    report.specimens.push(marker.id)
  }

  // Same face, another specimen: its URL, artwork and provenance all change together.
  await go({ marker: 'legal-1963' })
  await page.getByRole('combobox', { name: 'Variants', exact: true }).click()
  await page.getByRole('option', { name: 'Grand Forks · 1971', exact: true }).click()
  await page.locator('#angular-1971-body').waitFor()
  assert.equal(new URL(page.url()).searchParams.get('marker'), 'legal-1971')
  await page.getByRole('button', { name: 'About', exact: true }).click()
  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Monochrome · SVG', exact: false }).click()
  const download = await downloadPromise
  const downloaded = resolve(output, download.suggestedFilename())
  await download.saveAs(downloaded)
  assert.equal(hash(readFileSync(downloaded)), hash(readFileSync(resolve(root, 'public', SURVEY_MARKERS.find(({ id }) => id === 'legal-1971').monoFile))))

  await go({ marker: 'legal-2000-srw', part: 'organizations' })
  await page.getByRole('link', { name: /^Office of the Surveyor General · Crown Land Registry Services/ }).click()
  await page.locator('.gov-survey-markers').waitFor()
  const historicalUrl = new URL(page.url())
  assert.equal(historicalUrl.searchParams.get('year'), '2000')
  assert.equal(historicalUrl.searchParams.get('node'), 'ministry-of-environment-lands-and-parks-1991')
  await screenshot('historical-organization.png')
  await page.locator('.gov-survey-markers').getByRole('link', { name: /Legal Survey · SRW, 2000/ }).click()
  await page.locator('#legal-2000-srw-body').waitFor()
  await page.getByRole('tab', { name: 'Organizations', exact: true }).click()
  await page.getByRole('link', { name: /^Surveyor General, LTSA/ }).click()
  await page.locator('.gov-survey-markers').waitFor()
  assert.equal(new URL(page.url()).searchParams.get('mode'), 'related')
  assert.equal(new URL(page.url()).searchParams.get('node'), 'land-title-and-survey-authority')
  assert.equal(await page.locator('.gov-survey-markers a[href*="marker="]').count(), SURVEY_MARKERS.filter(({ kind }) => kind === 'Legal survey').length)
  await screenshot('ltsa-organization.png')

  await go({ marker: 'legal-1951', part: 'evidence' })
  await screenshot('historical-detail.png')
  await page.getByRole('button', { name: 'Export', exact: true }).click()
  await page.getByRole('button', { name: /^SVG/ }).click()
  const exportedPromise = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Download', exact: true }).click()
  const exported = await exportedPromise
  const exportedPath = resolve(output, 'viewer-export.svg')
  await exported.saveAs(exportedPath)
  const exportedSvg = readFileSync(exportedPath, 'utf8')
  assert.match(exportedSvg, /<path\b/)
  assert.doesNotMatch(exportedSvg, /<(text|image)\b/)
  report.viewerExport = exported.suggestedFilename()

  await page.setViewportSize({ width: 390, height: 844 })
  await go()
  await fit()
  await screenshot('collection-mobile.png')
  await page.locator('.posters__card[href*="marker=legal-2000-srw"]').click()
  await page.locator('#legal-2000-srw-body').waitFor()
  await page.getByRole('tab', { name: 'Organizations', exact: true }).click()
  await fit()
  await page.getByRole('heading', { name: 'Who this marker relates to', exact: true }).waitFor()
  await screenshot('detail-mobile.png')
  await page.getByRole('button', { name: 'Back to all survey markers', exact: true }).click()
  await page.locator('dialog[open]').waitFor({ state: 'detached' })
  assert.equal(new URL(page.url()).searchParams.get('marker'), null)
  await page.goForward()
  await page.locator('.pv-sheet svg').waitFor()
  assert.equal(new URL(page.url()).searchParams.get('marker'), 'legal-2000-srw')
  assert.equal(new URL(page.url()).searchParams.get('part'), 'organizations')
  await page.goBack()
  await page.locator('dialog[open]').waitFor({ state: 'detached' })
  assert.equal(new URL(page.url()).searchParams.get('marker'), null)
  assert.deepEqual(report.errors, [])
  console.log(`Checked ${report.specimens.length} specimens, ${report.downloads.length} source downloads, viewer SVG export, variants, historical/current organization round trips, mobile layout and Back navigation.`)
} catch (error) {
  report.failure = String(error.stack ?? error)
  if (page) await page.screenshot({ path: resolve(output, 'failure.png'), fullPage: true }).catch(() => {})
  throw error
} finally {
  writeFileSync(resolve(output, 'report.json'), JSON.stringify(report, null, 2) + '\n')
  await browser?.close()
  await server.close()
}
