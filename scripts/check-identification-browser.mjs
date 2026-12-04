// Integration proof for Identification, its vector exports and the pinned printer.
// Prepare with: npm run build:assets && npm run build:template-printer
// Playwright is optional tooling: NODE_PATH may point to its installation.
// CHROMIUM_EXECUTABLE_PATH selects an existing browser. CHROMIUM_ARGS accepts a JSON array.
// IDENTIFICATION_QA_DIR changes the proof directory; IDENTIFICATION_QA_PORT changes the local port.
// IDENTIFICATION_QA_ONLY=trim runs only the trim/default-setting regressions and writes trim-results.json.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { createRequire } from 'node:module'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { unzipSync, strFromU8 } from 'fflate'
import { IDENTIFICATION_CARDS } from '../src/identification/catalogue.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const output = process.env.IDENTIFICATION_QA_DIR ?? join(root, 'research/identification/conservation-officer-cards/validation')
const trimOnly = process.env.IDENTIFICATION_QA_ONLY === 'trim'
const printer = join(root, 'vendor/template-printer/frontend')
const require = createRequire(import.meta.url)
const playwrightPath = require.resolve('playwright', {
  paths: [process.env.NODE_PATH, process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, root].filter(Boolean),
})
const { chromium } = require(playwrightPath)
const printerRequire = createRequire(join(printer, 'package.json'))
const { PDFDocument } = printerRequire('pdf-lib')
const port = Number(process.env.IDENTIFICATION_QA_PORT ?? 4179)
const base = `http://127.0.0.1:${port}`
const sha256 = (value) => createHash('sha256').update(value).digest('hex')
const revision = (path) => execFileSync('git', ['rev-parse', 'HEAD'], { cwd: path, encoding: 'utf8' }).trim()
const editorStampPath = join(root, 'public/identification-editor/.pofbc-build')
assert.ok(existsSync(editorStampPath), 'Run npm run build:template-printer before checking the nested editor')
const editorStamp = JSON.parse(await readFile(editorStampPath, 'utf8'))
const printerRevision = revision(join(root, 'vendor/template-printer'))
assert.equal(editorStamp.revision, printerRevision, 'Rebuild the nested editor after changing the submodule revision')
await mkdir(output, { recursive: true })
const downloads = await mkdtemp(join(tmpdir(), 'pofbc-identification-qa-'))
const report = {
  scope: trimOnly ? 'insert-radius and laminate-default regressions' : 'identification integration',
  checkedAt: new Date().toISOString(),
  pofbcBaseCommit: revision(root),
  templatePrinterCommit: printerRevision,
  editorBuild: editorStamp,
  nodeVersion: process.version,
  playwrightVersion: require(join(dirname(playwrightPath), 'package.json')).version,
  sourceHashes: {}, checks: [], screenshots: [], downloads: [], pageErrors: [], failedResources: [],
}
for (const path of [
  'scripts/check-identification-browser.mjs', 'scripts/build-template-printer.mjs',
  'src/cards/CardsView.jsx', 'src/cards/catalogue.js', 'src/cards/cardPlace.js',
  'src/identification/artwork.js', 'src/identification/IdentificationView.jsx',
  'src/identification/IdentificationStage.jsx', 'src/identification/identification.css',
  'src/identification/catalogue.js', ...IDENTIFICATION_CARDS.flatMap(card => [`public/${card.frontPath}`, `public/${card.packagePath}`]),
]) report.sourceHashes[path] = sha256(await readFile(join(root, path)))

let server, browser
const packages = []
const record = (name, detail = {}) => { report.checks.push({ name, ...detail }); console.log(`PASS ${name}`) }
const capture = async (target, name, options = {}) => {
  await target.screenshot({ path: join(output, name), ...options })
  report.screenshots.push(name)
}
const watch = (page) => {
  page.on('pageerror', error => report.pageErrors.push({ url: page.url(), error: error.message }))
  page.on('response', response => {
    if (response.status() >= 400) report.failedResources.push({ status: response.status(), url: response.url() })
  })
}

try {
  server = await createServer({
    root, configFile: join(root, 'vite.config.js'),
    server: { host: '127.0.0.1', port, strictPort: true },
    // The package reader is exercised directly by this test, rather than imported by the host UI.
    optimizeDeps: { entries: ['index.html', 'vendor/template-printer/frontend/src/lib/cardPrint.ts'] },
    logLevel: 'warn',
  })
  await server.listen()
  browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {}),
    args: process.env.CHROMIUM_ARGS ? JSON.parse(process.env.CHROMIUM_ARGS) : [
      '--no-sandbox', '--disable-dev-shm-usage', '--ignore-gpu-blocklist',
      '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    ],
  })
  report.browserVersion = browser.version()
  const context = await browser.newContext({ viewport: { width: 1440, height: 1100 }, colorScheme: 'light', acceptDownloads: true })
  await context.addInitScript(() => localStorage.setItem('pofbc-theme', 'light'))
  const page = await context.newPage()
  page.setDefaultTimeout(30000)
  await page.goto(`${base}/?view=identification`, { waitUntil: 'networkidle' })
  // A first Vite dependency scan can refresh the page while warming this non-UI entry point.
  for (let attempt = 0; !trimOnly; attempt++) {
    try {
      await page.evaluate(async () => { await import('/vendor/template-printer/frontend/src/lib/cardPrint.ts') })
      break
    } catch (error) {
      if (attempt >= 2 || !String(error).includes('Execution context was destroyed')) throw error
      await page.waitForLoadState('networkidle')
    }
  }
  watch(page)
  const trimResults = await page.evaluate(async () => {
    const { editCardSvg, sampleValues } = await import('/src/identification/artwork.js')
    const { IDENTIFICATION_CARDS } = await import('/src/identification/catalogue.js')
    const results = []
    for (const card of IDENTIFICATION_CARDS.filter(card => ['leighton', 'lenfesty'].includes(card.id))) {
      const source = await (await fetch(`/${card.frontPath}`)).text()
      for (const radiusMm of [0, 12]) {
        const svg = editCardSvg(source, card, { values: sampleValues(card), widthMm: 90, insertRadiusMm: radiusMm })
        const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
        const view = doc.documentElement.viewBox.baseVal
        const selectors = ['#paper', '#card-insert-clip rect', '#pofbc-identification-trim rect']
        const radii = Object.fromEntries(selectors.map(selector => {
          const node = doc.querySelector(selector)
          return [selector, node ? Number(node.getAttribute('rx')) : null]
        }))
        const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
        try {
          const image = new Image(); image.src = url; await image.decode()
          const canvas = document.createElement('canvas'); canvas.width = 1200; canvas.height = Math.round(1200 * view.height / view.width)
          const ctx = canvas.getContext('2d', { willReadFrequently: true }); ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
          const points = [[2, 2], [canvas.width - 3, 2], [2, canvas.height - 3], [canvas.width - 3, canvas.height - 3]]
          results.push({
            card: card.id, radiusMm, expectedRadiusSvgUnits: radiusMm * view.width / 90, radii,
            cornerAlpha: points.map(([x, y]) => ctx.getImageData(x, y, 1, 1).data[3]),
            centreAlpha: ctx.getImageData(Math.floor(canvas.width / 2), Math.floor(canvas.height / 2), 1, 1).data[3],
          })
        } finally { URL.revokeObjectURL(url) }
      }
    }
    return results
  })
  for (const result of trimResults) {
    assert.ok(Object.values(result.radii).every(radius => radius !== null && Math.abs(radius - result.expectedRadiusSvgUnits) < 0.000001), JSON.stringify(result))
    assert.ok(result.cornerAlpha.every(alpha => alpha === (result.radiusMm === 0 ? 255 : 0)), JSON.stringify(result))
    assert.equal(result.centreAlpha, 255)
    record(`${result.card}: ${result.radiusMm} mm insert radius updates the paper, both clips and rendered corner alpha`, result)
  }
  const defaultsPage = await context.newPage()
  watch(defaultsPage)
  for (const card of IDENTIFICATION_CARDS) {
    await defaultsPage.goto(`${base}/?view=cards&card=${card.id}`, { waitUntil: 'networkidle' })
    await defaultsPage.waitForFunction(() => {
      const image = document.querySelector('.identification-editor__flat img')
      return image?.complete && image.naturalWidth > 0
    })
    const pending = defaultsPage.waitForEvent('download')
    await defaultsPage.getByRole('button', { name: 'Template Printer package', exact: true }).click()
    const file = await pending
    const name = `defaults-${card.id}.template-printer.zip`
    const path = join(downloads, name)
    await file.saveAs(path)
    const bytes = await readFile(path)
    const originalBytes = await readFile(join(root, `public/${card.packagePath}`))
    const current = JSON.parse(strFromU8(unzipSync(bytes)['manifest.json']))
    const original = JSON.parse(strFromU8(unzipSync(originalBytes)['manifest.json']))
    assert.deepEqual(current.laminate, original.laminate, `${card.id}: fresh host defaults differ from the original package`)
    for (const [key, value] of Object.entries(card.laminateDefaults)) assert.equal(current.laminate[key], value)
    report.downloads.push({ name, bytes: bytes.length, sha256: sha256(bytes) })
    record(`${card.id}: fresh host laminate settings match the catalogue and original package`, { laminate: current.laminate })
  }
  await defaultsPage.close()
  if (!trimOnly) {
  const waitForArt = async () => {
    await page.waitForFunction(() => {
      const image = document.querySelector('.identification-editor__flat img')
      return image?.complete && image.naturalWidth > 0
    })
    await page.waitForTimeout(80)
  }
  const imageSvg = async () => page.locator('.identification-editor__flat img').evaluate(async image => (await fetch(image.src)).text())
  const download = async (label, key) => {
    const pending = page.waitForEvent('download')
    await page.getByRole('button', { name: label, exact: true }).click()
    const file = await pending
    const name = `${key}-${file.suggestedFilename()}`
    const path = join(downloads, name)
    await file.saveAs(path)
    const bytes = await readFile(path)
    report.downloads.push({ name, bytes: bytes.length, sha256: sha256(bytes) })
    return bytes
  }
  const range = async (label, value) => page.getByRole('slider', { name: label, exact: true }).evaluate((input, next) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, String(next))
    input.dispatchEvent(new Event('input', { bubbles: true }))
    input.dispatchEvent(new Event('change', { bubbles: true }))
  }, value)
  const graphicTags = async svg => page.evaluate(source => {
    const doc = new DOMParser().parseFromString(source, 'image/svg+xml')
    return [...doc.querySelectorAll('*')].map(node => node.localName)
  }, svg)

  assert.equal(new URL(page.url()).search, '?view=cards')
  const shelf = page.locator('#series-conservation-officer').locator('..')
  assert.equal(await shelf.locator('..').locator('.posters__card').count(), 4)
  await page.locator('.posters__card[href="?view=cards&card=leighton"]').click()
  await waitForArt()
  assert.equal(await page.locator('.identification__catalogue a').count(), 4)
  record('Four catalogue entries load with the initial vector artwork')
  await capture(page, 'leighton-desktop.png', { fullPage: true })

  for (const card of IDENTIFICATION_CARDS) {
    const { id, holder } = card
    await page.locator('.identification__catalogue a').filter({ hasText: holder }).click()
    await page.getByRole('dialog', { name: card.title, exact: true }).waitFor()
    await page.getByRole('button', { name: 'Flat artwork', exact: true }).click()
    await waitForArt()
    await page.getByRole('button', { name: 'Restore source values', exact: true }).click()
    await waitForArt()
    const tags = await graphicTags(await imageSvg())
    assert.ok(tags.includes('svg'))
    assert.ok(!tags.includes('script') && !tags.includes('foreignObject'))
    assert.equal(tags.includes('image'), id !== 'leighton')
    record(`${id}: editable vector artwork retains only its declared portrait media`)

    await page.getByRole('button', { name: 'Compare', exact: true }).click()
    await page.locator('.identification-compare__drawing').waitFor()
    await capture(page, `${id}-comparison.png`, { fullPage: true })
    await page.getByLabel('Difference view', { exact: true }).check()
    assert.equal(await page.locator('.identification-compare__drawing').evaluate(node => getComputedStyle(node).mixBlendMode), 'difference')
    await page.getByLabel('Difference view', { exact: true }).uncheck()
    await page.getByRole('button', { name: 'Flat artwork', exact: true }).click()
    const sampleName = await page.getByLabel('Name as printed', { exact: true }).inputValue()
    await page.getByLabel('Name as printed', { exact: true }).fill(`REVIEW ${id.toUpperCase()}`)
    await waitForArt()
    assert.ok((await imageSvg()).includes(`REVIEW ${id.toUpperCase()}`))
    await page.reload({ waitUntil: 'networkidle' })
    await waitForArt()
    assert.equal(await page.getByLabel('Name as printed', { exact: true }).inputValue(), `REVIEW ${id.toUpperCase()}`)
    await page.getByLabel('Name as printed', { exact: true }).fill(sampleName)
    await waitForArt()
    record(`${id}: reference comparison, difference mode and edit persistence work`)

    const bytes = await download('Template Printer package', id)
    const zip = unzipSync(bytes)
    const manifest = JSON.parse(strFromU8(zip['manifest.json']))
    assert.equal(manifest.format, 'template-printer-package')
    assert.equal(manifest.version, 1)
    assert.equal(manifest.sides.back, undefined)
    assert.equal(manifest.sides.front.fields.length, 3)
    assert.ok(manifest.sides.front.fields.every(field => field.x >= 0 && field.x <= 100 && field.y >= 0 && field.y <= 100))
    assert.ok(manifest.fonts.every(font => font.file.endsWith('.otf') ? font.mimeType === 'font/otf' : font.mimeType === 'font/ttf'))
    assert.ok(!Object.keys(zip).some(file => /reference|scan/.test(file)))
    assert.equal(!!manifest.laminate.frontArtworkFile, id === 'lenfesty')
    packages.push({ id, kind: 'current', bytes })
    packages.push({ id, kind: 'original', bytes: await readFile(join(root, `public/${card.packagePath}`)) })
    record(`${id}: current package preserves separate film, percent fields, bundled fonts and an undocumented reverse`)

    await page.getByLabel('Name as printed', { exact: true }).fill("O'NEIL, R.K.")
    await page.getByLabel('Appointment', { exact: true }).fill('ARCHIVE STUDY')
    await page.getByLabel('Card number', { exact: true }).fill('1234')
    await range('Insert width', 100)
    await waitForArt()
    const editable = (await download('Editable SVG', id)).toString('utf8')
    const outlined = (await download('Download outlined SVG', id)).toString('utf8')
    const outlineTags = await graphicTags(outlined)
    assert.ok(!outlineTags.includes('text'), 'Outlined SVG contains no live text')
    assert.equal(outlineTags.includes('image'), id !== 'leighton', 'Portrait crops remain raster within the outlined layout')
    assert.match(editable, /width="100mm"/)
    assert.match(outlined, /width="100mm"/)

    const extents = await page.evaluate(async ({ editable, outlined }) => {
      const parse = source => new DOMParser().parseFromString(source, 'image/svg+xml')
      const live = parse(editable), paths = parse(outlined)
      const view = live.documentElement.viewBox.baseVal
      const width = 1200, height = Math.round(width * view.height / view.width)
      const isolate = (doc, key) => {
        const target = [...doc.querySelectorAll('[data-field-id]')].find(node => node.getAttribute('data-field-id') === key)
        let branch = target.cloneNode(true)
        for (let ancestor = target.parentElement; ancestor && ancestor !== doc.documentElement; ancestor = ancestor.parentElement) {
          const parent = ancestor.cloneNode(false); parent.appendChild(branch); branch = parent
        }
        const svg = doc.documentElement.cloneNode(false)
        for (const child of doc.documentElement.children) if (['defs', 'style'].includes(child.localName)) svg.appendChild(child.cloneNode(true))
        svg.appendChild(branch)
        return new XMLSerializer().serializeToString(svg)
      }
      const bounds = async source => {
        const url = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml' }))
        try {
          const image = new Image(); image.src = url; await image.decode()
          const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height
          const ctx = canvas.getContext('2d', { willReadFrequently: true }); ctx.fillStyle = 'white'; ctx.fillRect(0, 0, width, height); ctx.drawImage(image, 0, 0, width, height)
          const data = ctx.getImageData(0, 0, width, height).data
          const box = [width, height, -1, -1]
          for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
            const offset = (y * width + x) * 4
            if (Math.min(data[offset], data[offset + 1], data[offset + 2]) >= 120) continue
            box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y)
          }
          return box
        } finally { URL.revokeObjectURL(url) }
      }
      const results = []
      for (const key of ['name', 'number', 'role']) {
        const a = await bounds(isolate(live, key)), b = await bounds(isolate(paths, key))
        results.push({ field: key, editable: a, outlined: b, maximumExtentDifferencePx: Math.max(...a.map((value, index) => Math.abs(value - b[index]))) })
      }
      return results
    }, { editable, outlined })
    // Text hinting and path antialiasing differ; the printed positions and glyph extents must agree.
    assert.ok(extents.every(field => field.maximumExtentDifferencePx <= 2), JSON.stringify(extents))
    record(`${id}: edited live and outlined SVG extents agree at 1200 px`, { extents })

    if (id === 'leighton') {
      const pdfBytes = await download('Vector PDF', id)
      const pdf = await PDFDocument.load(pdfBytes)
      const size = pdf.getPage(0).getSize()
      assert.ok(Math.abs(size.width - 100 * 72 / 25.4) < 0.02)
      assert.ok(Math.abs(size.height - 100 * 425 / 608 * 72 / 25.4) < 0.02)
      assert.doesNotMatch(pdfBytes.toString('latin1'), /\/Subtype\s*\/Image/)
      record('Leighton PDF has the selected physical size and vector artwork without a page bitmap', { pageSizePoints: size })
    }
    if (id === 'lenfesty') {
      const surface = (await download('Film artwork SVG', id)).toString('utf8')
      assert.match(surface, /width="104mm"/)
      assert.doesNotMatch(surface, /id="paper"|id="portrait"/)
      await page.getByRole('button', { name: 'On insert', exact: true }).click()
      assert.equal(await page.getByRole('button', { name: 'Film artwork SVG', exact: true }).count(), 0)
      await waitForArt()
      assert.ok((await imageSvg()).includes('id="surface-artwork"'))
      await page.getByRole('button', { name: 'On film', exact: true }).click()
      await page.getByLabel('Show historical portrait', { exact: true }).uncheck()
      await waitForArt()
      assert.ok(!(await graphicTags(await imageSvg())).includes('image'))
      record('Lenfesty film export uses pouch dimensions; placement and portrait controls affect the correct layer')
    }
    await page.getByRole('button', { name: 'Restore source values', exact: true }).click()
    await waitForArt()
    await page.getByRole('button', { name: 'Laminated 3D', exact: true }).click()
    await page.locator('.identification-3d[data-phase="ready"]').waitFor({ timeout: 60000 })
    const canvas = page.locator('canvas[data-laminated-preview="true"]')
    assert.equal(await canvas.count(), 1)
    assert.equal(await canvas.getAttribute('tabindex'), '0')
    await canvas.focus(); await canvas.press('ArrowRight'); await canvas.press('Home')
    await capture(page.locator('.identification-editor__stage'), `${id}-laminated.png`)
    await page.getByRole('button', { name: 'Turn over', exact: true }).click()
    await page.getByRole('button', { name: 'Reset view', exact: true }).click()
    await page.getByRole('button', { name: 'Layers in 3D', exact: true }).click()
    await page.waitForTimeout(300)
    await capture(page.locator('.identification-editor__stage'), `${id}-layers.png`)
    await page.getByRole('button', { name: 'Flat artwork', exact: true }).click()
    assert.equal(await page.locator('canvas[data-laminated-preview="true"]').count(), 0)
    record(`${id}: WebGL assembled, exploded, keyboard rotation, reset, flip and disposal work`)
  }

  await page.getByRole('button', { name: '‹ All cards', exact: true }).click()
  await page.getByRole('button', { name: /Switch to dark mode/ }).click()
  await page.locator('.posters__card[href="?view=cards&card=fowkes"]').click()
  await waitForArt()
  await capture(page, 'fowkes-dark.png', { fullPage: true })
  await page.setViewportSize({ width: 390, height: 844 })
  assert.ok(await page.locator('.identification-dialog').evaluate(dialog => dialog.scrollWidth <= dialog.clientWidth + 1))
  await capture(page, 'fowkes-mobile.png', { fullPage: true })
  record('Dark theme and 390 px layout remain usable without horizontal overflow')

  for (const item of packages) {
    const result = await page.evaluate(async ({ bytes, id }) => {
      const { openCardPackage, renderCardSvg } = await import('/vendor/template-printer/frontend/src/lib/cardPrint.ts')
      const card = await openCardPackage(new Uint8Array(bytes))
      const edited = { ...card.sample, name: 'PACKAGE FIELD CHECK', number: '9999', role: 'ARCHIVE STUDY' }
      const svg = renderCardSvg(card, 'front', edited, { production: true })
      const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
      const root = document.importNode(doc.documentElement, true)
      root.style.position = 'fixed'; root.style.left = '-99999px'; document.body.appendChild(root)
      const view = root.viewBox.baseVal
      const fields = card.front.fields.filter(field => field.type === 'text').map(field => {
        const node = root.querySelector(`[id="${field.sourceId}"]`)
        if (!node) return { id: field.id, missing: true }
        const matrix = root.getCTM().inverse().multiply(node.getCTM())
        const point = new DOMPoint(Number(node.getAttribute('x')) || 0, Number(node.getAttribute('y')) || 0).matrixTransform(matrix)
        return {
          id: field.id, text: node.textContent, lines: node.querySelectorAll('tspan').length || 1,
          xDifference: Math.abs(field.x - (point.x - view.x) / view.width * 100),
          yDifference: Math.abs(field.y - (point.y - view.y) / view.height * 100),
        }
      })
      root.remove()
      return {
        id, inputs: card.inputs.map(input => input.key), fields,
        portrait: [...doc.querySelectorAll('*')].filter(node => node.localName === 'image').some(node => (node.getAttribute('href') || node.getAttributeNS('http://www.w3.org/1999/xlink', 'href') || '').startsWith('data:image/')),
        laminate: !!card.laminate, surface: !!card.laminate?.frontArtworkSvg, back: !!card.back,
        missingFonts: card.missingFonts,
      }
    }, { id: item.id, bytes: Array.from(item.bytes) })
    assert.ok(['name', 'number', 'role'].every(key => result.inputs.includes(key)))
    const expected = { name: 'PACKAGE FIELD CHECK', number: '9999', role: 'ARCHIVE STUDY' }
    assert.ok(result.fields.every(field => !field.missing && field.text === expected[field.id] && field.lines === 1), JSON.stringify(result.fields))
    assert.ok(result.fields.every(field => field.xDifference < 0.001 && field.yDifference < 0.001), JSON.stringify(result.fields))
    assert.equal(result.portrait, item.id !== 'leighton')
    assert.equal(result.laminate, true)
    assert.equal(result.surface, item.id === 'lenfesty')
    assert.equal(result.back, false)
    assert.deepEqual(result.missingFonts, [])
    record(`${item.id}: ${item.kind} package imports and rerenders editable fields at their saved positions`, result)
  }

  for (const card of IDENTIFICATION_CARDS) {
    const editor = await context.newPage()
    editor.setDefaultTimeout(30000); watch(editor)
    await editor.setViewportSize({ width: 1440, height: 1100 })
    await page.setViewportSize({ width: 1440, height: 1100 })
    await page.locator('.identification__catalogue a').filter({ hasText: card.holder }).click()
    const detail = page.getByRole('dialog', { name: card.title, exact: true })
    const link = await detail.getByRole('link', { name: 'Open original in Template Printer', exact: true }).getAttribute('href')
    assert.ok(link.includes('identification-editor/index.html?url='))
    await editor.goto(new URL(link, base).href, { waitUntil: 'networkidle' })
    await editor.getByRole('button', { name: 'Laminated card', exact: true }).waitFor()
    const expectedValues = card.fields.filter(field => field.kind === 'text').map(field => field.value)
    await editor.waitForFunction((values) => {
      const inputs = [...document.querySelectorAll('input')].map(input => input.value)
      return values.every(value => inputs.includes(value))
    }, expectedValues)
    if (card.id === 'leighton') await capture(editor, 'nested-editor-leighton.png', { fullPage: true })
    if (card.id === 'lenfesty') {
      await editor.getByRole('button', { name: 'Laminated card', exact: true }).click()
      await editor.locator('canvas[data-laminated-preview="true"]').waitFor()
      await editor.waitForTimeout(250)
      await capture(editor, 'nested-editor-lenfesty-laminate.png', { fullPage: true })
    }
    record(`${card.id}: same-origin built editor opens its original package and exposes the laminated form`)
    await editor.close()
  }
  }
  assert.deepEqual(report.pageErrors, [])
  assert.deepEqual(report.failedResources, [])
  record('No uncaught browser errors or failed HTTP resources')
} catch (error) {
  report.failure = String(error?.stack || error)
  console.error(report.failure)
  process.exitCode = 1
} finally {
  await writeFile(join(output, trimOnly ? 'trim-results.json' : 'results.json'), `${JSON.stringify(report, null, 2)}\n`)
  await browser?.close()
  await server?.close()
  await rm(downloads, { recursive: true, force: true })
}
