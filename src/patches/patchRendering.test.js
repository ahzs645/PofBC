import { studyCatalogue } from './studyCatalogue.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import { patchReference, referenceNote, artworkChecks } from './patchReference.js'
import { stitchDrawing, stitchSettings, replaceEdges } from './patchRendering.js'
import { goldThread } from './renderStitched.js'
import catalog from './patchReferences.json' with { type: 'json' }

const manifest = JSON.parse(readFileSync(new URL('../../vendor/patcher/library/manifest.json', import.meta.url), 'utf8'))
const designs = studyCatalogue(manifest).orgs.flatMap((o) => o.patches).filter((p) => p.collection === 'patches')
const byId = (id) => designs.find((p) => p.id === id)

test('each sourced design has its own evidence and every other variant identifies its related design', () => {
  assert.equal(designs.length, 154)
  assert.deepEqual(Object.keys(catalog.entries).sort(), designs.filter((p) => p.sourceUrl).map((p) => p.id).sort())
  assert.equal(Object.keys(catalog.entries).length, 141)
  for (const p of designs) {
    const ref = patchReference(p)
    assert.ok(ref?.file, p.id)
    assert.equal(ref.direct, Boolean(p.sourceUrl), p.id)
    if (ref.direct) {
      assert.equal(ref.basis, p.id)
      assert.equal(ref.url, p.sourceUrl)
    } else {
      assert.ok(p.group && p.group === byId(ref.basis).group)
      assert.match(referenceNote(ref), /no direct source/)
    }
  }
  for (const [id, note] of Object.entries(artworkChecks)) {
    assert.equal(referenceNote(patchReference(byId(id))), note)
  }
  assert.equal(patchReference({ ...byId('S56-O37'), sourceUrl: 'different' }), null)
  assert.equal(patchReference(byId('FO-ministry-of-forests')).page, 75)
})

test('the reference files match their recorded checksums and crops use source pixels', () => {
  assert.equal(Object.keys(catalog.sources).length, 61)
  for (const { file, sha256 } of Object.values(catalog.sources)) {
    const bytes = readFileSync(new URL('../../public/patch-references/' + file, import.meta.url))
    assert.equal(createHash('sha256').update(bytes).digest('hex'), sha256, file)
  }
  const crops = Object.values(catalog.entries).filter((e) => e.box)
  assert.equal(crops.length, 124)
  for (const { box: [x, y, right, bottom], selection } of crops) {
    assert.ok(x >= 0 && y >= 0 && right > x && bottom > y)
    assert.ok(['atlas', 'manual'].includes(selection))
  }
})

test('mark outlined captions for sewing without changing Classic or replacing an existing letter label', () => {
  Object.assign(globalThis, { DOMParser, XMLSerializer })
  const svg = '<svg xmlns="http://www.w3.org/2000/svg"><g data-caption="FISH &amp; GAME"><path d="M0 0L2 2"/></g><g data-caption="New" data-live-text="Existing"/><g/></svg>'
  assert.equal(stitchDrawing(svg, 'classic'), svg)
  const out = stitchDrawing(svg, 'detail')
  const doc = new DOMParser().parseFromString(out, 'image/svg+xml')
  const groups = doc.getElementsByTagName('g')
  assert.equal(groups[0].getAttribute('data-live-text'), 'FISH & GAME')
  assert.equal(groups[1].getAttribute('data-live-text'), 'Existing')
  assert.equal(groups[2].hasAttribute('data-live-text'), false)
  assert.equal(doc.getElementsByTagName('path')[0].getAttribute('d'), 'M0 0L2 2')
  assert.equal(stitchDrawing(out, 'detail'), out)
})

test('the profile scales the edge to the patch and respects explicit lettering choices', () => {
  const tab = byId('S27-O02')
  const arch = byId('S30-O04')
  const crest = byId('S25-O03')
  const settings = (p, type) => stitchSettings(p, '89', 'merrow', 'detail', type)
  assert.deepEqual(stitchSettings(tab, '89', 'satin', 'classic'), { widthMm: 89, border: 'satin' })
  assert.ok(settings(tab).borderWidthMm < settings(arch).borderWidthMm)
  assert.equal(settings(tab).raiseText, false)
  assert.equal(settings(arch).raiseText, false)
  assert.equal(settings(crest).raiseText, true)
  assert.equal(settings(crest, 'flat').raiseText, false)
  assert.equal(settings(arch, 'raised').raiseText, true)
})

test('fine thread is limited to the two studies with small openings in their logos', () => {
  for (const p of designs) {
    const detailed = stitchSettings(p, 89, 'merrow', 'detail')
    const study = stitchSettings(p, 89, 'merrow', 'study')
    if (p.id === 'MC32-O01' || p.id === 'S56-O36') {
      assert.ok(study.pxPerMm > detailed.pxPerMm)
      assert.ok(study.pullCompMm < detailed.pullCompMm)
      assert.ok(study.fillSpacingMm < detailed.fillSpacingMm)
      assert.equal(study.borderWidthMm, detailed.borderWidthMm)
    } else assert.deepEqual(study, detailed)
  }
})

test('the corrected edge stays on all four corners of a long tab at sewing resolution', async () => {
  // Use the same TypeScript modules and alias as the browser.
  const { runnerImport } = await import('vite')
  const patcher = fileURLToPath(new URL('../../vendor/patcher/src/index.ts', import.meta.url))
  const { module: { patchEdges } } = await runnerImport(fileURLToPath(new URL('./patchPlan.js', import.meta.url)),
    { resolve: { alias: { patcher } } })
  const width = 970
  const height = 370
  const data = new Uint8ClampedArray(width * height * 4)
  for (let y = 40; y < 330; y++) for (let x = 40; x < 930; x++) data[(y * width + x) * 4 + 3] = 255
  for (const border of ['merrow', 'satin']) {
    const opts = stitchSettings(byId('S27-O02'), 89, border, 'detail')
    const [{ outline, points }] = patchEdges({ data, width, height }, opts)
    for (const x of [4, 93]) for (const y of [4, 33]) {
      let distance = Infinity
      for (let i = 0; i < outline.length; i += 2) distance = Math.min(distance, Math.hypot(outline[i] - x, outline[i + 1] - y))
      assert.ok(distance < 0.5, border + ' missed a corner by ' + distance + ' mm')
    }
    for (let i = 0; i < points.length; i += 2) {
      const x = points[i], y = points[i + 1]
      const distance = Math.min(Math.abs(x - 4), Math.abs(x - 93), Math.abs(y - 4), Math.abs(y - 33))
      assert.ok(distance < 1.7, border + ' crossed the tab')
    }
  }
})

test('edge replacement preserves other blocks, respects no edge and safely handles mismatched outlines', () => {
  const fill = { kind: 'fill', points: [0, 0, 1, 1] }
  const result = { blocks: [fill, { kind: 'border', points: [0, 0] }], outlines: [[0, 0]], stitchCount: 3 }
  const shape = { outline: [1, 1, 3, 3], points: [1, 1, 3, 3, 1, 1] }
  const out = replaceEdges(result, [shape])
  assert.equal(out.blocks[0], fill)
  assert.equal(out.stitchCount, 5)
  assert.equal(out.blocks[1].points, shape.points)
  assert.deepEqual([...out.blocks[1].jumps], [0])
  assert.deepEqual(out.outlines, [shape.outline])
  assert.equal(replaceEdges(result, [shape, shape]), result)
  assert.equal(replaceEdges(result, []), result)
  assert.equal(result.stitchCount, 3)
  assert.deepEqual(replaceEdges({ ...result, blocks: [fill] }, [shape]).blocks, [fill])
})

test('secondary crops keep the original citation and frame related specimens separately', () => {
  const examples = designs.map(patchReference).filter((ref) => ref.comparison)
  assert.equal(examples.length, 5)
  for (const ref of examples) {
    assert.equal(ref.key, 'S56')
    assert.equal(ref.direct, true)
    assert.equal(ref.comparison.direct, false)
    const { key, url, file, box: [l, t, r, b] } = ref.comparison
    assert.equal(url, catalog.sources[key].url)
    assert.equal(file, catalog.sources[key].file)
    const [width, height] = key === 'BCF' ? [447, 447] : [480, 640]
    assert.ok(l >= 0 && t >= 0 && r > l && b > t && r <= width && b <= height)
  }
  const archive = patchReference(byId('S56-O35')).comparison
  const manifest = JSON.parse(readFileSync(new URL('../../research/identity/bc-ferries/reference-manifest.json', import.meta.url)))
  assert.equal(archive.sha256, manifest.find((m) => m.original_zip_member.endsWith('/images (2).jpeg')).sha256)
})

test('metallic shading applies to the historical golds and leaves fabric, ivory and red matte', () => {
  for (const ink of ['#bfa271', '#c3a16e', '#c8ab59', '#bca575']) assert.ok(goldThread(ink))
  for (const ink of ['#16503b', '#17131b', '#e2d8bb', '#bc1631', '#253868', '#ffffff']) assert.ok(!goldThread(ink))
})

test('all flagged drawings have reversible, source-linked studies with portable lettering', async () => {
  Object.assign(globalThis, { DOMParser, XMLSerializer })
  const { patchStudies, studyDrawing, provincialSymbol } = await import('./patchStudies.js')
  const fan = readFileSync(new URL('../../artwork/patches/justice-institute/S56-O46.svg', import.meta.url), 'utf8')
  assert.equal(createHash('sha256').update(fan).digest('hex'), '6215880570b56d580edc1f7985369b07b5c7620c5825b15ef728a94a6c62ffa8')
  const logos = { PofBC: provincialSymbol, 'S56-O46': fan }
  const { joinSvg, unwrapBlock } = await import('../../vendor/patcher/src/library-join.js')
  const read = (file) => readFileSync(new URL('../../vendor/patcher/library/' + file, import.meta.url), 'utf8')
  // As in Badge Studio, exercise the geometry on a fresh checkout before
  // npm run build:assets has produced the actual glyph outlines.
  const font = new URL('../fonts/generated/outlines.js', import.meta.url)
  const face = existsSync(font) ? (await import(font)).default.bold : {
    unitsPerEm: 1000, glyphs: Object.fromEntries(Array.from({ length: 26 }, (_, i) => [65 + i, 'M0 -700H600V0H0Z']))
  }
  assert.deepEqual(Object.keys(patchStudies).sort(), Object.keys(artworkChecks).sort())
  assert.equal(Object.keys(patchStudies).length, 16)
  for (const [id, study] of Object.entries(patchStudies)) {
    const patch = byId(id)
    assert.ok(artworkChecks[id] && patchReference(patch).direct)
    const paths = Object.assign({}, ...(patch.bundles ?? []).map((name) => JSON.parse(read(manifest.shared.bundles.find((b) => b.name === name).file))))
    const svg = patch.archived ? readFileSync(new URL('./study-bases/' + patch.id + '.svg', import.meta.url), 'utf8') : joinSvg(read(patch.svg), {
      block: (key) => unwrapBlock(key, read(manifest.shared.blocks.find((b) => b.id === key).file)),
      path: (key) => paths[key]
    })
    const result = studyDrawing(svg, id, face, logos[study.logo])
    const doc = new DOMParser().parseFromString(result, 'image/svg+xml')
    assert.equal(doc.documentElement.getAttribute('data-study-of'), id)
    assert.ok(doc.getElementsByTagName('title')[0].textContent.includes('experimental'))
    assert.doesNotMatch(result, /data-master-geometry-hash|<image|<script|<text\b|NaN|Infinity|undefined/)
    assert.equal(doc.documentElement.hasAttribute('data-wording'), Boolean(study.tentative))
    const captions = Array.from(doc.getElementsByTagName('g')).map((el) => el.getAttribute('data-caption')).filter(Boolean)
    if (id === 'MC41-O01') {
      assert.match(result, /data-window="body"/)
      assert.ok(captions.includes('CONSERVATION OFFICER SERVICE'))
    }
    if (id === 'MC24-O01' || id === 'MC25-O01') assert.ok(captions.includes('BRITISH') && captions.includes('COLUMBIA'))
    if (id === 'MC32-O01' || id === 'S56-O36') {
      const crest = id === 'MC32-O01'
      const key = crest ? 'PofBC' : 'S56-O46'
      assert.equal(doc.documentElement.getAttribute('data-logo-source'), key)
      const source = new DOMParser().parseFromString(logos[key], 'image/svg+xml')
      const original = crest ? source.getElementsByTagName('g')[0] : source.getElementById('central-monogram')
      const components = Array.from(doc.getElementsByTagName('g')).filter((g) =>
        g.getAttribute('data-component') === (crest ? 'provincial-mark' : 'jibc-monogram'))
      assert.equal(components.length, 1)
      const [mark] = components
      assert.equal(mark.getAttribute('fill'), crest ? '#c8ab59' : '#cdb171')
      const geometry = (group) => Array.from(group.getElementsByTagName('*'))
        .filter((el) => el.tagName !== 'g')
        .map((el) => [el.tagName, ...['d', 'fill-rule', 'points', 'cx', 'cy', 'rx', 'ry', 'transform'].map((a) => el.getAttribute(a))])
      assert.equal(geometry(mark).length, crest ? 26 : 4)
      assert.deepEqual(geometry(mark), geometry(original))
      assert.doesNotMatch(result, /plateforge-historical-arms|data-study-layer="twist"|badge-border-outer/)
      assert.deepEqual(captions, crest ? ['CONSERVATION OFFICER', 'BRITISH COLUMBIA', 'ENVIRONMENT'] : ['BRITISH COLUMBIA', 'JUSTICE INSTITUTE'])
    }
    if (id === 'S56-O37') assert.deepEqual(captions, ['BRITISH COLUMBIA', 'FERRIES'])
    if (id === 'S56-O35') assert.deepEqual(captions, ['BRITISH COLUMBIA', 'FERRY CORPORATION'])
    if (id === 'S56-O48' || id === 'S56-O49') {
      assert.match(result, /data-study-layer="sfu-shield"/)
      assert.deepEqual(captions.slice(-2), ['SECURITY', 'SERVICES'])
    }
    if (study.fabric) assert.ok(!result.includes(study.fabric), id)
    if (id === 'S48-O01') assert.match(result, /translate\(-781 -485\)/)
    if (id === 'MC25-O01') assert.match(result, /FISH &amp; WILDLIFE BRANCH/)
    assert.equal(createHash('sha256').update(svg).digest('hex'), patch.sha256)
  }
  assert.equal(studyDrawing('<svg/>', 'S56-O38'), '<svg/>')
})

test('the full Corrections caption stays inside the reviewed collector-board crop', () => {
  const board = Object.values(catalog.entries).filter((ref) => ref.key === 'S56')
  assert.equal(board.length, 58)
  for (const { box: [l, t, r, b] } of board) assert.ok(l >= 0 && t >= 0 && r <= 480 && b <= 640)
  const [left, top, right, bottom] = catalog.entries['S56-O32'].box
  assert.ok(left <= 197 && top <= 387 && right >= 265 && bottom >= 424)
})
