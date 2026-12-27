// The research package's acceptance cases (tmp/research/package/QA_CASES.md, 2026-09-25), as far as
// this implementation reaches. Each test names the case it checks.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { compareYears } from './compare.js'
import { EVENTS, electionStages, eventsInYear, formatEventDate, operatingNameIn, typeOf } from './events.js'
import { governmentIn, lifeOf, periodsOf, PRESENT_YEAR } from './snapshot.js'

const find = (year, id, options) => governmentIn(year, options).nodes.find((node) => node.id === id)

test('QA 1: 1911 shows the parks function’s origin, not a Parks Branch that did not yet exist', () => {
  const in1911 = eventsInYear(1911).filter((event) => event.subject === 'sub-bc-parks')
  assert.equal(in1911.length, 1)
  assert.equal(typeOf(in1911[0]).kind, 'origin')
  assert.ok(!find(1911, 'sub-bc-parks'), 'no BC Parks node is drawn in 1911')
  assert.ok(eventsInYear(1957).some((event) => event.subject === 'sub-bc-parks' && event.type === 'organizational_milestone'))
})

test('QA 2: the 1912 wildfire origin is an origin claim, not the date of today’s name or logo', () => {
  const origin = EVENTS.find((event) => event.subject === 'sub-bc-wildfire-service' && event.date.start === '1912' && event.type === 'retrospective_origin_claim')
  assert.equal(typeOf(origin).kind, 'origin')
  assert.ok(!find(1912, 'sub-bc-wildfire-service'), 'the present-day service is not drawn in 1912')
})

test('QA 3: WorkSafeBC is an operating name beside the legal name, not a second body', () => {
  assert.equal(operatingNameIn('workers-compensation-board', 2004), null)
  assert.equal(operatingNameIn('workers-compensation-board', 2005).name, 'WorkSafeBC')
  const board = find(2010, 'workers-compensation-board')
  assert.equal(board.shortName, 'WorkSafeBC')
  assert.match(board.name, /Workers' Compensation Board/)
  assert.equal(governmentIn(2010).nodes.filter((node) => /worksafe/i.test(node.id)).length, 0)
})

test('QA 4: year-only events stay year-precise', () => {
  const logo = EVENTS.find((event) => event.id === 'pkg:wcb-logo-1968')
  assert.equal(logo.date.precision, 'year')
  assert.equal(formatEventDate(logo.date), '1968')
  for (const event of EVENTS.filter((entry) => entry.date.precision === 'year')) assert.match(event.date.start, /^\d{4}$/)
})

test('QA 5: a commission is not a swearing-in', () => {
  const commission = EVENTS.find((event) => event.type === 'commission_issued')
  const sworn = EVENTS.find((event) => event.type === 'sworn_into_office')
  assert.equal(commission.date.start, '2024-12-19')
  assert.equal(sworn.date.start, '2025-01-30')
  assert.notEqual(find(2024, 'lieutenant-governor').head.person, 'Wendy Lisogar-Cocchia')
})

test('QA 7 and 8: the September schedule and the November government have separate dates', () => {
  const stages = electionStages('2026-09-25')
  assert.ok(stages.length >= 5)
  assert.ok(stages.filter((stage) => stage.date.start > '2026-09-25').every((stage) => stage.ahead))
  const assembly = find(PRESENT_YEAR, 'legislative-assembly')
  assert.equal(assembly.election.date, '2026-10-24', 'the Assembly reads the election for the 44th Parliament')
  assert.equal(governmentIn(PRESENT_YEAR).premier.name, 'Lorne Doerkson')
})

test('QA 9: FNHA is a partner of the Ministry of Health, not its child, and its transfers stay separate', () => {
  const government = governmentIn(PRESENT_YEAR)
  const fnha = government.nodes.find((node) => node.id === 'first-nations-health-authority')
  assert.equal(fnha.group, null)
  assert.ok(government.edges.some((edge) => edge.to === fnha.id && edge.kind === 'partner'))
  assert.ok(!government.edges.some((edge) => edge.to === fnha.id && edge.kind === 'responsible'))
  const transfers = EVENTS.filter((event) => event.subject === fnha.id && event.type === 'functions_transferred')
  assert.deepEqual(transfers.map((event) => event.date.start), ['2013-07-02', '2013-10-01'])
})

test('QA 10: a body whose ministry is unknown stays visible, with no guessed edge', () => {
  const government = governmentIn(1985)
  const rail = government.nodes.find((node) => node.id === 'bc-railway-company')
  assert.ok(rail, 'BC Rail is drawn in 1985')
  if (!rail.group) {
    assert.ok(rail.unattached)
    assert.ok(!government.edges.some((edge) => edge.to === rail.id && edge.kind === 'responsible'))
  }
})

test('QA 11: a present-day chief executive is not shown as fact in an earlier year', () => {
  assert.equal(find(2015, 'bc-hydro').head, null)
  assert.ok(find(PRESENT_YEAR, 'bc-hydro').head?.person)
})

test('QA 19: an unknown start is not rendered as "did not exist" when undated bodies are asked for', () => {
  const plain = governmentIn(1990)
  const withUndated = governmentIn(1990, { includeUndated: true })
  const extra = withUndated.nodes.filter((node) => node.uncertain)
  assert.ok(extra.length > 0)
  assert.ok(extra.every((node) => !plain.nodes.some((other) => other.id === node.id)))
})

test('a budget sighting draws a body from that year, with its start still unknown', () => {
  // Treasury Board Staff: no start on file, first named in the 1984 volume (Legislative Library).
  const seen = find(1984, 'sub-treasury-board-staff')
  assert.equal(seen?.presence, 'seen')
  assert.equal(seen.uncertain, false)
  assert.equal(seen.firstSeen, '1984')
  assert.ok(seen.evidence.some((entry) => /^First seen 1984/.test(entry.claim) && entry.source?.url))
  // Before the sighting nothing says either way: drawn faint when asked, never as known.
  assert.equal(find(1983, 'sub-treasury-board-staff'), undefined)
  assert.equal(find(1983, 'sub-treasury-board-staff', { includeUndated: true })?.presence, 'unconfirmed')
})

test('only a start after the year rules a body out; no evidence leaves it unconfirmed', () => {
  // The BC Teachers' Council was established on 9 January 2012.
  assert.equal(find(2011, 'sub-bc-teachers-council', { includeUndated: true }), undefined)
  assert.equal(find(2012, 'sub-bc-teachers-council')?.presence, 'dated')
  for (const node of governmentIn(2010, { includeUndated: true }).nodes.filter((node) => node.kind === 'sub')) {
    assert.equal(node.uncertain, node.presence === 'unconfirmed', node.id)
  }
})

test('every claim of evidence names a source', () => {
  for (const year of [1950, 1986, 2010, PRESENT_YEAR]) {
    for (const node of governmentIn(year).nodes) {
      for (const entry of node.evidence ?? []) assert.ok(entry.source?.url, `${year} ${node.id}: ${entry.claim}`)
    }
  }
})

test('the comparison accounts for every ministry on both sides', () => {
  const result = compareYears(1986, 2001)
  const { continuing, transformed, created, ended, before, after } = result.ministries
  assert.equal(continuing + transformed.length + ended.length, before)
  assert.ok(continuing + created.length <= after)
  assert.ok(result.offices.some((office) => office.label === 'Premier'))
})

// ── The sub-agency review (tmp/research/history/sub-agencies-researched.json, 2026-09-26) ────────

import { SUB_AGENCIES } from './historyData.js'

const sub = (id) => SUB_AGENCIES.find((entry) => entry.id === id)

test('a body in two collection files keeps the date only the second file had', () => {
  for (const id of ['sub-bc-farm-industry-review-board', 'sub-civil-resolution-tribunal', 'sub-employment-standards-tribunal']) {
    assert.ok(sub(id).established, id)
    assert.equal(SUB_AGENCIES.filter((entry) => entry.id === id).length, 1, `${id} is kept once`)
  }
})

test('no date is ever an object turned into text', () => {
  for (const entry of SUB_AGENCIES) {
    for (const value of [entry.established, entry.ended]) {
      if (value !== null && value !== undefined) assert.match(value, /^\d{4}(-\d{2}(-\d{2})?)?$/, entry.id)
    }
  }
})

test('GPEB stands until IGCO replaces it on 13 April 2026, and not after', () => {
  // Its start is unknown, so before today it is drawn only when undated bodies are asked for.
  assert.ok(find(2025, 'sub-gaming-policy-and-enforcement-branch', { includeUndated: true }))
  assert.ok(!find(PRESENT_YEAR, 'sub-gaming-policy-and-enforcement-branch'))
  const igco = find(PRESENT_YEAR, 'sub-independent-gambling-control-office')
  assert.ok(igco)
  assert.ok(igco.cameFrom.some((body) => body.id === 'sub-gaming-policy-and-enforcement-branch'))
})

test('CRT: its 2012 assent is an event, its 2016 commencement the start', () => {
  assert.equal(sub('sub-civil-resolution-tribunal').established, '2016-07-13')
  assert.ok(!find(2014, 'sub-civil-resolution-tribunal'))
  const assent = EVENTS.find((event) => event.subject === 'sub-civil-resolution-tribunal' && event.date.start === '2012-05-31')
  assert.equal(assent?.type, 'legislation_assented')
})

test('IIO: legal establishment (July 2011) and opening are kept apart, at month precision', () => {
  const iio = sub('sub-independent-investigations-office')
  assert.equal(iio.established, '2011-07')
  assert.equal(iio.establishedClaim.precision, 'month')
  assert.ok(EVENTS.some((event) => event.subject === iio.id && event.date.start !== '2011-07'))
})

test('BC Renal is not drawn under PHSA before the sourced 2002 relationship', () => {
  const in2001 = find(2001, 'sub-bc-renal')
  assert.ok(in2001, 'it stood from 1997')
  assert.notEqual(in2001.parent, 'provincial-health-services-authority')
  assert.ok(in2001.unplacedSub)
  const in2003 = find(2003, 'sub-bc-renal')
  assert.equal(in2003.parent, 'provincial-health-services-authority')
  assert.ok(!in2003.inferredParent)
})

test('an observation is not a period: BCTS is placed by it in 2003 only', () => {
  assert.ok(!find(2003, 'sub-bc-timber-sales').inferredParent)
  assert.ok(find(2010, 'sub-bc-timber-sales').inferredParent)
  // And an observed name is used only in the year it was seen.
  assert.equal(find(1973, 'sub-hospital-appeal-board').name, 'Medical Appeal Board')
  assert.equal(find(1990, 'sub-hospital-appeal-board').name, 'Hospital Appeal Board')
})

test('the bodies WCAT replaced are drawn in their years, apart, and lead to it', () => {
  const board = find(1980, 'sub-workers-compensation-review-board')
  assert.equal(board.name, 'Boards of Review')
  assert.ok(board.unplacedSub && !board.parent)
  assert.equal(find(1995, 'sub-workers-compensation-review-board').became.id, 'sub-workers-compensation-appeal-tribunal')
  assert.ok(!find(2004, 'sub-workers-compensation-review-board'))
})

test('a start the review could not settle is marked, not presented as resolved', () => {
  // (BC Timber Sales and Powertech were, until recorded decisions settled them.) BC Transplant's
  // registry start of 1986 stands beside the minister's "established in 1985" (Round 4).
  assert.ok(find(2000, 'sub-bc-transplant')?.reconcile)
  const powertech = find(2000, 'sub-powertech-labs')
  assert.equal(powertech.established, '1988-09-29')
  assert.ok(!powertech.reconcile)
})

test('a recorded decision settles BCTS on 20 June 2003, and keeps the dates it set aside as events', () => {
  const bcts = find(2010, 'sub-bc-timber-sales')
  assert.equal(bcts.established, '2003-06-20')
  assert.ok(!bcts.reconcile)
  assert.match(bcts.evidence[0].note, /Decided 2026-09-26/)
  const dates = EVENTS.filter((event) => event.subject === 'sub-bc-timber-sales').map((event) => event.date.start)
  assert.ok(dates.includes('2003-04-01') && dates.includes('2003-05-29'))
})

test('round 2: a Crown named as a parent is matched to that Crown, for the observed year only', () => {
  assert.equal(find(PRESENT_YEAR, 'sub-columbia-hydro-constructors').parent, 'bc-hydro')
  assert.ok(!find(PRESENT_YEAR, 'sub-columbia-hydro-constructors').inferredParent)
  assert.ok(find(1990, 'sub-columbia-hydro-constructors').inferredParent)
})

test('a disputed start is settled by the instrument: the Environmental Appeal Board, 1 January 1982', () => {
  // The manual said 1982 and the collected record 1981; OIC 2603/1981 establishes the Board
  // effective 1 January 1982 (Round 4, decision eab-established-1982-01-01).
  const eab = find(2000, 'sub-environmental-appeal-board')
  assert.equal(eab.established, '1982-01-01')
  assert.ok(!eab.reconcile)
  assert.match(eab.evidence[0].note, /Decided 2026-10-21/)
})

test('the timeline follows a chosen body through its whole life, whatever year is shown', () => {
  const bcts = lifeOf('sub-bc-timber-sales')
  assert.equal(bcts.from, '2003-06-20')
  assert.ok(bcts.events.some((event) => event.date.start === '2003-04-01'))
  const forests = lifeOf('ministry-of-forests-1976')
  assert.deepEqual([forests.from, forests.to], ['1976', '1986'])
  // Unknown start stays unknown, and a gone body keeps its exclusive end.
  assert.equal(lifeOf('sub-bc-parks').from, null)
  assert.equal(lifeOf('sub-workers-compensation-review-board').to, '2003-03-03')
  assert.equal(lifeOf('no-such-body'), null)
})

test('WorkBC starts with the 2007 launch, by recorded decision; the 2012 centres stay an event', () => {
  assert.ok(!find(2006, 'sub-workbc'))
  assert.equal(find(2007, 'sub-workbc').established, '2007-04-27')
  assert.ok(lifeOf('sub-workbc').events.some((event) => event.date.start === '2012-04-02'))
})

test('Parks is held only by the ministries its sources name, and called what they call it', () => {
  // BC Archives: the Parks Section of the Forest Branch (1939), in Lands and Forests from 1949, into
  // Recreation and Conservation on 1 April 1957, amalgamated into Lands, Parks and Housing in 1978.
  assert.equal(find(1940, 'sub-bc-parks').parent, 'department-of-lands-1908')
  assert.equal(find(1940, 'sub-bc-parks').name, 'Parks Section')
  assert.equal(find(1960, 'sub-bc-parks').parent, 'department-of-recreation-and-conservation-1957')
  assert.equal(find(1960, 'sub-bc-parks').name, 'Provincial Parks Branch')
  assert.equal(find(1980, 'sub-bc-parks').parent, 'ministry-of-lands-parks-and-housing-1978')
  // A ministry named in 1939 or 1978 is not followed into what it became, or into a near name.
  assert.ok(find(1946, 'sub-bc-parks').unplacedSub)
  // The 1976/77 annual report places it in Recreation and Conservation (research package, 29 Nov 2026).
  assert.equal(find(1977, 'sub-bc-parks').parent, 'ministry-of-recreation-and-conservation-1976')
  // The 1990 volume names the Ministry of Parks, which had stood since 1988 (Legislative Library).
  assert.equal(find(1990, 'sub-bc-parks').parent, 'ministry-of-parks-1988')
  // A name whose end is not recorded gives way to a later one, and today's is today's.
  assert.equal(find(1985, 'sub-bc-parks').name, 'Parks and Outdoor Recreation Division')
  assert.equal(find(PRESENT_YEAR, 'sub-bc-parks').name, 'BC Parks')
})

test('a period with no recorded end runs to the next row, and a style of the same name is no row', () => {
  const rows = [
    { name: 'Provincial Parks Branch', from: '1957-04-01', to: null, coverage: 'start_documented_end_unknown' },
    { name: 'Parks and Outdoor Recreation Division', from: '1979-05', to: null, coverage: 'start_documented_end_unknown' },
    { name: 'PARKS AND OUTDOOR RECREATION DIVISION.', observedOn: '1990', coverage: 'observation_only' },
    { name: 'BC Parks', observedOn: '2015', coverage: 'observation_only' }
  ]
  const [branch, division] = periodsOf(rows)
  assert.equal(branch.until, '1979-05')
  assert.equal(branch.endUnknown, false)
  assert.equal(division.until, '2015')
  assert.equal(division.endUnknown, true)
})

test('Crown corporations are commercial or service delivery from Budget 2025’s list, and not before', () => {
  const today = governmentIn(PRESENT_YEAR).nodes.filter((node) => node.kind === 'crown-corporation')
  assert.ok(today.length > 0 && today.every((node) => node.crownCategory))
  assert.deepEqual(today.filter((node) => node.crownCategory === 'commercial').map((node) => node.id).sort(),
    ['bc-hydro', 'bc-railway-company', 'bclc', 'columbia-power', 'icbc'])
  assert.equal(find(PRESENT_YEAR, 'bc-housing').crownCategory, 'service-delivery')
  assert.ok(find(PRESENT_YEAR, 'icbc').evidence.some((row) => /Budget 2025/.test(row.claim)))
  // Not carried back: the table is 2025's.
  assert.equal(find(2020, 'icbc').crownCategory, undefined)
})

test('a sub-agency has its full name beside its short one, so a cluster can be read', () => {
  const sub = find(PRESENT_YEAR, 'sub-bc-mental-health-and-substance-use-services')
  assert.equal(sub.parent, 'provincial-health-services-authority')
  assert.equal(sub.name, 'BC Mental Health and Substance Use Services')
  assert.equal(sub.shortName, 'BCMHSUS')
})

test('a current body with no start but a sourced responsibility period is drawn from that sighting, not founded then', () => {
  // Forestry Innovation Investment was the example until its incorporation was dated (31 March 2003,
  // research package of 29 Nov 2026): it is now founded then.
  const fii = (year) => governmentIn(year).nodes.find((node) => node.id === 'forestry-innovation-investment')
  assert.equal(fii(2002), undefined)
  assert.equal(fii(2010)?.established, '2003-03-31')
  const bccie = (year) => governmentIn(year).nodes.find((node) => node.id === 'bc-council-for-international-education')
  assert.equal(bccie(2012), undefined)
  assert.equal(bccie(2015)?.firstSeen, '2013')
})

// The Legislative Library's Crown corporation timelines (2008), integrated 29 November 2026
// (research/reviews/llbc-crown-timelines-2026-11-29).

test('the Crown corporations committees sit in the Legislature, appointed by the Assembly, each in its own years', () => {
  const at = (year, id) => {
    const government = governmentIn(year)
    return { node: government.nodes.find((node) => node.id === id), edges: government.edges.filter((edge) => edge.to === id) }
  }
  const statutory = at(1980, 'crown-corporations-committee-1977')
  assert.equal(statutory.node?.kind, 'committee')
  assert.equal(statutory.node.branch, 'legislative')
  assert.equal(statutory.node.ring, 'oversight')
  assert.deepEqual(statutory.edges.map((edge) => [edge.from, edge.kind]), [['legislative-assembly', 'appoints']])
  assert.equal(at(1986, 'crown-corporations-committee-1977').node, undefined)
  assert.equal(at(1995, 'crown-corporations-committee-2001').node, undefined)
  assert.equal(at(2005, 'crown-corporations-committee-2001').node?.kind, 'committee')
  // Its end is untraced: drawn to its last sighting (21 February 2019), not on to today.
  assert.equal(at(2010, 'crown-corporations-committee-2001').node?.kind, 'committee')
  assert.equal(at(2020, 'crown-corporations-committee-2001').node, undefined)
})

test('the Western Canada Lottery Foundation is drawn outside government while B.C. was a member, under no ministry', () => {
  const government = governmentIn(1980)
  const wclf = government.nodes.find((node) => node.id === 'western-canada-lottery-foundation')
  assert.equal(wclf?.lane, 'outside')
  assert.equal(wclf.group, null)
  assert.ok(!government.edges.some((edge) => edge.to === wclf.id && edge.kind === 'responsible'))
  assert.ok(government.edges.some((edge) => edge.to === wclf.id && edge.kind === 'member' && edge.from === 'lieutenant-governor'))
  // B.C. left on 1 April 1985: drawn through 1984, not in 1985 or after.
  assert.equal(find(1984, 'western-canada-lottery-foundation')?.id, 'western-canada-lottery-foundation')
  assert.equal(find(1985, 'western-canada-lottery-foundation'), undefined)
})

test('the Liquor Control Board is headed by its sole commissioner of the year', () => {
  assert.equal(find(1940, 'liquor-control-board').head?.person, 'W.F. Kennedy')
  assert.equal(find(1960, 'liquor-control-board').head?.person, 'Donald McGugan')
  assert.equal(find(1925, 'liquor-control-board').head, null)
})

test('the Liquor Control and Licensing Branch starts with its Act on 31 December 1976, under that name until 2018', () => {
  assert.equal(find(1975, 'sub-liquor-and-cannabis-regulation-branch'), undefined)
  assert.equal(find(1980, 'sub-liquor-and-cannabis-regulation-branch')?.name, 'Liquor Control and Licensing Branch')
  assert.equal(find(2020, 'sub-liquor-and-cannabis-regulation-branch')?.name, 'Liquor and Cannabis Regulation Branch')
})

test('the paper’s inquiries are inquiries, its year-only entries stay years, and it never repeats a held date', () => {
  const paper = EVENTS.filter((event) => event.id.startsWith('llbc2008:'))
  assert.ok(paper.length > 100)
  assert.equal(typeOf(paper.find((event) => event.id === 'llbc2008:icbc-wootton-commission-1966')).kind, 'inquiry')
  assert.equal(paper.find((event) => event.id === 'llbc2008:icbc-strike-1981').date.start, '1981')
  // The same subject, kind and year as a held event only where the paper says something the held
  // event does not (a finer date, or the other side of a disagreement) and names that event.
  const held = EVENTS.filter((event) => !event.id.startsWith('llbc2008:'))
  for (const event of paper) {
    const same = held.filter((other) => other.subject === event.subject && other.type === event.type && other.date.start.slice(0, 4) === event.date.start.slice(0, 4))
    for (const other of same) assert.ok((event.relatedEvents ?? []).includes(other.id), `${event.id} repeats ${other.id}`)
  }
})
