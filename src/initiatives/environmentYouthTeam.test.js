import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { initiativeById, initiativeParts, loadInitiative } from './initiatives.js'
import { resolveInitiativeSelection } from './initiativeModel.js'
import { environmentYouthTeamSpecimens, eTeamPinPhoto, eTeamFlatVector, eTeamPeriodRaster } from './environmentYouthTeamArtwork.js'
import { collectionById, findGalleryEntry, timelineOf } from '../gallery/collections.js'
import { identitySubjectById } from '../gallery/identityCoverage.js'
import { initiativeCollectionPlace } from '../gallery/movedGalleryPlaces.js'
import { constructionProblems } from '../pins/construction.js'
import { E_TEAM_CONSTRUCTION } from '../pins/environment-youth-team/pins.js'
import { blankGeometry } from '../pins/enamelPin.js'
import { COLLECTED_DISPLAY } from '../gallery/collectedDisplay.js'
import frames from '../gallery/reconstructionFrames.json' with { type: 'json' }
import { comparisonFor } from '../gallery/comparisonSources.js'

const read = (file) => readFileSync(new URL(`../../public/${file}`, import.meta.url))

test('the Corps recruitment ad opens the gallery drawing and scan in the same frame', async () => {
  const corps = await loadInitiative('environment-youth-corps')
  const [mark] = corps.sections.find(s => s.id === 'marks').records
  const { drawing, original, frameId } = comparisonFor(findGalleryEntry(mark.id))
  assert.deepEqual(mark.images.map(image => image.file), [drawing.file, original.file])
  assert.deepEqual(mark.comparison.frame, frames[frameId].frame)
  const [width, height] = mark.comparison.frame
  assert.equal(height, Math.round(width * original.height / original.width))
})

test('E-Team is separate from the Corps and keeps sourced reciprocal initiative links', async () => {
  assert.equal(initiativeById('environment-youth-team').parentId, undefined)
  assert.deepEqual(initiativeParts('bc-youth').map(({ id }) => id), ['challenge-89', 'passport-to-apprenticeship', 'environment-youth-corps'])
  const team = await loadInitiative('environment-youth-team')
  const corps = await loadInitiative('environment-youth-corps')
  const bc21 = await loadInitiative('bc-21')
  assert.ok(team.relatedLinks.some(({ to }) => to.initiative === corps.id))
  for (const related of [corps, bc21]) assert.ok(related.relatedLinks.some(({ to }) => to.initiative === team.id))
  assert.ok(team.relatedLinks.some(({ to }) => to.view === 'pins' && to.pin === 'bc-e-team'))
  const sources = new Set(team.sources.map(({ id }) => id))
  for (const section of team.sections.filter(({ type }) => type !== 'sources')) {
    for (const record of section.records) {
      assert.ok(record.sourceRefs?.length, `${record.id}: evidence`)
      for (const { sourceId } of record.sourceRefs) assert.ok(sources.has(sourceId), `${record.id}: ${sourceId}`)
      for (const image of record.images ?? []) assert.ok(sources.has(image.sourceId), image.id)
    }
  }
  const relationship = team.sections.find(({ id }) => id === 'connections').records.find(({ id }) => id === 'environment-youth-corps-relationship')
  assert.match(relationship.description, /formal renaming or succession.*has not been established/)
  const dated = team.sections.find(({ id }) => id === 'timeline').records
  assert.equal(dated.find(({ id }) => id === 'e-team-options-1998').date, '1998-04-09')
  assert.match(team.sources.find(({ id }) => id === 'e-team-1998').url, /\/1999\//)
  assert.match(dated.find(({ id }) => id === 'e-team-eliminated-2002').description, /not a confirmed closure day/)
})

test('E-Team keeps period evidence apart from reconstructions and resolves its gallery links', async () => {
  const collection = collectionById('specimens-environment-youth-team')
  assert.equal(collection.cover, eTeamPinPhoto.id)
  assert.equal(collection.initiativeId, 'environment-youth-team')
  const pin = findGalleryEntry(eTeamPinPhoto.id)
  assert.equal(pin.asset.id, eTeamFlatVector.id)
  assert.ok(pin.versions.some(({ id, isVector }) => id === eTeamPinPhoto.id && !isVector))
  assert.ok(pin.versions.some(({ id, reconstruction }) => id === eTeamFlatVector.id && reconstruction))
  assert.equal(pin.identity.applicability.kind, 'unknown')
  assert.equal(eTeamPeriodRaster.isVector, false)
  assert.equal(eTeamPeriodRaster.sourceDate, 'Spring 2001')
  const detail = await loadInitiative('environment-youth-team')
  for (const entry of collection.entries) {
    const place = initiativeCollectionPlace(collection.id, entry.id)
    assert.equal(resolveInitiativeSelection(detail, place).record.id, entry.id)
  }
  for (const asset of environmentYouthTeamSpecimens.assets) {
    const bytes = read(asset.file)
    assert.equal(createHash('sha256').update(bytes).digest('hex'), asset.sha256, asset.id)
    assert.equal(asset.adoption, undefined)
    if (asset.isVector) {
      assert.equal(asset.reconstruction, true)
      assert.doesNotMatch(bytes.toString(), /<(?:image|text)\b/)
      for (const theme of ['light', 'dark']) {
        const display = COLLECTED_DISPLAY[asset.id][theme]
        assert.equal(display.aspect, 1)
        const [x, y, width, height] = /viewBox="([^"]+)"/.exec(read(display.file).toString())[1].split(' ').map(Number)
        assert.ok(x <= 0 && y <= 0 && x + width >= 1000 && y + height >= 1000, `${asset.id}: complete face on ${theme}`)
        assert.ok(width < 1010 && height < 1010, `${asset.id}: compact display bounds`)
      }
    }
  }
})

test('E-Team enamel geometry uses the complete square face and preserves its physical caveats', () => {
  const recipe = E_TEAM_CONSTRUCTION
  assert.deepEqual(constructionProblems(recipe), [])
  assert.equal(recipe.widthMm, 19.05)
  assert.equal(recipe.sizeStatus, 'illustrative')
  assert.equal(recipe.fittingStatus, 'seen')
  assert.equal(recipe.backing.pattern, 'stippled')
  assert.equal(recipe.fittingColor, '#D5AE54')
  assert.match(recipe.note, /round butterfly clutch/)
  assert.match(recipe.note, /approximate/)
  const svg = read(eTeamFlatVector.file).toString()
  assert.ok(svg.includes(`d="${recipe.face.outline.d}"`))
  assert.ok(svg.includes(`fill="${recipe.face.metal}"`))
  const geometry = blankGeometry(recipe)
  geometry.computeBoundingBox()
  const box = geometry.boundingBox
  assert.ok(Math.abs(box.max.x - box.min.x - recipe.widthMm) < 1e-4)
  assert.ok(Math.abs(box.max.y - box.min.y - recipe.widthMm) < 1e-4)
  assert.ok(Math.abs(box.max.z) < 1e-6)
  assert.ok(Math.abs(box.min.z + recipe.thicknessMm) < 1e-6)
  geometry.dispose()
})

test('the rendered E-Team page links to source evidence, vectors and model files on the project base', async () => {
  const [{ createServer }, { default: react }, { default: React }, { renderToStaticMarkup }, { fileURLToPath }] = await Promise.all([
    import('vite'), import('@vitejs/plugin-react'), import('react'), import('react-dom/server'), import('node:url')
  ])
  const server = await createServer({
    configFile: false,
    root: fileURLToPath(new URL('../../', import.meta.url)), base: '/PofBC/', plugins: [react()],
    server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', logLevel: 'silent'
  })
  try {
    const { InitiativeDetail } = await server.ssrLoadModule('/src/initiatives/InitiativeDetail.jsx')
    const initiative = await loadInitiative('environment-youth-team')
    const render = (place) => renderToStaticMarkup(React.createElement(InitiativeDetail, { initiative, place, onChange() {} }))
    const pin = render({ record: eTeamPinPhoto.id })
    assert.match(pin, /href="\/PofBC\/initiatives\/environment-youth-team\/bc-e-team-flat\.svg" download/)
    assert.match(pin, /Download reconstructed SVG/)
    for (const file of ['bc-e-team-flat.pdf', 'bc-e-team-pin-vector.pdf', 'bc-e-team-research-and-artwork.pdf', 'bc-e-team-pin.glb', 'bc-e-team-pin-construction.json']) {
      assert.ok(pin.includes(`href="/PofBC/initiatives/environment-youth-team/${file}"`), file)
      assert.ok(read(`initiatives/environment-youth-team/${file}`).length > 0, `${file} exists`)
    }
    const period = render({ record: eTeamPeriodRaster.id })
    assert.match(period, /40860371\.pdf#page=11/)
    assert.match(period, /Landmark_2001_February\.pdf#page=14/)
    const connections = render({ section: 'connections' })
    assert.match(connections, /Trans Canada Trail/)
    assert.match(render({ record: 'trans-canada-trail' }), /2001\/february\/131\.asp/)
    assert.match(render({ record: 'surrey-sharp' }), /RPT_2002-R060\.pdf#page=2/)
    assert.match(connections, /SHaRP/)
    assert.match(connections, /formal renaming or succession.*has not been established/)
  } finally {
    await server.close()
  }
})


test('E-Team’s two gallery specimens share an owner but do not share an issue date', () => {
  const owner = identitySubjectById('environment-youth-team')
  const marks = [eTeamPeriodRaster.id, eTeamPinPhoto.id]
  assert.deepEqual(owner.entries.map(({ id }) => id).sort(), marks.sort())
  const eras = marks.map((id) => {
    const entry = findGalleryEntry(id)
    return timelineOf(entry).eras.find(({ entries }) => entries.includes(entry))
  })
  assert.equal(new Set(eras.map(({ id }) => id)).size, 2)
  assert.equal(eras.find(({ id }) => id === 'bc-e-team-pin-undated').applicability.kind, 'unknown')
  assert.equal(eras.find(({ id }) => id === 'bc-e-team-period-print').applicability.kind, 'dated_specimen')
})
