// Browser smoke for the built app, including its PlateForge embed and institutional links.
// Run after `npm run build:assets && npx vite build`.
// NODE_PATH may point to Playwright; CHROMIUM_EXECUTABLE_PATH selects an existing browser.
// CARRIER_QA_URL can target an already running production preview. Otherwise this starts one.
// CARRIER_QA_FILTER limits a rerun to check names containing the supplied text.
import assert from 'node:assert/strict'
import { spawn, execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { commissionById } from '../src/gallery/commissionHistory.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const output = process.env.CARRIER_QA_DIR ?? '/tmp/pofbc-carrier-qa'
mkdirSync(output, { recursive: true })
const require = createRequire(import.meta.url)
const { chromium } = require(require.resolve('playwright', {
  paths: [process.env.NODE_PATH, process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, root].filter(Boolean)
}))
const port = Number(process.env.CARRIER_QA_PORT ?? 4178)
const base = new URL(process.env.CARRIER_QA_URL ?? `http://127.0.0.1:${port}/PofBC/`)
const puc = commissionById.get('public-utilities-commission')
const artifact = puc.artifacts.find((entry) => entry.to.view === 'plates')
assert.ok(artifact?.to.specimen, 'PUC history must link to a shared specimen')
// A regression expectation for the supplied object; plate recipes and specimen records stay upstream.
const suppliedSerial = '2-816'
const route = (params) => new URL(`?${new URLSearchParams(params)}`, base).href
const report = {
  checkedAt: new Date().toISOString(),
  pofbcBaseCommit: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(),
  plateforgeCommit: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: join(root, 'vendor/plateforge'), encoding: 'utf8' }).trim(),
  checks: [], screenshots: [], downloads: [], pageErrors: [], requestFailures: []
}
let server, browser, page, serverLog = ''
const check = async (name, run) => {
  if (process.env.CARRIER_QA_FILTER && !name.toLowerCase().includes(process.env.CARRIER_QA_FILTER.toLowerCase())) return
  await run()
  report.checks.push(name)
  console.log(`PASS ${name}`)
}
const screenshot = async (target, name, options = {}) => {
  await target.screenshot({ path: join(output, name), ...options })
  report.screenshots.push(name)
}
const ready = async () => {
  for (let attempt = 0; attempt < 60; attempt++) {
    try { if ((await fetch(base)).ok) return } catch { /* server starting */ }
    if (server?.exitCode !== null && server?.exitCode !== undefined) throw new Error(`Preview exited: ${serverLog}`)
    await new Promise((done) => setTimeout(done, 250))
  }
  throw new Error(`Preview did not become ready: ${serverLog}`)
}

try {
  if (!process.env.CARRIER_QA_URL) {
    assert.ok(existsSync(join(root, 'dist/index.html')), 'Build the production app before this smoke check')
    server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
      cwd: root, env: { ...process.env, BASE_PATH: base.pathname }, stdio: ['ignore', 'pipe', 'pipe']
    })
    server.stdout.on('data', (data) => { serverLog += data })
    server.stderr.on('data', (data) => { serverLog += data })
  }
  await ready()
  browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {}),
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  })
  const context = await browser.newContext({ viewport: { width: 1440, height: 1050 }, colorScheme: 'light', acceptDownloads: true })
  await context.addInitScript(() => localStorage.setItem('pofbc-theme', 'light'))
  page = await context.newPage()
  page.setDefaultTimeout(30000)
  page.on('pageerror', (error) => report.pageErrors.push({ url: page.url(), error: error.message }))
  page.on('requestfailed', (request) => report.requestFailures.push({ url: request.url(), error: request.failure()?.errorText }))

  const open = async (params) => {
    await page.goto(route(params), { waitUntil: 'domcontentloaded' })
    await page.locator(params.view === 'plates' ? (params.plate ? '.plate__panel' : '.directory-tools') : '.gov__panel').waitFor()
  }
  const chooseFilter = async (label, choice) => {
    const field = page.locator('.directory-tools__filter').filter({ has: page.getByText(label, { exact: true }) })
    await field.getByRole('combobox').click()
    await page.getByRole('option', { name: choice, exact: true }).click()
  }
  const cardIds = () => page.locator('a.plates__card').evaluateAll((cards) => cards.map((card) => new URL(card.href).searchParams.get('plate')))
  const waitForParam = (key, value) => page.waitForURL((url) => url.searchParams.get(key) === value)
  const assertSpecimen = async () => {
    await waitForParam('specimen', artifact.to.specimen)
    await assertDrawn()
  }
  const assertDrawn = async () => {
    await page.locator('#plate-field-serial').waitFor()
    assert.equal(await page.locator('#plate-field-serial').inputValue(), suppliedSerial)
    await page.locator('.plate__art-frame svg [aria-label="2-816"]').waitFor({ state: 'attached' })
    await page.locator('.plate__art-frame svg [aria-label="PUBLIC UTILITIES COMMISSION"]').waitFor({ state: 'attached' })
    assert.equal(await page.locator('.plate__invalid').count(), 0)
  }

  await check('Trailer subtype filter separates utility designs and includes the Olympic utility plate', async () => {
    await open({ view: 'plates', family: 'trailer' })
    await chooseFilter('Subtype', 'Utility trailer')
    await waitForParam('subtype', 'trailer-utility')
    await page.locator('a.plates__card[href*="plate=olympic-utility"]').waitFor()
    const ids = await cardIds()
    assert.ok(ids.length > 1)
    assert.ok(ids.every((id) => id.startsWith('trailer-utility-') || id === 'olympic-utility'), ids.join(', '))
    await page.getByRole('button', { name: 'By year', exact: true }).click()
    assert.equal(await page.getByRole('button', { name: 'By year', exact: true }).getAttribute('aria-pressed'), 'true')
    assert.equal(new URL(page.url()).searchParams.get('subtype'), 'trailer-utility')
    await open({ view: 'plates', family: 'trailer', subtype: 'trailer-utility', year: '2008' })
    await page.getByRole('searchbox', { name: 'Search the plates' }).fill('Olympic')
    await page.waitForFunction(() => document.querySelectorAll('a.plates__card').length === 1)
    assert.deepEqual(await cardIds(), ['olympic-utility'])
    await screenshot(page, 'utility-olympic-year.png')
  })

  await check('By-year specimen search finds 2-816 and preserves the search when returning', async () => {
    await open({ view: 'plates', year: String(puc.graphYear) })
    await page.getByRole('searchbox', { name: 'Search the plates' }).fill(suppliedSerial)
    await page.waitForFunction(() => document.querySelectorAll('a.plates__card').length === 1)
    assert.deepEqual(await cardIds(), [artifact.to.plate])
    await page.getByRole('slider', { name: 'Year', exact: true }).press('ArrowRight')
    await waitForParam('year', String(puc.graphYear + 1))
    assert.deepEqual(await cardIds(), [artifact.to.plate])
    await page.getByRole('slider', { name: 'Year', exact: true }).press('ArrowLeft')
    await waitForParam('year', String(puc.graphYear))
    await screenshot(page, 'carrier-year-search.png')
    await page.locator('a.plates__card').click()
    // A design opens on its photographed plate, so there is nothing to copy from the photograph.
    await assertDrawn()
    assert.equal(await page.getByRole('button', { name: 'Use photographed example', exact: true }).count(), 0)
    await page.getByRole('button', { name: 'All plates', exact: true }).click()
    await page.getByRole('searchbox', { name: 'Search the plates' }).waitFor()
    assert.equal(await page.getByRole('searchbox', { name: 'Search the plates' }).inputValue(), suppliedSerial)
    assert.deepEqual(await cardIds(), [artifact.to.plate])
  })

  await check('A decal opens from the list, and a plate opens wearing it', async () => {
    await open({ view: 'plates', section: 'decals' })
    await page.getByRole('searchbox', { name: 'Search the decals' }).fill('1996 pink')
    await page.waitForFunction(() => document.querySelectorAll('a.plates__card').length === 1)
    await page.locator('a.plates__card').click()
    await waitForParam('decal', '1996-pink')
    const photo = page.getByRole('img', { name: 'Photograph of a 1996 · pink decal' })
    assert.equal(await photo.count(), 0, 'The photograph waits behind the "i"')
    await screenshot(page, 'decal.png')
    await page.getByRole('button', { name: 'About this decal', exact: true }).click()
    assert.ok(await photo.evaluate(async (image) => { await image.decode(); return image.naturalWidth }) > 0)
    await page.getByRole('button', { name: 'Close', exact: true }).click()
    await page.locator('a.plates__card[href*="plate=1985-flag"]').first().click()
    await page.locator('#plate-field-decal').filter({ hasText: '1996 (pink)' }).waitFor()
    await page.goBack()
    await page.getByRole('heading', { name: '1996 · pink', exact: true }).waitFor()
  })

  await check('A typed serial takes its dash, and a totem is shown and moved by itself', async () => {
    await open({ view: 'plates', plate: '1926' })
    await page.locator('#plate-field-serial').fill('')
    await page.locator('#plate-field-serial').pressSequentially('20961')
    assert.equal(await page.locator('#plate-field-serial').inputValue(), '20-961')
    await open({ view: 'plates', plate: '1953', model: 'made', show: 'totem' })
    const canvas = page.locator('.plate__model canvas')
    await page.locator('.plate__drawn[data-under] svg [data-art="official-totem"]').waitFor({ state: 'attached' })
    const still = await canvas.evaluate((node) => node.toDataURL())
    const { x, y, width, height } = await canvas.boundingBox()
    await page.mouse.move(x + width / 2, y + height / 2)
    await page.mouse.down({ button: 'right' })
    await page.mouse.move(x + width / 2 + 60, y + height / 2, { steps: 3 })
    await page.mouse.up({ button: 'right' })
    await page.keyboard.press('ArrowLeft')
    assert.notEqual(await canvas.evaluate((node) => node.toDataURL()), still)
    assert.equal(await canvas.evaluate((node) => document.activeElement === node && getComputedStyle(node).outlineStyle), 'none')
    await screenshot(page, 'totem.png')
  })

  let issuerPlace = { view: 'government', year: String(puc.graphYear), node: puc.id }
  await check('Exact specimen link loads its serial, original photograph and issuer route', async () => {
    await open(artifact.to)
    await assertSpecimen()
    await page.locator('#plate-field-serial').fill('13-990')
    await page.getByRole('button', { name: 'Use photographed example', exact: true }).click()
    await assertSpecimen()
    const photo = page.locator('.plate-specimens img')
    await photo.scrollIntoViewIfNeeded()
    const dimensions = await photo.evaluate(async (image) => {
      await image.decode()
      return { width: image.naturalWidth, height: image.naturalHeight, src: image.currentSrc }
    })
    assert.ok(dimensions.width > 0 && dimensions.height > 0)
    assert.equal(new URL(dimensions.src).origin, base.origin, 'photograph must be bundled with the app')
    report.photograph = dimensions
    // What is known of the photograph waits behind its ⓘ.
    await page.getByRole('button', { name: 'About this photograph', exact: true }).click()
    const about = page.getByRole('dialog', { name: 'About this photograph' })
    const issuer = about.getByRole('link').filter({ hasText: 'Public Utilities Commission' })
    const issuerUrl = new URL(await issuer.getAttribute('href'))
    assert.equal(issuerUrl.searchParams.get('view'), 'government')
    assert.equal(issuerUrl.searchParams.get('year'), String(puc.graphYear))
    assert.equal(issuerUrl.searchParams.get('node'), puc.id)
    issuerPlace = Object.fromEntries(issuerUrl.searchParams)
    assert.match(await about.innerText(), /dimensions.*unverified/i)
    await screenshot(page, 'carrier-specimen-evidence.png')
    await page.keyboard.press('Escape')
    await about.waitFor({ state: 'hidden' })
    assert.equal(await page.locator('.plate__panel').count(), 1, 'Escape closes the dialog, not the plate')
    await page.locator('.plate__art-frame').scrollIntoViewIfNeeded()
    await page.evaluate(() => document.fonts.ready)
    await screenshot(page, 'carrier-specimen-desktop.png')
  })

  await check('Browser SVG and PNG exports retain the supplied specimen', async () => {
    await page.getByRole('button', { name: 'Plate options', exact: true }).click()
    for (const kind of ['svg', 'png']) {
      const [download] = await Promise.all([
        page.waitForEvent('download'), page.getByRole('button', { name: kind.toUpperCase(), exact: true }).click()
      ])
      const file = `carrier-specimen.${kind}`
      await download.saveAs(join(output, file))
      assert.equal(await download.failure(), null)
      const bytes = readFileSync(join(output, file))
      if (kind === 'svg') {
        const text = bytes.toString('utf8')
        for (const label of [suppliedSerial, '1972', 'PUBLIC UTILITIES COMMISSION']) assert.ok(text.includes(`aria-label="${label}"`), label)
        // The markup, not the embedded fonts and light, whose base64 can spell anything.
        assert.ok(!/NaN|Infinity/.test(text.replace(/base64,[\w+/=]+/g, '')), 'the drawing has a coordinate that is not a number')
      } else {
        assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
        assert.ok(bytes.readUInt32BE(16) > 0 && bytes.readUInt32BE(20) > 0)
      }
      report.downloads.push({ file, bytes: bytes.length, suggestedFilename: download.suggestedFilename() })
    }
  })

  await check('PUC profile opens both successors and returns to the exact plate specimen', async () => {
    await open(issuerPlace)
    await page.getByRole('heading', { name: puc.name, level: 1, exact: true }).waitFor()
    assert.match(await page.locator('.gov-description .gov-story__step[data-shown]').innerText(), /commercial road transport under the Motor Carrier Act/)
    for (const name of ['British Columbia Energy Commission', 'Motor Carrier Commission']) {
      await page.locator('.gov__panel button.gov-cards__card').filter({ hasText: name }).waitFor()
    }
    await screenshot(page.locator('.gov__panel'), 'puc-history-profile.png')
    await page.locator('.gov__panel button.gov-cards__card').filter({ hasText: 'Motor Carrier Commission' }).click()
    await waitForParam('node', 'motor-carrier-commission')
    await waitForParam('year', '1973')
    await page.getByRole('heading', { name: 'Motor Carrier Commission', level: 1, exact: true }).waitFor()
    await page.locator('.gov__panel button.gov-cards__card').filter({ hasText: 'Passenger Transportation Board' }).click()
    await waitForParam('node', 'sub-passenger-transportation-board')
    await waitForParam('year', '2004')
    await page.getByRole('heading', { name: 'Passenger Transportation Board', level: 1, exact: true }).waitFor()
    await open(issuerPlace)
    await page.locator('.gov__panel button.gov-cards__card').filter({ hasText: 'British Columbia Energy Commission' }).click()
    await waitForParam('node', 'bc-energy-commission')
    await page.getByRole('heading', { name: 'British Columbia Energy Commission', level: 1, exact: true }).waitFor()
    await open(issuerPlace)
    await page.getByRole('link', { name: artifact.label, exact: true }).click()
    await assertSpecimen()
  })

  await check('Specimen controls and source photograph fit a mobile viewport', async () => {
    await page.setViewportSize({ width: 390, height: 844 })
    await open(artifact.to)
    await assertSpecimen()
    const photo = page.locator('.plate-specimens img')
    await photo.scrollIntoViewIfNeeded()
    await photo.evaluate((image) => image.decode())
    const overflow = await page.evaluate(() => ({ viewport: innerWidth, width: document.documentElement.scrollWidth }))
    assert.ok(overflow.width <= overflow.viewport + 2, JSON.stringify(overflow))
    await screenshot(page.locator('.plate-specimens'), 'carrier-specimen-mobile-evidence.png')
    await page.locator('.plate__art-frame').scrollIntoViewIfNeeded()
    await screenshot(page, 'carrier-specimen-mobile.png')
  })
  assert.ok(report.checks.length, 'CARRIER_QA_FILTER must match at least one check')
  assert.deepEqual(report.pageErrors, [], 'browser must not raise unhandled errors')
  console.log(`Completed ${report.checks.length} production-app checks; screenshots and downloads in ${output}`)
} catch (error) {
  report.failure = { message: error.message, stack: error.stack, url: page?.url() }
  if (page) await screenshot(page, 'failure.png').catch(() => {})
  throw error
} finally {
  writeFileSync(join(output, 'report.json'), JSON.stringify(report, null, 2) + '\n')
  if (browser) await browser.close()
  if (server) server.kill('SIGTERM')
}
