import { bearAwareWindowId, bearAwareWindowSvg } from '../initiatives/bearAwareArtwork.js'
import { bearAwareWindow } from './bearAwareWindow.js'
// The signs hang together as the posters do: every series lists real signs, every part sits on its
// drawing and names layers the drawing has, and every link lands somewhere that exists.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { SIGNS, SIGN_SERIES, signIds } from './catalogue.js'
import { FOREST_SERVICE_SIGNS } from './forest-service/signs.js'
import { FISH_WILDLIFE_SIGNS } from './fish-wildlife/signs.js'
import { ENTRY_SIGNS } from './entering-bc/signs.js'
import { INFORMATION_SIGNS, informationEditionFile } from './information-signs/signs.js'
import { TOURISM_SIGNS } from './tourism/signs.js'
import { PARKS_SIGNS } from './parks/signs.js'
import { FIRE_DANGER_IDS, FIRE_DANGER_SIGNS, MERGED_INTO, fireDangerSpec } from './fire-danger/signs.js'
import { CONFIGS, markerTransform, transitionPose } from './fire-danger/installations.js'
import { loadInitiative } from '../initiatives/initiatives.js'
import { POSTERS } from '../posters/catalogue.js'
import { FOREST_SERVICE_POSTERS } from '../posters/forest-service/posters.js'
import { GALLERY_COLLECTIONS } from '../gallery/collections.js'
import { forestSigns, FOREST_ROADS } from './forest-roads/signs.js'
import { describe, plaques } from './stop-of-interest/signs.js'
import { asSvg, draw } from './stop-of-interest/drawing.js'
import { EVENTS } from '../events/events.js'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const anniversary = read('../../public/identity-collected/bc-150-years/bc-150-years.svg')
const plaqueParts = {}
const plaqueDrawings = {}
for (const [id, record] of Object.entries(plaques)) {
  const drawing = draw(record, anniversary)
  plaqueParts[id] = describe(record, drawing)
  plaqueDrawings[id] = asSvg(record, drawing)
}
const DRAWINGS = {
  ...plaqueDrawings,
  ...Object.fromEntries(Object.keys(forestSigns).map(id => [id, read('./forest-roads/' + id + '.svg')])),
  [bearAwareWindowId]: read(`../../public/${bearAwareWindowSvg}`),
  ...Object.fromEntries(Object.keys(ENTRY_SIGNS).map((id) => [id, read(`./entering-bc/${id}.svg`)])),
  ...Object.fromEntries(Object.keys(INFORMATION_SIGNS).map((id) => [id, read(`./information-signs/${id}.svg`)])),
  'fire-day': read('./forest-service/fire-day.svg'),
  'cheakamus-notice-to-anglers': read('./fish-wildlife/cheakamus.svg'),
  lookout: read('./forest-service/lookout.svg'),
  'forest-closure': read('./forest-service/forest-closure.svg'),
  'super-natural-bordered': read('./tourism/super-natural-bordered.svg'),
  'super-natural': read('./tourism/super-natural.svg'),
  'proposed-park-symbols': read('./parks/proposed-park-symbols.svg'),
  ...Object.fromEntries(FIRE_DANGER_IDS.map((id) => [id, read(`./fire-danger/${id}.svg`)]))
}
const ALL_SIGNS = { ...plaqueParts, ...forestSigns, [bearAwareWindowId]: bearAwareWindow, ...ENTRY_SIGNS, ...INFORMATION_SIGNS, ...FOREST_SERVICE_SIGNS, ...TOURISM_SIGNS, ...FISH_WILDLIFE_SIGNS, ...PARKS_SIGNS, ...FIRE_DANGER_SIGNS }
const GOVERNMENT = read('../government/historyData.js')
const GALLERIES = new Set(GALLERY_COLLECTIONS.map(({ id }) => id))
const idsIn = (selector) => [...selector.matchAll(/#([\w-]+)/g)].map((m) => m[1])

test('every series lists signs that exist, each in the series it names', () => {
  const listed = signIds()
  assert.equal(new Set(listed).size, listed.length)
  assert.deepEqual([...listed].sort(), Object.keys(SIGNS).sort())
  for (const series of SIGN_SERIES) for (const id of series.signs) assert.equal(SIGNS[id].series, series.id)
})

test('every part sits on its drawing and names layers the drawing has', () => {
  for (const [id, { parts, order, regions }] of Object.entries(ALL_SIGNS)) {
    const { view } = SIGNS[id]
    const viewBox = /viewBox="([^"]+)"/.exec(DRAWINGS[id])[1].split(/[\s,]+/).map(Number)
    assert.deepEqual(viewBox, [view.x, view.y, view.w, view.h], `${id}: viewBox`)
    assert.equal(order[0], 'overview')
    assert.deepEqual([...order].sort(), Object.keys(parts).sort())
    assert.deepEqual([...regions].sort(), order.filter((part) => part !== 'overview').sort())
    for (const partId of order) {
      const { box, layer, panel } = parts[partId]
      assert.ok(box.x >= view.x - 1 && box.y >= view.y - 1 && box.x + box.w <= view.x + view.w + 1 && box.y + box.h <= view.y + view.h + 1, `${id}/${partId}: box`)
      assert.ok(panel?.heading && panel.lede, `${id}/${partId}: panel`)
      if (partId === 'overview') continue
      for (const name of idsIn(layer)) assert.ok(DRAWINGS[id].includes(`id="${name}"`), `${id}/${partId}: no #${name}`)
    }
  }
})

test('every link lands somewhere that exists, and no text has an em dash', async () => {
  for (const [id, { parts }] of Object.entries(ALL_SIGNS)) {
    for (const [partId, { panel }] of Object.entries(parts)) {
      const words = [panel.eyebrow, panel.heading, panel.em, panel.lede, ...(panel.blocks ?? []).filter((b) => typeof b === 'string')]
      for (const text of words.filter(Boolean)) assert.ok(!text.includes('—'), `${id}/${partId}: ${text}`)
      for (const block of panel.blocks ?? []) {
        for (const { to } of block.links ?? []) {
          if (to.view === 'posters') {
            assert.ok(POSTERS[to.poster], `${id}/${partId}: no poster ${to.poster}`)
            if (to.part) assert.ok(FOREST_SERVICE_POSTERS[to.poster]?.parts[to.part], `${id}/${partId}: no part ${to.part}`)
          } else if (to.view === 'signs') {
            assert.ok(SIGNS[to.sign] && to.sign !== id, `${id}/${partId}: no other sign ${to.sign}`)
          } else if (to.view === 'road-signs') {
            assert.equal(to.section, FOREST_ROADS)
          } else if (to.view === 'gallery') {
            assert.ok(GALLERIES.has(to.logos), `${id}/${partId}: no logo collection ${to.logos}`)
          } else if (to.view === 'initiatives') {
            const initiative = await loadInitiative(to.initiative)
            const section = initiative?.sections.find((entry) => entry.id === to.section)
            assert.ok(section, `${id}/${partId}: no initiative section ${to.section}`)
            if (to.record) assert.ok(section.records?.some(({ id }) => id === to.record), `no initiative record ${to.record}`)
            if (to.page) assert.ok(section.guide?.chapters.flatMap((entry) => entry.pages)[to.page - 1], `no guide page ${to.page}`)
          } else if (to.view === 'government') {
            assert.ok(GOVERNMENT.includes(`"${to.node}"`), `${id}/${partId}: no body ${to.node}`)
          } else if (to.view === 'publications') {
            assert.ok(existsSync(new URL(`../publications/books/${to.publication}/book.json`, import.meta.url)), `${id}/${partId}: no publication ${to.publication}`)
          } else if (to.view === 'events') {
            assert.ok(EVENTS.some(({ id }) => id === to.event), `${id}/${partId}: no event ${to.event}`)
          } else assert.ok(['internal', 'generator'].includes(to.view), `${id}/${partId}: unexpected view ${to.view}`)
        }
      }
    }
  }
})

test('every sign has a drawing and a set of parts, and nothing else does', () => {
  assert.deepEqual(Object.keys(ALL_SIGNS).sort(), signIds().sort())
  assert.deepEqual(Object.keys(DRAWINGS).sort(), signIds().sort())
})

test('the three I-180 variants keep their own source drawings and share one shelf card', () => {
  const ids = Object.keys(ENTRY_SIGNS)
  assert.deepEqual(ids.filter((id) => !SIGNS[id].variantOf), ['i-180', 'i-181', 'i-182'])
  assert.deepEqual(ids.filter((id) => (SIGNS[id].variantOf ?? id) === 'i-180'), ['i-180', 'i-180x', 'i-180b'])
  for (const id of ids) {
    assert.match(DRAWINGS[id], /<path\b/, id)
    assert.doesNotMatch(DRAWINGS[id], /<(image|text|foreignObject)\b/, id)
  }
})

test('each entry sign offers both outlined and live-text lettering editions', () => {
  for (const [id, { parts, regions, variations }] of Object.entries(ENTRY_SIGNS)) {
    const editions = parts.overview.panel.blocks.find((block) => block.downloads)?.downloads
    assert.equal(editions?.length, 2, id)
    assert.deepEqual(variations.options.map(({ id }) => id), ['manual', 'reconstruction'])
    assert.equal(variations.defaultId, 'reconstruction')
    assert.equal(typeof variations.options[1].loadSvg, 'function')
    for (const { file } of editions) {
      const drawing = read(`../../public/${file}`)
      assert.ok(drawing.includes(`id="${id}-panel"`), id)
      assert.match(drawing, /<path\b/, id)
      assert.doesNotMatch(drawing, /<(image|foreignObject)\b/, id)
      assert.equal(/<text\b/.test(drawing), file.endsWith('-editable.svg'), file)
      assert.equal(drawing.match(/viewBox="([^"]+)"/)[1], DRAWINGS[id].match(/viewBox="([^"]+)"/)[1], file)
      for (const region of regions) for (const layerId of idsIn(parts[region].layer)) {
        assert.ok(drawing.includes(`id="${layerId}"`), `${file}: no #${layerId}`)
      }
    }
  }
})

test('each information sign is outlined, offers both editions, and draws the design system’s BC mark', () => {
  const mark = read('../../artwork/signs/information-signs/source/bc-mark-horizontal.svg')
  const shapes = (svg) => [...svg.matchAll(/<(path|rect|polygon)\b([^>]*)\/>/g)]
    .map(([, tag, attrs]) => [tag, attrs.replace(/\s*fill="[^"]*"/, '').trim()])
  const markShapes = shapes(mark)
  assert.equal(markShapes.length, 20)
  for (const [id, { parts, regions, variations }] of Object.entries(INFORMATION_SIGNS)) {
    assert.deepEqual(variations.options.map(({ id }) => id), ['v4', 'v2'])
    assert.equal(typeof variations.options[1].loadSvg, 'function')
    const files = parts.overview.panel.blocks.find((block) => block.downloads).downloads.map(({ file }) => file)
    assert.deepEqual(files.slice(0, 2), [informationEditionFile(id, 'v4'), informationEditionFile(id, 'v2')])
    // The site's drawing is the Version 4 outline file.
    assert.equal(read(`../../public/${files[0]}`), DRAWINGS[id])
    for (const file of files) {
      const drawing = read(`../../public/${file}`)
      assert.doesNotMatch(drawing, /<(image|foreignObject)\b/, file)
      assert.equal(/<text\b/.test(drawing), file.endsWith('-editable.svg'), file)
      assert.equal(drawing.match(/viewBox="([^"]+)"/)[1], '0 0 1224 1222', file)
      assert.ok(drawing.includes(`id="${id}-panel"`), file)
      for (const region of regions) for (const layerId of idsIn(parts[region].layer)) assert.ok(drawing.includes(`id="${layerId}"`), `${file}: no #${layerId}`)
      // The mark's shapes are the source file's, unchanged, in its own order.
      const group = drawing.split(`id="${id}-mark"`)[1].split('</g>')[0]
      assert.deepEqual(shapes(group), markShapes, file)
    }
  }
})

test('the welcome sign keeps the flag the generator draws, path for path', async () => {
  const { FLAG } = await import('../assets/flagMark.js')
  const drawing = DRAWINGS['super-natural']
  const group = /<g id="existing-spirit-of-bc-flag"[^>]*>([\s\S]*?)<\/g>/.exec(drawing)[1]
  const paths = [...group.matchAll(/ d="([^"]+)" fill="([^"]+)"/g)].map(([, d, fill]) => ({ d, fill }))
  assert.deepEqual(paths, FLAG.shapes.map(({ d, fill }) => ({ d, fill })))
  // Its ids are prefixed, so it can sit on a page beside another drawing without a collision.
  for (const generic of ['id="title"', 'id="desc"', 'id="above-baseline"', 'id="below-baseline"']) assert.ok(!drawing.includes(generic), generic)
})

test('the Cheakamus sign draws the gallery’s Fish and Wildlife paths in sign colours', () => {
  const master = read('../../public/identity-recreation-conservation/drc-fw-oval-1973.svg')
  const sign = DRAWINGS['cheakamus-notice-to-anglers']
  const emblem = sign.split('id="ck-fw-emblem"')[1].split('id="ck-red-header"')[0]
  const paths = (svg) => [...svg.matchAll(/<path\b[^>]*\sd="([^"]+)"[^>]*fill-rule="([^"]+)"/g)]
    .map(([, d, fillRule]) => ({ d: d.replace(/\s+/g, ' ').trim(), fillRule }))
  assert.ok(paths(master).length > 0)
  assert.deepEqual(paths(emblem), paths(master))
  assert.match(emblem, /fill="#E5B641"/)
  assert.match(emblem, /fill="#252D23"/)
})

test('the blue-bordered sign uses the font’s kerning and advances for each complete line', async () => {
  const { default: opentype } = await import('opentype.js')
  const file = new URL('../../artwork/signs/super-natural-bordered/texgyretermes-bold.otf', import.meta.url)
  const bytes = readFileSync(file)
  const font = opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))
  const drawing = DRAWINGS['super-natural-bordered']
  const size = 99
  for (const [line, baseline] of [['Super, Natural', 127], ['British Columbia', 266], ['welcomes you', 377]]) {
    const start = (SIGNS['super-natural-bordered'].view.w - font.getAdvanceWidth(line, size)) / 2
    const expected = font.getPath(line, start, baseline, size, { kerning: true })
    const group = drawing.split(`aria-label="${line}"`)[1].split('</g>')[0]
    assert.doesNotMatch(group, /transform=/)
    const actual = [...group.matchAll(/<path d="([^"]+)"/g)].map(([, path]) => path).join('')
    assert.equal(actual, expected.toPathData({ flipY: false, decimalPlaces: 3 }), line)
  }
})

test('the closure sign is the package’s two faces in one drawing, one strip showing at a time', () => {
  const drawing = DRAWINGS['forest-closure']
  const artwork = (name) => read(`../../artwork/signs/forest-closure/svg/${name}`)
  const paths = (svg) => [...svg.matchAll(/ d="([^"]+)"/g)].map(([, d]) => d)
  const open = artwork('forest-closure-open.svg')
  const closed = artwork('forest-closure-closed.svg')
  const closedStrip = closed.slice(closed.indexOf('<g id="closed-panel"'))
  // Every path of the OPEN sign, then the CLOSED strip's, unchanged.
  assert.deepEqual(paths(drawing), [...paths(open), ...paths(closedStrip)])
  // Its ids are prefixed, so it can sit on a page beside another drawing without a collision.
  for (const [, id] of drawing.matchAll(/ id="([^"]+)"/g)) assert.ok(id.startsWith('fc-'), id)
  for (const [, id] of drawing.matchAll(/url\(#([^)]+)\)/g)) assert.ok(drawing.includes(`id="${id}"`), id)
  assert.ok(!/<title[^>]*>[^<]*—/.test(drawing))
  // The Strip switch names a face for each option; as drawn, the first shows and the rest are hidden.
  const { options } = ALL_SIGNS['forest-closure'].variations
  assert.deepEqual(options.map(({ id }) => id), ['open', 'closed'])
  options.forEach(({ show }, i) => {
    for (const name of idsIn(show)) {
      const tag = new RegExp(`<g id="${name}"[^>]*>`).exec(drawing)?.[0]
      assert.ok(tag, `no #${name}`)
      assert.equal(tag.includes('display="none"'), i > 0, name)
    }
  })
})

test('the park symbols are the package’s 22 drawings, in the report’s order, and say they were proposed', () => {
  const drawing = DRAWINGS['proposed-park-symbols']
  const manifest = JSON.parse(read('../../research/identity/recreation-conservation-2026-11-21/construction/park_symbols/manifest.json'))
  const sign = PARKS_SIGNS['proposed-park-symbols']
  assert.equal(manifest.symbols.length, 22)
  assert.deepEqual(sign.order.slice(1).map((key) => sign.parts[key].label), manifest.symbols.map(({ name }) => name))
  manifest.symbols.forEach(({ id }, index) => {
    const source = read(`../../artwork/recreation-conservation/park_symbols/${id}.svg`)
    const key = sign.order[index + 1]
    const group = new RegExp(`<g id="pps-${key}"[^>]*>([\\s\\S]*?)</g></g></g>`).exec(drawing)?.[1]
    assert.ok(group, key)
    // Every shape is the file's own, unchanged.
    const shapes = (svg) => [...svg.matchAll(/<(path|circle|rect|polygon|line|ellipse)\b([^>]*)>/g)].map((m) => m[0].replace(/\s*\/?>$/, ''))
      .map((tag) => tag.replace(/clip-path="[^"]*"/, '').replace(/\s+/g, ' '))
    assert.ok(shapes(source).length >= 2, key)
    assert.deepEqual(shapes(group), shapes(source), key)
  })
  for (const [, id] of drawing.matchAll(/ id="([^"]+)"/g)) assert.match(id, /^pps-[a-z-]+$/)
  for (const key of sign.order.slice(1)) assert.match(sign.parts[key].panel.em, /proposed/)
  assert.match(sign.parts.overview.panel.blocks[0], /proposals/)
})

test('every fire-danger sign draws its marker once for each rating, moved as its mechanism moves it', () => {
  const catalogue = JSON.parse(read('../../artwork/signs/fire-danger/data/catalogue.json'))
  // Every catalogued board is a sign, but for one merged into another (merged.js), which is not.
  const own = catalogue.map(({ id }) => id).filter((id) => !MERGED_INTO[id])
  assert.deepEqual([...FIRE_DANGER_IDS].sort(), own.filter((id) => id !== 'fire-day-1938').sort())
  assert.deepEqual(CONFIGS.map(({ id }) => id).sort(), own.sort())
  for (const [from, into] of Object.entries(MERGED_INTO)) {
    assert.ok(FIRE_DANGER_IDS.includes(into), `${from} is merged into ${into}, which is not a sign`)
    assert.ok(!existsSync(new URL(`./fire-danger/${from}.svg`, import.meta.url)), `${from} still has a drawing`)
  }
  for (const id of FIRE_DANGER_IDS) {
    const drawing = DRAWINGS[id]
    const entry = catalogue.find((record) => record.id === id)
    const spec = fireDangerSpec(id)
    const { variations, parts, spotlight } = FIRE_DANGER_SIGNS[id]
    // The rating in the top bar: one option for each of the catalogue's classes, the documented one first shown.
    assert.deepEqual(variations.options.map(({ id: level }) => level), entry.labels.map(({ id: level }) => level), id)
    assert.equal(variations.defaultId, entry.defaultLevel, id)
    assert.equal(entry.labels[spec.reference].id, entry.defaultLevel, id)
    entry.labels.forEach(({ id: level }, i) => {
      const tag = new RegExp(`<g id="${id}-marker-${level}"[^>]*>`).exec(drawing)?.[0]
      assert.ok(tag, `${id}: no marker at ${level}`)
      assert.ok(tag.includes(`data-at="${level}"`) && tag.includes('data-piece="marker"'), `${id}/${level}`)
      assert.equal(tag.includes('display="none"'), i !== spec.reference, `${id}/${level}: shown`)
      const transform = markerTransform(spec, i)
      assert.equal(/ transform="([^"]*)"/.exec(tag)?.[1] ?? '', transform, `${id}/${level}: transform`)
    })
    // The face is one piece, every id is the sign's own, and every reference finds its target.
    assert.equal((drawing.match(/data-piece="face"/g) ?? []).length, 1, id)
    for (const [, name] of drawing.matchAll(/ id="([^"]+)"/g)) assert.ok(name.startsWith(`${id}-`), `${id}: #${name}`)
    for (const [, name] of drawing.matchAll(/url\(#([^)]+)\)/g)) assert.ok(drawing.includes(`id="${name}"`), `${id}: url(#${name})`)
    assert.doesNotMatch(drawing, /<(image|text|script|foreignObject)\b/, id)
    assert.doesNotMatch(drawing, /Set historical demonstration/, id)
    // Each part is what the build named, and the grounds kept lit in a spotlight are in the drawing.
    for (const [partId, { layer }] of Object.entries(parts)) {
      if (partId === 'overview') continue
      assert.equal(layer, `[data-part="${partId}"]`)
      assert.ok(drawing.includes(`data-part="${partId}"`), `${id}/${partId}`)
    }
    for (const name of spotlight.keep) assert.ok(drawing.includes(`id="${name}"`), `${id}: keep #${name}`)
    // Dates are the evidence's (a sighting), word for word, never an adoption.
    assert.equal(SIGNS[id].when, entry.dateLabel.replace(/\s+—\s+/g, ', '), id)
  }
})

test('the bans and closures that stand apart from the face are drawn for the 3D view alone', () => {
  for (const config of CONFIGS.filter(({ banRect }) => banRect)) {
    const onFace = DRAWINGS[config.id].includes('data-piece="ban"')
    const lone = existsSync(new URL(`./fire-danger/${config.id}.ban.svg`, import.meta.url))
    assert.ok(onFace !== lone, config.id)
    const [x, y, w, h] = config.banRect
    const { svgWidth, svgHeight } = fireDangerSpec(config.id)
    assert.equal(onFace, x >= 0 && y >= 0 && x + w <= svgWidth && y + h <= svgHeight, config.id)
  }
})

test('a marker’s move releases it, moves it and secures it again, ending where it was sent', () => {
  for (const kind of ['reposition', 'bolted', 'pivot', 'slider']) {
    assert.deepEqual(transitionPose(kind, 1, 3, 0), { ...transitionPose(kind, 1, 3, 0), q: 1, release: 0, lift: 0 })
    const end = transitionPose(kind, 1, 3, 1)
    assert.equal(end.q, 3)
    assert.equal(end.release, 0)
    assert.equal(end.lift, 0)
    assert.equal(end.phase, 'Secured')
    const middle = transitionPose(kind, 1, 3, 0.5)
    assert.equal(middle.release, 1)
    // Only a plate seated on a fastener is lifted clear; a dial or a slider is captive.
    assert.equal(middle.lift, kind === 'pivot' || kind === 'slider' ? 0 : 1, kind)
  }
})
