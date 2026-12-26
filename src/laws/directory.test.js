import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { canonical, displayTitle, documents, editionYear, findDocuments, readerCitations, readerPlace, recordKind, statusText, visibleHeadings } from './directory.js'
import { districtSchedule, familyApplication, familyOrder, healthSchedule, topicChoice } from './discover.js'
import { codeLinks, codeLocation, codeLocations, codeMatches, codeNumber, codeSites } from './criminalCode.js'
import { filterPassages, matchingPassages, scanPassages } from './fullText.js'
import { findForms } from './forms.js'
import { formPosition } from './formLinks.js'
import formTargets from './form-targets.generated.json' with { type: 'json' }
import { electoralDistricts } from './electoralDistricts.js'
import { searchHeadings, sectionQuery, subsectionQuery } from './headings.js'
import { byKey, indexHeadings, laws, parcelCases, plainWords, schoolWards, sectionList, withWording } from './laws.js'
import { captiveSections, creditorDefinitions, insuranceEntry, insuranceReturn } from './insurance.js'
import { bcLawsUrl, filterSections, paragraphAt, resolveSection, siteName } from './laws.js'
import reading from './reading.generated.json' with { type: 'json' }
import { fundPlates, regions, roadPlates } from './links.js'
import areas from './forestAreas.json' with { type: 'json' }
import groups from './groups.generated.json' with { type: 'json' }

const read = path => {
  const bytes = readFileSync(new URL('../../public/laws/' + path, import.meta.url))
  return JSON.parse(path.endsWith('.gz') ? gunzipSync(bytes) : bytes)
}
const keys = (query, kind) => findDocuments(query, kind).map(law => law.key)

test('form searches keep the printed punctuation and the correct law', () => {
  for (const term of ['F102', 'Form F 102', 'Form No. F102', '169/2009 Form F102', 'Form F102 of the Supreme Court Family Rules']) {
    const forms = findForms(term)
    assert.equal(forms.length, 1, term)
    assert.deepEqual(forms[0].to, { view: 'laws', law: '169_2009', section: 'sch1:', lawLine: '1948', lawTab: 'sections' })
  }
  assert.equal(findForms('P20.1')[0].code, 'P20.1')
  assert.equal(findForms('Form 51-102F6V')[0].code, '51-102F6V')
  assert.equal(findForms('Form N.4.1')[0].code, 'N.4.1')
  assert.equal(findForms('Form 21 120/2020')[0].repealed, true)
  assert.equal(findForms('Form 1 26/58 Division 43')[0].key, '26_58')
  assert.equal(findForms('120/2020 Form F102').length, 0)
  for (const term of ['1', 'SD57', '26/58 Schedule 2', 'form of payment', 'Form 1 s. 5', 'C-46']) {
    assert.equal(findForms(term), null)
  }
  for (const law of documents) assert.equal(findForms(law.title), null, law.title)
})

test('one repeal notice covers all eighteen civil forms in the printed range', () => {
  const result = findForms('Forms 90 to 107')
  assert.equal(result.length, 1)
  const [group] = result
  assert.equal(group.heading, 'Forms 90 to 107 · Repealed')
  assert.equal(group.to.lawLine, '1861')
  for (let n = 90; n <= 107; n++) {
    assert.deepEqual(findForms('168/2009 Form ' + n), result)
    assert.ok(findForms(String(n), true).includes(group))
  }
  for (const q of ['Form 89', 'Form 108', 'Form F90', 'Form 94.1']) {
    assert.ok(!findForms(q, true).includes(group))
  }
})

test('every indexed form has a distinct label and a reachable heading', () => {
  assert.equal(findForms('', true).length, formTargets.length)
  assert.equal(findForms('corollary relief proceedings', true)[0].code, 'F102')
  assert.ok(findForms('notice to resolve', true).some(item => item.law.key === '120_2020' && item.code === '1'))
  assert.equal(findForms('1', true).length, findForms('Form 1').length)
  assert.equal(findForms('169/2009', true).every(item => item.law.key === '169_2009'), true)
  assert.equal(findForms('', true).at(-1).repealed, true)
  const locations = new Set()
  const labels = new Set()
  const shards = new Map()
  for (const code of new Set(formTargets.map(row => row[3]))) {
    for (const { law, key, heading, label, site, line, to } of findForms('Form ' + code)) {
      assert.equal(canonical(key), key)
      if (!shards.has(law.shard)) shards.set(law.shard, read('reading-' + law.shard + '.json.gz').laws)
      const rows = shards.get(law.shard)[key][site][1]
      assert.ok(Array.isArray(rows))
      if (line) {
        const { block, row, cell } = formPosition(key, site, line)
        const item = rows[block - 1]
        if (row) {
          assert.equal(item[3], 'table')
          assert.equal(plainWords(item[2].rows[row - 1][0][4]).trim(), 'Form ' + code)
          assert.ok(item[2].rows[row - 1][cell - 1][4].some(t => t[0] === 'figure'))
        } else if (['131_2026', '140_2026'].includes(key)) {
          assert.ok(plainWords(item[2]).startsWith('Form ' + code + ' — '))
        } else {
          assert.ok(['formtitle', 'centertext', 'lefttext'].includes(item[3]), key + '/' + site + '/' + line)
        }
        assert.equal(readerPlace(new URLSearchParams(to)).line, String(line))
      }
      locations.add(JSON.stringify([key, site, line]))
      labels.add(heading + ' · ' + label)
    }
  }
  assert.equal(locations.size, formTargets.length)
  assert.equal(labels.size, formTargets.length)
})

test('family home searches open the definition and distinguish both federal sections from the local rule', () => {
  const law = byKey.get('169_2009')
  const text = read('reading-' + law.shard + '.json.gz').laws[law.key]
  for (const input of ['FHRMIRA', 'FHRMIRA order', 'Family homes on reserves', 'F-1.2']) {
    assert.deepEqual(keys(input, 'Federal'), [law.key])
    assert.deepEqual(topicChoice(law.key, input), familyOrder)
  }
  const definition = text[familyOrder.section][1].map(([, , value]) => plainWords(value))
  assert.ok(definition.some(s => s.includes(familyOrder.lawSection) && s.includes("First Nation's law")))
  const row = { site: familyApplication.section, entry: text[familyApplication.section] }
  const { index } = paragraphAt(row, familyApplication.lawSection)
  assert.match(plainWords(row.entry[1][index][2]), /section 32 or 39 of the Family Homes on Reserves/)
})

test('four reviewed Insurance Act titles create three reciprocal section links', () => {
  const outline = key => read(byKey.get(key).shard + '.json').laws[key]
  const incoming = readerCitations(byKey.get('12001'), outline('12001'), true)
  for (const [key, site, count] of [['96141', 'body:197', 1], ['328_90', 'body:2', 1], ['99_2017', 'body:4', 2]]) {
    const law = byKey.get(key)
    const data = outline(key)
    const text = read('reading-' + law.shard + '.json.gz').laws[key][site][1]
    assert.equal(text.flat(Infinity).filter(id => id === '12001').length, count)
    assert.equal(readerCitations(law, data).filter(([s, id]) => site === s && id === '12001').length, 1)
    assert.equal(incoming.filter(([id, s]) => key === id && site === s).length, 1)
    assert.ok(!data.cites.some(([s, id]) => site === s && id === '12001'))
  }
  assert.ok(!incoming.some(([key]) => key === '169_2009'))
})

test('each listed insurance section opens its own heading and returns to the right paragraph', () => {
  const text = key => read('reading-' + byKey.get(key).shard + '.json.gz').laws[key]
  const act = text('12001')
  const row = { site: 'body:4', entry: text('99_2017')['body:4'] }
  const linked = insuranceEntry(byKey.get('99_2017'), row)
  const words = entry => entry[1].map(([, , line]) => plainWords(line))
  assert.deepEqual(words(linked), words(row.entry))
  assert.equal(new Set(captiveSections.map(r => r.section)).size, 23)
  for (const { number, section, paragraph } of captiveSections) {
    const to = insuranceReturn(section)
    assert.equal(to.lawSection, paragraph)
    assert.equal(to.section, row.site)
    const index = paragraphAt(row, paragraph).index
    const value = linked[1][index][2]
    assert.deepEqual(value[0], ['law', 'section ' + number, '12001', section])
    assert.equal(value[2][1].slice(1, -1).toLowerCase(), act[section][0].toLowerCase())
  }
  const other = { site: 'body:2', entry: text('328_90')['body:2'] }
  for (const { section, label } of creditorDefinitions) {
    assert.ok(words(act[section]).some(s => s.includes("creditor's group insurance")))
    assert.equal(label.toLowerCase(), act[section][2][0].toLowerCase())
    const to = insuranceReturn(section)
    assert.match(words(other.entry)[paragraphAt(other, to.lawSection).index], /creditor's group insurance/)
  }
  assert.equal(insuranceReturn('body:8'), undefined)
  assert.equal(insuranceEntry(byKey.get('328_90'), row), row.entry)
})

test('all listings of one law open the same related records and preserve the section', () => {
  for (const [key, ...aliases] of groups) {
    const main = readerPlace('law=' + key)
    for (const other of aliases) {
      const place = readerPlace('law=' + other + '&section=4&lawTab=references')
      assert.equal(place.law, main.law)
      assert.equal(place.law.key, key)
      assert.equal(place.section, 'body:4')
      assert.equal(place.panel, 'references')
      if (byKey.get(other).records) assert.deepEqual(place.law.records, byKey.get(other).records)
    }
  }
  assert.equal(readerPlace('law=137_2014a').law.bodies.length, 2)
  assert.ok(readerPlace('law=unknown').unknown)
})

test('reused numbers have unique printed labels and older links keep the choice open', () => {
  const totals = { groups: 0, sites: 0, text: 0 }
  for (const key of Object.keys(reading.parts)) {
    const law = byKey.get(key)
    const data = read(law.shard + '.json').laws[key]
    const text = read('reading-' + law.shard + '.json.gz').laws[key]
    const rows = withWording(data, text, law)
    assert.equal(new Set(rows.map(r => r.site)).size, rows.length)
    assert.ok(rows.every(r => r.entry))
    const labels = new Set()
    for (const base of new Set(rows.map(r => r.base).filter(Boolean))) {
      totals.groups++
      assert.deepEqual(resolveSection(law, rows, base), { site: base, missing: false })
      const choices = rows.filter(r => r.base === base)
      assert.ok(choices.length > 1)
      for (const row of choices) {
        totals.sites++
        if (Array.isArray(row.entry[1])) totals.text++
        assert.equal(resolveSection(law, rows, row.site).site, row.site)
        const label = siteName(row.site, law)
        assert.ok(label && !label.includes('~') && !labels.has(label), label)
        labels.add(label)
        assert.equal(bcLawsUrl(law, data, row.site), bcLawsUrl(law, data))
      }
    }
    if (key === '24001') {
      assert.deepEqual(filterSections(rows, 'Section 4').map(r => r.title), ['Parties and notification', 'Commencement'])
    }
  }
  assert.deepEqual(totals, { groups: 71, sites: 369, text: 367 })
})

test('find in this law distinguishes a decimal number from a whole one', () => {
  const rows = [{ site: 'body:9.6' }, { site: 'body:96' }, { site: 'body:15', wording: 'see section 96' }]
  for (const query of ['s. 9.6', 'section 9.6', '9.6', '§9.6']) assert.deepEqual(filterSections(rows, query), [rows[0]])
  assert.deepEqual(filterSections(rows, '96'), [rows[1]])
  assert.deepEqual(filterSections(rows, 'see section 96'), [rows[2]])
  assert.deepEqual(filterSections(rows, 's. 9.6 (1) (a)'), [rows[0]])
  assert.deepEqual(filterSections(rows, '96(2)'), [rows[1]])
  assert.deepEqual(filterSections(rows, '5(1)'), [])
})

test('a subsection opens its parent, while a phrase from a full-text result keeps the wording filter', () => {
  for (const [key, query, number] of [['96318', '150(1)', '150'], ['r15001', '481.3(5)', '481.3']]) {
    const law = byKey.get(key)
    const data = read(law.shard + '.json').laws[key]
    const text = read('reading-' + law.shard + '.json.gz').laws[key]
    const rows = withWording(data, text, law)
    assert.deepEqual(filterSections(rows, query).map(row => row.site), ['body:' + number])
    const [selected] = filterSections(rows, query)
    assert.equal(subsectionQuery(law.title + ' section ' + query), query)
    assert.equal(paragraphAt(selected, query).index, key === '96318' ? 0 : 12)
    assert.equal(paragraphAt(selected, number + '(999)').index, -1)
    assert.equal(paragraphAt(selected, '123(1)'), null)
    if (key === '96318') {
      assert.equal(subsectionQuery('Motor Vehicle Act 150 (1) (e) (ii)'), '150(1)(e)(ii)')
      assert.equal(paragraphAt(selected, '150 (1) (e) (ii)').index, 7)
      assert.equal(paragraphAt(selected, '150 (2) (a)').index, 9)
      assert.deepEqual(filterSections(rows, '30').map(row => row.site), ['body:30'])
      const sites = filterPassages(rows, '30').map(row => row.site)
      assert.ok(sites.includes('body:21'))
      assert.deepEqual(sites, matchingPassages({ [key]: text }, '30').map(row => row.site))
    } else {
      assert.equal(subsectionQuery('Local Government Act s. 481.3 (5.1) (c)'), '481.3(5.1)(c)')
      assert.equal(paragraphAt(selected, '481.3(5.1)(c)').index, 18)
    }
  }
  const repeated = { site: 'body:1', entry: ['', [[1, '1'], [1, '1']]] }
  assert.equal(paragraphAt(repeated, '1(1)').index, -1)
})

test('full text finds figures and tables and keeps phrases within a passage', async () => {
  const results = []
  const load = async url => read(url.split('/').at(-1))
  await scanPassages('snowflake', load, new AbortController().signal, state => {
    if (state.done !== state.total) return
    assert.equal(state.failed, 0)
    results.push(...state.rows)
  })
  assert.deepEqual(results.map(row => [row.key, row.site, row.match[1]]), [['26_58', 'body:7.162', 'snowflake']])
  const tariff = byKey.get('37_2016')
  const entries = read('reading-' + tariff.shard + '.json.gz').laws
  const find = term => matchingPassages(entries, term).map(row => row.key + '/' + row.site)
  assert.deepEqual(find('“gravitational  acceleration”'), ['37_2016/body:14'])
  assert.deepEqual(find('GA = gravitational acceleration'), [])
  const controller = new AbortController()
  controller.abort()
  await assert.rejects(scanPassages('term', load, controller.signal, () => {}), { name: 'AbortError' })
  const last = []
  await scanPassages('term', async () => { throw new Error('offline') }, new AbortController().signal, state => last.push(state))
  assert.equal(last.at(-1).failed, last.at(-1).total)
})

test('a layout marker does not interrupt the Local Government Act', () => {
  const law = byKey.get('r15001')
  const data = read(law.shard + '.json').laws[law.key]
  const rows = sectionList(data, law)
  assert.equal(rows[rows.findIndex(r => r.site === 'body:570.1') + 1].site, 'body:570.2')
})

test('each direct Criminal Code link names an existing BC section and a bilingual destination', () => {
  const names = keys('C-46', 'Federal').sort()
  assert.deepEqual(keys('Criminal Code', 'Federal').sort(), names)
  assert.deepEqual(keys('Code criminel', 'Federal').sort(), names)
  assert.equal(names.length, 105)
  // These six laws name the Code without adding a numbered provision.
  for (const key of ['226b_2009', '59_2008', '227_2009', '243_2021', '12031', '99002']) {
    assert.ok(names.includes(key))
    assert.ok(!codeSites(byKey.get(key)))
  }
  const indexed = documents.filter(codeSites)
  assert.equal(indexed.length, 70)
  let sites = 0, pairs = 0, locations = 0
  const articles = new Set()
  const shards = new Map()
  for (const law of indexed) {
    assert.ok(names.includes(law.key), law.key)
    if (!shards.has(law.shard)) shards.set(law.shard, read(law.shard + '.json').laws)
    const rows = sectionList(shards.get(law.shard)[law.key], law)
    for (const [site, { heading, numbers }] of Object.entries(codeSites(law))) {
      sites++
      assert.ok(rows.some(r => r.site === site), law.key + ' ' + site)
      assert.ok(heading)
      const seen = new Set()
      for (const [number, qualifier] of numbers) {
        pairs++
        assert.ok(!seen.has(number))
        seen.add(number)
        articles.add(number)
        assert.ok(['direct', 'earlier', 'since'].includes(qualifier))
        const { en, fr } = codeLinks(number)
        assert.match(en, /^https:\/\/laws-lois\.justice\.gc\.ca\/eng\/acts\/C-46\/FullText\.html#(?:s-)?[\d.]+$/)
        assert.match(fr, /^https:\/\/laws-lois\.justice\.gc\.ca\/fra\/lois\/C-46\/TexteComplet\.html#(?:s-)?[\d.]+$/)
        const match = codeMatches(number).find(r => r.key === law.key && r.site === site)
        assert.ok(match)
        const positions = codeLocations(law, site, number)
        assert.equal(match.lawCode, positions[0]?.lawCode)
        for (const position of positions) {
          assert.deepEqual(codeLocation(law, site, position.lawCode), position)
          assert.ok(position.label)
          locations++
        }
      }
    }
  }
  assert.deepEqual([sites, pairs, articles.size, locations], [116, 592, 265, 193])
  const appeal = byKey.get('145_86')
  assert.equal(codeLocation(appeal, 'sch1:', '680').row, 3)
  assert.equal(codeLocation(appeal, 'sch1:', '680:2').row, 11)
  assert.equal(codeLocation(appeal, 'sch1:', '680:3'), null)
  assert.equal(codeLocation(appeal, 'sch1:', 'constructor'), null)
  for (const term of ['C-46 s. 730', 'Criminal Code section 730', 'section 730 of the Criminal Code', 'Code criminel art. 730']) {
    assert.equal(codeNumber(term), '730')
    assert.equal(codeMatches(codeNumber(term)).length, 5)
  }
  assert.equal(codeMatches('320.14(1)(a)').length, 8)
  assert.equal(codeMatches('32014(1)(a)').length, 0)
  for (const term of ['s. 730', 'C-46', 'Code 730', 'Criminal Code', 'Motor Vehicle Act 730']) assert.equal(codeNumber(term), '')
})

test('the directory lists each instrument once and distinguishes separate editions', () => {
  assert.equal(laws.length, 3463)
  assert.equal(documents.length, 3334)
  assert.equal(new Set(documents.map(displayTitle)).size, documents.length)
  assert.equal(documents.filter(l => l.kind === 'Act').length, 889)
  assert.equal(documents.filter(l => l.kind === 'Regulation').length, 2445)
  assert.ok(documents.every(law => recordKind(law) && !/undefined|instr_|\.lean\b|_act|outside the outline/i.test(recordKind(law))))
  for (const group of groups) for (const key of group) {
    assert.equal(canonical(key), group[0])
    assert.equal(byKey.get(key).title, byKey.get(group[0]).title)
  }
  assert.deepEqual(keys('127/2008'), ['127_2008'])
  assert.deepEqual(keys('B.C. Reg. 371/93'), ['371_93'])
  const names = findDocuments('Agrologists Act').map(recordKind)
  assert.equal(names.length, 2)
  assert.ok(names.some(label => label.includes('2004')))
  assert.ok(names.some(label => label.includes('2021')))
})

test('a printed chapter describes the edition, and status dates describe changes', () => {
  assert.equal(laws.filter(editionYear).length, 890)
  assert.equal(editionYear(byKey.get('vanch')), '1953')
  assert.equal(editionYear(byKey.get('23015')), '2023')
  for (const query of ['1996 chapter 318', 'RSBC 1996, c. 318', 'Chapter 318']) {
    assert.deepEqual(keys(query), ['96318'])
  }
  assert.deepEqual(keys('R.S.C. 1985, c. C-46'), ['85046'])
  assert.deepEqual(keys('RSBC 1996, c. 9').includes('96009'), false)
  assert.deepEqual(keys('SBC 1996, c. 9'), ['96009'])
  assert.deepEqual(keys('1996 ch 415').sort(), ['96415', '96415a', '96415tca', '96415tcb'])
  assert.match(recordKind(byKey.get('sup00600')), /Supplement/)
  assert.match(recordKind(byKey.get('99027rep')), /Never in force/)
  assert.match(statusText(byKey.get('77_84')), /Replaced/)
  assert.match(statusText(byKey.get('98_00')), /17 May 2021/)
  assert.match(statusText(byKey.get('234_2012')), /18 December 2026/)
  assert.deepEqual(keys('234/2012', 'History'), ['234_2012'])
  assert.equal(statusText(byKey.get('91_80')), 'Repealed')
  for (const query of ['2021-06-17', '2024-09-01', '1 September 2024']) assert.ok(keys(query, 'History').includes('91_80'))
})

test('federal, constitutional and ministry filters reach their respective relationships', () => {
  assert.deepEqual(keys('F-1.2', 'Federal'), ['169_2009'])
  assert.deepEqual(keys('s. 23', 'Constitution'), ['96412'])
  assert.ok(keys('C-46', 'Federal').includes('96318'))
  assert.ok(keys('Forest Act', 'Portfolio').includes('96157'))
  assert.deepEqual(keys('PGMaps'), [])
  assert.deepEqual(keys('ParcelArea.lean'), [])
  for (const kind of ['Federal', 'Portfolio', 'Constitution', 'History']) {
    const found = findDocuments('', kind)
    assert.equal(new Set(found.map(l => canonical(l.key))).size, found.length)
  }
})

test('place names, district codes and designs open the named example', () => {
  for (const [id, , , oldName, name] of schoolWards) {
    for (const query of ['SD' + id, 'SD ' + id, 'S.D. No. ' + id, 'School District No. ' + id,
      'District ' + id, 'SD' + id + ' ' + name, name, oldName]) {
      assert.equal(sectionQuery(query), false, query)
      assert.equal(topicChoice('213_99', query)?.lawDistrict, id, query)
    }
  }
  assert.deepEqual(keys('SD 5'), ['213_99'])
  assert.deepEqual(keys('SD 93'), ['213_99'])
  assert.deepEqual(keys('SD 94'), [])
  for (const term of ['SD93', 'SD 93', 'District 93', 'Conseil scolaire francophone', 'Francophone school district']) {
    const target = topicChoice('213_99', term)
    assert.equal(target.section, 'body:3')
    assert.equal(target.lawDistrict, undefined)
    assert.equal(target.lawTab, 'sections')
  }
  assert.deepEqual(keys('Quesnel').sort(), ['137_2014', '213_99', '293_2001'])
  for (const [code, name, provision] of areas) {
    for (const term of [name, code]) {
      const result = topicChoice('137_2014', term)
      assert.equal(result?.forest, code, term)
      assert.equal(result?.section, 'body:' + provision.split('(')[0])
    }
  }
  for (const { id, name } of regions.flatMap(r => [r, ...r.members])) assert.equal(topicChoice('293_2001', name)?.body, id, name)
  for (const { id, name } of regions) {
    for (const suffix of [' Health', ' Health Authority']) {
      assert.equal(topicChoice('293_2001', name + suffix)?.body, id, name + suffix)
    }
  }
  assert.equal(topicChoice('293_2001', 'Island Health').body, 'island-health')
  for (const [id, name] of electoralDistricts) assert.equal(topicChoice('23015', name)?.districtCode, id, name)
  for (const [i, name] of ['Kermode bear', 'Purcell Mountains', 'Porteau Cove'].entries()) {
    for (const suffix of ['', ' plate', ' licence plate', ' license plate']) {
      assert.equal(topicChoice('96436', name + suffix).plate, fundPlates[i])
    }
  }
  for (const id of roadPlates) assert.equal(topicChoice('96318', id.slice(0, 4)).plate, id)
  for (const row of parcelCases) assert.equal(topicChoice('262_2023', String(row.hundredths / 100)).area, row.hundredths)
  assert.equal(topicChoice('262_2023', '4,050.01 m²').area, 405001)
  assert.equal(topicChoice('371_93', 'supplier').section, 'sch1:7')
  assert.equal(topicChoice('371_93', 'elected official').payKind, 'elected')
})

test('section shortcuts keep citations, schedule labels and printed titles together', () => {
  for (const value of ['section 150', 's. 9.6', 'Motor Vehicle Act 150', 'Vancouver Charter s. 305', '371/93 Schedule 1']) assert.ok(sectionQuery(value))
  for (const value of ['SD 57', 'BC Reg 371/93', 'Charter s. 23', 'Act 2003', '1921', 'Chapter 318']) assert.ok(!sectionQuery(value))
  for (const { title } of documents) assert.equal(sectionQuery(title), false, title)
  const rows = visibleHeadings(read('reading-headings.json.gz').headings)
  const index = indexHeadings(rows)
  assert.ok(index.length > 53930)
  assert.equal(new Set(index.map(x => displayTitle(x.law) + ' · ' + x.label)).size, index.length)
  assert.equal(index.filter(row => /in order\)/.test(row.label)).length, 0)
  const rates = searchHeadings(index, 'Interest Rate Regulation s. 1')
  assert.equal(rates.length, 9)
  assert.equal(new Set(rates.map(r => displayTitle(r.law))).size, rates.length)
  assert.deepEqual(searchHeadings(index, 'Motor Vehicle Act section 150').map(r => r.site), ['body:150'])
  for (const query of ['26/58 Schedule 2', 'Schedule 2 of the Motor Vehicle Act Regulations']) {
    assert.deepEqual(searchHeadings(index, query).map(r => r.site), ['sch5:', 'sch8:', 'sch13:', 'sch16:'], query)
  }
  for (const [query, site] of [['26/58 Division 23 Schedule 2', 'sch8:'], ['26/58 Schedule 2 Division 25', 'sch13:'],
    ['213/99 Schedule A', 'sch1:'], ['100/2005 Subrule (1)', 'subrule:1'], ['100/2005 subrule 18', 'subrule:18']]) {
    assert.ok(sectionQuery(query))
    assert.deepEqual(searchHeadings(index, query).map(r => r.site), [site], query)
  }
})

test('districts and former boards have a matching name in the printed schedules', () => {
  const cache = new Map()
  function check(target, label) {
    const law = byKey.get(target.law)
    if (!cache.has(law.key)) {
      const text = read('reading-' + law.shard + '.json.gz').laws[law.key]
      const data = read(law.shard + '.json').laws[law.key]
      cache.set(law.key, withWording(data, text, law))
    }
    const rows = filterPassages(cache.get(law.key), target.lawSection)
    assert.equal(target.lawMatch, 'text')
    assert.ok(rows.some(row => row.site === target.section && row.label === label), target.lawSection)
  }
  for (const [id] of schoolWards) check(districtSchedule(id), 'Schedule A')
  for (const region of regions) {
    for (const member of region.members) check(healthSchedule({ region, member }), 'Schedule A')
    check(healthSchedule({ region, member: region.members[0] }, true), 'Schedule B')
  }
})

test('the procedure rule lists each subrule and the form separately', () => {
  const law = byKey.get('100_2005')
  const rows = sectionList(read(law.shard + '.json').laws[law.key], law)
  assert.equal(rows.length, 19)
  assert.equal(rows.at(-1).label, 'Form 1')
  assert.ok(keys('100/2005', 'History').includes(law.key))
  assert.ok(!keys('319/98', 'History').includes('319_98'))
  for (let n = 1; n <= 18; n++) {
    const row = rows[n - 1]
    assert.equal(row.label, 'Subrule (' + n + ')')
    assert.deepEqual(filterSections(rows, row.label), [row])
    assert.deepEqual(filterSections(rows, 's. ' + n), [])
  }
})

test('additional printed positions open in the order they appear', () => {
  for (const [key, site, following, heading] of [['307_2004', 'body:3.5', ['body:4'], '2027 policy year'],
    ['1_2000', 'sch2:10', ['sch2:text-10', 'sch2:11.1'], 'Dealer Compensation']]) {
    const law = byKey.get(key)
    const data = read(law.shard + '.json').laws[key]
    const text = read('reading-' + law.shard + '.json.gz').laws[key]
    const rows = withWording(data, text, law)
    const i = rows.findIndex(r => r.site === site)
    assert.ok(i > 0)
    assert.ok(rows[i].title.includes(heading))
    assert.deepEqual(sectionList(data, law).slice(i + 1, i + 1 + following.length).map(r => r.site), following)
    assert.ok(rows[i].wording)
  }
})
