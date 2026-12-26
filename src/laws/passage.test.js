import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { byKey, plainWords, withWording } from './laws.js'
import { readerPlace } from './directory.js'
import { passage } from './passage.js'
import { notePosition, tableNotes } from './tableNotes.js'
import notes from './tableNotes.json' with { type: 'json' }
import { contentsEntry, contentsPosition, inContents } from './contentsLinks.js'
import entries from './contentsLinks.json' with { type: 'json' }

function read(key, selected) {
  const law = byKey.get(key)
  const file = name => readFileSync(new URL('../../public/laws/' + name, import.meta.url))
  const data = JSON.parse(file(law.shard + '.json')).laws[key]
  const text = JSON.parse(gunzipSync(file('reading-' + law.shard + '.json.gz'))).laws[key]
  const pages = new Map()
  for (const row of withWording(data, text, law)) {
    const site = row.site
    if (!selected.has(site)) continue
    pages.set(site, { before: row.entry, after: passage(law, row) })
  }
  assert.equal(pages.size, selected.size)
  return pages
}

const route = to => readerPlace(new URLSearchParams(to))
test('each contents link opens the matching page or line and returns to the original cell', () => {
  const addresses = new Set()
  for (const key of new Set(entries.map(item => item[0]))) {
    const links = entries.filter(item => item[0] === key)
    const pages = read(key, new Set(links.flatMap(item => [item[1], item[5]])))
    for (const [, site, block, row, cell, target, line, label] of links) {
      const { before, after } = pages.get(site)
      const body = entry => entry[1][block - 1][2].rows[row - 1][cell - 1][4]
      const [[tag, runs, to, description]] = body(after)
      assert.equal(tag, 'contentsref')
      assert.deepEqual(runs, body(before))
      assert.equal(plainWords(runs).trim().replace(/\s+/g, ' '), label)
      assert.ok(description.includes(label))
      const forward = route(to)
      assert.equal(forward.law.key, key)
      assert.equal(forward.section, target)
      assert.equal(forward.line, line ? String(line) : null)
      assert.ok(forward.via)
      const blocks = pages.get(target).after[1]
      assert.ok(blocks.length > 0)
      if (line) {
        assert.ok(['lefttext', 'centertext'].includes(blocks[line - 1][3]))
        assert.deepEqual(contentsPosition(key, target, forward.line), { block: line })
      }
      const back = route(inContents(key, target, forward.line, forward.via))
      assert.equal(back.law.key, key)
      assert.equal(back.section, site)
      assert.equal(back.line, [block, row, cell].join('.'))
      assert.deepEqual(contentsPosition(key, site, back.line), { block, row, cell })
      addresses.add(forward.via)
    }
  }
  assert.equal(addresses.size, entries.length)
})

test('a heading opened on its own offers its main contents row', () => {
  const targets = new Map()
  for (const [key, site, block, i, j, target, line] of entries) {
    targets.set([key, site, block, i, j].join('/'), [target, line])
  }
  for (const [key, , , , , site, line] of entries) {
    const back = route(inContents(key, site, line ? String(line) : null))
    assert.deepEqual(targets.get([key, back.section, ...back.line.split('.')].join('/')), [site, line])
  }
  assert.equal(inContents('1_2000', 'sch2:~14', '').lawLine, '4.51.1')
  assert.equal(inContents('07043', 'sch57:', '3').lawLine, '1.242.1')
  assert.equal(inContents('07043', 'sch47:', '5').section, 'sch32:')
  assert.equal(inContents('07043', 'sch47:', '5').lawLine, '1.195.1')
})

test('the two sounds and first shellfish plan have distinct destinations in both indexes', () => {
  for (const [row, local, site, line] of [[194, 1, 'sch47:', 3], [195, 2, 'sch47:', 5], [198, 2, 'sch48:', 7]]) {
    const pairs = entries.filter(([key, origin, , n]) => key === '07043' &&
      ((origin === 'sch32:' && row === n) || (origin === site && local === n)))
    assert.equal(pairs.length, 4)
    for (const entry of pairs) assert.deepEqual(entry.slice(5, 7), [site, line])
  }
})

test('a reader cannot be redirected by a similar label or an unrecognised return address', () => {
  const key = '11012', site = 'sch1:'
  const pages = read(key, new Set([site]))
  const entry = pages.get(site).before
  const body = data => data[1][3][2].rows[0][2]
  const to = body(pages.get(site).after)[4][0][2]
  assert.equal(inContents(key, site, '15', to.lawFrom), null)
  assert.equal(inContents(key, site, '14', 'contents/other'), null)
  assert.equal(contentsPosition(key, site, '4.01.3'), null)
  assert.equal(contentsPosition(key, site, '4.1.3.1'), null)
  for (const changed of ['New label', [['law', plainWords(body(entry)[4]), key]]]) {
    body(entry)[4] = changed
    assert.equal(body(contentsEntry(key, site, entry))[4], changed)
  }
})

const at = (entry, block, path) => path.reduce((value, step) => value[step], entry[1][block - 1][2])

test('every table note opens the printed range while preserving the original location', () => {
  const distinct = new Set()
  for (const key of new Set(notes.map(item => item[0]))) {
    const rows = notes.filter(item => item[0] === key)
    const pages = read(key, new Set(rows.map(item => item[1])))
    for (const [, site, block, path, marker, next, within, start, end] of rows) {
      const { before, after } = pages.get(site)
      const [, value, note] = at(after, block, path)
      assert.equal(at(after, block, path)[0], 'noteref')
      assert.equal(value, marker)
      assert.deepEqual(at(before, block, path), ['sup', marker])
      const text = at(after, next, within).slice(start, end)
      assert.deepEqual(note, text)
      assert.equal(plainWords(text), plainWords(at(before, next, within).slice(start, end)))
      assert.equal(plainWords(after[1][block - 1][2]), plainWords(before[1][block - 1][2]))
      assert.ok(!JSON.stringify(note).includes('"noteref"'))
      distinct.add(JSON.stringify([key, site, next, within, start, end]))
    }
  }
  assert.equal(notes.length, 127)
  assert.equal(distinct.size, 44)
})

test('unmatched note numbers stay as superscripts and the reader keeps federal links inside a note', () => {
  const key = '391_2000', site = 'sch1:'
  assert.deepEqual(notePosition(key, site, '2.4.3'), { block: 2, row: 4, cell: 3 })
  assert.equal(notePosition(key, site, '2.4.2'), null)
  const { before, after } = read(key, new Set([site])).get(site)
  const [, , block, path, , next] = notes.find(item => item[0] === key && item[1] === site)
  const note = at(after, block, path)[2]
  assert.ok(note.some(item => item[0] === 'canada' && item[2] === 'E-15'))
  before[1][next - 1][2][0] = ['sup', '2']
  assert.deepEqual(at(tableNotes(key, site, before), block, path), ['sup', '*'])
})
