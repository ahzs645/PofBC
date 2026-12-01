import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { FOREST_LOGOS } from './forestLogos.js'
import { resolveInternalPlace } from './internalPlaces.js'
import { FOREST_STORY_CHAPTERS, FOREST_STORY_MILESTONES, FOREST_STORY_SOURCES } from './forestStoryData.js'

test('every historical claim and illustration resolves to an identifiable source', () => {
  const sources = new Map(FOREST_STORY_SOURCES.map((source) => [source.id, source]))
  assert.equal(sources.size, FOREST_STORY_SOURCES.length)
  for (const source of sources.values()) {
    assert.equal(new URL(source.url).protocol, 'https:', source.id)
    assert.ok(source.title && source.locator && source.note, `${source.id}: the reader needs a locator and qualification`)
  }
  for (const record of [...FOREST_STORY_CHAPTERS, ...FOREST_STORY_MILESTONES]) {
    assert.ok(record.sourceIds.length, `${record.id}: unsourced record`)
    for (const id of record.sourceIds) assert.ok(sources.has(id), `${record.id}: missing source ${id}`)
    if (record.media) {
      assert.ok(sources.has(record.media.sourceId), `${record.id}: missing image source`)
      assert.ok(record.media.alt && record.media.caption, `${record.id}: image needs a description and provenance`)
      assert.ok(existsSync(new URL(record.media.src)), `${record.id}: missing local source image`)
    }
  }
})

test('all timeline events have an ordered year, explicit date precision and a reachable chapter', () => {
  const chapters = new Set(FOREST_STORY_CHAPTERS.map(({ id }) => id))
  assert.equal(chapters.size, FOREST_STORY_CHAPTERS.length)
  assert.equal(new Set(FOREST_STORY_MILESTONES.map(({ id }) => id)).size, FOREST_STORY_MILESTONES.length)
  const precision = new Set(['documented-year', 'dated-sighting', 'reported-by', 'estimated', 'exact-date'])
  let previous = -Infinity
  for (const event of FOREST_STORY_MILESTONES) {
    assert.ok(Number.isInteger(event.year) && event.year >= previous, `${event.id}: chronology is out of order`)
    assert.ok(precision.has(event.precision), `${event.id}: date precision is missing`)
    assert.ok(chapters.has(event.chapterId), `${event.id}: broken chapter link`)
    assert.ok(event.official && event.staff && event.dateLabel, `${event.id}: missing context`)
    previous = event.year
  }
})

test('artwork comparisons and internal related links resolve to the intended existing pages', () => {
  const logos = new Set(FOREST_LOGOS.map(({ id }) => id))
  for (const chapter of FOREST_STORY_CHAPTERS) {
    for (const id of chapter.logoIds) assert.ok(logos.has(id), `${chapter.id}: unknown artwork ${id}`)
    for (const link of chapter.relatedLinks ?? []) {
      if (link.to.view !== 'internal') continue
      assert.deepEqual(resolveInternalPlace(link.to).place, link.to, `${chapter.id}: link silently falls back to another page`)
    }
  }
})

test('policy-year evidence, reported-by approval and later sightings retain different precision', () => {
  const events = new Map(FOREST_STORY_MILESTONES.map((event) => [event.id, event]))
  assert.equal(events.get('new-symbol-1969').precision, 'documented-year')
  assert.equal(events.get('comeback-1981').precision, 'reported-by')
  assert.equal(events.get('wartime-origin').precision, 'estimated')
  assert.equal(events.get('wildlife-plan-2021').precision, 'dated-sighting')
  assert.equal(events.get('service-1912').precision, 'exact-date')
})
