import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import titles from './scheduleTitles.json' with { type: 'json' }
import { byKey, plainWords } from './laws.js'
import { canonical, readerCitations, readerPlace } from './directory.js'
import { organizationLaws, organizations } from './organizations.js'
import { mentionLink, scheduleEntry } from './scheduleLinks.js'

const cache = new Map()
function data(key, text = false) {
  const name = byKey.get(key).shard
  const path = text ? 'reading-' + name + '.json.gz' : name + '.json'
  if (!cache.has(path)) {
    const raw = readFileSync(new URL('../../public/laws/' + path, import.meta.url))
    cache.set(path, JSON.parse(text ? gunzipSync(raw) : raw).laws)
  }
  return cache.get(path)[key]
}
function* tokens(value, tag, linked = false) {
  if (typeof value === 'string') return
  if (!Array.isArray(value)) {
    yield* tokens(value.caption, tag, linked)
    for (const cells of [...value.headers, ...value.rows]) {
      for (const cell of cells) yield* tokens(cell[4], tag, linked)
    }
    return
  }
  for (const item of value) {
    if (typeof item === 'string') continue
    const [kind, children] = item
    const inside = ['agency', 'law', 'address', 'figure', 'formref'].includes(kind)
    if (inside) assert.equal(linked, false, 'nested link')
    if (kind === tag) yield item
    yield* tokens(children, tag, inside || linked)
  }
}
const keyOf = (key, site) => key + '/' + site
const sections = new Map()
function passage(key, site) {
  const id = keyOf(key, site)
  if (!sections.has(id)) {
    const entry = data(key, true)[site]
    const before = JSON.stringify(entry)
    const linked = scheduleEntry(byKey.get(key), { site, entry })
    assert.equal(JSON.stringify(entry), before, id)
    assert.deepEqual(linked[1].map(row => plainWords(row[2])), entry[1].map(row => plainWords(row[2])), id)
    sections.set(id, linked[1])
  }
  return sections.get(id)
}

test('law titles link only at reviewed positions with the return trip to the same schedule', () => {
  const checked = new Set()
  const counts = new Map()
  for (const [key, site, target, positions] of titles) {
    assert.equal(key, canonical(key))
    assert.equal(target, canonical(target))
    const law = byKey.get(key)
    const id = keyOf(key, site)
    const pair = id + '/' + target
    assert.ok(!checked.has(pair), pair)
    checked.add(pair)
    assert.equal(readerCitations(law, data(key)).filter(([s, t]) => s === site && t === target).length, 1, pair)
    assert.equal(readerCitations(byKey.get(target), data(target), true).filter(([k, s]) => k === key && s === site).length, 1, pair)
    assert.equal(mentionLink(key, site, target).lawMention, positions.length ? target : undefined)
    if (!counts.has(id)) {
      const links = new Map()
      for (const [i, row] of passage(key, site).entries()) {
        for (const [, , t] of tokens(row[2], 'law')) {
          if (!links.has(t)) links.set(t, [])
          links.get(t).push(i + 1)
        }
      }
      counts.set(id, links)
    }
    assert.deepEqual(counts.get(id).get(target) || [], positions, pair)
  }
  assert.ok(checked.size >= 600)
})

test('a title shared with federal or historical wording never overwrites that reference', () => {
  for (const [key, site, line] of [['07043', 'sch4:', 320], ['13002', 'sch40:', 138],
    ['07039', 'sch6:', 197], ['07039', 'sch33:', 351]]) {
    const value = passage(key, site)[line - 1][2]
    const original = data(key, true)[site][1][line - 1][2]
    const shared = blocks => [...tokens(blocks, 'law')].filter(([, title]) => /^(Evidence|Expropriation) Act$/.test(plainWords(title)))
    assert.deepEqual(shared(value), shared(original))
  }
})

test('organization names use their own rows and cells, including ICBC and the PHSA', () => {
  const checked = new Set()
  for (const { id, law, site, block, row, cell, printed, subject, head, item, date } of organizations) {
    const pair = [id, law, site, block, row, cell].join('/')
    assert.ok(!checked.has(pair) && subject, pair)
    checked.add(pair)
    const value = passage(law, site)[block - 1][2]
    const content = row ? value.rows[row - 1][cell - 1][4] : value
    const text = (r, c) => plainWords(value.rows[r - 1][c - 1][4]).trim()
    const listedHead = law === '96165' ? text(row + 1, 2) : law === '58_2022' ? text(row, 2) :
      law === '109_2016' ? text(row, 3) : null
    assert.equal(head, listedHead, pair)
    assert.equal(item, law === '109_2016' || law === '235_2019' ? text(row, 1) : null, pair)
    if (law === '105_2022') {
      assert.match(date, /^\d{4}-09-01$/, pair)
      assert.equal('September 1, ' + date.slice(0, 4), text(row, 2), pair)
    } else assert.equal(date, null)
    const names = [...tokens(content, 'agency')]
    assert.equal(names.length, 1, pair)
    assert.equal(names[0][2], id)
    assert.equal(plainWords(content).trim(), printed)
    const label = plainWords(names[0][1]).trim()
    assert.ok(label.length && printed.startsWith(label))
    if (label !== printed) {
      assert.match(printed.slice(label.length), /^ (?:\(|(?:appointed )?under the )/)
      assert.equal([...tokens(content, 'doc')].length, 1)
    }
    const target = organizationLaws(id).find(item => item.law === law).to
    assert.equal(readerPlace(new URLSearchParams(target)).selection, 'agency:' + id)
  }
  assert.equal(checked.size, 512)
  const energy = organizationLaws('bc-energy-regulator').filter(item => item.law === '58_2022')
  assert.equal(energy.length, 1)
  assert.equal(energy[0].head, 'Commissioner')
  assert.equal(energy[0].also, 'Chief Executive Officer')
  const roles = organizationLaws('bc-housing')
  assert.equal(roles.find(item => item.law === '58_2022').head, 'Chief Executive Officer')
  assert.equal(roles.find(item => item.law === '96165').head, 'Chair')
  assert.ok(organizationLaws('icbc').some(item => item.law === '105_2022'))
})
