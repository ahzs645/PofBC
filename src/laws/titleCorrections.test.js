import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { documents, findDocuments, readerCitations } from './directory.js'
import { byKey, federalActs, plainWords } from './laws.js'
import { scheduleEntry } from './scheduleLinks.js'
import { actChoices, canadianMentions, correctedEntry, otherJurisdictions, provincialMentions, titleCorrections } from './titleCorrections.js'

const read = file => readFileSync(new URL('../../public/laws/' + file, import.meta.url))
const index = id => JSON.parse(read(byKey.get(id).shard + '.json')).laws[id]
const count = (rows, a, b) => rows.filter(([x, y]) => a === x && b === y).length

test('corrected Act titles keep their wording and point both ways', () => {
  assert.equal(titleCorrections.length, 11)
  for (const [key, site, line, old, target, shared] of titleCorrections) {
    const law = byKey.get(key)
    const book = JSON.parse(gunzipSync(read('reading-' + law.shard + '.json.gz'))).laws[key]
    const original = scheduleEntry(law, { site, entry: book[site] })
    const previous = original[1][line - 1][2]
    const after = correctedEntry(key, site, original)[1][line - 1][2]
    assert.equal(plainWords(after), plainWords(previous))
    assert.equal(previous.filter(x => x[2] === old).length, 1)
    assert.ok(after.every(x => x[2] !== old))
    const out = readerCitations(law, index(key))
    const back = id => readerCitations(byKey.get(id), index(id), true)
    assert.equal(count(out, site, old), 0)
    assert.equal(count(back(old), key, site), 0)
    // A title in a federal reference or with multiple chapters has its own path.
    if (shared) {
      assert.ok(after.some(x => x[0] === 'choices' && x[2] === shared && plainWords(x[1]) === shared))
      const { lawQuery, lawKind } = actChoices(shared)
      assert.deepEqual(findDocuments(lawQuery, lawKind).map(l => l.key).sort(), ['02043', '18051', '96119rep'])
    } else if (federalActs.has(target)) {
      assert.ok(law.canada.some(([s, id]) => s === site && id === target))
      assert.ok(after.some(x => x[0] === 'canada' && x[2] === target && plainWords(x[1]) === federalActs.get(target).en))
      assert.match(plainWords(after), /Income Tax Act \(Canada\)/)
    } else {
      const link = after.find(x => x[0] === 'law' && x[2] === target)
      assert.deepEqual(documents.filter(l => l.title === plainWords(link[1])).map(l => l.key), [target])
      assert.equal(count(out, site, target), 1)
      assert.equal(count(back(target), key, site), 1)
    }
  }
})
test('same-named laws respect the jurisdiction printed beside each occurrence', () => {
  for (const [key, site, block, token, old, target, keep] of otherJurisdictions) {
    const law = byKey.get(key)
    const original = JSON.parse(gunzipSync(read('reading-' + law.shard + '.json.gz'))).laws[key][site]
    const before = original[1][block - 1][2]
    const after = correctedEntry(key, site, original)[1][block - 1][2]
    assert.equal(plainWords(after), plainWords(before))
    assert.equal(before[token][2], old)
    assert.equal(after.filter(x => x[0] === 'law' && x[2] === old).length, keep ? 1 : 0)
    if (keep) assert.deepEqual(after[1], before[1])
    const out = readerCitations(law, index(key))
    const back = readerCitations(byKey.get(old), index(old), true)
    assert.equal(count(out, site, old), keep ? 1 : 0)
    assert.equal(count(back, key, site), keep ? 1 : 0)
    if (target) {
      assert.equal(after[token][2], target)
      assert.equal(count(canadianMentions(law), site, target), 1)
      for (const q of [target, federalActs.get(target).en, federalActs.get(target).fr]) {
        assert.ok(findDocuments(q, 'Federal').includes(law))
      }
    } else {
      const destination = provincialMentions(law).find(row => row.site === site)
      if (destination) {
        assert.equal(after[token][0], 'provincial')
        assert.equal(after[token][2], destination)
        assert.ok(findDocuments(destination.province).includes(law))
      } else assert.equal(after[token][0], 'doc')
    }
  }
  const treaty = byKey.get('13002')
  const related = readerCitations(treaty, index(treaty.key))
  assert.equal(count(related, 'sch40:', '96125'), 0)
  assert.equal(count(related, 'body:14', '96125'), 1)
  assert.deepEqual(findDocuments('V-1.1').map(l => l.key).sort(), ['216_2021', '235_2012', '243_2021'])
})
