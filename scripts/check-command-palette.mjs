// Drives the site-wide search (src/site/search) in Chromium, kind by kind.
//
// For every kind of record the palette lists (searchSources.js) it opens the palette with the
// keyboard, types a real record's title, narrows to that kind, opens the record, and checks that the
// address names the record and that the page which opens shows it, with no console error. It also
// checks the shortcut and the buttons from the generator, the gallery and the government view, the
// arrow keys, Escape, the people lookup, outside links, a ministry handed to the generator, a second
// gallery result opened from inside the gallery, a phone-sized screen and the dark theme.
//
// Runs against a temporary Vite server unless a URL is supplied:
//   node scripts/check-command-palette.mjs [http://localhost:5173/] [--shots DIR]

import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const require = createRequire(import.meta.url)
let chromium
try { ({ chromium } = require('playwright')) } catch { ({ chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright')) }

const args = process.argv.slice(2)
const shotsAt = args.indexOf('--shots')
const shots = shotsAt >= 0 ? args[shotsAt + 1] : null
const supplied = args.find((arg, at) => /^https?:/.test(arg) && (shotsAt === -1 || at !== shotsAt + 1))
if (shots) mkdirSync(shots, { recursive: true })

let server = null
let base = supplied
if (!base) {
  const { createServer } = await import('vite')
  server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0 } })
  await server.listen()
  base = server.resolvedUrls.local[0]
}

const browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {})
const failures = []
const fail = (message) => { failures.push(message); console.log(`  ✗ ${message}`) }
const pass = (message) => console.log(`  ✓ ${message}`)

const open = async (query = '', options = {}) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 860 }, ...options })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(String(error)))
  page.on('console', (message) => { if (message.type() === 'error' && !/Failed to load resource|favicon/.test(message.text())) errors.push(message.text()) })
  await page.goto(new URL(query, base).href, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('[data-search-trigger]')
  return { context, page, errors }
}

const palette = (page) => page.locator('dialog.command-palette')
const input = (page) => page.locator('dialog.command-palette input')
const openPalette = async (page) => {
  await page.keyboard.press('Control+k')
  await palette(page).waitFor({ state: 'visible' })
}
/** Every catalogue in, none failed. */
const loaded = async (page) => {
  await page.waitForFunction(() => {
    const status = document.querySelector('dialog.command-palette [role="status"]')?.textContent ?? ''
    return status && !/Loading/.test(status)
  }, null, { timeout: 90_000 })
  const status = await page.locator('dialog.command-palette [role="status"]').textContent()
  assert.ok(!/could not load/.test(status), `a catalogue failed: ${status}`)
  return status
}
const fold = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[’'‘`]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

// ── 1. Opening and closing ───────────────────────────────────────────────────────────────────────
console.log('Opening and closing')
{
  const { context, page, errors } = await open('')
  await openPalette(page)
  assert.ok(await input(page).evaluate((node) => node === document.activeElement), 'the box has the focus')
  pass('Ctrl+K opens the palette with the box focused')
  const status = await loaded(page)
  pass(`every catalogue loads: ${status.trim()}`)
  const sections = await page.locator('dialog.command-palette [role="option"][data-type="sections"]').count()
  assert.ok(sections >= 30, `with nothing typed it lists the sections (${sections})`)
  pass(`with nothing typed it lists the ${sections} sections`)
  await page.keyboard.press('Escape')
  await palette(page).waitFor({ state: 'detached' })
  pass('Escape closes it')
  await page.locator('[data-search-trigger]').first().click()
  await palette(page).waitFor({ state: 'visible' })
  pass('the masthead button opens it')
  await page.keyboard.press('Control+k')
  await palette(page).waitFor({ state: 'detached' })
  pass('Ctrl+K again closes it')
  await page.keyboard.press('Meta+k')
  await palette(page).waitFor({ state: 'visible' })
  pass('Cmd+K opens it')

  // Arrow keys move the chosen result; Enter opens it.
  await input(page).fill('flags')
  await page.waitForSelector('dialog.command-palette [role="option"][data-type="sections"][data-record="flags"]')
  const first = await page.locator('dialog.command-palette [role="option"][aria-selected="true"]').getAttribute('data-record')
  await page.keyboard.press('ArrowDown')
  const second = await page.locator('dialog.command-palette [role="option"][aria-selected="true"]').getAttribute('id')
  await page.keyboard.press('ArrowUp')
  const back = await page.locator('dialog.command-palette [role="option"][aria-selected="true"]').getAttribute('data-record')
  assert.equal(back, first)
  assert.ok(second.endsWith('-1'), 'Down moves to the second result')
  assert.equal(await input(page).getAttribute('aria-activedescendant'), await page.locator('dialog.command-palette [role="option"][aria-selected="true"]').getAttribute('id'))
  pass('Up and Down move the chosen result, and the box names it to a screen reader')
  assert.equal(first, 'flags', 'the section named exactly comes first')
  await page.keyboard.press('Enter')
  await page.waitForFunction(() => new URLSearchParams(location.search).get('view') === 'flags')
  await palette(page).waitFor({ state: 'detached' })
  pass('Enter opens the chosen result (Flags)')
  assert.deepEqual(errors, [])
  await context.close()
}

// ── 2. Every kind of record ──────────────────────────────────────────────────────────────────────
console.log('Every kind of record')
{
  const { context, page, errors } = await open('')
  // The kinds and one real record of each, read from the same module the palette reads.
  const kinds = await page.evaluate(async () => {
    const { SEARCH_SOURCES } = await import('/src/site/search/searchSources.js')
    const out = []
    for (const source of SEARCH_SOURCES) {
      const records = await source.load()
      const ids = new Set(records.map((record) => record.id))
      // A record whose title is its own, so the page it opens can be recognized by it.
      const titles = new Map()
      for (const record of records) titles.set(record.title, (titles.get(record.title) ?? 0) + 1)
      const sample = records.find((record) => record.title.length >= 6 && titles.get(record.title) === 1 && /^[\p{L}\p{N}]/u.test(record.title)) ?? records[0]
      out.push({ id: source.id, label: source.label, view: source.view, count: records.length, unique: ids.size, sample, untitled: records.filter((record) => !record.title).length, placeless: records.filter((record) => !record.to && !record.href && !record.generator).length })
    }
    return out
  })
  await openPalette(page)
  await loaded(page)
  await page.keyboard.press('Escape')

  // What a destination shows when it is not simply the record's title.
  const shown = {
    'gallery-marks': (record) => record.subtitle.split(' · ')[0],
    // The Airports list names a facility as its operator does; its identifier is the same in both.
    airports: (record) => record.subtitle.split(' · ')[0],
    // A minister opens the ministry in the year they held it, as the government view's own search
    // does; the page shows that portfolio, and the minister who held it at the year's end.
    ministers: (record) => record.subtitle.split(',')[0]
  }
  // PALETTE_KINDS=posters,publications narrows a run to those kinds, in that order of the list.
  const only = process.env.PALETTE_KINDS?.split(',')
  for (const kind of kinds.filter(({ id }) => !only || only.includes(id))) {
    const { sample } = kind
    try {
      assert.ok(kind.count > 0, 'has records')
      assert.equal(kind.untitled, 0, 'every record has a title')
      assert.equal(kind.placeless, 0, 'every record leads somewhere')
      await openPalette(page)
      await input(page).fill(sample.title)
      const chip = page.locator(`dialog.command-palette .command-palette__type[data-type="${kind.id}"]`)
      await chip.waitFor({ state: 'visible', timeout: 15_000 })
      await chip.click()
      const option = page.locator(`dialog.command-palette [role="option"][data-type="${kind.id}"]`).filter({ has: page.locator(`xpath=self::*[@data-record=${JSON.stringify(sample.id)}]`) })
      await option.first().waitFor({ state: 'visible', timeout: 15_000 })
      const others = await page.locator('dialog.command-palette [role="option"]').evaluateAll((nodes, id) => nodes.filter((node) => node.dataset.type !== id).length, kind.id)
      assert.equal(others, 0, 'the chosen kind is the only kind listed')

      if (sample.href) {
        assert.equal(await option.first().getAttribute('href'), sample.href)
        assert.equal(await option.first().getAttribute('target'), '_blank')
        await page.keyboard.press('Escape')
        pass(`${kind.label} (${kind.count}): “${sample.title}” is an outside link, opened in a new tab`)
        continue
      }
      const before = errors.length
      await option.first().click()
      await palette(page).waitFor({ state: 'detached' })
      const params = Object.fromEntries(new URLSearchParams(new URL(page.url()).search))
      if (sample.generator) {
        assert.equal(params.view, undefined, 'the generator has no view parameter')
        await page.waitForFunction((name) => document.body.innerText.toLowerCase().includes(name.toLowerCase().replace(/^ministry of /, '')), sample.title, { timeout: 15_000 })
        pass(`${kind.label} (${kind.count}): “${sample.title}” opens in the generator`)
        continue
      }
      // The address names the record (a view may add to its place; a moved collection changes view).
      const moved = params.view !== sample.to.view
      if (!moved) for (const [key, value] of Object.entries(sample.to)) assert.equal(params[key], String(value), `the address carries ${key}=${value} (got ${JSON.stringify(params)})`)
      const wanted = fold((shown[kind.id] ?? ((record) => record.title))(sample))
      await page.waitForFunction((text) => {
        const fold = (value) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[’'‘`]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
        const fields = [...document.querySelectorAll('input, textarea')].map((node) => node.value).join(' ')
        return fold(`${document.body.innerText} ${document.title} ${fields}`).includes(text)
      }, wanted, { timeout: 30_000 })
      assert.deepEqual(errors.slice(before), [], 'no console error')
      pass(`${kind.label} (${kind.count}): “${sample.title}” → ${new URL(page.url()).search}${moved ? ' (moved)' : ''}`)
    } catch (error) {
      fail(`${kind.label}: “${sample?.title}” (${sample?.id}) — ${String(error.message).split('\n')[0]} [${new URL(page.url()).search}]`)
      if (process.env.PALETTE_DEBUG) console.log(String(error.message).slice(0, 1500))
      if (shots) await page.screenshot({ path: join(shots, `fail-${kind.id}.png`) })
      if (await palette(page).count()) await page.keyboard.press('Escape')
    }
  }
  await context.close()
}

// ── 3. People, by name ───────────────────────────────────────────────────────────────────────────
console.log('People in salary disclosures')
{
  const { context, page, errors } = await open('?view=salaries')
  await openPalette(page)
  await input(page).fill('smith john')
  const person = page.locator('dialog.command-palette [role="option"][data-type="salary-people"]').first()
  try {
    await person.waitFor({ state: 'visible', timeout: 60_000 })
    const name = (await person.locator('.command-palette__title').textContent()).trim()
    assert.match(fold(name), /smith/)
    await person.click()
    await page.waitForFunction(() => new URLSearchParams(location.search).get('view') === 'salaries' && new URLSearchParams(location.search).get('q'))
    const q = new URLSearchParams(new URL(page.url()).search).get('q')
    assert.equal(q, name)
    await page.waitForFunction((text) => document.body.innerText.toLowerCase().includes(text.toLowerCase()), name.split(/[ ,]/)[0], { timeout: 30_000 })
    assert.deepEqual(errors, [])
    pass(`a name is looked up in its own file: “${name}” opens the salaries search for it`)
  } catch (error) { fail(`people: ${String(error.message).split('\n')[0]}`) }
  await context.close()
}

// ── 4. From inside the gallery and the government view ───────────────────────────────────────────
console.log('From the gallery and the government view')
{
  const { context, page, errors } = await open('?view=gallery&logos=bc-hydro')
  await page.waitForFunction(() => /BC Hydro/.test(document.body.innerText))
  await openPalette(page)
  assert.ok(await input(page).evaluate((node) => node === document.activeElement))
  pass('in the gallery, Ctrl+K opens the site search rather than the gallery’s own box')
  await input(page).fill('Okanagan University College')
  const subject = page.locator('dialog.command-palette [role="option"][data-type="identity-subjects"][data-record="okanagan-university-college"]')
  await subject.waitFor({ state: 'visible', timeout: 60_000 })
  await subject.click()
  try {
    await page.waitForFunction(() => new URLSearchParams(location.search).get('subject') === 'okanagan-university-college' && /17 March 2004/.test(document.body.innerText), null, { timeout: 20_000 })
    pass('a register subject chosen from inside the gallery replaces the page (Okanagan University College, with its history)')
  } catch (error) { fail(`gallery to gallery: ${String(error.message).split('\n')[0]} [${new URL(page.url()).search}]`) }
  // The slash key still reaches the gallery's own search box.
  await page.keyboard.press('/')
  try {
    await page.waitForFunction(() => document.activeElement?.matches?.('.gallery__search input'), null, { timeout: 10_000 })
    pass('the slash key focuses the gallery’s own search box')
  } catch (error) { fail(`gallery slash key: ${String(error.message).split('\n')[0]}`) }
  assert.deepEqual(errors, [])
  await context.close()
}
for (const [name, query] of [['the government diagram', '?view=government'], ['related bodies', '?view=government&mode=related'], ['the budget', '?view=government&mode=budget'], ['money flows', '?view=government&mode=money']]) {
  const { context, page, errors } = await open(query)
  try {
    await page.locator('[data-search-trigger]').first().click()
    await palette(page).waitFor({ state: 'visible' })
    await page.keyboard.press('Escape')
    await palette(page).waitFor({ state: 'detached' })
    await openPalette(page)
    await input(page).fill('Rule of the Road')
    const poster = page.locator('dialog.command-palette [role="option"][data-type="posters"]').first()
    await poster.waitFor({ state: 'visible', timeout: 60_000 })
    await poster.click()
    await page.waitForFunction(() => new URLSearchParams(location.search).get('view') === 'posters' && /Rule of the Road/.test(document.body.innerText), null, { timeout: 30_000 })
    const params = new URLSearchParams(new URL(page.url()).search)
    assert.ok(!params.has('mode') && !params.has('node'), 'the government view’s place is left behind')
    assert.deepEqual(errors, [])
    pass(`from ${name}: its button and Ctrl+K open the palette, and a poster opens in Posters`)
  } catch (error) { fail(`from ${name}: ${String(error.message).split('\n')[0]}`) }
  await context.close()
}

// ── 5. A phone, and the dark theme ───────────────────────────────────────────────────────────────
console.log('A phone and the dark theme')
for (const [name, options] of [['phone', { viewport: { width: 390, height: 780 }, hasTouch: true }], ['dark', { colorScheme: 'dark' }], ['light', {}]]) {
  const { context, page, errors } = await open('?view=police', options)
  try {
    await page.locator('[data-search-trigger]').first().click()
    await palette(page).waitFor({ state: 'visible' })
    await loaded(page)
    await input(page).fill('okanagan')
    await page.waitForSelector('dialog.command-palette [role="option"]')
    const box = await page.locator('.command-palette__box').boundingBox()
    const { width, height } = page.viewportSize()
    assert.ok(box.x >= 0 && box.x + box.width <= width + 0.5, `the palette fits the width (${box.x}–${box.x + box.width} of ${width})`)
    assert.ok(box.y >= 0 && box.y + box.height <= height + 0.5, `the palette fits the height (${box.y}–${box.y + box.height} of ${height})`)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true, 'the page does not scroll sideways')
    if (shots) await page.screenshot({ path: join(shots, `palette-${name}.png`) })
    assert.deepEqual(errors, [])
    pass(`${name}: the palette fits the screen (${Math.round(box.width)}×${Math.round(box.height)})`)
  } catch (error) { fail(`${name}: ${String(error.message).split('\n')[0]}`) }
  await context.close()
}

await browser.close()
await server?.close()
if (failures.length) {
  console.error(`\n${failures.length} failed:\n${failures.map((line) => `  ${line}`).join('\n')}`)
  process.exit(1)
}
console.log('\nThe site-wide search opens every kind of record.')
