import { comparisons } from './laws.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { reviewedActs, schoolWards, parcelCases, assignments, bcLawsUrl, byKey, defaultLaw, displayUnits, federalActs, filterSections, findCode, findLaws, highlighted, isFrontMatter, laws, paragraphLabel, ruleSource,
  namedInExample, notice, programs, readLawPlace, relatedCode, resolveSection, sectionList, siteName, sourceFor, textSite } from './laws.js'
import { connectedBodies, fundPlates, roadPlates, healthPair, lawsForBody, lawsForPlate, portfolios, regions } from './links.js'
import { governmentIn } from '../government/snapshot.js'
import { areaById, readHealthPlace } from '../health/healthStoryData.js'
import anchors from './anchors.json' with { type: 'json' }
import published from './publisher.json' with { type: 'json' }
import federal from './federal.json' with { type: 'json' }
import disclosure from './disclosure.generated.json' with { type: 'json' }
import symbols from './symbols.generated.json' with { type: 'json' }

const load = path => JSON.parse(readFileSync(new URL('../../public/laws/' + path + '.json', import.meta.url), 'utf8'))
const files = new Map([...new Set(laws.map(law => law.shard))].map(id => [id, load(id)]))
const record = key => files.get(byKey.get(key).shard).laws[key]
const contains = (key, section) => sectionList(record(key)).some(r => r.site === section)

test('every outline opens on a valid row even without a section in the address', () => {
  for (const law of laws) {
    const rows = sectionList(record(law.key))
    const { site, missing } = resolveSection(law, rows, null)
    assert.equal(missing, false)
    if (rows.length) assert.ok(rows.some(r => r.site === site), law.key)
    if (law.feature) assert.equal(site, law.feature.section, law.key)
  }
  const pick = (key, section) => resolveSection(byKey.get(key), sectionList(record(key)), section)
  assert.deepEqual(pick('vanch', 'body:220'), { site: 'body:220.', missing: false })
  assert.deepEqual(pick('293_2001', 'body:404'), { site: 'body:2', missing: true })
  assert.equal(readLawPlace('?view=laws&body=none').unknownBody, true)
})

test('every Lean entry has a shard, a definition and the three checked reference lists', () => {
  assert.equal(files.size, 37)
  assert.equal(laws.length, 3463)
  assert.equal(byKey.size, laws.length)
  assert.equal(new Set(laws.map(l => l.number)).size, laws.length)
  assert.equal(laws.filter(l => l.kind === 'Act').length, 890)
  assert.equal(laws.filter(l => l.count).length, 2119)
  assert.match(notice, /THESE MATERIALS ARE NOT AN OFFICIAL VERSION/)
  const totals = [0, 0, 0], gaps = [0, 0, 0]
  let sections = 0, citations = 0
  for (const law of laws) {
    const data = record(law.key)
    assert.equal(files.get(law.shard).notice, notice)
    assert.equal(data.sections.length, law.count)
    assert.equal(data.proofs.length, 3)
    assert.ok(data.proofs.every(n => n > data.line))
    assert.match(sourceFor(law, data.line), /\/blob\/[a-f0-9]{40}\/Gen\/(acts|regs)-\d\d\.lean#L\d+$/)
    sections += data.sections.length
    data.counts.forEach((n, i) => { totals[i] += n; gaps[i] += data.gaps[i] })
    const ids = new Set(data.sections.map(s => s[0]))
    const known = site => ids.has(site) || isFrontMatter(site)
    for (const [site, target] of data.within) assert.ok(known(site) && ids.has(target))
    for (const [site, term] of data.uses) assert.ok(known(site) && data.terms.includes(term))
    for (const [site, key] of data.cites) {
      citations++
      assert.ok(known(site) && byKey.has(key))
      assert.ok(record(key).citedBy.some(([src, id]) => src === law.key && id === site))
    }
    assert.equal(new Set(sectionList(data).map(r => r.site)).size, sectionList(data).length)
  }
  assert.equal(sections, 56078)
  assert.equal(citations, 15467)
  assert.deepEqual(totals, [59525, 23890, 4139])
  assert.deepEqual(gaps, [3060, 2258, 3714])
})

test('search resolves all Lean declarations and rejects invented helper names', () => {
  assert.equal(symbols.core.length, 32)
  for (const [file, line, name] of symbols.core) assert.ok(findCode(name || file).href.endsWith(file + '#L' + line))
  for (const law of laws) {
    const data = record(law.key)
    const names = ['', '_internal', '_external', '_defrefs']
    for (const [i, line] of [data.line, ...data.proofs].entries()) {
      assert.equal(findCode('BcLaw.Gen.instr_' + law.number + names[i]).href, sourceFor(law, line))
    }
  }
  assert.equal(symbols.helpers.length, 1829)
  for (const [n, suffix, line] of symbols.helpers) {
    const symbol = findCode('instr_' + n + suffix)
    assert.equal(symbol.law.number, n)
    assert.equal(symbol.line, line)
  }
  assert.equal(findCode('BcLaw.Rules.Rule.holds').line, 15)
  assert.equal(findCode('instr_3449_internal_0').line, 65)
  assert.equal(findLaws('instr_1_internal_9').length, 0)
})

test('federal titles are bilingual, with explicit chapter evidence outside the BC checks', () => {
  const group = laws.filter(law => federal.bc[law.key])
  assert.equal(group.length, 421)
  assert.equal(Object.keys(federal.acts).length, 163)
  const ids = new Set(), pairs = new Set()
  let count = 0, front = 0
  for (const law of group) {
    const rows = new Set(sectionList(record(law.key)).map(r => r.site))
    let local = 0
    for (const [site, id, n] of federal.bc[law.key]) {
      assert.ok(rows.has(site) || isFrontMatter(site))
      if (isFrontMatter(site)) front++
      assert.ok(federalActs.has(id))
      ids.add(id)
      pairs.add(law.key + '/' + site + '/' + id)
      local += n
    }
    assert.ok(local <= record(law.key).gaps[1])
    count += local
  }
  assert.deepEqual([ids.size, pairs.size, count, front], [163, 1504, 2152, 4])
  for (const [id, act] of federalActs) {
    for (const language of ['en', 'fr']) {
      assert.ok(act[language])
      assert.match(act[language + 'Code'], /\/lean-canadian-law\/blob\/[a-f0-9]{40}\/Gen\/(en|fr)-acts-\d+\.lean#L\d+$/)
      assert.ok(act[language + 'File'].endsWith('/' + id + '.xml'))
    }
  }
  assert.deepEqual(findLaws('C-46').map(l => l.key).sort(), laws.filter(l => l.federalIds.includes('C-46')).map(l => l.key).sort())
  assert.ok(findLaws('Code criminel', 'Federal').length > 0)
})

test('PGMaps advisory rules link to actual local sections and pinned files', () => {
  const group = findLaws('', 'Rules')
  assert.equal(group.length, 15)
  const sources = new Set(), locations = new Set()
  let edges = 0
  for (const law of group) for (const rule of law.rules) {
    const url = ruleSource(rule)
    assert.match(url, /\/PGMaps\/blob\/[a-f0-9]{40}\/packages\/legal-rules\/rules\/.+\.json#L\d+$/)
    sources.add(url)
    for (const site of rule.sites) {
      assert.ok(contains(law.key, site))
      assert.ok(record(law.key).titles[site])
      locations.add(law.key + '/' + site)
      edges++
    }
  }
  assert.equal(sources.size, 140)
  assert.equal(edges, 179)
  assert.equal(locations.size, 113)
  assert.equal(findLaws('retention-period')[0].key, '14_2004')
})

test('search distinguishes exact codes, filenames, meanings and regulations', () => {
  for (const id of ['293_2001', '293/2001', 'B.C. Reg. 293/2001', 'instr_1909', 'BcLaw.Gen.instr_1909_external']) {
    assert.deepEqual(findLaws(id).map(r => r.key), [defaultLaw.key])
  }
  assert.equal(findLaws('instr_1').length, 1)
  assert.equal(findLaws('instr_99999').length, 0)
  assert.equal(findLaws('14/2004', 'Act').length, 0)
  assert.equal(findLaws('14/2004').length, 1)
  const shard = findLaws('Gen/acts-05.lean')
  assert.ok(shard.length && shard.every(l => l.shard === 'acts-05'))
  assert.equal(findLaws('park enhancement fund')[0].key, '96436')
  assert.equal(findLaws('northern interior regional health')[0].key, '293_2001')
  assert.equal(findLaws('')[0], laws[0])
  assert.equal(findLaws('', 'Regulation').length, 2573)
  assert.equal(findLaws('', 'PGMaps').length, 25)
  assert.equal(findLaws('', 'Portfolio').length, 555)
  assert.equal(findLaws('', 'Examples').length, programs.length)
})

test('PGMaps inventories keep schedule headings separate and do not flatten formulas', () => {
  const reasons = {}
  let total = 0, blocks = 0, joined = 0, units = 0
  for (const law of laws.filter(l => l.pg)) {
    const doc = load('text-' + law.key)
    assert.equal(doc.notice, notice)
    const data = record(law.key)
    assert.equal(doc.doc, data.pg.doc)
    const rows = sectionList(data)
    for (const [key, [label, paragraphs, reason]] of Object.entries(doc.sections)) {
      total++
      assert.equal(label, data.titles[key])
      const row = rows.find(row => textSite(row.alias || row.site) === key)
      assert.ok(row)
      if (row.alias) {
        assert.equal(row.title, label)
        assert.equal(reason, 'schedule')
        assert.equal(resolveSection(law, rows, row.alias).site, row.site)
        assert.equal(bcLawsUrl(law, data, row.site), bcLawsUrl(law, data, row.alias))
        joined++
      }
      blocks += paragraphs?.length ?? 0
      for (const [, , words] of paragraphs ?? []) units += displayUnits(words).match(/[²³]/g)?.length ?? 0
      if (reason) {
        assert.equal(paragraphs, null)
        reasons[reason] = (reasons[reason] || 0) + 1
      }
    }
  }
  assert.equal(total, 2223)
  assert.equal(joined, 15)
  assert.equal(units, 66)
  assert.equal(displayUnits('5 m3, 3 m2 and 2 cm3 in form2'), '5 m³, 3 m² and 2 cm³ in form2')
  assert.equal(paragraphLabel('(1)', '(1)'), '')
  assert.equal(paragraphLabel('(1)', '(1)(a)'), '')
  assert.equal(paragraphLabel('(2)(a)', '(1)'), '(2)(a)')
  assert.equal(paragraphLabel('(2)(b)', '(2)(a)(iv)'), '(b)')
  assert.equal(blocks, 17169)
  assert.deepEqual(reasons, { schedule: 27, table: 22, substitution: 5 })
})

test('board members are named at every pay level and employees keep their own cutoff', () => {
  for (const cents of [0, 1, 2500000, 7499999, 7500000, 7500001, 8000000]) {
    assert.equal(namedInExample('board', cents), true)
    assert.equal(namedInExample('employee', cents), cents > 7500000)
  }
  for (const invalid of [-1, 0.5, null, NaN, Infinity]) assert.equal(namedInExample('board', invalid), null)
})

test('both strict cutoffs agree with the independently exported Lean cases down to one cent', () => {
  for (const [key, { cases }] of Object.entries(disclosure)) {
    assert.equal(cases.length, 9)
    for (const [cents, named] of cases) assert.equal(namedInExample(key, cents), named)
    for (const cents of [-1, 3.5, NaN]) assert.equal(namedInExample(key, cents), null)
  }
  assert.equal(namedInExample('employee', 7500000), false)
  assert.equal(namedInExample('employee', 7500001), true)
  assert.equal(namedInExample('elected', 1), true)
  assert.equal(namedInExample('supplier', 2500000), false)
  assert.equal(namedInExample('supplier', 2500001), true)
  assert.equal(namedInExample('other', 1), null)
  assert.deepEqual(findLaws('Disclosure.lean').map(l => l.key), ['371_93'])
})

test('published numbers stay distinct from filenames and can identify multiple titles', () => {
  const keys = q => findLaws(q).map(l => l.key).sort()
  assert.deepEqual(keys('239/2022'), ['000_2022'])
  assert.deepEqual(keys('000_2022'), ['000_2022'])
  assert.deepEqual(keys('000/2022'), [])
  assert.deepEqual(keys('340/97'), ['340_97', '340_97a'])
  assert.deepEqual(keys('226A/2009'), ['226a_2009'])
  assert.deepEqual(keys('226b/2009'), ['226b_2009'])
  assert.deepEqual(keys('226B_2009'), ['226b_2009'])
  assert.deepEqual(keys('10_2010'), ['10_2010'])
  assert.equal(byKey.get('10_2010').printed, '10/2011')
  assert.deepEqual(keys('B.C. Reg. 156/2015'), ['2015_21', '2015_22', '2015_23'])
  assert.deepEqual(keys('00017_00_multi'), ['00017'])
  assert.deepEqual(keys('46_1_2000'), ['1_2000'])
  assert.match(byKey.get('sup40500').citation, /supplement/)
  assert.equal(new Set(laws.map(l => l.fileId)).size, laws.length)
  const parents = findLaws('', 'Folders')
  assert.equal(parents.length, 454)
  assert.equal(parents.flatMap(l => l.children).length, 2571)
})

test('only known CiviX documents get direct links, preserving special anchors and schedule scope', () => {
  const url = (key, site) => bcLawsUrl(byKey.get(key), record(key), site)
  assert.match(url('vanch', 'body:145.4'), /#section145\.4%C2%A0$/)
  assert.match(url('96180', 'body:6-7'), /#section6t7$/)
  assert.match(url('371_93', 'sch1:2'), /#Schedule1$/)
  assert.match(url('371_93', 'sch1:6'), /#section6$/)
  assert.match(url('96344', 'pg:Schedule'), /#SchedulesAtoF$/)
  assert.match(url('337_95', 'body:1'), /statreg\/337_95$/)
  assert.equal(new Set(Object.values(published)).size, 632)
  const allUrls = laws.map(l => url(l.key)).filter(Boolean)
  assert.equal(allUrls.length, 3463)
  assert.equal(new Set(allUrls).size, allUrls.length)
  for (const [key, id] of Object.entries(published)) {
    assert.ok(url(key).endsWith('/' + (key === '00017' ? '00017_00_multi' : id)), key)
    if (!byKey.get(key).doc && !record(key).pg) {
      const matched = byKey.get(key).mapRefs.find(r => r.site === 'body:1' && r.publisher.includes('#section'))
      const checked = byKey.get(key).code['body:1']
      assert.equal(url(key, 'body:1'), checked?.publisher || matched?.publisher || url(key))
    }
  }
  for (const [key, mapping] of Object.entries(anchors)) {
    for (const [site, fragment] of Object.entries(mapping)) {
      assert.ok(!resolveSection(byKey.get(key), sectionList(record(key)), site).missing)
      assert.ok(url(key, site).endsWith(fragment))
    }
  }
  assert.equal(siteName('sch2:frontmatter'), 'Schedule 2 · Front matter')
  assert.equal(siteName('sch1:6'), 'Schedule 1 · s. 6')
  assert.equal(sectionList(record('190_84')).filter(r => r.site === 'sch1:1' && r.duplicate).length, 1)
})

test('all 44 predecessors have a map, a government record and the correct reverse route', () => {
  const ids = year => new Set(governmentIn(year).nodes.map(n => n.id))
  const before = ids(2000), after = ids(2001), current = ids(2026)
  assert.deepEqual(regions.map(r => r.members.length), [17, 3, 5, 6, 13])
  for (const region of regions) {
    assert.ok(after.has(region.id))
    assert.equal(areaById(region.id).id, region.code)
    assert.equal(areaById(region.id).framework, 'authorities-2001')
    for (const member of region.members) {
      assert.ok(before.has(member.id))
      assert.equal(healthPair(member.id).region.id, region.id)
      assert.equal(areaById(member.area).organization.bodyId, member.id)
      assert.equal(readHealthPlace('?area=' + member.area).framework, member.layer)
      assert.ok(lawsForBody(member.id).some(link => link.to.body === member.id))
    }
  }
  for (const [node, , law, section] of connectedBodies) {
    assert.ok(contains(law, section))
    assert.ok(current.has(node))
    assert.ok(lawsForBody(node).some(link => link.to.law === law && link.to.section === section))
  }
  for (const portfolio of portfolios) {
    assert.ok(current.has(portfolio.node))
    assert.ok(lawsForBody(portfolio.node).some(l => l.to.portfolio === portfolio.code))
  }
})

test('an order row covers only its named portfolio and scope, with unmatched titles held apart', () => {
  assert.equal(assignments.length, 686)
  assert.ok(assignments.every(r => r.portfolio && r.page >= 6 && r.page <= 47 && (!r.key || byKey.has(r.key))))
  assert.equal(new Set(assignments.map(a => a.appendix + a.item)).size, 686)
  assert.equal(assignments.filter(r => !r.key).length, 29)
  assert.equal(assignments.filter(r => r.scope).length, 179)
  const fund = byKey.get('96436').offices
  assert.equal(fund.length, 9)
  assert.match(fund.find(r => r.portfolio.code === 'ENV').scope, /section 9\.6/)
  assert.equal(byKey.get('96402').offices[0].item, 531)
  assert.equal(byKey.get('25033').offices[0].item, 532)
  assert.equal(byKey.get('04043').offices.length, 0)
})

test('deep links preserve story selection and invalid input never becomes a file path', () => {
  for (const law of highlighted) assert.ok(contains(law.key, law.feature.section))
  for (const law of programs) assert.ok(contains(law.key, relatedCode[law.key].section))
  for (const plate of roadPlates) {
    const place = readLawPlace(new URLSearchParams(lawsForPlate(plate).to))
    assert.equal(place.section, 'body:150')
    assert.equal(place.law.key, '96318')
    assert.equal(place.plate, plate)
    assert.equal(readLawPlace('law=96436&plate=' + plate).plate, null)
  }
  for (const plate of fundPlates) {
    const place = readLawPlace(new URLSearchParams(lawsForPlate(plate).to))
    assert.equal(place.law.key, '96436')
    assert.equal(place.plate, plate)
  }
  assert.equal(readLawPlace('?law=../unknown').unknown, true)
  assert.equal(readLawPlace('?law=__proto__').law, defaultLaw)
  assert.equal(readLawPlace('?law=96436&plate=parks-prototype').plate, null)
  assert.equal(readLawPlace('?law=14_2004&section=66').section, 'body:66')
  assert.equal(readLawPlace('?portfolio=NOPE').unknown, true)
  assert.equal(readLawPlace('?body=unknown').pair.region.id, 'northern-health')
})
test('collection records open checked sections and return to the same document', async () => {
  const { readCourtsPlace } = await import('../courts/courtsModel.js')
  const { courtToLean, instrumentToLean, treatyAct, recordFor } = await import('./recordLinks.js')
  const linked = findLaws('', 'Records')
  assert.equal(linked.length, 567)
  let count = 0
  for (const law of linked) {
    assert.equal(readLawPlace('?law=' + law.key + '&lawTab=records').panel, 'records')
    for (const { to, sites } of law.records.links) {
      count++
      for (const site of sites) assert.ok(contains(law.key, site), law.key + ' ' + site)
      if (to.view === 'courts') {
        const place = readCourtsPlace(new URLSearchParams(to))
        assert.equal(to.court || to.courtRoute, place.bodyId || place.routeId)
        assert.ok(Object.values(courtToLean).some(r => r.key === law.key &&
          (r.routes.includes(to.courtRoute) || r.bodies.includes(to.court))))
      } else if (to.view === 'government') assert.equal(instrumentToLean[to.instrument], law.key)
      else if (to.view === 'first-nations') assert.equal(treatyAct(to.nation), law.key)
      else {
        const id = to.holder ?? to.initiative ?? to['police-event'] ?? to.police
        const back = recordFor(to.view, id)
        assert.equal(back.to.law, law.key)
        assert.deepEqual(sites, [back.to.section])
      }
    }
  }
  assert.equal(count, 85)
  assert.ok(findLaws('Gingolx', 'Records').some(law => law.key === '99002'))
})

test('historical listings keep document identity and a resolvable ministry year', async () => {
  const { amrToLean } = await import('./recordLinks.js')
  const { ministersOfAct } = await import('../government/amr.js')
  const years = new Map()
  let count = 0
  assert.equal(Object.keys(amrToLean).length, 557)
  assert.equal(amrToLean['96402_01'], undefined)
  for (const [id, key] of Object.entries(amrToLean)) {
    const archive = byKey.get(key).records.archive
    assert.equal(archive.statregId, id)
    const runs = ministersOfAct(id)
    assert.equal(archive.episodes.length, runs.length)
    count += runs.length
    archive.episodes.forEach((links, i) => {
      const run = runs[i]
      for (const [node, year] of links) {
        if (!years.has(year)) years.set(year, new Set(governmentIn(year).nodes.map(n => n.id)))
        assert.ok(years.get(year).has(node))
        assert.ok(node === run.episodeId || run.episodes?.some(e => e.episodeId === node))
        assert.ok(year >= Number(run.seenIn.first.slice(0, 4)))
        assert.ok(run.seenIn.last === 'current' || year <= Number(run.seenIn.last.slice(0, 4)))
      }
    })
  }
  assert.equal(count, 2312)
})

test('examples link exact sections to pinned code and separate provincial references', () => {
  let count = 0
  for (const law of laws) {
    for (const [site, row] of Object.entries(law.code)) {
      count++
      assert.ok(contains(law.key, site))
      assert.match(row.url, /\/blob\/[a-f0-9]{40}\/.*\.lean#L\d+/)
      assert.match(row.publisher, /^https:\/\/www\.bclaws\.gov\.bc\.ca\/.+#section/)
      assert.equal(bcLawsUrl(law, record(law.key), site), row.publisher)
      assert.match(row.checkedWith, /^4\.(33\.1|35\.0|37\.0)$/)
      assert.ok(findLaws(row.title, 'Examples').includes(law))
    }
    for (const row of law.provinces) {
      assert.ok(contains(law.key, row.site))
      assert.match(row.fr, /\.lean#L\d+/)
    }
  }
  assert.equal(count, 44)
  assert.equal(laws.flatMap(law => law.provinces).length, 3)
  assert.deepEqual(findLaws('MinimumWage.lean').map(law => law.key).sort(), ['396_95', '96113'])
})

test('literal, federal and printed schedule names lead to the intended records', () => {
  assert.equal(findLaws('Provincial Court Family Rules')[0].key, '120_2020')
  for (const query of ['Financial Administration Act', 'Criminal Records Act', 'Interpretation Act', 'Pension Act']) {
    const matches = findLaws(query, 'Federal')
    assert.ok(matches.length)
    for (const law of matches) assert.ok(law.federalIds.some(id => federalActs.get(id).en === query))
  }
  for (const id of ['000_2022', '051_2016', '29_425', '47_2', '49_131', '51_276', '2001_00', '2015_21', '2015_22', '2015_23']) {
    assert.doesNotMatch(byKey.get(id).citation, /^B\.C\. Reg\./)
  }
  assert.equal(siteName('body:'), 'Unnumbered entry')
  assert.equal(siteName('sch1:'), 'Schedule 1 · Unnumbered entry')
  const rows = sectionList(record('36_2016'))
  assert.ok(filterSections(rows, 'schedule a 1').some(r => r.site === 'sch1:1'))
  assert.ok(filterSections(rows, 'schedule a s 1').some(r => r.site === 'sch1:1'))
})

test('directory groups round trip and ICBC pages point to indexed sections', () => {
  let edges = 0
  const unique = new Set()
  for (const law of laws) {
    if (law.parent) {
      assert.equal(law.kind, 'Regulation')
      assert.equal(byKey.get(law.parent).kind, 'Act')
      assert.ok(byKey.get(law.parent).children.includes(law))
    }
    for (const [id, site, page, printed] of law.notices) {
      assert.ok(contains(law.key, site), law.key + ' ' + site)
      assert.ok(id && printed && page >= 1)
      unique.add(law.key + '/' + site)
      edges++
    }
  }
  assert.equal(byKey.get('337_95').parent, '96001')
  assert.equal(findLaws('', 'ICBC').length, 6)
  assert.ok(findLaws('ICBC Bulletin 16').some(l => l.key === '96318'))
  assert.equal(new Set(laws.flatMap(l => l.notices.map(([id]) => id))).size, 28)
  assert.equal(unique.size, 40)
  assert.equal(edges, 90)
})

test('the PGMaps source register keeps section, part, attachment and document links distinct', () => {
  const group = findLaws('', 'Maps')
  assert.equal(group.length, 43)
  const links = group.flatMap(l => l.mapRefs)
  assert.equal(links.length, 112)
  assert.equal(links.reduce((n, r) => n + r.count, 0), 204)
  assert.equal(links.filter(r => r.site).length, 69)
  for (const law of group) for (const row of law.mapRefs) {
    assert.match(row.publisher, /^https:\/\/www\.bclaws\.gov\.bc\.ca\/civix\//)
    assert.match(row.source, /#L\d+/)
    if (row.site) assert.ok(contains(law.key, row.site))
  }
  const stories = new Map(laws.flatMap(law => law.trails.map(t => [t.id, t])))
  assert.equal(stories.size, 5)
  for (const t of stories.values()) {
    assert.match(t.pgmaps, /^https:\/\/pgmaps\.ahmadjalil\.com\//)
    for (const { key, site } of [t.origin, t.related].filter(Boolean)) assert.ok(contains(key, site))
    if (t.collectionLink.node) assert.ok(governmentIn(Number(t.collectionLink.year)).nodes.some(n => n.id === t.collectionLink.node))
  }
  assert.ok(byKey.get('375_96').mapRefs.some(r => r.publisher.endsWith('128_2022_Sch%202') && !r.site))
})

test('reviewed titles leave original BC and federal reference counts intact', () => {
  const group = findLaws('', 'Reviewed')
  const rows = group.flatMap(l => l.reviewed)
  assert.equal(rows.length, 26)
  assert.equal(rows.filter(r => r[3] === '12001').length, 4)
  assert.equal(Object.keys(reviewedActs).length, 5)
  for (const law of group) for (const [site, locator, raw, chapter, xml, line] of law.reviewed) {
    assert.ok(contains(law.key, site))
    assert.ok(locator && raw && (chapter === '12001' || reviewedActs[chapter]))
    assert.ok(xml.endsWith('/xml') && line > 0)
  }
  assert.deepEqual(findLaws('F-1.2').map(l => l.key), ['169_2009'])
  assert.equal(findLaws('F-1.2', 'Federal').length, 0)
  assert.equal(findLaws('12037_00').length, 3)
  assert.equal(findLaws('F-1.2', 'Reviewed').length, 1)
})

test('ward links retain the schedule names and resolve only known school areas', () => {
  assert.equal(schoolWards.length, 59)
  assert.equal(new Set(schoolWards.map(r => r[0])).size, 59)
  assert.equal(new Set(schoolWards.map(r => r[1])).size, 7)
  for (const [id, ward, letter, name] of schoolWards) {
    assert.ok(ward && name && letter)
    assert.equal(readLawPlace('law=213_99&lawDistrict=' + id).district, id)
  }
  assert.equal(readLawPlace('law=213_99&lawDistrict=93').district, null)
  assert.equal(schoolWards.find(r => r[0] === '83')[3], 'North Okanagan-Shuswap')
  assert.ok(findLaws('SD83').some(l => l.key === '213_99'))
  assert.ok(contains('213_99', 'body:5'))
  assert.ok(contains('04002', 'body:112.17'))
  assert.ok(contains('290_2021', 'body:9'))
})

test('the two parcel area tests use exact hundredths and stay independent above the exclusion', () => {
  assert.equal(parcelCases.length, 8)
  for (const row of parcelCases) {
    const a = row.hundredths
    assert.equal(row.transitSizeMet, a >= 28100)
    assert.equal(row.areaBand, a <= 28000 ? 3 : a <= 405000 ? 4 : null)
    assert.equal(readLawPlace('law=262_2023&area=' + a).area, a)
    assert.equal(readLawPlace('law=371_93&area=' + a).area, null)
  }
  assert.equal(readLawPlace('law=262_2023&area=28000.1').area, null)
  assert.equal(findLaws('ParcelArea.lean')[0].key, '262_2023')
  assert.ok(contains('r15001', 'body:481.4'))
})

test('the constitutional references come from the BC wording and retain the ambiguous target', () => {
  const rows = laws.flatMap(law => law.constitution)
  assert.equal(rows.length, 75)
  assert.equal(new Set(rows.map(([row]) => row)).size, 75)
  assert.equal(rows.filter(r => r[4]).length, 63)
  assert.equal(rows.filter(r => r[5] === 'and').length, 9)
  assert.equal(rows.filter(r => r[5] === 'or').length, 6)
  for (const law of laws) {
    for (const [, site] of law.constitution) assert.ok(contains(law.key, site))
  }
  assert.equal(findLaws('', 'Constitution').length, 41)
  assert.equal(findLaws('', 'Provinces').length, 3)
  assert.deepEqual(findLaws('V-1.1').map(law => law.key).sort(), ['216_2021', '243_2021'])
  assert.deepEqual(findLaws('90s05').map(law => law.key), ['243_2021'])
  assert.deepEqual(findLaws('C-67.3').map(law => law.key), ['110_2025'])
  assert.deepEqual(findLaws('Charter s. 23').map(law => law.key), ['96412'])
  assert.equal(findLaws('s. 23', 'Constitution')[0].key, '96412')
  assert.equal(findLaws('Charter 35').length, 0)
  assert.equal(findLaws('Constitution 35').length, findLaws('35', 'Constitution').length)
  assert.ok(!findLaws('35', 'Constitution').some(law => law.key === '23037'))
  assert.deepEqual(findLaws('91(24)', 'Constitution').map(law => law.key).sort(), ['263_2002', '265_2002'])
  assert.equal(findLaws('91(25)', 'Constitution').length, 0)
  assert.equal(byKey.get('23037').constitution[0][3], 'Constitution Act')
  assert.equal(byKey.get('23037').constitution[0][4], '')
  assert.ok(contains('110_2025', 'body:1'))
  assert.ok(contains('96412', 'body:5'))
})

test('the nine distinct constitutional provisions link to the other Lean records in scope', () => {
  const keys = new Set(laws.flatMap(law => law.constitution.flatMap(row => row[4] ? row[4].split('|') : [])))
  assert.equal(keys.size, 9)
  assert.deepEqual(new Set(Object.keys(comparisons)), keys)
  for (const [key, row] of Object.entries(comparisons)) {
    assert.match(row.en, /canadian-law-lean\/blob\/[a-f0-9]{40}\/CanadianLaw\/Constitution(1867|1982)\.lean#L\d+/)
    assert.equal(Boolean(row.fr), !['96', '99(2)', '91(24)'].includes(key))
    assert.ok(row.note.length > 40)
  }
  assert.match(comparisons['91(24)'].detail, /Semantics\.lean#L64$/)
  assert.match(comparisons['24(1)'].detail, /Remedy\.lean#L/)
})
