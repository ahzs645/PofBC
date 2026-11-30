import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { INITIATIVES, loadInitiative } from './initiatives.js'
import { imagesOf, resolveInitiativeSelection, searchInitiatives } from './initiativeModel.js'
import { readInitiativePlace } from './initiativePlace.js'

test('BC 21 is searchable and its standard and extension marks and source records stay distinct', async () => {
  assert.ok(searchInitiatives('BC21', INITIATIVES).some(({ id }) => id === 'bc-21'))
  const url = 'https://projects.ahmadjalil.com/PofBC/?view=initiatives&initiative=bc-21&section=marks&record=bc21-standard-mark'
  const place = readInitiativePlace(url)
  const detail = await loadInitiative(place.initiative)
  const { section, record } = resolveInitiativeSelection(detail, place)
  assert.equal(section.id, 'marks')
  assert.equal(record.id, 'bc21-standard-mark')
  assert.deepEqual(section.records.map(({ id }) => id), ['bc21-standard-mark', 'bc21-community-projects-mark', 'bc21-power-smart-mark'])
  assert.equal(imagesOf(section.records[1]).length, 0)
  assert.equal(imagesOf(section.records[2]).length, 0)
  const sources = new Set(detail.sources.map(({ id }) => id))
  for (const s of detail.sections) {
    if (s.type === 'sources') continue
    for (const item of s.records) {
      assert.ok(item.sourceRefs?.length, item.id)
      for (const ref of item.sourceRefs) assert.ok(sources.has(ref.sourceId), item.id)
    }
  }
  assert.ok(detail.relatedLinks.some(({ to }) => to.initiative === 'power-smart'))
  assert.ok(detail.relatedLinks.some(({ to }) => to.node === 'bc-transportation-financing-authority'))
})

test('the four downloadable reconstructions use the centered path geometry and no raster or font assets', async () => {
  const detail = await loadInitiative('bc-21')
  const { record } = resolveInitiativeSelection(detail, { record: 'bc21-standard-mark' })
  const images = imagesOf(record)
  assert.equal(images.length, 4)
  for (const [i, image] of images.entries()) {
    assert.equal(image.evidenceType, 'vector-reconstruction')
    assert.equal(image.downloadLabel, 'reconstructed SVG')
    const svg = await readFile(new URL('../../public/' + image.file, import.meta.url), 'utf8')
    assert.match(svg, /<svg\b/)
    assert.doesNotMatch(svg, /<(?:image|text|script|foreignObject)\b|\bhref\s*=|@import/i)
    assert.match(svg, /id="glyph-B"[^>]*\bd="M44\.5\b/)
    assert.match(svg, /id="glyph-C"[^>]*\bd="M955\.5\b/)
    assert.equal((svg.match(/<path\b/g) ?? []).length, [33, 31, 4, 31][i])
  }
})

test('the rendered BC 21 mark links to the reconstruction and page-numbered evidence on the project base', async () => {
  const [{ createServer }, { default: react }, { default: React }, { renderToStaticMarkup }, { fileURLToPath }] = await Promise.all([
    import('vite'), import('@vitejs/plugin-react'), import('react'), import('react-dom/server'), import('node:url')
  ])
  const server = await createServer({
    configFile: false,
    root: fileURLToPath(new URL('../../', import.meta.url)),
    base: '/PofBC/',
    plugins: [react()],
    server: { middlewareMode: true, hmr: false, watch: null },
    appType: 'custom', logLevel: 'silent'
  })
  try {
    const { InitiativeDetail } = await server.ssrLoadModule('/src/initiatives/InitiativeDetail.jsx')
    const initiative = await loadInitiative('bc-21')
    const render = (place) => renderToStaticMarkup(React.createElement(InitiativeDetail, { initiative, place, onChange() {} }))
    const html = render({ record: 'bc21-standard-mark' })
    assert.match(html, /href="\/PofBC\/initiatives\/bc-21\/period-punctuation\.svg" download/)
    assert.match(html, /Download reconstructed SVG/)
    assert.match(html, /Braundy-Lessons-Learned-and-Best-Practices-2018-Nov-29.pdf#page=97/)
    const timeline = render({ section: 'timeline' })
    assert.match(timeline, /Nukko Lake Elementary addition begins/)
    assert.match(timeline, /Build BC Special Account eliminated/)
    assert.match(timeline, /Build BC Act repealed; financing authority continued/)
    assert.match(timeline, /04044_01#section25/)
    assert.match(html, /v36n25june21-1995A\.pdf#page=43/)
    assert.match(render({ record: 'bc21-community-projects-mark' }), /v35n9March2-1994A\.pdf#page=11/)
  } finally {
    await server.close()
  }
})
