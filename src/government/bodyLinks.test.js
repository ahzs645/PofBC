import { test } from 'node:test'
import assert from 'node:assert/strict'
import { BODY_LINKS, HISTORICAL_BODIES, SUB_AGENCIES } from './historyData.js'
import { CURRENT_BODIES } from './currentData.js'
import { EVIDENCE_KINDS, LINK_TYPES, PROVINCE, PROVINCE_NODE, linkStands } from './bodyLinks.js'
import { readFileSync } from 'node:fs'
import { governmentIn, pathToPeople } from './snapshot.js'
import { colourOf, THEMES } from './theme.js'

// The graph's line styles and the legend's rows are in JSX, which the test runner does not load.
const source = (name) => readFileSync(new URL(name, import.meta.url), 'utf8')

const atlasIds = new Set([...HISTORICAL_BODIES, ...SUB_AGENCIES, ...CURRENT_BODIES].map((body) => body.id))
const edgesOf = (year, kinds = null) => governmentIn(year).edges
  .filter((edge) => edge.link && (!kinds || kinds.includes(edge.kind)))
  .map((edge) => `${edge.from} ${edge.kind} ${edge.to}`)
const nodeIn = (year, id) => governmentIn(year).nodes.find((node) => node.id === id) ?? null

test('every relationship has a known type, resolvable parties, a date and evidence beyond a proposal', () => {
  assert.ok(BODY_LINKS.length > 0)
  assert.equal(new Set(BODY_LINKS.map((link) => link.id)).size, BODY_LINKS.length)
  for (const link of BODY_LINKS) {
    assert.ok(LINK_TYPES[link.type], `${link.id}: unknown type`)
    for (const party of [link.from, link.to]) {
      if (typeof party === 'string') assert.ok(party === PROVINCE || atlasIds.has(party), `${link.id}: ${party} is not an atlas body`)
      else assert.ok(party?.name?.trim(), `${link.id}: an undrawn party needs a name`)
    }
    assert.ok(Boolean(link.start) !== Boolean(link.observed?.length), `${link.id}: a period or observations, not both`)
    assert.ok(link.evidence.some((item) => item.kind !== 'proposal' && item.source !== null), `${link.id}: a proposal alone cannot carry a link`)
    for (const item of link.evidence) {
      assert.ok(EVIDENCE_KINDS[item.kind], `${link.id}: unknown evidence kind ${item.kind}`)
      assert.ok(item.title && item.locator, `${link.id}: evidence needs a title and a locator`)
    }
  }
})

test('every drawn relationship kind has a line style and a legend row', () => {
  const graph = source('./GovernmentGraph.jsx')
  const legend = source('./Legend.jsx')
  for (const type of Object.values(LINK_TYPES).filter((entry) => entry.edge)) {
    assert.match(graph, new RegExp(`\\n  ${type.edge}: \\{ label:`), `${type.edge} has no line style`)
    assert.match(legend, new RegExp(`\\{ id: '${type.edge}', between: true`), `${type.edge} has no legend row`)
  }
})

test('a period stands from its start to its exclusive end, an unclosed one to its last sighting, an observation in its year alone', () => {
  const at = (link, year) => linkStands(link, year, `${year}-12-31`)
  assert.equal(at({ start: '2003-04-01', end: '2019-05-22' }, 2002), false)
  assert.equal(at({ start: '2003-04-01', end: '2019-05-22' }, 2003), true)
  assert.equal(at({ start: '2003-04-01', end: '2019-05-22' }, 2019), false)
  assert.equal(at({ start: '1997', lastSeen: '2004' }, 2004), true)
  assert.equal(at({ start: '1997', lastSeen: '2004' }, 2005), false)
  assert.equal(at({ observed: ['2025-03-31', '2026-03-31'] }, 2025), true)
  assert.equal(at({ observed: ['2025-03-31', '2026-03-31'] }, 2010), false)
})

test('BC Ferries is drawn outside government from its conversion, with the Authority holding its vote', () => {
  assert.equal(nodeIn(2002, 'bc-ferry-services-inc'), null)
  assert.ok(nodeIn(2002, 'bc-ferry-corporation'))
  for (const [year, ministry] of [[2003, 'ministry-of-transportation-2001'], [2010, 'ministry-of-transportation-and-infrastructure-2008'],
    [2024, 'ministry-of-transportation-and-transit-2024'], [2026, 'ministry-of-transportation-and-infrastructure-2026']]) {
    const company = nodeIn(year, 'bc-ferry-services-inc')
    const authority = nodeIn(year, 'bc-ferry-authority-2003')
    assert.equal(company?.lane, 'outside', `${year}: BC Ferries is not in the outside lane`)
    assert.equal(authority?.lane, 'outside')
    assert.equal(company.unattached, false, 'outside government is not a missing ministry')
    assert.equal(company.group, null, 'no ministry answers for it')
    assert.ok(edgesOf(year).includes('bc-ferry-authority-2003 controls bc-ferry-services-inc'), `${year}: no voting-control line`)
    assert.ok(edgesOf(year).includes('sub-bc-ferry-commission regulates bc-ferry-services-inc'), `${year}: no regulator line`)
    assert.equal(company.links.find((link) => link.id === 'province-coastal-ferry-services-contract').other.id, ministry)
    assert.ok(nodeIn(year, ministry).links.some((link) => link.other.id === company.id))
    assert.ok(edgesOf(year).includes(`${ministry} contract bc-ferry-services-inc`), `${year}: no contract line`)
  }
  assert.equal(HISTORICAL_BODIES.find((body) => body.id === 'bc-ferry-corporation').became, 'bc-ferry-services-inc')
})

test('the Province’s preferred shares are drawn from their issue on 2 April 2003 to the latest statements', () => {
  for (const year of [2003, 2010, 2025, 2026]) assert.ok(edgesOf(year).includes(`${PROVINCE_NODE} stake bc-ferry-services-inc`), `${year}`)
  const stake = nodeIn(2010, 'bc-ferry-services-inc').links.find((link) => link.id === 'province-preferred-shares-bcfs')
  assert.equal(stake.standing, true)
  assert.equal(stake.start, '2003-04-02')
  assert.match(stake.terms, /convertible to Class A voting/)
})

test('board appointments follow the 2019 change, drawn on a line of their own', () => {
  const appointments = (year) => nodeIn(year, 'bc-ferry-authority-2003').links.filter((link) => link.type === 'appoints_directors' && link.standing)
  assert.deepEqual(appointments(2018).map((link) => link.id), ['province-appoints-bcfa-directors-2003'])
  assert.deepEqual(appointments(2020).map((link) => link.id), ['province-appoints-bcfa-directors-2019'])
  assert.equal(appointments(2020)[0].drawnAs, 'board')
  assert.ok(edgesOf(2020).includes(`${PROVINCE_NODE} board bc-ferry-authority-2003`))
  assert.ok(edgesOf(2020).includes('bc-ferry-services-inc funds bc-ferry-authority-2003'))
  // The coastal appointment areas are not on the diagram, so their nominations are listed only.
  assert.ok(!edgesOf(2020).some((edge) => edge.startsWith('undefined') || edge.includes('null')))
})

test('BCTC runs BC Hydro’s transmission and is regulated by the BCUC until 2010; Powerex buys its service', () => {
  for (const year of [2004, 2008]) {
    assert.ok(edgesOf(year).includes('bc-transmission-corporation operates bc-hydro'), `${year}`)
    assert.ok(edgesOf(year).includes('bc-utilities-commission regulates bc-transmission-corporation'), `${year}`)
  }
  assert.ok(edgesOf(2004).includes('sub-powerex contract bc-transmission-corporation'))
  assert.ok(!edgesOf(2008).includes('sub-powerex contract bc-transmission-corporation'), 'seen in 2004 and 2005 only')
  assert.deepEqual(edgesOf(2012, ['operates']), [])
  const separate = nodeIn(2004, 'bc-transmission-corporation').links.find((link) => link.id === 'bctc-separate-from-bc-hydro')
  assert.equal(separate.standing, true)
  assert.equal(separate.drawnAs, null)
})

test('no relationship between bodies is a step on the path to the people', () => {
  for (const year of [2004, 2026]) {
    const government = governmentIn(year)
    for (const id of ['bc-ferry-services-inc', 'bc-ferry-authority-2003', 'bc-transmission-corporation']) {
      if (!government.nodes.some((node) => node.id === id)) continue
      assert.ok(!pathToPeople(government, id).some((step) => step.kind in { controls: 1, stake: 1, regulates: 1, contract: 1, operates: 1, board: 1, funds: 1 }), `${year} ${id}`)
    }
    assert.deepEqual(pathToPeople(government, 'bc-ferry-services-inc'), [], `${year}: BC Ferries answers to no minister`)
  }
})

test('the Commissioner has an administrative portfolio and an independent regulatory role', () => {
  const government = governmentIn(2026)
  const id = 'sub-bc-ferry-commission'
  assert.ok(government.edges.some((e) => e.from === 'ministry-of-attorney-general-2017' && e.kind === 'portfolio' && e.to === id))
  assert.ok(government.edges.some((e) => e.from === id && e.kind === 'regulates' && e.to === 'bc-ferry-services-inc'))
  assert.deepEqual(pathToPeople(government, id), [])
})

test('BC Ferries and its subsidiaries share the outside-government colour in both themes', () => {
  const { nodes } = governmentIn(2026)
  const companies = ['bc-ferry-authority-2003', 'bc-ferry-services-inc', 'sub-pacific-marine-leasing', 'sub-pacific-marine-holdings']
  for (const theme of Object.values(THEMES)) {
    assert.notEqual(theme.outside, theme.inkMuted)
    assert.notEqual(theme.outside, theme.branch.executive)
    for (const id of companies) assert.equal(colourOf(nodes.find((node) => node.id === id), theme), theme.outside, id)
    assert.equal(colourOf(nodes.find((node) => node.id === 'sub-bc-ferry-commission'), theme), theme.branch.executive)
  }
})

test('the shared health services mandate links six continuing authorities from incorporation', () => {
  const society = 'bc-shared-health-services'
  const authorities = ['fraser-health', 'interior-health', 'island-health', 'northern-health', 'provincial-health-services-authority', 'vancouver-coastal-health']
  const previous = governmentIn(2025)
  assert.ok(!previous.nodes.some((node) => node.id === society))
  assert.ok(!previous.edges.some((edge) => edge.from === society))
  const { nodes, edges } = governmentIn(2026)
  const serviceEdges = edges.filter((edge) => edge.from === society && edge.kind === 'contract')
  assert.deepEqual(serviceEdges.map((edge) => edge.to).sort(), authorities)
  for (const id of [society, ...authorities]) {
    const node = nodes.find((entry) => entry.id === id)
    assert.equal(node.became, null)
    assert.deepEqual(node.events.filter((event) => event.id.includes('bcshs')).map((event) => event.date.start), ['2025-12-03', '2026-04-01', '2026-06-26'])
    if (id !== society) {
      assert.ok(previous.nodes.some((entry) => entry.id === id))
      assert.ok(node.links.some((link) => link.other.id === society && link.label === 'Shared services provider'))
    }
  }
})
