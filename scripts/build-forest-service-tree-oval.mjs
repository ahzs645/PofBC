// Outlines the Forest Service tree oval, as Departmental Logos draws it
// (?view=internal&internal=forests&internal-logo=forest-service), for drawings that cannot carry live
// text: the fire-danger signs that show the oval (scripts/build-fire-danger-signs.mjs).
//
// The page draws the oval with the vendored Forest Oval engine, its lettering live Kabel Black on two
// text paths. This script opens that page in Chromium (served by Vite), takes its one-ink colourway,
// resolves its <use> references, and asks the browser where it set each letter and at what angle.
// Each letter is then drawn from the same Kabel-Black.otf the page uses (opentype.js), at that point
// and angle, so the outlines sit where the browser put the live text. Shapes are not changed:
// the frame, scene and separators are the engine's own paths.
//
// It writes artwork/signs/adaptations/forest-service-tree-oval.svg: black ink (#000000) on white
// paper (#ffffff), which the sign build recolours for each board. It checks itself: the outlined
// drawing and the live one are rendered at the same size and must differ on almost no pixels.
//
// Run: node scripts/build-forest-service-tree-oval.mjs (needs Playwright's Chromium).

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { createServer } from 'vite'
import opentype from 'opentype.js'

const { chromium } = createRequire(import.meta.url)('playwright')
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const FONT = resolve(root, 'vendor/forestoval/bc-ministry-primitives-v5/fonts/Kabel-Black.otf')
const OUT = resolve(root, 'artwork/signs/adaptations/forest-service-tree-oval.svg')
const PAGE = '/?view=internal&internal=forests&internal-logo=forest-service&internal-variant=black'

const font = opentype.parse(readFileSync(FONT).buffer)
const r = (n) => Math.round(n * 1000) / 1000

/** One letter's outline, set at `size` with its baseline origin at (x, y) and turned `deg`. */
function letter (ch, size, x, y, deg) {
  const path = font.charToGlyph(ch).getPath(0, 0, size)
  const a = (deg * Math.PI) / 180
  const c = Math.cos(a)
  const s = Math.sin(a)
  const p = (px, py) => `${r(x + px * c - py * s)} ${r(y + px * s + py * c)}`
  return path.commands.map((cmd) => {
    if (cmd.type === 'M' || cmd.type === 'L') return `${cmd.type}${p(cmd.x, cmd.y)}`
    if (cmd.type === 'Q') return `Q${p(cmd.x1, cmd.y1)} ${p(cmd.x, cmd.y)}`
    if (cmd.type === 'C') return `C${p(cmd.x1, cmd.y1)} ${p(cmd.x2, cmd.y2)} ${p(cmd.x, cmd.y)}`
    return 'Z'
  }).join('')
}

const server = await createServer({ root, logLevel: 'error', server: { port: 0 } })
await server.listen()
const base = server.resolvedUrls.local[0].replace(/\/$/, '')
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } })
  await page.goto(base + PAGE, { waitUntil: 'networkidle' })
  await page.waitForSelector('.internal-logos__svg svg text')
  await page.evaluate(() => document.fonts.ready)
  const loaded = await page.evaluate(() => document.fonts.check('900 80px "Kabel Black"'))
  if (!loaded) throw new Error('Kabel Black did not load in the page')

  const live = await page.evaluate(() => {
    const NS = 'http://www.w3.org/2000/svg'
    const svg = document.querySelector('.internal-logos__svg svg')
    const texts = [...svg.querySelectorAll('text')].map((text) => {
      const chars = []
      const content = text.textContent
      for (let i = 0; i < text.getNumberOfChars(); i++) {
        if (!content[i].trim()) continue
        const at = text.getStartPositionOfChar(i)
        chars.push({ ch: content[i], x: at.x, y: at.y, deg: text.getRotationOfChar(i) })
      }
      return { role: text.dataset.liveText, size: Number(text.getAttribute('font-size')), fill: text.getAttribute('fill'), chars }
    })
    const copy = svg.cloneNode(true)
    // Each <use> becomes a group holding a copy of what it pointed at.
    for (const use of [...copy.querySelectorAll('use')]) {
      const ref = copy.querySelector(use.getAttribute('href') || use.getAttribute('xlink:href'))
      const g = document.createElementNS(NS, 'g')
      for (const { name, value } of [...use.attributes]) if (!/href$/.test(name)) g.setAttribute(name, value)
      for (const child of ref.childNodes) g.appendChild(child.cloneNode(true))
      use.replaceWith(g)
    }
    copy.querySelectorAll('[data-live-text]').forEach((text, i) => {
      const g = document.createElementNS(NS, 'g')
      g.setAttribute('data-outline', String(i))
      text.replaceWith(g)
    })
    copy.querySelector('defs')?.remove()
    // Name the tones, so a sign can recolour each: the oval's paper, the field inside the inner
    // ring, the white flecks in the tree, the ink of the tree and landscape (scene), and the ink of
    // the rings, separators and lettering.
    for (const el of copy.querySelectorAll('[fill], [stroke]')) {
      const fill = el.getAttribute('fill')
      const white = (fill && fill !== 'none' ? fill : el.getAttribute('stroke')).toLowerCase() === '#ffffff'
      const layer = el.closest('[data-layer]').dataset.layer
      const first = el.parentNode.firstElementChild === el
      el.setAttribute('data-tone', !white ? (layer === 'scene' ? 'scene' : 'ink') : layer === 'frame' ? 'paper' : layer === 'scene' && first ? 'field' : 'fleck')
    }
    for (const el of copy.querySelectorAll('title, desc, metadata')) el.remove()
    return { markup: new XMLSerializer().serializeToString(copy), texts, html: svg.outerHTML }
  })
  if (/url\(#|href="#/.test(live.markup)) throw new Error('the oval still refers to something it no longer holds')

  let markup = live.markup
  live.texts.forEach(({ role, size, fill, chars }, i) => {
    const paths = chars.map(({ ch, x, y, deg }) => `<path data-letter="${ch}" d="${letter(ch, size, x, y, deg)}"/>`).join('')
    markup = markup.replace(new RegExp(`<g data-outline="${i}"\\s*/>|<g data-outline="${i}"></g>`), `<g data-lettering="${role}" fill="${fill}" data-tone="ink">${paths}</g>`)
  })
  if (/data-outline=/.test(markup)) throw new Error('a line of lettering was not outlined')
  markup = markup
    .replace(/ xmlns(:xlink)?="[^"]*"/g, '')
    .replace(/<svg\b[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 676 844" width="676" height="844">')

  // Check: the outlined drawing over the live one, at the same size, on the same white.
  const shot = async (svgMarkup) => {
    await page.setContent(`<body style="margin:0;background:#fff"><div id="x" style="width:676px;height:844px">${svgMarkup}</div></body>`)
    await page.evaluate(() => document.fonts.ready)
    return page.locator('#x').screenshot()
  }
  const liveSized = live.html.replace(/<svg\b[^>]*>/, (tag) => tag.replace(/ (width|height|viewBox)="[^"]*"/g, '') + '').replace('<svg', '<svg width="676" height="844" viewBox="0 0 676 844"')
  // The live drawing needs its font, which this blank page does not have: give it the same file.
  const fontData = readFileSync(FONT).toString('base64')
  const withFont = (m) => `<style>@font-face{font-family:"Kabel Black";font-weight:900;src:url(data:font/otf;base64,${fontData})}</style>${m}`
  const a = await shot(withFont(liveSized))
  const b = await shot(markup)
  const diff = await page.evaluate(async ([a, b]) => {
    const load = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = src })
    const [ia, ib] = await Promise.all([load(`data:image/png;base64,${a}`), load(`data:image/png;base64,${b}`)])
    const px = (img) => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0); return x.getImageData(0, 0, c.width, c.height).data }
    const pa = px(ia)
    const pb = px(ib)
    let off = 0
    let ink = 0
    for (let i = 0; i < pa.length; i += 4) {
      const da = pa[i] < 128
      const db = pb[i] < 128
      if (da || db) ink++
      if (da !== db) off++
    }
    return { off, ink }
  }, [a.toString('base64'), b.toString('base64')])
  const share = diff.off / diff.ink
  console.log(`lettering outlined: ${live.texts.map(({ role, chars }) => `${role} ${chars.length} letters`).join(', ')}; ${(share * 100).toFixed(2)}% of inked pixels differ from the live drawing`)
  if (share > 0.02) throw new Error('the outlined oval does not match the live drawing')

  mkdirSync(dirname(OUT), { recursive: true })
  writeFileSync(OUT, `${markup}\n`)
  console.log(`→ ${OUT.replace(`${root}/`, '')} (${Math.round(markup.length / 1024)} KB)`)
} finally {
  await browser.close()
  await server.close()
}
