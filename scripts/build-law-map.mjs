// Derives the data behind the Laws map, law pages, situations, timeline and search from the files the
// reader already holds: src/laws/*.json, public/laws/acts-*, regs-* and reading-*, and the reviewed
// src/laws/lawAreas.json and lawSituations.js. It reads nothing else and needs no network.
//
//   node scripts/build-law-map.mjs            write the files
//   node scripts/build-law-map.mjs --check    stop if a file held differs from what this would write
//
// The first screen loads only src/laws/lawIndex.generated.json. The rest are fetched as they are needed:
//   law-names.json.gz        every regulation, and every law no longer current (All laws, timeline, search)
//   law-headings.json.gz     section headings of the current Acts (search)
//   law-situations.json.gz   the stack of law over each situation and public body
//   law-page-NN.json.gz      one law's page; pageFile() in src/laws/lawPages.js says which file
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { gunzipSync, gzipSync } from 'node:zlib'
import { byKey, federalActs, notice, sectionList, siteName } from '../src/laws/laws.js'
import { canonical, changeDate, documents, isCurrent, readerCitations, retired, statusOf } from '../src/laws/directory.js'
import { connectedBodies, governmentLink, lawLink, portfolios } from '../src/laws/links.js'
import { ACROSS, BODIES, PLACES, SITUATIONS, STORIES } from '../src/laws/lawSituations.js'
import { CONSTITUTION, FEDERAL, NOT_IN_FORCE, PAGE_FILES, pageFile, plainSite, PREVAILS } from '../src/laws/lawPages.js'
import { titleOf } from '../src/laws/titleText.js'
import { organizations, profiles } from '../src/laws/organizations.js'
import { agreements, mapsPage } from '../src/laws/treatyMaps.js'
import { employerGroup } from '../src/laws/listedEmployers.js'
import { placeById, placesPage } from '../src/laws/places.js'
import { drivingActs, pointsPage } from '../src/laws/drivingPoints.js'
import { instrumentToLean } from '../src/laws/recordLinks.js'
import { bodiesOfInstrument, INSTRUMENTS } from '../src/government/instruments.js'
import { lifeOf, PRESENT_YEAR, FIRST_YEAR } from '../src/government/snapshot.js'
import { relatedBodyById, relatedBodyPlace } from '../src/government/relatedBodies.js'
import { PREMIERS } from '../src/government/timelineData.js'

const root = new URL('../', import.meta.url)
const json = (path) => JSON.parse(readFileSync(new URL(path, root), 'utf8'))
const DATES = { laws: '2026-12-09', offices: '2026-11-20' }

/** A section's words on one line, as the reader prints them. */
const words = (value) => typeof value === 'string' ? value : !Array.isArray(value) ? ''
  : value.map((part) => typeof part === 'string' ? part : part?.[0] === 'figure' ? '' : words(part?.[1])).join('')
const wording = (section) => (Array.isArray(section?.[1]) ? section[1] : [])
  .map((block) => Array.isArray(block) ? (block[1] ? '(' + block[1] + ') ' : '') + words(block[2]) : '').join(' ').replace(/\s+/g, ' ')

// "This Act prevails" over another Act or enactment. Clauses that yield to another law are left out.
const PREVAIL = /(conflict|inconsisten)[^.;]{0,200}(another|any other|other) (Act|enactment)[^.;]{0,140}(this (Act|Code)|the provision of this Act)[^.;]{0,120}\bprevails?\b/i

const filedYear = (printed) => {
  const year = /\/(\d{2,4})$/.exec(printed || '')?.[1]
  return !year ? 0 : Number(year.length === 2 ? '19' + year : year)
}

export function build() {
  const editions = json('src/laws/editions.generated.json')
  const areas = json('src/laws/lawAreas.json')
  const outlines = {}
  const text = {}
  for (const file of readdirSync(new URL('public/laws/', root)).sort()) {
    if (/^(acts|regs)-\d+\.json$/.test(file)) Object.assign(outlines, json('public/laws/' + file).laws)
    if (/^reading-(acts|regs)-\d+\.json\.gz$/.test(file)) Object.assign(text, JSON.parse(gunzipSync(readFileSync(new URL('public/laws/' + file, root)))).laws)
  }

  const named = (a, b) => a.title.localeCompare(b.title, 'en-CA') || a.key.localeCompare(b.key)
  const acts = documents.filter((law) => law.kind === 'Act' && isCurrent(law)).sort(named)
  const regs = documents.filter((law) => law.kind === 'Regulation' && isCurrent(law)).sort(named)
  const actAt = new Map(acts.map((law, i) => [law.key, i]))
  const regAt = new Map(regs.map((law, i) => [law.key, i]))
  const lawOf = (key) => acts[actAt.get(key)] ?? regs[regAt.get(key)]

  // Every current Act has one reviewed area, and its title there is the title held.
  const areaOf = new Map()
  areas.forEach(({ id, acts: rows }, i) => rows.forEach(([key, title]) => {
    assert.ok(!areaOf.has(key), `${key} is in two areas`)
    assert.equal(byKey.get(key)?.title, title, `${key} in ${id} is not titled that`)
    assert.ok(actAt.has(key), `${title} in ${id} is not a current Act`)
    areaOf.set(key, i)
  }))
  assert.deepEqual(acts.filter((law) => !areaOf.has(law.key)).map((law) => law.key + ' ' + law.title), [], 'these Acts have no area in src/laws/lawAreas.json')

  const headingOf = (key, site) => titleOf(text[key]?.[site]?.[0] || '')
  const printedSite = (site, law) => { const label = siteName(site, law); return label === plainSite(site) ? null : label }
  const need = (key, number) => {
    const site = 'body:' + number
    assert.ok(actAt.has(key) && text[key][site], `${key} s. ${number} is not held`)
    assert.doesNotMatch(text[key][site][0], /Repealed/, `${key} s. ${number} is repealed`)
    return site
  }

  // How many sections of each law name another. "Names" is all this says: not that one depends on the other.
  const names = new Map()
  const namedBy = new Map(acts.map((law) => [law.key, []]))
  for (const law of [...acts, ...regs]) {
    const found = new Map()
    for (const [site, target] of readerCitations(law, outlines[law.key])) {
      const key = canonical(target)
      if (key === law.key || !actAt.has(key)) continue
      if (!found.has(key)) found.set(key, new Set())
      found.get(key).add(site)
    }
    const rows = [...found].map(([key, sites]) => [key, sites.size]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    names.set(law.key, rows)
    for (const [key, count] of rows) namedBy.get(key).push([law.key, count])
  }
  for (const rows of namedBy.values()) rows.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))

  // Sections another law points to by number.
  const pointed = new Map()
  for (const [from, site, , , , , to, target] of json('src/laws/sectionConnections.json')) {
    const a = canonical(from), b = canonical(to)
    if (a === b || !target || !lawOf(a) || !lawOf(b)) continue
    const key = b + ' ' + target
    if (!pointed.has(key)) pointed.set(key, new Set())
    pointed.get(key).add(a + ' ' + site)
  }

  // A regulation sits under its parent Act, and its own note names the sections that give the power.
  const under = new Map(acts.map((law) => [law.key, []]))
  const power = new Map()
  for (const reg of regs) {
    const from = new Map()
    for (const { target, site } of reg.enactment.flatMap((note) => note.links)) {
      const key = canonical(target)
      if (!actAt.has(key)) continue
      if (!from.has(key)) from.set(key, [])
      if (site && !from.get(key).includes(site)) from.get(key).push(site)
    }
    const parent = reg.parent && canonical(reg.parent)
    if (actAt.has(parent)) { under.get(parent).push(reg.key); if (!from.has(parent)) from.set(parent, []) }
    for (const key of from.keys()) if (key !== parent) under.get(key).push(reg.key)
    power.set(reg.key, from)
  }
  const parentOf = (reg) => reg.parent && actAt.has(canonical(reg.parent)) ? canonical(reg.parent) : null
  const filedUnder = (key) => under.get(key).filter((reg) => parentOf(byKey.get(reg)) === key)

  const forms = new Map()
  for (const [key, site, line, number, name, repealed] of json('src/laws/form-targets.generated.json')) {
    const law = canonical(key)
    if (repealed || !lawOf(law)) continue
    if (!forms.has(law)) forms.set(law, [])
    forms.get(law).push([number, titleOf(name || ''), key, site, line || 0])
  }
  const formCount = (key) => forms.get(key)?.length ?? 0

  const officeOf = (law) => {
    const whole = new Map()
    for (const { portfolio, scope } of law.offices) {
      if (!whole.has(portfolio.code)) whole.set(portfolio.code, [])
      if (scope) whole.get(portfolio.code).push(scope)
    }
    return [...whole]
  }
  const portfolioAt = new Map(portfolios.map(({ code }, i) => [code, i]))
  const prevailsAt = (key) => Object.entries(text[key]).find(([site, section]) => site.startsWith('body:') && PREVAIL.test(wording(section)))?.[0]
  const prevails = new Map(acts.map((law) => [law.key, prevailsAt(law.key)]).filter(([, site]) => site))

  // Laws no longer current, and what each became. The date is the publisher's effective date.
  const gone = documents.filter((law) => !isCurrent(law)).sort(named).map((law) => {
    const edition = editions[law.key]
    const to = [...new Map((law.changes ?? []).filter(({ kind, to: next }) => kind !== 'federal' && byKey.has(next))
      .map(({ to: next, kind }) => [canonical(next), kind]))]
    return [law.key, titleOf(law.title), law.kind === 'Act' ? 0 : 1, edition ? Number(edition[0]) : law.kind === 'Act' ? 0 : filedYear(law.printed),
      edition?.[1] || law.printed || '', retired(law) ? 'Repealed' : law.key === '99027rep' ? 'Never in force' : statusOf(law),
      retired(law) ? '2026-12-18' : changeDate(law) || '', to, law.parent ? canonical(law.parent) : '']
  })
  const became = new Map()
  for (const row of gone) for (const [key, kind] of row[7]) {
    if (!became.has(key)) became.set(key, [])
    became.get(key).push([row, kind])
  }
  const earlier = (key) => {
    const seen = new Set([key]), rows = []
    const walk = (next) => { for (const [row, kind] of became.get(next) ?? []) {
      if (seen.has(row[0])) continue
      seen.add(row[0])
      walk(row[0])
      rows.push([row[0], row[1], row[3], kind, row[6]])
    } }
    walk(key)
    return rows.sort((a, b) => a[4].localeCompare(b[4]) || a[0].localeCompare(b[0]))
  }
  const oldRegs = new Map()
  for (const [key, title, kind, , printed, status, date, , parent] of gone) {
    if (kind !== 1 || status !== 'Repealed' || !date || !parent) continue
    if (!oldRegs.has(parent)) oldRegs.set(parent, [])
    oldRegs.get(parent).push([key, title, printed, date])
  }
  for (const rows of oldRegs.values()) rows.sort((a, b) => b[3].localeCompare(a[3]) || a[0].localeCompare(b[0]))

  const constitutionOf = (law) => {
    const rows = new Map()
    for (const [, site, , name, part] of law.constitution) {
      const numbers = part ? part.split('|') : []
      const label = name + (numbers.length ? (numbers.length > 1 ? ', ss. ' : ', s. ') + numbers.join(' and ') : '')
      if (!rows.has(label)) rows.set(label, [])
      if (!rows.get(label).includes(site)) rows.get(label).push(site)
    }
    return [...rows].map(([label, sites]) => [label, sites.slice(0, 4).map((site) => [site, printedSite(site, law)])])
  }
  const federalOf = (law) => {
    const rows = new Map()
    for (const [, id] of law.canada) if (federalActs.has(id)) rows.set(id, (rows.get(id) ?? 0) + 1)
    return [...rows].map(([id]) => [titleOf(federalActs.get(id).en), federalActs.get(id).source])
  }

  // What the rest of the site holds about a law: [group, name, address, note].
  const recordsOf = new Map()
  const connect = (key, group, name, to, note = '') => {
    const law = canonical(key)
    if (!lawOf(law)) return
    if (!recordsOf.has(law)) recordsOf.set(law, [])
    const rows = recordsOf.get(law)
    if (!rows.some((row) => row[0] === group && JSON.stringify(row[2]) === JSON.stringify(to))) rows.push([group, name, to, note])
  }
  const yearIn = (id, from) => {
    if (from) return Math.min(PRESENT_YEAR, Math.max(FIRST_YEAR, Number(String(from).slice(0, 4))))
    const life = lifeOf(id)
    return !life || life.toKind === 'open' ? PRESENT_YEAR : Math.min(PRESENT_YEAR, Math.max(FIRST_YEAR, Number(String(life.from ?? life.firstSeen ?? PRESENT_YEAR).slice(0, 4))))
  }
  const doing = { established_by: 'Established by it', continued_under: 'Continued under it', reorganized_by: 'Reorganized or renamed by it',
    administers: 'Administers it', ended_by: 'Ended by it', current_legal_basis: 'Works under it today', announced: 'Announced it' }
  for (const instrument of INSTRUMENTS) {
    const law = instrumentToLean[instrument.id]
    if (!law) continue
    for (const { kind, rows } of bodiesOfInstrument(instrument)) for (const { body, from } of rows) {
      const related = relatedBodyById(body)
      const name = related?.name ?? lifeOf(body)?.name
      assert.ok(name && doing[kind], `${instrument.id}: ${body} ${kind}`)
      connect(law, 'Public bodies', name, related ? relatedBodyPlace(body) : governmentLink(body, yearIn(body, from)), doing[kind])
    }
  }
  for (const { name, act, node, related } of BODIES) {
    assert.ok(actAt.has(act), name)
    if (!node) continue
    assert.ok(related ? relatedBodyById(node) : lifeOf(node), `${name}: ${node}`)
    const to = related ? relatedBodyPlace(node) : governmentLink(node)
    if (!(recordsOf.get(act) ?? []).some(([group, , place]) => group === 'Public bodies' && place.node === node)) connect(act, 'Public bodies', name, to, 'Works under it today')
  }
  for (const [node, name, key, , label] of connectedBodies) {
    if (!(recordsOf.get(canonical(key)) ?? []).some(([group, , place]) => group === 'Public bodies' && place.node === node)) {
      connect(key, 'Public bodies', name, governmentLink(node), label.replace(/^.*?, (?=s\. )/, ''))
    }
  }
  for (const law of [...acts, ...regs]) {
    for (const { type, label, to } of law.records?.links ?? []) {
      connect(law.key, type === 'In the collections' ? 'On this site' : type, type === 'Government records' ? 'History and sources' : label, to)
    }
    for (const { id } of law.trails) connect(law.key, 'Places', placeById(id).title, placesPage(id), placeById(id).question)
    if (agreements.has(law.key)) connect(law.key, 'Places', 'Maps in the ' + agreements.get(law.key) + ' agreement', mapsPage('', law.key))
    const pay = employerGroup(law.key)
    if (pay) connect(law.key, 'On this site', pay.label, lawLink(law.key, pay.site, { lawTab: 'sections' }), pay.references.length + ' organizations')
    const listed = organizations.filter((row) => row.law === law.key)
    for (const site of new Set(listed.map((row) => row.site))) {
      const count = new Set(listed.filter((row) => row.site === site).map((row) => row.id)).size
      if (!pay || pay.site !== site) connect(law.key, 'On this site', 'Organizations listed in ' + siteName(site, law), lawLink(law.key, site, { lawTab: 'sections' }), String(count))
    }
  }
  for (const key of drivingActs) connect(key, 'On this site', 'Driving points', pointsPage(), 'Points for each offence')
  for (const { name, act, node } of BODIES) {
    const employer = profiles.get(node)?.employer
    if (employer) connect(act, 'On this site', 'Pay at ' + name, { view: 'salaries', employer })
  }
  connect('96415', 'Public bodies', 'Innovate BC', governmentLink('innovate-bc'), 'Works under it today')
  connect('23015', 'Public bodies', 'Elections BC', governmentLink('chief-electoral-officer'), 'Runs elections in these districts')
  connect('96318', 'On this site', 'Plates from 1920 to 1922', { view: 'plates', plate: '1920' }, 'The years BC changed sides')
  connect('96436', 'On this site', 'BC Parks plates', { view: 'plates', plate: 'parks-kermode' }, 'They pay into the Park Enhancement Fund')
  connect('96380', 'On this site', 'Dogwood plate prototype', { view: 'plates', plate: 'prototype-dogwood' }, 'The floral emblem')
  connect('14_2004', 'On this site', 'Wildlife Trees poster', { view: 'posters', poster: 'wildlife-trees' })
  connect('96140', 'On this site', 'Public sector pay', { view: 'salaries' }, 'Lists published under this Act')
  connect('371_93', 'On this site', 'Public sector pay', { view: 'salaries' }, 'Lists published under this regulation')
  connect('213_99', 'On this site', 'School District 93', { view: 'school-districts', district: 'school-district-93' })

  const headings = (law) => {
    const parts = []
    const rows = sectionList(outlines[law.key], law).map(({ site, title }) => {
      const held = text[law.key]?.[site]
      const part = titleOf((held?.[2] || [])[0] || '')
      let at = parts.indexOf(part)
      if (at < 0) at = parts.push(part) - 1
      const row = [site, titleOf(held?.[0] || title || ''), at, pointed.get(law.key + ' ' + site)?.size ?? 0]
      const label = printedSite(site, law)
      if (label) row.push(label)
      return row
    })
    return { parts, rows }
  }
  const outline = new Map([...acts, ...regs].map((law) => [law.key, headings(law)]))

  for (const [key, number, quote] of ACROSS) {
    assert.ok(wording(text[key][need(key, number)]).includes(quote), `${key} s. ${number} does not say “${quote}”`)
  }
  for (const { law, act } of STORIES) assert.ok(lawOf(law) && actAt.has(act), `story ${law}`)

  const files = new Map()
  files.set('src/laws/lawIndex.generated.json', {
    notice, dates: DATES,
    areas: areas.map(({ id, name, about }) => [id, name, about]),
    portfolios: portfolios.map(({ code, title, node }) => [code, title, node]),
    counts: { regulations: regs.length, gone: gone.length },
    acts: acts.map((law) => {
      const edition = editions[law.key]
      const marks = (prevails.has(law.key) ? PREVAILS : 0) | (law.constitution.length ? CONSTITUTION : 0) |
        (federalOf(law).length ? FEDERAL : 0) | (/not in force/i.test(law.flag || '') ? NOT_IN_FORCE : 0)
      return [law.key, titleOf(law.title), areaOf.get(law.key), law.count, edition ? Number(edition[0]) : 0, edition ? edition[1] + (edition[3] ? ' (Supplement)' : '') : '',
        filedUnder(law.key).length, namedBy.get(law.key).length, marks, officeOf(law).map(([code]) => portfolioAt.get(code))]
    })
  })
  const premiers = PREMIERS.filter(({ to }) => !to || to > '1996').map(({ name, from, to }) => [name, from, to ?? ''])
  files.set('public/laws/law-names.json.gz', {
    regs: regs.map((law) => [law.key, titleOf(law.title), law.printed || '', actAt.get(parentOf(law)) ?? -1, law.count, filedYear(law.printed),
      !parentOf(law) && law.parent ? titleOf(byKey.get(law.parent).title) : 0]),
    gone, premiers
  })
  files.set('public/laws/law-headings.json.gz', acts.map((law) => outline.get(law.key).rows.filter(([, heading]) => heading)
    .map(([site, heading, , , label]) => label ? [site, heading, label] : [site, heading])))

  // The stack of law over a situation or a public body.
  const across = ACROSS.map(([key]) => key)
  const stack = (main, also) => {
    const keys = main.map(([key]) => key)
    const made = [...new Set(keys.flatMap((key) => under.get(key)))].sort((a, b) => byKey.get(b).count - byKey.get(a).count || a.localeCompare(b))
    const list = [...keys, ...made].flatMap((key) => forms.get(key) ?? [])
    return {
      main: main.map(([key, sites]) => [key, sites.map((site) => [site, headingOf(key, site)])]), also,
      regs: made.map((key) => [key, titleOf(byKey.get(key).title), keys.find((act) => under.get(act).includes(key))]),
      forms: list.length, form: list.slice(0, 5),
      offices: portfolios.map(({ code }) => [code, keys.filter((key) => officeOf(byKey.get(key)).some(([other]) => other === code))]).filter(([, held]) => held.length)
    }
  }
  const everyday = SITUATIONS.map(({ id, main, also }) => {
    also.forEach((key) => assert.ok(actAt.has(key), `${id}: ${key} is not a current Act`))
    return [id, stack(main.map(([key, numbers]) => [key, numbers.map((number) => need(key, number))]), also)]
  })
  const bodies = BODIES.map(({ id, act }) => {
    const rows = outline.get(act).rows.filter(([site, heading]) => site.startsWith('body:') && heading && !/^Repealed/i.test(heading))
    const most = rows.filter((row) => row[3]).sort((a, b) => b[3] - a[3]).slice(0, 4)
    const chosen = most.length > 1
    const also = names.get(act).map(([key]) => key).filter((key) => !across.includes(key)).slice(0, 5)
    return [id, { ...stack([[act, (chosen ? most : rows.slice(0, 4)).map(([site]) => site)]], also), chosen }]
  })
  const shown = [...new Set([...across, ...PLACES.flatMap((place) => place.acts), ...[...everyday, ...bodies].flatMap(([, { main, also }]) => [...main.map(([key]) => key), ...also])])]
  shown.forEach((key) => assert.ok(actAt.has(key), key))
  files.set('public/laws/law-situations.json.gz', {
    stacks: Object.fromEntries([...everyday, ...bodies]),
    // For the laws a stack can show: the federal Acts and constitutional provisions each names, and which of the others.
    laws: Object.fromEntries(shown.map((key) => [key, {
      federal: federalOf(byKey.get(key)).map(([title]) => title), constitution: byKey.get(key).constitution.length > 0,
      names: names.get(key).map(([other]) => other).filter((other) => shown.includes(other))
    }]))
  })

  const pages = Array.from({ length: PAGE_FILES }, () => ({ laws: {}, titles: {} }))
  const pageOf = (key) => pages[Number(/\d+/.exec(pageFile(key))[0])]
  const put = (law, page) => {
    const file = pageOf(law.key)
    file.laws[law.key] = page
    const mention = (key) => { if (regAt.has(key)) file.titles[key] = [titleOf(byKey.get(key).title), byKey.get(key).printed || ''] }
    page.namedBy?.forEach(([key]) => mention(key))
    page.regs?.forEach(([key]) => mention(key))
  }
  const shared = (law) => ({
    n: law.count, flag: law.flag || undefined, ...outline.get(law.key), names: names.get(law.key),
    constitution: constitutionOf(law), federal: federalOf(law), forms: forms.get(law.key), records: recordsOf.get(law.key), earlier: earlier(law.key),
    index: Boolean(law.records?.archive) || undefined
  })
  for (const law of acts) put(law, {
    ...shared(law), offices: officeOf(law), prevails: prevails.get(law.key), namedBy: namedBy.get(law.key),
    regs: under.get(law.key).map((key) => [key, power.get(key).get(law.key) ?? [], parentOf(byKey.get(key)) === law.key ? 0 : parentOf(byKey.get(key)) ?? -1, formCount(key)]),
    old: oldRegs.get(law.key)
  })
  for (const law of regs) put(law, {
    ...shared(law), reg: law.printed || '', title: titleOf(law.title), year: filedYear(law.printed),
    under: [...power.get(law.key)].map(([key, sites]) => [key, sites.map((site) => [site, headingOf(key, site), printedSite(site, byKey.get(key))])]),
    orphan: !parentOf(law) && law.parent ? titleOf(byKey.get(law.parent).title) : undefined
  })
  // Anything else held opens in the reader, which has its history. A second listing opens the first.
  for (const [key] of gone) pageOf(key).laws[key] = { old: true }
  for (const { key } of byKey.values()) if (canonical(key) !== key) pageOf(key).laws[key] = { same: canonical(key) }
  pages.forEach((page, i) => {
    const laws = Object.fromEntries(Object.entries(page.laws).sort(([a], [b]) => a < b ? -1 : 1))
    const titles = Object.fromEntries(Object.entries(page.titles).sort(([a], [b]) => a < b ? -1 : 1))
    files.set(`public/laws/law-page-${String(i).padStart(2, '0')}.json.gz`, { laws, titles })
  })
  return new Map([...files].map(([path, data]) => [path, JSON.stringify(data) + '\n']))
}

/** The files held, unpacked: two versions of zlib can pack the same words differently. */
export const held = (path) => {
  try {
    const bytes = readFileSync(new URL(path, root))
    return path.endsWith('.gz') ? gunzipSync(bytes).toString() : bytes.toString()
  } catch { return null }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = build()
  const stale = [...files].filter(([path, content]) => held(path) !== content).map(([path]) => path)
  if (process.argv.includes('--check')) {
    assert.deepEqual(stale, [], 'run node scripts/build-law-map.mjs')
    console.log(`${files.size} law map files are current`)
  } else {
    for (const file of readdirSync(new URL('public/laws/', root))) {
      if (/^law-page-/.test(file) && !files.has('public/laws/' + file)) rmSync(new URL('public/laws/' + file, root))
    }
    for (const path of stale) {
      const content = files.get(path)
      writeFileSync(new URL(path, root), path.endsWith('.gz') ? gzipSync(content, { level: 9 }) : content)
    }
    const size = (path) => gzipSync(files.get(path), { level: 9 }).length
    const pages = [...files.keys()].filter((path) => path.includes('law-page-')).map(size)
    console.log(`${stale.length} of ${files.size} files written`)
    for (const path of files.keys()) if (!path.includes('law-page-')) console.log(`  ${path}: ${files.get(path).length} bytes, ${size(path)} compressed`)
    console.log(`  law-page files: ${Math.min(...pages)} to ${Math.max(...pages)} compressed, ${pages.reduce((a, b) => a + b)} in all`)
  }
}
