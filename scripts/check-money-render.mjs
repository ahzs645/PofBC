// Drives the Money flows mode (?view=government&mode=money) in Chromium: each perspective renders
// without a console error, going to another organization keeps the year (and the trail leads back),
// choosing a row opens evidence that cites its source, a shared link restores after a reload, a
// missing schedule reads as not collected (once), a grants schedule is labelled as grants, the
// organization and its first row are on the first screen of a phone and a laptop, a phone's evidence
// opens in the bottom sheet with the row in sight, its targets are at least 44px, the page fits a
// 320px phone, and leaving the view leaves the mode's parameters behind. On a 320×568 phone the first
// row is on the first screen and the evidence's Explore action is inside the half-open sheet; on a
// laptop the skip link reaches the first row in one keypress and a row chosen from the keyboard puts
// the focus on its evidence; a band too thin to draw to scale is a dashed line, said so beside the
// diagram; and the wide accounts chart is two separate stacks of rows, with no ribbon between them. Runs against a temporary
// Vite server unless a URL is supplied.
// Requires Playwright and Chromium, like check-segmented-controls.mjs.
//
//   npm run check:money-render -- [http://localhost:5173/dev/data] [--shots <folder>]
//
// CHROMIUM_EXECUTABLE_PATH, when set, is the browser to launch (an installed Chrome).

import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const args = process.argv.slice(2)
const shotsAt = args.indexOf('--shots')
const shots = shotsAt >= 0 ? args[shotsAt + 1] : null
const address = args.find((arg, at) => !arg.startsWith('--') && at !== shotsAt + 1)
const require = createRequire(import.meta.url)
let chromium
try {
  ({ chromium } = require('playwright'))
} catch {
  console.error('Install Playwright and its Chromium browser to run this check.')
  process.exit(1)
}

// Cases chosen from the data, so the check follows the research rather than guessing.
const y2425 = JSON.parse(readFileSync('public/money/2024-25.json', 'utf8'))
const { MONEY_NODES } = await import('../src/government/moneyIndex.js')
const hydroEdge = y2425.edges.find((edge) => edge.schedule === 'suppliers:northern-health:2024-25' && edge.to === 'bc-hydro')
const notCollected = Object.entries(MONEY_NODES).find(([, node]) => node.t === 'body' && !node.sp && !node.gp && node.sr)[0]
assert.ok(hydroEdge, 'Northern Health 2024-25 lists BC Hydro')

const checks = []
const failures = []
const check = async (name, run) => {
  try {
    await run()
    checks.push(name)
  } catch (error) {
    failures.push(`${name}: ${process.env.VERBOSE ? error.message : error.message.split('\n')[0]}`)
  }
}

let server
let browser
let cache
try {
  let base = address
  if (!base) {
    const { createServer } = await import('vite')
    cache = mkdtempSync(join(tmpdir(), 'pofbc-money-'))
    server = await createServer({ cacheDir: cache, logLevel: 'error', server: { host: '127.0.0.1', port: 0 } })
    await server.listen()
    base = new URL('dev/data', server.resolvedUrls.local[0]).href
  }
  browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {})
  const urlFor = (params) => {
    const url = new URL(base)
    url.search = new URLSearchParams({ view: 'government', mode: 'money', ...params }).toString()
    return url.href
  }
  /** A page that records console errors and uncaught exceptions; `touch` is a phone (touch, mobile, 2x). */
  const open = async ({ width = 1280, height = 900, colorScheme = 'light', touch = false } = {}) => {
    const context = await browser.newContext({ viewport: { width, height }, colorScheme, ...(touch ? { hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : {}) })
    const page = await context.newPage()
    page.setDefaultTimeout(15_000)
    const errors = []
    page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
    page.on('pageerror', (error) => errors.push(String(error)))
    const close = page.close.bind(page)
    page.close = async () => { await close(); await context.close() }
    return { page, errors }
  }
  const params = (page) => Object.fromEntries(new URL(page.url()).searchParams)
  const NH = { fy: '2024-25', node: 'northern-health' }
  const evidencePanel = ':is(.gov-flows__panel, .gov-sheet) .gov-flows__evidence'
  const hydroRow = '.gov-flows__row:has(.gov-flows__row-name:text-is("British Columbia Hydro and Power Authority"))'

  for (const [measure, heading, ready] of [
    ['overview', '#money-overview-title', '.gov-flows__row'],
    ['transfers', '#money-flow-title', '.gov-flows__row'],
    ['accounts', '#money-accounts-title', '.gov-flows__stack .gov-flows__row, .gov-flows__empty'],
    ['suppliers', '#money-flow-title', '.gov-flows__band']
  ]) {
    await check(`Northern Health 2024-25, ${measure}: renders with no console error`, async () => {
      const { page, errors } = await open()
      try {
        await page.goto(urlFor({ ...NH, measure }))
        await page.locator(heading).waitFor()
        await page.locator(ready).first().waitFor()
        await page.waitForTimeout(300)
        assert.deepEqual(errors, [])
      } finally { await page.close() }
    })
  }

  await check('BC Hydro is reachable from Northern Health’s supplier payments, by the row’s arrow and by the evidence, keeping the year', async () => {
    const { page, errors } = await open()
    try {
      await page.goto(urlFor({ ...NH, measure: 'suppliers', dir: 'out' }))
      const row = page.locator(hydroRow).first()
      await row.hover()
      await row.locator('.gov-flows__hop').click()
      await page.locator('#money-org-title', { hasText: 'British Columbia Hydro and Power Authority' }).waitFor()
      let now = params(page)
      assert.equal(now.node, 'bc-hydro')
      assert.equal(now.fy, '2024-25')
      assert.equal(now.measure, 'suppliers')
      // The trail leads back, as Back does.
      await page.locator('.gov-flows__trail-step', { hasText: 'Northern Health Authority' }).click()
      await page.locator('#money-org-title', { hasText: 'Northern Health Authority' }).waitFor()
      assert.equal(params(page).node, 'northern-health')
      await page.locator(hydroRow).first().locator('.gov-flows__row-main').click()
      await page.locator(`${evidencePanel} .gov-flows__explore`).click()
      await page.locator('#money-org-title', { hasText: 'British Columbia Hydro and Power Authority' }).waitFor()
      now = params(page)
      assert.equal(now.node, 'bc-hydro')
      assert.equal(now.fy, '2024-25')
      assert.equal(now.edge, undefined)
      assert.deepEqual(errors, [])
    } finally { await page.close() }
  })

  await check('choosing a row opens its evidence, with the source link and its page and row', async () => {
    const { page, errors } = await open()
    try {
      await page.goto(urlFor({ ...NH, measure: 'suppliers', dir: 'out' }))
      await page.locator('.gov-flows__row-main').first().click()
      const panel = page.locator(evidencePanel)
      await panel.waitFor()
      const href = await panel.locator('.gov-flows__source a[href*="#page="]').first().getAttribute('href')
      assert.match(href, /^https:\/\/.+\.pdf#page=\d+$/)
      assert.match(await panel.innerText(), /PDF page \d+, row \d+ of the schedule/)
      assert.match(await panel.innerText(), /payment to a supplier for goods or services/)
      assert.match(params(page).edge ?? '', /^suppliers:northern-health:2024-25~\d+$/)
      // Escape closes it and gives focus back to the row.
      await page.keyboard.press('Escape')
      await page.waitForFunction(() => !new URL(location.href).searchParams.get('edge'))
      assert.equal(await page.evaluate(() => document.activeElement?.hasAttribute('data-row-main')), true)
      assert.deepEqual(errors, [])
    } finally { await page.close() }
  })

  await check('a shared link with a comparison, per $100 and an open edge restores after a reload', async () => {
    const { page, errors } = await open()
    try {
      const shared = { ...NH, measure: 'suppliers', dir: 'out', vs: '2023-24', per100: '1', edge: `${hydroEdge.schedule}~${hydroEdge.row}` }
      await page.goto(urlFor(shared))
      for (const pass of ['first load', 'reload']) {
        if (pass === 'reload') await page.reload()
        await page.locator('.gov-flows__compare').waitFor()
        await page.locator(evidencePanel).waitFor()
        const now = params(page)
        for (const [key, value] of Object.entries(shared)) assert.equal(now[key], value, `${pass}: ${key}`)
        await page.locator('.gov-flows__chip', { hasText: 'Per $100' }).waitFor()
        await page.locator('.gov-flows__chip', { hasText: 'Compared with 2023-24' }).waitFor()
        assert.match(await page.locator('.gov-flows__compare').innerText(), /2023-24/)
        assert.match(await page.locator('.gov-flows__evidence-amount').innerText(), new RegExp(hydroEdge.amount.toLocaleString('en-CA')))
      }
      // The table is part of the address too.
      await page.goto(urlFor({ ...NH, measure: 'suppliers', dir: 'out', show: 'table' }))
      await page.locator('table.gov-flows__table').first().waitFor()
      assert.equal(await page.locator('.gov-flows__ribbons').count(), 0)
      assert.deepEqual(errors, [])
    } finally { await page.close() }
  })

  await check(`an organization with no supplier schedule (${notCollected}) shows the not-collected state, said once`, async () => {
    const { page, errors } = await open()
    try {
      await page.goto(urlFor({ fy: '2024-25', node: notCollected, measure: 'suppliers', dir: 'out' }))
      const state = page.locator('.gov-flows__empty[data-state="not-collected"]')
      await state.waitFor()
      assert.match(await state.innerText(), /not collected for this organization[\s\S]*does not mean it paid nobody/)
      assert.equal(await page.locator('.gov-flows__band, .gov-flows__row').count(), 0)
      assert.equal((await page.locator('body').innerText()).match(/does not mean it paid nobody/g).length, 1)
      assert.deepEqual(errors, [])
    } finally { await page.close() }
  })

  await check('a grants schedule is its own group, labelled as grants and contributions, in its real period', async () => {
    const { page, errors } = await open()
    try {
      await page.goto(urlFor({ fy: '2024-25', node: 'city-of-prince-george', measure: 'suppliers', dir: 'out' }))
      const group = page.locator('.gov-flows__group[data-kind="grant"]')
      await group.locator('.gov-flows__band').first().waitFor()
      assert.equal(await group.locator('.gov-flows__group-title').innerText(), 'Grants and contributions paid · 2024')
      assert.equal(await group.locator('.gov-flows__figure-line').innerText(), 'Grants paid, cash · 1 Jan 2024 – 31 Dec 2024')
      assert.match(await group.locator('.gov-flows__total').innerText(), /^\$687,000\.00 to \d+ recipients? the site holds · its own grants schedule$/)
      assert.equal(await page.locator('.gov-flows__group[data-kind="supplier-payment"] .gov-flows__figure-line').innerText(), 'Cash paid · 1 Jan 2024 – 31 Dec 2024')
      assert.doesNotMatch(await page.locator('.gov-flows__stage').innerText(), /2024-grants/)
      if (shots) {
        mkdirSync(shots, { recursive: true })
        await group.scrollIntoViewIfNeeded()
        await page.screenshot({ path: join(shots, 'grants-group-light-1280.png'), fullPage: true })
      }
      await group.locator('.gov-flows__row-main').first().click()
      const panel = page.locator(evidencePanel)
      await panel.waitFor()
      assert.match(await panel.innerText(), /Grant or contribution paid: cash during the period/)
      assert.match(await panel.innerText(), /not a payment for goods or services/)
      assert.deepEqual(errors, [])
    } finally { await page.close() }
  })

  if (shots) {
    await check('screenshot: UNBC’s suppliers and grants', async () => {
      const { page } = await open()
      try {
        await page.goto(urlFor({ fy: '2024-25', node: 'university-of-northern-bc', measure: 'suppliers', dir: 'out' }))
        await page.locator('.gov-flows__group[data-kind="grant"] .gov-flows__band').first().waitFor()
        await page.screenshot({ path: join(shots, 'unbc-suppliers-light-1280.png'), fullPage: true })
      } finally { await page.close() }
    })
  }

  for (const [width, height, touch] of [[320, 568, true], [390, 844, true], [1280, 800, false]]) {
    await check(`${width}×${height}: the organization and its first row are on the first screen`, async () => {
      const { page, errors } = await open({ width, height, touch })
      try {
        await page.goto(urlFor({ ...NH, measure: 'suppliers', dir: 'out' }))
        const row = page.locator('.gov-flows__row').first()
        await row.waitFor()
        await page.waitForTimeout(300)
        const box = await row.boundingBox()
        assert.ok(box.y >= 0 && box.y + Math.min(box.height, 40) <= height, `the first row starts ${Math.round(box.y)}px down a ${height}px screen`)
        const title = await page.locator('#money-org-title').boundingBox()
        assert.ok(title.y + title.height <= height, 'the organization’s name is on the first screen')
        assert.deepEqual(errors, [])
      } finally { await page.close() }
    })
  }

  await check('a 320×568 phone: every row and toolbar target is at least 44px, and the Explore action is inside the sheet as it opens', async () => {
    const { page, errors } = await open({ width: 320, height: 568, touch: true })
    try {
      await page.goto(urlFor({ ...NH, measure: 'suppliers', dir: 'out' }))
      await page.locator('.gov-flows__group .gov-flows__row').first().waitFor()
      const small = await page.evaluate(() => [...document.querySelectorAll('.gov-flows__row-main, .gov-flows__hop, .gov-flows__bar button, .gov-flows__stage-head button, .gov-breadcrumb button')]
        .filter((element) => element.getClientRects().length)
        .map((element) => { const box = element.getBoundingClientRect(); return { label: element.getAttribute('aria-label') ?? element.textContent.trim(), size: Math.round(Math.min(box.width, box.height)) } })
        .filter((target) => target.size < 44))
      assert.deepEqual(small, [])
      // The coverage is still in the page, below the rows, and the header links to it (rule E).
      await page.locator('#money-coverage .gov-flows__reading').waitFor()
      assert.equal(await page.locator('.gov-flows__org-line a[href="#money-coverage"]').count(), 1)
      await page.locator('.gov-flows__group .gov-flows__row-main').first().tap()
      const explore = page.locator('.gov-sheet .gov-flows__explore')
      await explore.waitFor()
      await page.waitForTimeout(600)
      const box = await explore.boundingBox()
      const sheet = await page.locator('.gov-sheet').boundingBox()
      assert.ok(box.y >= sheet.y && box.y + box.height <= 568, `Explore is at ${Math.round(box.y)}–${Math.round(box.y + box.height)} in a sheet from ${Math.round(sheet.y)} on a 568px screen`)
      await explore.tap()
      await page.waitForFunction(() => new URL(location.href).searchParams.get('node') !== 'northern-health')
      assert.deepEqual(errors, [])
    } finally { await page.close() }
  })

  await check('the keyboard: the skip link reaches the first row, a row chosen with Enter puts the focus on its evidence, Tab reaches Explore and Escape returns to the row', async () => {
    const { page, errors } = await open({ width: 1280, height: 800 })
    try {
      await page.goto(urlFor({ ...NH, measure: 'suppliers', dir: 'out' }))
      await page.locator('.gov-flows__band').first().waitFor()
      await page.waitForTimeout(300)
      await page.keyboard.press('Tab')
      assert.equal(await page.evaluate(() => document.activeElement?.className), 'gov-flows__skip', 'the first Tab stop is the skip link')
      await page.keyboard.press('Enter')
      const first = await page.evaluate(() => document.activeElement?.getAttribute('data-row-main'))
      assert.equal(first, await page.locator('.gov-flows__stage [data-row-main]').first().getAttribute('data-row-main'), 'the skip link moves the focus to the first row')
      // Without the skip link the first row is a handful of stops away: the toolbar is one.
      await page.evaluate(() => document.activeElement.blur())
      await page.goto(urlFor({ ...NH, measure: 'suppliers', dir: 'out' }))
      await page.locator('.gov-flows__band').first().waitFor()
      await page.waitForTimeout(300)
      let stops = 0
      while (stops < 30 && !(await page.evaluate(() => document.activeElement?.hasAttribute('data-row-main')))) { await page.keyboard.press('Tab'); stops++ }
      assert.ok(stops <= 8, `the first row is ${stops} Tab stops from the start of the view`)
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Enter')
      await page.waitForFunction(() => document.activeElement?.id === 'money-evidence-title')
      assert.match(await page.evaluate(() => document.activeElement.textContent), /^Evidence: Northern Health Authority to /)
      await page.keyboard.press('Tab')
      assert.match(await page.evaluate(() => document.activeElement?.textContent ?? ''), /^Explore /)
      await page.keyboard.press('Escape')
      await page.waitForFunction(() => !new URL(location.href).searchParams.get('edge'))
      // The focus goes back to the row on the next frame.
      await page.waitForFunction(() => document.activeElement?.hasAttribute('data-row-main'), null, { timeout: 2000 })
      assert.deepEqual(errors, [])
    } finally { await page.close() }
  })

  await check('Health’s transfers listed in full: the smallest are dashed lines, not to scale, and the diagram says so', async () => {
    const { page, errors } = await open({ width: 1280, height: 800 })
    try {
      await page.goto(urlFor({ fy: '2024-25', node: 'ministry-of-health-2011', measure: 'transfers', dir: 'out', all: '1' }))
      await page.locator('.gov-flows__thin').first().waitFor()
      const line = page.locator('.gov-flows__thin .gov-flows__thin-line').first()
      const style = await line.evaluate((element) => { const css = getComputedStyle(element); return { fill: css.fill, dash: css.strokeDasharray, width: parseFloat(css.strokeWidth) } })
      assert.equal(style.fill, 'none')
      assert.notEqual(style.dash, 'none')
      assert.ok(style.width >= 1.5 && style.width < 2, `the line is ${style.width}px`)
      assert.match(await page.locator('.gov-flows__thin-note').innerText(), /too small to draw to scale/)
      // Pointing at its row thickens it and makes it solid.
      const key = await page.locator('.gov-flows__thin').last().evaluate((element) => [...element.parentNode.querySelectorAll('.gov-flows__band, .gov-flows__thin')].indexOf(element))
      await page.locator('.gov-flows__figure .gov-flows__row').nth(key).hover()
      await page.waitForTimeout(300)
      const on = await page.locator('.gov-flows__thin[data-on] .gov-flows__thin-line').evaluate((element) => { const css = getComputedStyle(element); return { dash: css.strokeDasharray, width: parseFloat(css.strokeWidth) } })
      assert.equal(on.dash, 'none')
      assert.ok(on.width >= 3)
      // The to-scale ribbons are still bands; the note is not shown where none is too thin.
      assert.ok(await page.locator('.gov-flows__band').count() > 0)
      await page.goto(urlFor({ ...NH, measure: 'suppliers', dir: 'out' }))
      await page.locator('.gov-flows__band').first().waitFor()
      assert.equal(await page.locator('.gov-flows__thin-note').count(), await page.locator('.gov-flows__thin').count() ? 1 : 0)
      assert.deepEqual(errors, [])
    } finally { await page.close() }
  })

  await check('the wide accounts chart: rows drawn to two separate stacks, revenue and expense, with no ribbon between them', async () => {
    const { page, errors } = await open({ width: 1280, height: 800 })
    try {
      await page.goto(urlFor({ ...NH, measure: 'accounts' }))
      await page.locator('.gov-flows__stack').first().waitFor()
      await page.waitForTimeout(300)
      assert.deepEqual(await page.locator('.gov-flows__stack').evaluateAll((stacks) => stacks.map((stack) => stack.dataset.stack)), ['revenue', 'expense'])
      for (const side of ['revenue', 'expense']) {
        const stack = page.locator(`.gov-flows__stack[data-stack="${side}"]`)
        assert.ok(await stack.locator('.gov-flows__row').count() > 2, `${side} has rows`)
        // Each stack draws only to its own rows: as many ribbons and lines as positive rows, inside its own figure.
        const drawn = await stack.locator('svg .gov-flows__band, svg .gov-flows__thin').count()
        assert.equal(drawn, await stack.locator('.gov-flows__row[data-slot]').count())
        // Categories, not organizations: square marks and no arrow.
        assert.equal(await stack.locator('.gov-flows__hop').count(), 0)
        assert.ok(await stack.locator('.gov-flows__line-mark').count() > 0)
      }
      // Nothing is drawn outside the two stacks' own figures, and no figure spans both.
      assert.equal(await page.locator('.gov-flows__accounts-flow svg.gov-flows__ribbons').count(), 2)
      assert.equal(await page.locator('.gov-flows__stack svg.gov-flows__ribbons').count(), 2)
      assert.match(await page.locator('.gov-flows__surplus').innerText(), /as printed: stated, not drawn/)
      await page.locator('.gov-flows__stack[data-stack="expense"] .gov-flows__row-main').first().click()
      await page.locator('.gov-flows__panel .gov-flows__evidence', { hasText: 'Expense recorded (accrual)' }).waitFor()
      assert.match(params(page).edge, /^exp:0$/)
      assert.deepEqual(errors, [])
    } finally { await page.close() }
  })

  await check('a phone opens the evidence in the bottom sheet, with the row still in sight, and every row and toolbar target is at least 44px', async () => {
    const { page, errors } = await open({ width: 390, height: 844, touch: true })
    try {
      await page.goto(urlFor({ ...NH, measure: 'suppliers', dir: 'out' }))
      await page.locator('.gov-flows__row').first().waitFor()
      const small = await page.evaluate(() => [...document.querySelectorAll('.gov-flows__row-main, .gov-flows__hop, .gov-flows__bar button, .gov-flows__stage-head button')]
        .filter((element) => element.getClientRects().length)
        .map((element) => { const box = element.getBoundingClientRect(); return { label: element.getAttribute('aria-label') ?? element.textContent.trim(), size: Math.round(Math.min(box.width, box.height)) } })
        .filter((target) => target.size < 44))
      assert.deepEqual(small, [])
      const row = page.locator(hydroRow).first()
      await row.locator('.gov-flows__row-main').tap()
      const sheet = page.locator('.gov-sheet')
      await sheet.locator('.gov-flows__evidence').waitFor()
      assert.equal(await page.locator('.gov-flows__panel').count(), 0)
      await page.waitForTimeout(600)
      const rowBox = await row.boundingBox()
      const sheetBox = await sheet.boundingBox()
      assert.ok(rowBox.y >= 0 && rowBox.y + rowBox.height <= sheetBox.y + 1, `the row (${Math.round(rowBox.y)}–${Math.round(rowBox.y + rowBox.height)}) is above the sheet (${Math.round(sheetBox.y)})`)
      await sheet.locator('.gov-flows__explore').waitFor()
      await sheet.getByRole('button', { name: 'Close' }).tap()
      await page.waitForFunction(() => !new URL(location.href).searchParams.get('edge'))
      assert.deepEqual(errors, [])
    } finally { await page.close() }
  })

  for (const [label, place] of [['overview', { fy: '2024-25' }], ['Northern Health suppliers', { ...NH, measure: 'suppliers' }], ['Prince George suppliers and grants', { fy: '2024-25', node: 'city-of-prince-george', measure: 'suppliers' }], ['Health transfers', { fy: '2024-25', node: 'ministry-of-health-2011', measure: 'transfers' }], ['Northern Health accounts', { ...NH, measure: 'accounts' }], ['Northern Health table', { ...NH, measure: 'suppliers', show: 'table' }]]) {
    for (const [width, colorScheme] of [[390, 'light'], [390, 'dark'], [320, 'light']]) {
      await check(`${width}px, ${colorScheme}, ${label}: no horizontal page scroll`, async () => {
        const { page, errors } = await open({ width, height: 844, colorScheme, touch: true })
        try {
          await page.goto(urlFor(place))
          await page.locator(place.node ? '#money-org-title' : '#money-overview-title').waitFor()
          await page.locator('.gov-flows__row, .gov-flows__table, .gov-flows__empty').first().waitFor()
          await page.waitForTimeout(300)
          const { scroll, client } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }))
          assert.ok(scroll <= client + 1, `the page is ${scroll}px wide in a ${client}px viewport`)
          assert.deepEqual(errors, [])
        } finally { await page.close() }
      })
    }
  }

  await check('leaving the view for another leaves the mode’s parameters behind', async () => {
    const { page, errors } = await open()
    try {
      await page.goto(urlFor({ ...NH, measure: 'suppliers', dir: 'out', vs: '2023-24', per100: '1', all: '1', edge: `${hydroEdge.schedule}~${hydroEdge.row}` }))
      await page.locator('.gov-flows__compare').waitFor()
      await page.locator('.gov-breadcrumb .view-switcher__trigger').first().click()
      await page.locator('[role="menuitemradio"]', { hasText: 'Pins' }).first().click()
      await page.waitForURL((url) => url.searchParams.get('view') === 'pins')
      const left = Object.keys(params(page)).filter((key) => ['fy', 'measure', 'dir', 'vs', 'per100', 'all', 'edge', 'data', 'node', 'mode'].includes(key))
      assert.deepEqual(left, [])
      assert.deepEqual(errors, [])
    } finally { await page.close() }
  })
} finally {
  await browser?.close()
  await server?.close()
  if (cache) rmSync(cache, { recursive: true, force: true })
}

for (const failure of failures) console.error(`✖ ${failure}`)
console.log(`Money flows render check: ${checks.length} passed, ${failures.length} failed.`)
if (failures.length) process.exitCode = 1
