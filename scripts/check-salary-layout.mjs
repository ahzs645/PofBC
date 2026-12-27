// Drives the government panel and the Salaries pages in Chromium and fails when anything runs past
// its box: a figure past its tile, a chart past its card, a name past the page. It measures every
// element (scrollWidth over clientWidth) at 320, 390, 768, 1024 and 1280px, the panel's tiles again
// with amounts longer than any disclosed, and that a year chart's labels stay apart and inside it.
// Runs against a temporary Vite server unless a URL is supplied.
// Requires Playwright and Chromium, like check-segmented-controls.mjs.
//
//   npm run check:salary-layout -- [http://localhost:5173/] [--shots <folder>] [--all-bodies]
//
// --all-bodies opens every body with a salary list or a pay total, not only the chosen few.
// CHROMIUM_EXECUTABLE_PATH, when set, is the browser to launch (an installed Chrome).

import { createRequire } from 'node:module'
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { SALARY_INDEX } from '../src/government/salaryIndex.js'
import { PAY_TOTALS } from '../src/government/payTotals.js'
import { governmentIn, PRESENT_YEAR } from '../src/government/snapshot.js'
import { formatTileMoney } from '../src/salaries/money.js'

const args = process.argv.slice(2)
const shotsAt = args.indexOf('--shots')
const shots = shotsAt >= 0 ? args[shotsAt + 1] : null
const address = args.find((arg, at) => !arg.startsWith('--') && (shotsAt < 0 || at !== shotsAt + 1))
const require = createRequire(import.meta.url)
let chromium
try {
  ({ chromium } = require('playwright'))
} catch {
  console.error('Install Playwright and its Chromium browser to run this check.')
  process.exit(1)
}

const WIDTHS = [320, 390, 768, 1024, 1280]

// The bodies whose figures are the longest or the fewest: cents in the median (28 records), billions,
// a median in the millions, one year only, the ministries' shared list, and pay given as a total.
const CHOSEN = ['forestry-innovation-investment', 'provincial-health-services-authority', 'bc-investment-management-corporation', 'columbia-power', 'bc-public-service-agency', 'bc-hydro', 'michael-smith-health-research-bc', 'viasport-bc']
const bodies = args.includes('--all-bodies')
  ? [...new Set([...CHOSEN, ...Object.keys(SALARY_INDEX).filter((id) => id !== 'public-service'), ...Object.keys(PAY_TOTALS)])]
  : CHOSEN
/** Bodies without either, for the panel's other cards: long citations in its events, and long names of holders and bodies. */
const OTHERS = ['agricultural-land-commission', 'bc-pavilion-corporation', 'legal-aid-bc', 'auditor-general', 'supreme-court', 'sub-policy-intergovernmental-relations-and-legislation-division'].filter((id) => !bodies.includes(id))

/** A body since dissolved is opened in the last year it has a salary list for. */
const present = new Set(governmentIn(PRESENT_YEAR).nodes.map((node) => node.id))
const yearFor = (id) => (!present.has(id) && SALARY_INDEX[id] ? `&year=${Object.keys(SALARY_INDEX[id]).sort().at(-1).slice(0, 4)}` : '')

/** The longest amounts a tile is given, whatever is disclosed: each has to stay on one line. */
const LONGEST = [999_999, 999_900_000, 98_760_000_000].map((amount) => formatTileMoney(amount))
/** An amount in full, which may wrap in a tile and may not run out of it. */
const IN_FULL = '$987,654,321.50'

const PHSA = 'employer=provincial-health-services-authority'
const SALARY_PAGES = {
  landing: '',
  'browse-people': 'browse=people',
  'browse-people-table': 'browse=people&layout=table',
  'browse-positions': 'browse=positions',
  'browse-positions-table': 'browse=positions&layout=table',
  'browse-council': 'browse=council',
  'browse-council-returns': 'browse=council&council-tab=returns',
  'browse-workforce': 'browse=workforce',
  compare: 'browse=compare&compare=provincial-health-services-authority,vancouver-coastal-health,interior-health',
  search: 'q=ionescu',
  about: 'browse=about',
  person: 'person=ionescu%7Cdiana&person-at=provincial-health-services-authority',
  employer: PHSA,
  'employer-table': `${PHSA}&layout=table`,
  'employer-people': `${PHSA}&employer-year=2023%2F24&show=people`,
  'employer-everyone': `${PHSA}&show=everyone`,
  'employer-trends': `${PHSA}&show=trends`,
  'employer-millions': 'employer=bc-investment-management-corporation&employer-year=2023%2F24&show=people',
  'employer-cents': 'employer=forestry-innovation-investment&employer-year=2023%2F24&show=people',
  'employer-positions': 'employer=university-of-bc&show=positions',
  role: 'employer=university-of-bc&role=director',
  title: 'title=director',
  'title-year': 'title=director&employer-year=2023%2F24'
}

/**
 * Runs in the page. What inside `root` is wider than its own box, and anything past the edge of the
 * screen: scrollWidth over clientWidth finds the box, and it counts when words or a painted box can be
 * seen past it (a button's larger touch target is not). A box that scrolls sideways on purpose (a
 * table) is left alone, with what is in it.
 */
const measure = (root) => {
  const found = []
  const scope = document.querySelector(root)
  if (!scope) return [{ what: `no ${root}` }]
  const edge = document.documentElement.clientWidth
  const unseen = '.visually-hidden, .gov-money__visually-hidden'
  const name = (node) => `${node.tagName.toLowerCase()}${node.classList.length ? `.${[...node.classList].join('.')}` : ''}`
  const words = (node) => node.innerText?.replace(/\s+/g, ' ').trim().slice(0, 60)
  const shows = (node) => node.checkVisibility({ visibilityProperty: true, opacityProperty: true })
  const scrolled = (node) => {
    for (let at = node; at && at !== scope; at = at.parentElement) if (at.scrollWidth > at.clientWidth && /auto|scroll/.test(getComputedStyle(at).overflowX)) return true
    return false
  }
  /** Whether a box between `host` and `node` clips or scrolls what is in it, so none of it shows past `node`. */
  const cut = (host, node) => {
    for (let at = host.parentElement; at && at !== node; at = at.parentElement) if (getComputedStyle(at).overflowX !== 'visible') return true
    return false
  }
  const painted = (node) => {
    const style = getComputedStyle(node)
    return !/^(rgba\(0, 0, 0, 0\)|transparent)$/.test(style.backgroundColor) || parseFloat(style.borderRightWidth) > 0
  }
  /** How far words, or a box drawn inside `node`, reach past `right`. */
  const reach = (node, right) => {
    let most = 0
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)
    const range = document.createRange()
    for (let at = walker.nextNode(); at; at = walker.nextNode()) {
      const isText = at.nodeType === Node.TEXT_NODE
      if (isText && !at.data.trim()) continue
      if (isText) range.selectNodeContents(at)
      const box = (isText ? range : at).getBoundingClientRect()
      const host = isText ? at.parentElement : at
      if (box.right - right <= most + 1 || !box.width || host.closest(unseen) || !shows(host) || cut(isText ? at : host, node)) continue
      if (isText || painted(at)) most = box.right - right
    }
    return Math.round(most)
  }
  const limit = Math.min(edge, scope.getBoundingClientRect().right)
  for (const node of scope.querySelectorAll('*')) {
    if (!(node instanceof HTMLElement)) continue
    const wide = node.clientWidth > 0 && node.scrollWidth - node.clientWidth > 1
    // An inline element has no clientWidth, so its own edge is read against the page's instead.
    const past = !wide && !node.childElementCount && node.textContent && node.getBoundingClientRect().right > limit + 1
    if (!wide && !past) continue
    // A year's label is wider than its column by design, and is measured by itself below. A name cut
    // with an ellipsis in a breadcrumb, which folds on purpose, or a closed dropdown is in full in the heading or the list.
    if (node.closest(`${unseen}, .salaries-picker, .salaries-chart__bars, .gov-graph, .gov-breadcrumb, .gallery__crumbs, .ui-select, input, textarea`) || scrolled(node) || !shows(node)) continue
    const box = node.getBoundingClientRect()
    const style = getComputedStyle(node)
    // Room kept by a margin, as a chart keeps for its axis, is the box's own.
    const over = wide ? reach(node, box.left + node.clientLeft + node.clientWidth + Math.max(0, parseFloat(style.marginRight) || 0)) : Math.round(box.right - limit)
    if (over > 1) found.push({ what: name(node), parent: name(node.parentElement), over, clipped: style.overflowX !== 'visible' || undefined, text: words(node) })
  }
  for (const chart of scope.querySelectorAll('.salaries-picker, .salaries-chart__bars')) {
    const frame = chart.getBoundingClientRect()
    const labels = [...chart.querySelectorAll(':is(.salaries-picker__label, .salaries-chart__label):not([data-hidden])')]
      .map((node) => ({ text: node.textContent, box: node.getBoundingClientRect() })).sort((a, b) => a.box.left - b.box.left)
    labels.forEach(({ text, box }, at) => {
      if (box.left < frame.left - 1 || box.right > frame.right + 2) found.push({ what: 'a year label past the chart', text })
      if (at && box.left < labels[at - 1].box.right + 2) found.push({ what: 'year labels touch', text: `${labels[at - 1].text} ${text}` })
    })
  }
  return found
}

/** Runs in the page. Puts `text` in every tile, and says whether any of them broke it over two lines. */
const fillTiles = ([selector, text]) => [...document.querySelectorAll(selector)].map((node) => {
  node.textContent = text
  const range = document.createRange()
  range.selectNodeContents(node)
  return new Set([...range.getClientRects()].map((box) => Math.round(box.top))).size > 1
}).some(Boolean)

let server
let browser
let cache
const failures = []
let measured = 0
try {
  if (shots) mkdirSync(shots, { recursive: true })
  let base = address
  if (!base) {
    const { createServer } = await import('vite')
    cache = mkdtempSync(join(tmpdir(), 'pofbc-salary-layout-'))
    server = await createServer({ cacheDir: cache, logLevel: 'error', server: { host: '127.0.0.1', port: 0 } })
    await server.listen()
    base = server.resolvedUrls.local[0]
  }
  browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {})
  const settle = (page) => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))))
  const report = (page, width, found) => {
    measured += 1
    const seen = new Set()
    for (const each of found) {
      const key = JSON.stringify([each.what, each.parent])
      if (seen.has(key)) continue
      seen.add(key)
      failures.push(`${page} at ${width}px: ${Object.entries(each).filter(([, value]) => value !== undefined).map(([label, value]) => (label === 'what' ? value : `${label} ${value}`)).join(', ')}`)
    }
  }

  const visit = async (page, name, url, { root, ready, sheeted = false }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto(new URL(url, base).href)
    try {
      await page.locator(ready).first().waitFor({ timeout: 20_000 })
      await page.waitForFunction((scope) => ![...document.querySelectorAll(`${scope} [role="status"]`)].some((node) => /^Loading/.test(node.textContent)), root, { timeout: 20_000 })
    } catch {
      failures.push(`${name}: did not load`)
      return
    }
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      // Below 1024px the chosen body is in the sheet at the foot of the screen.
      const scope = sheeted && width < 1024 && await page.locator('.gov-sheet').waitFor({ timeout: 3_000 }).then(() => true, () => false) ? '.gov-sheet__body' : root
      await settle(page)
      report(name, width, await page.evaluate(measure, scope))
      if (shots) await page.screenshot({ path: join(shots, `${name.replaceAll(' ', '-')}-${width}.png`) })
      if (root === '.salaries') continue
      const tiles = `${scope} .gov-tiles dd`
      const before = await page.evaluate((selector) => [...document.querySelectorAll(selector)].map((node) => node.innerHTML), tiles)
      for (const amount of before.length ? [...LONGEST, IN_FULL] : []) {
        const wrapped = await page.evaluate(fillTiles, [tiles, amount])
        const found = await page.evaluate(measure, scope)
        report(`${name} with ${amount}`, width, wrapped && amount !== IN_FULL ? [...found, { what: 'a tile wraps its amount' }] : found)
      }
      await page.evaluate(([selector, was]) => document.querySelectorAll(selector).forEach((node, at) => { node.innerHTML = was[at] }), [tiles, before])
    }
  }

  const jobs = [
    ['government overview', '?view=government', { root: '.gov__panel', ready: '.gov-tiles' }],
    ...bodies.map((id) => [`government ${id}`, `?view=government&node=${id}${yearFor(id)}`, { root: ':is(.gov__panel, .gov-related)', ready: ':is(.gov-salaries, .gov-pay-totals)', sheeted: true }]),
    ...OTHERS.map((id) => [`government ${id}`, `?view=government&node=${id}`, { root: '.gov__panel', ready: '.gov__panel .gov-title', sheeted: true }]),
    ...Object.entries(SALARY_PAGES).map(([name, query]) => [`salaries ${name}`, `?view=salaries&${query}`, // A page about one thing has its figures; without them it would pass with nothing on it.
      { root: '.salaries', ready: /^(employer|role|title|person)/.test(name) ? '.salaries .salaries__tiles' : '.salaries' }])
  ]
  const worker = async () => {
    const context = await browser.newContext()
    const page = await context.newPage()
    while (jobs.length) await visit(page, ...jobs.shift())
    await context.close()
  }
  // A server just started bundles its dependencies at the first page of each view, and reloads it.
  const first = await browser.newPage()
  for (const [view, ready] of [['government', '.gov-tiles'], ['salaries', '.salaries']]) {
    await first.goto(new URL(`?view=${view}`, base).href)
    await first.locator(ready).first().waitFor({ timeout: 60_000 })
    await first.waitForLoadState('networkidle')
  }
  await first.close()
  await Promise.all(Array.from({ length: 3 }, worker))
} finally {
  await browser?.close()
  await server?.close()
  if (cache) rmSync(cache, { recursive: true, force: true })
}

if (failures.length) {
  console.error(`${failures.sort().join('\n')}\n${failures.length} found in ${measured} measurements`)
  process.exit(1)
}
console.log(`Nothing runs past its box in ${measured} measurements at ${WIDTHS.join(', ')}px`)
