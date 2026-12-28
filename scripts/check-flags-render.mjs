// Render the actual collection at its deployed base, including every record and artwork piece.
// This checks the data-to-view contract and local files; browser interaction and visual layout
// are deliberately left to the separate browser review.
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { DOMParser } from '@xmldom/xmldom'
import { createServer } from 'vite'
import react from '@vitejs/plugin-react'
import { datesInText } from '../src/site/dates.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const base = '/PofBC/'
const origin = 'https://projects.ahmadjalil.com'
const previousLocation = globalThis.location
const server = await createServer({
  root, configFile: false, plugins: [react()], base,
  optimizeDeps: { noDiscovery: true, entries: [] },
  server: { middlewareMode: true, watch: null, ws: false }, appType: 'custom'
})

const elements = (node, tag = '*') => Array.from(node.getElementsByTagName(tag))
const hasClass = (node, name) => (node.getAttribute('class') ?? '').split(/\s+/).includes(name)
const byClass = (node, name) => elements(node).filter((element) => hasClass(element, name))
const text = (node) => (node.nodeType === 9 ? node.documentElement : node).textContent.replace(/\s+/g, ' ').trim()
const containsText = (node, value, context) => {
  assert.ok(text(node).includes(String(value).replace(/\s+/g, ' ').trim()), `${context}: missing displayed text: ${value}`)
}
const linkTo = (node, url) => elements(node, 'a').find((link) => link.getAttribute('href') === url)
const localFile = (file) => resolve(root, /^(src|artwork)\//.test(file) ? file : `public/${file}`)
const failures = []
const checkedVectors = new Set()
const filesByUrl = new Map()
let renders = 0
let imageChecks = 0
let downloadChecks = 0

const check = (label, callback) => {
  try { callback() } catch (error) { failures.push(`${label}: ${error.message}`) }
}

// Public files keep their stable project path; Vite may inline a small held asset. Such an
// inline URL is accepted only when the actual asset resolver maps it to a known local file.
const checkLocalUrl = (value, context) => {
  assert.ok(value && value !== 'undefined' && value !== 'null', `${context}: missing URL`)
  if (value.startsWith('data:image/')) {
    const file = filesByUrl.get(value)
    assert.ok(file && existsSync(localFile(file)), `${context}: unrecognized inline image`)
    return
  }
  assert.ok(value.startsWith(base), `${context}: URL does not use ${base}: ${value.slice(0, 160)}`)
  const path = decodeURIComponent(new URL(value, origin).pathname.slice(base.length))
  assert.ok(path && !path.split('/').includes('..'), `${context}: invalid local path: ${value}`)
  assert.ok([resolve(root, path), resolve(root, 'public', path)].some(existsSync), `${context}: no local file for ${value}`)
}

const checkVector = (item, context) => {
  if (item.format !== 'svg' && extname(item.file ?? '').toLowerCase() !== '.svg') return
  assert.notEqual(item.containsRaster, true, `${context}: an SVG offered as artwork contains a raster`)
  assert.notEqual(item.kind, 'raster', `${context}: raster artwork is being offered through an SVG wrapper`)
  if (checkedVectors.has(item.file)) return
  const svg = readFileSync(localFile(item.file), 'utf8')
  assert.match(svg, /<svg[\s>]/i, `${context}: file is not an SVG`)
  assert.match(svg, /<(?:path|rect|polygon|polyline|circle|ellipse|use)[\s>]/i, `${context}: SVG has no vector geometry`)
  assert.doesNotMatch(svg, /<(?:image|script|foreignObject)\b/i, `${context}: raster wrapper or active SVG content`)
  assert.doesNotMatch(svg, /(?:^|\s)(?:xlink:)?href\s*=\s*["'](?:https?:|\/\/|data:|javascript:)/i, `${context}: SVG depends on external or embedded content`)
  checkedVectors.add(item.file)
}

try {
  const { FlagsView } = await server.ssrLoadModule('/src/flags/FlagsView.jsx')
  const { groupFlags, shortTitle } = await server.ssrLoadModule('/src/flags/relationships.js')
  const model = await server.ssrLoadModule('/src/flags/catalogue.js')
  const { assetUrl } = await server.ssrLoadModule('/src/flags/assets.js')
  const { FLAGS, COMPONENTS, ARTWORK_LABELS, EVIDENCE_LABELS, categoryLabel, componentById, isVector, relatedFlags } = model
  for (const item of [...COMPONENTS, ...FLAGS.flatMap((flag) => [flag.artwork, ...(flag.references ?? []), ...(flag.components ?? [])])]) {
    if (item.file) filesByUrl.set(assetUrl(item.file), item.file)
  }

  const render = (params) => {
    globalThis.location = new URL(`${origin}${base}?${new URLSearchParams({ view: 'flags', ...params })}`)
    // React 19 puts image preload links ahead of the view's own element; the view is what is checked.
    const html = renderToStaticMarkup(React.createElement(FlagsView)).replace(/^(?:<link rel="preload"[^>]*\/>)+/, '')
    const document = new DOMParser({
      onError: (level, message) => { throw new Error(`Invalid rendered markup (${level}): ${message}`) }
    }).parseFromString(html, 'application/xml')
    renders++
    assert.equal(elements(document, 'main').length, 0, 'the site draws the main landmark, not the view')
    assert.equal(byClass(document, 'flags__missing').length, 0, 'held artwork renders the unavailable fallback')
    for (const image of elements(document, 'img')) {
      checkLocalUrl(image.getAttribute('src'), 'image')
      assert.ok(image.hasAttribute('alt'), 'image has no alt attribute')
      imageChecks++
    }
    for (const link of elements(document, 'a').filter((element) => element.hasAttribute('download'))) {
      checkLocalUrl(link.getAttribute('href'), 'download')
      assert.ok(link.getAttribute('download'), 'download has no filename')
      downloadChecks++
    }
    return document
  }

  const assertImage = (node, file, context) => {
    const url = assetUrl(file)
    assert.ok(url, `${context}: asset resolver returned no URL for ${file}`)
    assert.ok(elements(node, 'img').some((image) => image.getAttribute('src') === url), `${context}: image not rendered for ${file}`)
  }
  const assertDownload = (node, item, context, filename) => {
    const url = assetUrl(item.file)
    assert.ok(url, `${context}: asset resolver returned no download URL`)
    assert.ok(elements(node, 'a').some((link) => link.getAttribute('href') === url && link.hasAttribute('download') && (!filename || link.getAttribute('download') === filename)), `${context}: direct download missing for ${item.file}`)
  }
  const assertCredit = (node, item, context) => {
    if (item.credit) containsText(node, item.credit, `${context} credit`)
    if (item.license) containsText(node, item.license, `${context} reuse terms`)
    if (item.licenseUrl) assert.ok(linkTo(node, item.licenseUrl), `${context}: reuse-terms link missing`)
  }
  const assertSources = (node, sources, context) => {
    assert.ok(sources?.length, `${context}: no sources to render`)
    for (const source of sources) assert.ok(linkTo(node, source.url), `${context}: source link missing: ${source.url}`)
  }

  check('Flag catalogue', () => {
    const page = render({})
    const groups = groupFlags(FLAGS)
    containsText(page, `${groups.length} collections · ${FLAGS.length} designs`, 'coverage')
    const cards = byClass(page, 'flags__card')
    assert.equal(cards.length, groups.length, 'one card per reviewed group')
    assert.doesNotMatch(text(page), /Export catalogue|Artwork pieces|Community vector|Reconstructed vector/i)
    for (const { cover, family } of groups) {
      const card = cards.find((item) => linkTo(item, '?view=flags&flag=' + cover.id))
      assert.ok(card, `${cover.id}: cover missing`)
      containsText(card, family?.title ?? shortTitle(cover), cover.id)
      assertImage(card, cover.artwork.file, cover.id)
      assert.doesNotMatch(text(card), /SVG|vector|pieces available/i)
      if (family) containsText(card, `${family.designs.length} designs`, cover.id)
    }
  })

  for (const [filter, expected] of [['vector', FLAGS.filter((flag) => isVector(flag.artwork))], ['raster', FLAGS.filter((flag) =>
    !isVector(flag.artwork) || flag.references?.some((item) => /\.(webp|png|gif|jpe?g)$/i.test(item.file ?? '')))],
    ['reconstruction', FLAGS.filter((flag) => flag.artwork.kind === 'reconstruction')]]) {
    check(`${filter} catalogue`, () => {
      const page = render({ 'flag-format': filter })
      const groups = groupFlags(expected)
      assert.equal(byClass(page, 'flags__card').length, groups.length, `${filter}: wrong number of collections`)
      for (const { cover } of groups) assertImage(page, cover.artwork.file, cover.id)
    })
  }

  for (const flag of FLAGS) check(`Flag ${flag.id}`, () => {
    const page = render({ flag: flag.id })
    const hero = byClass(page, 'flags__hero')[0]
    const intro = byClass(page, 'flags__detail-intro')[0]
    assert.ok(hero && intro, 'detail did not render')
    containsText(intro, flag.title, 'title')
    containsText(intro, categoryLabel(flag.category), 'category')
    containsText(intro, EVIDENCE_LABELS[flag.evidence], 'evidence classification')
    if (flag.dateLabel) containsText(intro, datesInText(flag.dateLabel), 'source date')
    containsText(hero, ARTWORK_LABELS[flag.artwork.kind], 'artwork classification')
    if (flag.variants) {
      const designs = byClass(page, 'flags__designs')[0]
      assert.equal(elements(designs, 'a').length, flag.variants.length)
      for (const id of flag.variants) {
        const link = linkTo(designs, '?view=flags&flag=' + id)
        assert.ok(link, id)
        assert.equal(link.getAttribute('aria-current') === 'page', id === flag.id)
        assertImage(link, model.flagById(id).artwork.file, id)
      }
    }
    for (const record of flag.related) assert.ok(linkTo(intro, record.url), record.url)
    for (const related of relatedFlags(flag)) assert.ok(linkTo(page, '?view=flags&flag=' + related.id))
    assertImage(hero, flag.artwork.file, flag.id)
    assertCredit(hero, flag.artwork, flag.id)
    assertDownload(intro, flag.artwork, flag.id, `${flag.id}.${flag.artwork.format}`)
    assertSources(page, flag.sources, flag.id)
    checkVector(flag.artwork, flag.id)

    const piecePanel = byClass(page, 'flags__pieces')[0]
    const pieceRows = piecePanel ? elements(piecePanel, 'li') : []
    assert.equal(pieceRows.length, flag.components?.length ?? 0, 'per-flag pieces omitted or duplicated')
    for (const [index, reference] of (flag.components ?? []).entries()) {
      const piece = { ...componentById(reference.id), ...reference }
      const row = pieceRows[index]
      if (piece.file) {
        assertImage(row, piece.file, `component ${index}`)
        assertDownload(row, piece, `component ${index}`)
        checkVector(piece, `component ${index}`)
      }
      assertCredit(row, piece, `component ${index}`)
      if (piece.sourceUrl) assert.ok(linkTo(row, piece.sourceUrl), `component ${index}: source link missing`)
    }

    const referenceGrid = byClass(page, 'flags__reference-grid')[0]
    const referenceFigures = referenceGrid ? elements(referenceGrid, 'figure') : []
    assert.equal(referenceFigures.length, flag.references?.length ?? 0, 'references omitted or duplicated')
    for (const [index, reference] of (flag.references ?? []).entries()) {
      const figure = referenceFigures[index]
      containsText(figure, reference.label ?? reference.title, `reference ${index} title`)
      assertCredit(figure, reference, `reference ${index}`)
      if (reference.sourceUrl) assert.ok(linkTo(figure, reference.sourceUrl), `reference ${index}: source link missing`)
      if (!reference.file) continue
      assertDownload(figure, reference, `reference ${index}`)
      if (/\.pdf$/i.test(reference.file)) {
        assert.equal(elements(figure, 'img').length, 0, `reference ${index}: PDF is being rendered as an image`)
        assert.equal(byClass(figure, 'flags__document').length, 1, `reference ${index}: PDF document tile missing`)
        assert.ok(linkTo(figure, assetUrl(reference.file)), `reference ${index}: PDF open link missing`)
      } else {
        assertImage(figure, reference.file, `reference ${index}`)
      }
    }
  })

  for (const flag of FLAGS) for (const alias of flag.aliases ?? []) check(`Alias ${alias}`, () => {
    const page = render({ flag: alias })
    const intro = byClass(page, 'flags__detail-intro')[0]
    assert.ok(intro, 'alias no longer resolves to a detail')
    containsText(intro, flag.title, 'canonical title')
    assertDownload(intro, flag.artwork, 'canonical artwork', `${flag.id}.${flag.artwork.format}`)
  })

  check('Artwork-piece catalogue', () => {
    const page = render({ 'flag-tab': 'pieces' })
    assert.equal(byClass(page, 'flags__card--piece').length, COMPONENTS.length, 'piece count does not match the registry')
    for (const piece of COMPONENTS) assertImage(page, piece.file, piece.id)
  })

  for (const piece of COMPONENTS) check(`Piece ${piece.id}`, () => {
    const page = render({ 'flag-tab': 'pieces', 'flag-component': piece.id })
    const hero = byClass(page, 'flags__hero')[0]
    const intro = byClass(page, 'flags__detail-intro')[0]
    assert.ok(hero && intro, 'piece detail did not render')
    containsText(intro, piece.title, 'piece title')
    containsText(page, ARTWORK_LABELS[piece.kind], 'piece artwork classification')
    containsText(intro, piece.format.toUpperCase(), 'piece format')
    assertImage(hero, piece.file, piece.id)
    assertDownload(intro, piece, piece.id)
    assertCredit(hero, piece, piece.id)
    assertSources(page, piece.sources ?? [{ url: piece.sourceUrl }], piece.id)
    checkVector(piece, piece.id)
    const related = FLAGS.filter((flag) => flag.components?.some((reference) => reference.id === piece.id))
    assert.equal(byClass(page, 'flags__card').length, related.length, 'piece-to-flag links omit or duplicate a record')
  })

  for (const [params, notice] of [[{ flag: 'missing-record-for-render-check' }, 'Flag not found'], [{ 'flag-component': 'missing-piece-for-render-check' }, 'Artwork piece not found']]) check(`Unknown ${Object.keys(params)[0]} route`, () => {
    const page = render(params)
    containsText(page, notice, 'unknown record state')
    assert.equal(elements(page, 'img').length, 0, 'unknown route must not display unrelated artwork')
    assert.ok(linkTo(page, '?view=flags'), 'unknown route lacks a collection return link')
  })

  if (failures.length) {
    console.error(failures.slice(0, 20).map((message) => `FAIL ${message}`).join('\n'))
    if (failures.length > 20) console.error(`…and ${failures.length - 20} additional failing routes.`)
    process.exitCode = 1
  }
  console.log(`Rendered ${renders} flag-collection routes at ${base}: ${FLAGS.length} flag details, ${COMPONENTS.length} piece details, catalogues, aliases and missing records. Checked ${imageChecks} image URLs, ${downloadChecks} downloads and ${checkedVectors.size} distinct SVG files. ${failures.length ? `${failures.length} route checks failed.` : 'All render checks passed.'}`)
} finally {
  if (previousLocation === undefined) delete globalThis.location
  else globalThis.location = previousLocation
  await server.close()
}
