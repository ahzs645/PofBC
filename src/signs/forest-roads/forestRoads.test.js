import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { DOMParser } from '@xmldom/xmldom'
import { GUIDE_BOOKS } from '../../guides/guides.js'
import { assemblies, comparison, studies } from './records.js'
import { families, history, sources, standards } from './evidence.js'
import { forestMatches, forestSigns, registerCsv } from './signs.js'
import { readSignPlace, signUrl } from '../../road-signs/place.js'

test('the register distinguishes six reconstructions from three earlier comparisons', () => {
  assert.equal(assemblies.length, 6)
  assert.equal(assemblies.flatMap(s => s.boards).length, 16)
  assert.equal(comparison.boards.length, 3)
  assert.deepEqual(new Set(studies.flatMap(s => s.boards.map(b => b.family))), new Set(Object.keys(families)))
  const register = readFileSync(new URL('../../../research/road-signs/forest-roads/BC-Forest-Sign-Register.csv', import.meta.url), 'utf8')
  assert.equal(register.replaceAll('\r\n', '\n'), registerCsv().replaceAll('\r\n', '\n'))
})

test('each physical part has an independent installation field and an anchored position', () => {
  for (const { id, boards, posts } of studies) {
    const dom = readFileSync(new URL(id + '.svg', import.meta.url), 'utf8')
    assert.doesNotMatch(dom, /NaN|Infinity|<text\b|<image\b|undefined/)
    const doc = new DOMParser().parseFromString(dom, 'image/svg+xml')
    const { regions, spec } = forestSigns[id]
    assert.equal(regions.length, boards.length)
    assert.equal(new Set(regions).size, boards.length)
    assert.equal(spec.scale, 0.001)
    assert.equal(Boolean(doc.getElementById('grid')), boards.some(b => b.grid))
    for (const post of posts) assert.equal(post.installed, null)
    for (const b of boards) {
      assert.ok(doc.getElementById('face-' + b.id))
      assert.equal(b.installed, null)
      assert.equal(b.identity.applied, null)
      assert.ok(b.depth > 0 && b.bolts.length >= 2)
      for (const { x, y, installed } of b.bolts) {
        assert.equal(installed, null)
        assert.ok(b.x < x && x < b.x + b.w && b.y < y && y < b.y + b.h)
        const mounted = posts.some(p => p.x === x && p.top <= y && p.z === b.z)
        const overlay = boards.some(p => p.z < b.z && x > p.x && x < p.x + p.w && y > p.y && y < p.y + p.h)
        assert.ok(mounted || overlay, id + '/' + b.id)
      }
    }
  }
})

test('every reference resolves to a source or an actual page of the BrandKit pack', () => {
  const refs = studies.flatMap(s => [...s.sources, ...s.boards.flatMap(b => b.sources)])
  for (const [date, , ref, id] of history) {
    assert.match(date, /^\d{4}(-\d\d){0,2}$/)
    if (id) assert.ok(forestSigns[id])
    refs.push(ref)
  }
  assert.deepEqual(history.map(h => h[0]), history.map(h => h[0]).sort())
  for (const id of refs.concat(standards.map(row => row[0]))) {
    const { href, label } = sources[id]
    assert.ok(label)
    if (href.startsWith('https://')) continue
    const q = new URLSearchParams(href)
    const book = GUIDE_BOOKS.find(b => b.id === q.get('guide'))
    assert.ok(book?.pages.some(p => p.id === q.get('page')), href)
  }
})

test('the road directory keeps filters, resolves catalogue numbers and clears stale selections', () => {
  const known = { sections: [], families: [], streets: [], findSign: () => null }
  const url = signUrl('https://example.org/?street=old&example=3&kind=regular&q=RR28', { section: 'forest-roads', family: 'radio' })
  assert.deepEqual(readSignPlace(url.search, known), { section: 'forest-roads', family: 'radio', street: null, sign: null })
  assert.equal(readSignPlace('?section=forest-roads&family=unknown', known).family, null)
  assert.equal(url.searchParams.has('example'), false)
  assert.equal(forestMatches(url.searchParams.get('q'), 'radio')[0].site.id, 'putnam-creek')
  assert.equal(forestMatches('RR-28', 'range').length, 0)
  assert.equal(forestMatches('fi-008-3b').length, 2)
  assert.equal(forestMatches('558-1700').length, 1)
})
