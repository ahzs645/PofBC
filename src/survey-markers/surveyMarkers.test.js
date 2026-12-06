import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { MARKERS, SURVEY_MARKERS, SURVEY_SERIES, markerAssetUrl } from './catalogue.js'
import { geometryForMarker, markerModule } from './markerParts.js'
import { organizationsForMarker, markersForOrganization } from './organizations.js'
import { governmentIn } from '../government/snapshot.js'
import { relatedBodyById } from '../government/relatedBodies.js'

const asset = (file) => readFileSync(new URL(`../../public/${file}`, import.meta.url), 'utf8')
const downloadsOf = (module) => Object.values(module.parts).flatMap(({ panel }) => panel.blocks.flatMap((block) => block.downloads ?? []))

test('every specimen is reachable, with date-stamp variants grouped under their face', () => {
  const listed = SURVEY_SERIES.flatMap(({ markers }) => markers)
  assert.equal(new Set(listed).size, listed.length)
  assert.deepEqual(listed, SURVEY_MARKERS.map(({ id }) => id))
  for (const series of SURVEY_SERIES) for (const id of series.markers) {
    const marker = MARKERS[id]
    assert.equal(marker.series, series.id)
    if (marker.variantOf) {
      assert.ok(series.markers.includes(marker.variantOf))
      assert.equal(marker.family, MARKERS[marker.variantOf].family)
      assert.ok(marker.variantLabel && MARKERS[marker.variantOf].variantLabel)
    }
  }
  assert.equal(MARKERS['legal-1971'].variantOf, 'legal-1963')
  assert.equal(MARKERS['legal-2016-blue-river'].variantOf, 'legal-2000-srw')
})

test('every displayed or downloadable SVG is self-contained vector geometry', () => {
  const files = new Set(SURVEY_MARKERS.flatMap((marker) => [marker.file, marker.monoFile, ...downloadsOf(markerModule(marker)).map(({ file }) => file)]))
  for (const file of files) {
    const svg = asset(file)
    assert.match(svg, /<svg\b[^>]*viewBox=/, file)
    assert.match(svg, /<path\b[^>]*d=/, file)
    assert.doesNotMatch(svg, /<(image|text|foreignObject|script)\b/i, `${file}: must contain neither a bitmap nor live text`)
    assert.doesNotMatch(svg, /(?:href|src)\s*=\s*["'](?:https?:|data:)/i, `${file}: external/embedded image dependency`)
    assert.match(svg, /reconstruct/i, `${file}: provenance travels with the drawing`)
    const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1])
    assert.equal(new Set(ids).size, ids.length, `${file}: duplicate SVG IDs`)
  }
})

test('the viewer parts select real SVG layers and frame them within the drawing', () => {
  for (const marker of SURVEY_MARKERS) {
    const svg = asset(marker.file)
    const module = markerModule(marker)
    assert.ok(geometryForMarker(marker).length > 2, `${marker.id}: geometry metadata`)
    assert.equal(module.order[0], 'overview')
    assert.ok(module.parts.organizations && module.parts.evidence)
    for (const region of module.regions) {
      const { layer, box } = module.parts[region]
      assert.ok(box.w > 0 && box.h > 0, `${marker.id}/${region}: positive bounds`)
      assert.ok(box.x >= 0 && box.y >= 0 && box.x + box.w <= marker.view.w && box.y + box.h <= marker.view.h, `${marker.id}/${region}: bounded frame`)
      for (const selector of layer.split(', ')) assert.ok(svg.includes(`id="${selector.slice(1)}"`), `${marker.id}/${region}: missing ${selector}`)
    }
    for (const id of module.spotlight.keep) assert.ok(svg.includes(`id="${id}"`))
  }
})

test('organization links resolve in the correct historical year and work in reverse', () => {
  for (const marker of SURVEY_MARKERS) {
    const organizations = organizationsForMarker(marker.id)
    assert.ok(organizations.length, `${marker.id}: organization context`)
    for (const organization of organizations) {
      assert.ok(organization.label && organization.note && organization.sources.length)
      for (const { href } of organization.sources) assert.equal(new URL(href).protocol, 'https:')
      const { to, href } = organization
      if (href) { assert.equal(new URL(href).protocol, 'https:'); continue }
      assert.ok(markersForOrganization(to.node).includes(marker.id), `${marker.id}: reverse link`)
      if (to.mode === 'related') {
        assert.ok(relatedBodyById(to.node), to.node)
        assert.equal(to.year, undefined, 'the present related-body view must not inherit a specimen year')
      } else {
        assert.equal(to.year, marker.year)
        assert.ok(governmentIn(to.year).nodes.some(({ id }) => id === to.node), `${to.node}: not present in ${to.year}`)
      }
    }
  }
  assert.deepEqual(organizationsForMarker('missing'), [])
  assert.deepEqual(markersForOrganization('missing'), [])
  assert.ok(!markersForOrganization('land-title-and-survey-authority').some((id) => MARKERS[id].kind === 'Control survey'))
})

test('reconstruction and specimen-date evidence stay visible without inventing adoption dates', () => {
  for (const marker of SURVEY_MARKERS) {
    assert.equal(marker.reconstruction, true)
    assert.equal(marker.adoption, undefined)
    assert.ok(marker.sources.length && marker.note)
    const overview = markerModule(marker).parts.overview.panel
    assert.match(overview.eyebrow, /reconstruction/)
    assert.equal(Object.fromEntries(overview.blocks.find((block) => block.facts).facts)['Date evidence'], marker.when)
  }
  assert.equal(MARKERS['legal-modern-solid'].year, undefined)
  assert.equal(MARKERS['control-square'].year, undefined)
  assert.equal(MARKERS['control-round-2001'].year, undefined, 'a separate stamp must not override an unresolved tablet identifier')
  assert.match(MARKERS['legal-1951'].stamps, /omitted/)
  assert.match(MARKERS['control-round-2001'].stamps, /transcribed separately/)
  assert.equal(markerAssetUrl('survey-markers/example.svg'), '/survey-markers/example.svg')
})
