import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { byKey, paragraphAt, plainWords } from './laws.js'
import { readerPlace } from './directory.js'
import { formEntry } from './formLinks.js'
import { insuranceEntry } from './insurance.js'
import { scheduleEntry } from './scheduleLinks.js'
import { correctedEntry } from './titleCorrections.js'
import { sectionEntry, sectionMentions, sectionPosition } from './sectionLinks.js'
import links from './sectionConnections.json' with { type: 'json' }

const books = new Map()
function read(key, site) {
  const { shard } = byKey.get(key)
  if (!books.has(shard)) {
    const url = new URL('../../public/laws/reading-' + shard + '.json.gz', import.meta.url)
    books.set(shard, JSON.parse(gunzipSync(readFileSync(url))).laws)
  }
  return books.get(shard)[key][site]
}
function reachable(to) {
  const { law, section, line, via } = readerPlace(new URLSearchParams(to))
  assert.equal(law.key, to.law)
  assert.equal(section, to.section)
  assert.equal(via, to.lawFrom || null)
  assert.equal(line, to.lawLine || null)
  if (line) assert.deepEqual(sectionPosition(law.key, section, line), { block: Number(line) })
  assert.equal(to.lawTab, 'sections')
}

test('numbered references retain the wording, resolve entire paths and return to the original paragraph', () => {
  let location, shown
  const expected = links.slice().reverse()
  const backlinks = new Set()
  const destinations = new Set()
  for (const [key, site, line] of links) {
    const address = key + '/' + site + '/' + line
    // Scan all linked paragraphs, including multiple targets in one block.
    if (address === location) continue
    const law = byKey.get(key)
    const entry = read(key, site)
    const row = { site, entry }
    const body = law.supplements?.[site] ? scheduleEntry(law, row) : insuranceEntry(law, row)
    const text = correctedEntry(key, site, body)
    if (!location?.startsWith(key + '/' + site + '/')) {
      shown = formEntry(key, site, sectionEntry(key, site, text))
    }
    location = address
    const tokens = shown[1][line - 1][2]
    assert.equal(plainWords(tokens), plainWords(entry[1][line - 1][2]), address)
    const numbers = Array.isArray(tokens) && tokens.filter(x => x[0] === 'sectionref')
    assert.ok(numbers.length, address)
    for (const [, words, to] of numbers) {
      const [a, b, c, , , printed, target, section, block] = expected.pop()
      assert.deepEqual([a, b, c], [key, site, line])
      assert.deepEqual([words, to.law, to.section, Number(to.lawLine || 0)], [printed, target, section, block])
      const targetEntry = read(target, section)
      assert.ok(Array.isArray(targetEntry[1]))
      if (block) {
        assert.equal(paragraphAt({ site: section, entry: targetEntry }, words)?.index, block - 1,
          [key, site, words, target, section, block].join('/'))
      } else assert.ok(!words.includes('('), address)
      assert.equal(to.lawFrom, address)
      reachable(to)
      // URL parameters must identify the exact incoming mention.
      const { back } = sectionMentions(target, section, to.lawLine, address)
      assert.equal(back.id, address)
      reachable(back.to)
      assert.deepEqual([back.to.law, back.to.section, back.to.lawLine], [key, site, String(line)])
      destinations.add(target + '/' + section)
      backlinks.add(target + '/' + section + '/' + address)
    }
  }
  assert.equal(expected.length, 0)
  for (const id of destinations) {
    const [key, site] = id.split('/')
    const { links, back } = sectionMentions(key, site, null, 'missing')
    assert.equal(back, undefined)
    for (const link of links) assert.ok(backlinks.delete(id + '/' + link.id))
  }
  assert.equal(backlinks.size, 0)
})

test('unrecognized blocks and changed numbers do not turn into links', () => {
  const [key, site, line, , offset, text] = links[0]
  const blocks = Array.from({ length: line }, () => [0, '', ''])
  blocks[line - 1][2] = ' '.repeat(offset) + text + '2 of the '
  assert.deepEqual(sectionEntry(key, site, ['', blocks]), ['', blocks])
  for (const n of [null, '', '0', '1.5', '01', '-1', '999999']) assert.equal(sectionPosition(key, site, n), null)
})
test('a connecting sentence keeps its parent without resolving a repeated label twice', () => {
  const find = (key, number, path) => {
    const site = 'body:' + number
    return paragraphAt({ site, entry: read(key, site) }, path).index
  }
  assert.equal(find('98043', '135', '135(1)'), 0)
  assert.equal(find('98043', '135', '135(1)(e)'), 6)
  assert.equal(find('03075', '26', '26(1)(d)'), 8)
  assert.equal(find('96291', '9', '9(1)(g)(iii)'), 11)
  assert.equal(find('vanch', '208.', '208(d)(i)'), -1)
  assert.equal(find('vanch', '208.', '208(d)(ii)'), -1)
})

test('the five Division 48 references retain their headings and distinguish groups from single paragraphs', () => {
  for (const [site, line, text, target, toSite, destination] of [
    ['48.01', 3, 'section 157.1', '96318', '157.1', 0],
    ['48.01', 4, 'section 48.02', '26_58', '48.02', 0],
    ['48.02', 1, 'sections 157.1 (2) (c)', '96318', '157.1', 9],
    ['48.03', 1, 'section 157.1 (1) (b) (ii)', '96318', '157.1', 5],
    ['48.04', 1, 'section 157.1 (1) (b) (ii)', '96318', '157.1', 5]
  ]) {
    const source = read('26_58', 'body:' + site)
    const marked = sectionEntry('26_58', 'body:' + site, source)
    const tokens = marked[1][line - 1][2]
    const [, words, to] = tokens.find(v => v[0] === 'sectionref')
    assert.deepEqual([words, to.law, to.section, Number(to.lawLine || 0)], [text, target, 'body:' + toSite, destination])
    assert.equal(tokens.find(v => v[0] === 'desc'), source[1][line - 1][2][1])
    assert.equal(plainWords(tokens), plainWords(source[1][line - 1][2]))
  }
})

test('a missing heading, lost scope or added section leaves the printed number unchanged', () => {
  const site = 'body:48.03'
  const original = read('26_58', site)
  for (const change of [
    tokens => { tokens[1] = ['em', 'heading without brackets'] },
    tokens => { tokens[2] = ' elsewhere' },
    tokens => { tokens[0] += ' and 158 ' }
  ]) {
    const copy = structuredClone(original)
    change(copy[1][0][2])
    assert.deepEqual(sectionEntry('26_58', site, copy), copy)
  }
})

test('printed provincial titles resolve the exact provision and leave the title unchanged', () => {
  for (const [key, site, line, text, target, section, block] of [
    ['308_2009', 'body:1', 3, 'section 30.01 (2) (c)', '26_58', 'body:30.01', 42],
    ['26_58', 'body:10.26', 3, 'section 154.1', '447_83', 'body:154.1', 0],
    ['59_2021', 'body:1', 4, 'section 72 (1)', '447_83', 'body:72', 1],
    ['169_2009', 'body:10-6', 25, 'section 231 (2)', '11025', 'body:231', 4],
    ['378_82', 'body:6.5', 1, 'section 3 (5) (b)', '10_82', 'body:3', 18],
    ['10_82', 'body:3', 18, 'section 6.5 (1)', '378_82', 'body:6.5', 1],
    ['96005', 'body:1', 4, 'section 29', '11025', 'body:29', 0],
    ['28_2026', 'body:13.5', 1, 'Section 4.1', '8_2014', 'body:4.1', 0],
    ['8_99', 'body:5.1', 3, 'section 2 (aa)', '253_2000', 'body:2', 51]
  ]) {
    const source = read(key, site)
    const tokens = sectionEntry(key, site, source)[1][line - 1][2]
    const [, , to] = tokens.find(v => v[0] === 'sectionref' && v[1] === text)
    assert.deepEqual([to.law, to.section, Number(to.lawLine || 0)], [target, section, block])
    assert.equal(plainWords(tokens), plainWords(source[1][line - 1][2]))
  }
})

test('title prefixes, other jurisdictions and obsolete or mismatched references stay unlinked', () => {
  for (const [key, site, line, word] of [
    ['10_82', 'body:1', 8, 'section 1'],
    ['181_2014', 'body:7.5', 1, 'section 9'],
    ['396_95', 'body:6', 6, 'section 25.02'],
    ['396_95', 'body:6', 9, 'section 25'],
    ['207_2008', 'body:4', 22, 'section\u00a037.04'],
    ['59_2021', 'body:19', 9, 'section 1 (1)']
  ]) {
    const source = read(key, site)
    const tokens = sectionEntry(key, site, source)[1][line - 1][2]
    assert.ok(plainWords(tokens).includes(word))
    assert.ok(!Array.isArray(tokens) || !tokens.some(v => v[0] === 'sectionref' && v[1] === word))
  }
})
