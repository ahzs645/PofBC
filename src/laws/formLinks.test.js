import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { canonical, readerPlace } from './directory.js'
import { codeNumbers } from './criminalCode.js'
import { findForms } from './forms.js'
import { formEntry, formParts, formPosition, formRange, formsAt, signLinks } from './formLinks.js'
import { byKey, plainWords } from './laws.js'
import { scheduleEntry } from './scheduleLinks.js'
import { insuranceEntry } from './insurance.js'
import { correctedEntry } from './titleCorrections.js'
import { sectionEntry } from './sectionLinks.js'
import links from './formConnections.json' with { type: 'json' }
import pairs from './formPairs.json' with { type: 'json' }

const shards = new Map()
function read(key, site) {
  const { shard } = byKey.get(key)
  if (!shards.has(shard)) {
    const url = new URL('../../public/laws/reading-' + shard + '.json.gz', import.meta.url)
    shards.set(shard, JSON.parse(gunzipSync(readFileSync(url))).laws)
  }
  return shards.get(shard)[key][site]
}

function reachable({ to }) {
  const { law, section, line } = readerPlace(new URLSearchParams(to))
  assert.equal(law.key, to.law)
  assert.equal(canonical(law.key), law.key)
  assert.equal(section, to.section)
  const blocks = read(law.key, section)[1]
  assert.ok(Array.isArray(blocks))
  if (to.lawLine) {
    assert.equal(line, to.lawLine)
    const { block, row, cell } = formPosition(law.key, section, line)
    if (row) assert.ok(blocks[block - 1][2].rows[row - 1][cell - 1])
    else assert.ok(blocks[block - 1] && blocks[block - 1][3] !== 'table')
  }
}

function inline(value) {
  if (value?.rows) return value.rows.flatMap(cells => cells.flatMap(cell => inline(cell[4])))
  if (!Array.isArray(value)) return []
  return value.flatMap(token => {
    if (!Array.isArray(token)) return []
    return token[0] === 'formlink' ? [token] : inline(token[1])
  })
}
test('each form and each related paragraph open in both directions without changing the wording', () => {
  const seen = new Set()
  const pages = new Map()
  const errors = []
  for (const [key, site, line, code, references] of links) {
    const index = formsAt(key, site, line)
    assert.equal(index.selected.code, code)
    assert.equal(index.selected.repealed, false)
    assert.equal(index.references.length, references.length)
    reachable(index.selected)
    for (const [i, [law, section, block, , count = 0]] of references.entries()) {
      const id = [key, site, line, law, section, block].join('/')
      assert.ok(!seen.has(id), id)
      seen.add(id)
      const ref = index.references[i]
      reachable(ref)
      assert.equal(ref.to.law, law)
      assert.equal(ref.to.section, section)
      assert.equal(ref.to.lawLine, block ? String(block) : undefined)
      const matches = formsAt(law, section, ref.to.lawLine).related
      assert.ok(matches.some(item => item.form === index.selected), id)
      const page = law + '/' + section
      if (!pages.has(page)) {
        const before = read(law, section)
        const record = byKey.get(law)
        const row = { site: section, entry: before }
        const body = record.supplements?.[section] ? scheduleEntry(record, row) : insuranceEntry(record, row)
        const corrected = correctedEntry(law, section, body)
        const after = formEntry(law, section, sectionEntry(law, section, corrected))
        const words = entry => entry[1].map(row => plainWords(row[2]))
        assert.deepEqual(words(after), words(before), page)
        pages.set(page, after[1])
      }
      if (!block) continue
      const mentions = inline(pages.get(page)[block - 1][2])
      const found = mentions.filter(([, , k, s, n]) => key === k && site === s && line === n)
      if (found.length !== count) errors.push([id, count, found.length])
    }
  }
  assert.deepEqual(errors, [])
})
test('schedule, title, and regulation distinguish repeated codes', () => {
  const lookup = (key, site, line) => formsAt(key, site, line).related.map(item => item.form)
  const got = (key, site, line) => lookup(key, site, line).map(x => [x.key, x.site, x.code])
  assert.deepEqual(got('96078', 'body:3', '25'), [['96078', 'sch1:', 'A']])
  assert.deepEqual(got('96078', 'body:102', '1'), [['96078', 'sch3:', 'A']])
  assert.deepEqual(got('347_2012', 'body:21.1', '1'), [['120_2020', 'sch3:', '1']])
  assert.deepEqual(got('327_2008', 'body:4.2', '5'), [['327_2008', 'sch5:preface', '52-109F1']])
  assert.deepEqual(got('327_2008', 'body:4.3', '1'), [['327_2008', 'sch3:preface', '52-109F1']])
  assert.deepEqual(got('120_2020', 'body:198'), [])
  assert.deepEqual(got('43_2000', 'body:17.8'), [])
  assert.deepEqual(got('43_2000', 'body:17.17'), [])
  assert.equal(lookup('30_2001', 'body:9', '62').length, 17)
  const changed = ['Example', [[1, '1', 'Form A, Form A']]]
  assert.equal(formEntry('96078', 'body:102', changed), changed)
  assert.equal(formPosition('52_2009', 'sch1:', '35.7.2'), null)
  assert.equal(formPosition('348_2012', 'sch1:', '001'), null)
})
test('attachment and table results keep the printed numbers', () => {
  const search = query => findForms(query)[0]
  assert.equal(search('52/2009 Form 4').line, '35.3.2')
  assert.equal(search('348/2012 Form P5').repealed, true)
  assert.equal(search('140/2026 Form 4000924').line, 5)
  assert.equal(search('397/2008 Form 1492').line, 2)
  assert.equal(search('397/2008 Form 1499').line, 4)
  assert.equal(search('131/2026 Form B.1').line, 5)
  assert.equal(search('422/90 Form N.7').heading, 'Form N.7 · Speeding in a playground zone')
})

test('each schedule stays with its own land title document', () => {
  for (const [key, site, mentions] of [
    ['13002', 'sch36:', [[151, 185, 188]]],
    ['07039', 'sch33:', [[87, 118, 122], [249, 279, 281], [1272, 1300, 1302]]]
  ]) {
    const entry = read(key, site)
    const linked = formEntry(key, site, scheduleEntry(byKey.get(key), { entry, site }))
    for (const [document, line, schedule] of mentions) {
      const target = formsAt(key, site, document).companions[0]
      assert.equal(target.line, schedule)
      assert.equal(target.code, 'E')
      assert.equal(formsAt(key, site, schedule).companions[0].line, document)
      const [hit] = inline(linked[1][line - 1][2])
      assert.deepEqual(hit.slice(2), [key, site, schedule])
      assert.deepEqual(formPosition(key, site, String(schedule)), { block: schedule })
      reachable(target)
    }
  }
})
test('road signs open the right cells and return to the exact rule', () => {
  for (const [section, line, names] of [
    ['body:147', '1', ['School area', '30 km/h tabs']],
    ['body:147', '3', ['Playground area', '30 km/h tabs']],
    ['body:146', '3', ['Maximum speed']]
  ]) {
    const signs = signLinks('96318', section, line)
    assert.deepEqual(signs.map(({ label }) => label), names)
    for (const sign of signs) {
      reachable(sign)
      const { law, section: site, lawLine } = sign.to
      const { block, row, cell } = formPosition(law, site, lawLine)
      const words = plainWords(read(law, site)[1][block - 1][2].rows[row - 1][cell - 1][4])
      assert.ok(words.toLowerCase().includes(sign.label === '30 km/h tabs'
        ? '30 kilometres per hour tab' : sign.label.toLowerCase()))
      const back = signLinks(law, site, lawLine).find(({ to }) => to.section === section && to.lawLine === line)
      reachable(back)
    }
  }
})
test('paired forms point to one another and keep table wording and alternatives intact', () => {
  const pages = new Map()
  for (const [key, site, start, dest, line, mentions] of pairs) {
    const page = key + '/' + site
    if (!pages.has(page)) {
      const entry = read(key, site)
      const changed = formEntry(key, site, scheduleEntry(byKey.get(key), { entry, site }))
      const text = row => row[1].map(item => plainWords(item[2]))
      assert.deepEqual(text(changed), text(entry))
      pages.set(page, changed[1])
    }
    const origin = formsAt(key, site, start)
    const target = formsAt(key, dest, line)
    assert.ok(origin.companions.includes(target.selected))
    assert.ok(target.companions.includes(origin.selected))
    for (const [block, count] of mentions) {
      const found = inline(pages.get(page)[block - 1][2])
      assert.equal(found.filter(([, , k, s, n]) => k === key && s === dest && n === line).length, count,
        [page, block, target.selected.code].join('/'))
    }
  }
})
test('federal links follow the selected form within an appendix', () => {
  const articles = (key, line) => codeNumbers(byKey.get(key), 'sch1:', formRange(key, 'sch1:', line)).map(([n]) => n)
  assert.deepEqual(articles('169_2009', '1948'), [])
  assert.deepEqual(articles('169_2009', '1158'), ['495'])
  assert.deepEqual(articles('145_86', '1'), [])
  assert.deepEqual(articles('145_86', '15'), ['839(1)'])
  assert.deepEqual(articles('145_86', '21'), ['676(3)', '676(4)'])
  assert.deepEqual(articles('164_2006', '56'), ['738', '739'])
  assert.deepEqual(articles('164_2006', '110'), [])
  assert.equal(articles('145_86').length, 5)
})

test('court and builders lien forms coexist with the quoted passages', () => {
  assert.equal(findForms('Form 1 168/2009')[0].line, 126)
  const lien = findForms('Form 5 1/98')[0]
  assert.equal(lien.site, 'sch1:forms')
  assert.equal(lien.heading, 'Form 5 · Claim of Lien')
  assert.match(plainWords(read('1_98', lien.site)[1][63][2]), /000 or the amount/)
  assert.match(plainWords(read('97045', 'body:45')[1][1][2]), /000 and the amount/)
  assert.ok(read('1_98', 'sch1:45'))
  assert.ok(read('168_2009', 'sch1:'))
  const forms = formsAt('261_93', 'body:22', '6').related
  assert.deepEqual(forms.map(({ form }) => form.code).sort(), ['119', '28'])
})
test('numbered forms open at the introduction and stay within the same certificate', () => {
  const forms = findForms('', true).filter(row => row.site.endsWith(':preface'))
  assert.equal(forms.length, 13)
  assert.equal(findForms('simplified prospectus', true).some(form => form.code === '81-101F1'), true)
  let signatures = 0
  for (const { law, site } of forms) {
    const [first, end] = formParts(law, site)
    assert.equal(first.to.section, law.supplements[site][1])
    assert.equal(formParts(law, first.to.section)[0].to.section, site)
    if (end) {
      signatures++
      assert.equal(end.to.section, site.replace(':preface', ':signature'))
      assert.equal(formParts(law, end.to.section)[0].to.section, site)
    }
  }
  assert.equal(signatures, 9)
  assert.deepEqual(formParts(byKey.get('327_2008'), 'body:4.2'), [])
})

test('individual citations stay separate from group notices and unrelated forms', () => {
  for (const row of findForms('', true)) {
    const { selected, references } = formsAt(row.key, row.site, row.line)
    assert.equal(selected.code, row.code)
    if (row.repealed || row.groupNotice) assert.deepEqual(references, [])
  }
  const rules = (key, site, line) => formsAt(key, site, line).references.map(r => r.to.section)
  assert.deepEqual(rules('96057', 'sch1:', 1), ['body:21'])
  for (const n of [11, 17]) assert.deepEqual(rules('96057', 'sch1:', n), [])
  assert.deepEqual(rules('334_79', 'sch2:', 2), ['body:29', 'body:89'])
  assert.deepEqual(rules('43_2000', 'sch1:'), ['body:56'])
  assert.ok(rules('43_2000', 'sch5:').includes('body:165'))
  assert.ok(!rules('43_2000', 'sch5:').includes('body:17.21'))
  assert.deepEqual(rules('07039', 'sch33:', 122), [])
  assert.deepEqual(rules('140_2026', 'sch1:', 4), [])
})

test('an optional agreement, a subrule and an external securities form open the printed paragraphs', () => {
  const label = (key, site, line, law, section) => formsAt(key, site, line).references
    .find(ref => ref.to.law === law && ref.to.section === section).label
  assert.match(label('348_2012', 'sch1:', 9, '348_2012', 'body:1'), /1\(1\) · section 127 agreement$/)
  assert.equal(label('100_2005', 'sch1:', null, '100_2005', 'subrule:11'), 'Subrule (11)(a)(i)')
  const rules = formsAt('1_2000', 'sch3:preface').references.map(r => r.to)
  assert.equal(rules.filter(r => r.law === '218_2005' && r.section === 'body:9.4').length, 9)
  assert.ok(rules.some(r => r.law === '218_2005' && r.section === 'body:16.1.2' && r.lawLine === '11'))
  assert.ok(!rules.some(r => r.law === '1_2000' && r.section === 'body:5.4'))
  assert.ok(!rules.some(r => r.law === '47_2' && r.section === 'body:1.3'))
})

test('the printed F61 heading supplies a return route without splitting the joined word', () => {
  const key = '169_2009'
  const site = 'body:15-4'
  const entry = formEntry(key, site, read(key, site))
  const words = entry[1][7][2]
  assert.match(plainWords(words), /Form F60 or F61or by writ/)
  assert.deepEqual(inline(words).map(token => token[1]), ['Form F60', 'Form F58'])
  const related = formsAt(key, site, '8').related.map(item => item.form.code).sort()
  assert.deepEqual(related, ['F58', 'F60', 'F61'])
  assert.equal(formsAt(key, 'sch1:', 1294).references[0].to.lawLine, '8')
})

test('existing title and section links stay separate from a form reference', () => {
  const keep = [
    ['law', 'Form P9', '11025', 'body:127'],
    ['choices', 'Form P9', 'Title'],
    ['canada', 'Form P9', 'I-3.3'],
    ['sectionref', 'Form P9', { law: '11025', section: 'body:127' }]
  ]
  const blocks = Array(18).fill([0, '', ''])
  blocks.push([2, '', [...keep, ' or Form P9']])
  const result = formEntry('348_2012', 'body:1', ['Definitions', blocks])[1][18][2]
  assert.deepEqual(result.slice(0, keep.length), keep)
  assert.deepEqual(inline(result), [['formlink', 'Form P9', '348_2012', 'sch1:', 9]])
})
