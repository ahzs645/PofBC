import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readGovernmentPlace } from './governmentPlace.js'
import { governmentIn } from './snapshot.js'
import { buildSearchIndex, search } from './governmentSearch.js'

const names = (query) => search(query).map((result) => result.name)

test('a body that still runs is listed once, not once from today and again from its history', () => {
  const found = names('northern development')
  assert.equal(found.filter((name) => name === 'Northern Development Initiative Trust').length, 1)
  // Today's entry, which opens the body now, borrows its years from the history.
  const trust = search('northern development initiative').find((result) => result.name === 'Northern Development Initiative Trust')
  assert.equal(trust.year > 2020, true)
  assert.equal(trust.detail, '2004–')
})

test('no organization appears twice under one id', () => {
  const index = buildSearchIndex().filter((entry) => !entry.minister)
  const ids = index.map((entry) => entry.id)
  assert.deepEqual(ids.filter((id, at) => ids.indexOf(id) !== at), [])
})

test('every result has a unique key, ministers included', () => {
  const keys = buildSearchIndex().map((entry) => entry.key)
  assert.equal(new Set(keys).size, keys.length)
})

test('distinct bodies that share a name stay apart, with their own years', () => {
  const boards = search('labour relations board').filter((result) => result.name === 'Labour Relations Board')
  assert.equal(boards.length, 2)
  assert.notEqual(boards[0].detail, boards[1].detail)
})

test('the legal and operating names of ETSI-BC lead to one continuing trust', () => {
  const statutory = 'Southern Interior Development Initiative Trust'
  for (const name of [statutory, 'SIDIT', 'Economic Trust of the Southern Interior', 'ETSI-BC']) {
    assert.deepEqual(search(name).map((result) => result.id), ['etsi-bc'])
  }
  const trustIn = (year) => governmentIn(year).nodes.find((node) => node.id === 'etsi-bc')
  assert.equal(trustIn(2005), undefined)
  assert.equal(trustIn(2020).name, statutory)
  assert.equal(trustIn(2020).shortName, 'SIDIT')
  assert.equal(trustIn(2021).name, 'Economic Trust of the Southern Interior')
  assert.equal(trustIn(2021).shortName, 'ETSI-BC')
  assert.equal(trustIn(2021).lane, 'outside')
  const old = readGovernmentPlace('?node=southern-interior-development-initiative-trust&year=2012')
  assert.equal(old.node, 'etsi-bc')
  assert.equal(old.year, 2012)
  assert.equal(readGovernmentPlace('?node=etsi-bc&mode=related').mode, 'graph')
})

test('DriveBC bookmarks and historical branch names find the same timeline records', () => {
  for (const query of ['Drive BC', 'DriveBC.ca', 'Know Before You Go']) {
    assert.deepEqual(search(query).map((row) => row.id), ['sub-drivebc'])
  }
  const saved = readGovernmentPlace('?view=government&mode=related&node=drivebc')
  assert.equal(saved.mode, 'graph')
  assert.equal(saved.node, 'sub-drivebc')
  for (const query of ['LCLB', 'LCRB', 'Liquor Control and Licensing Branch']) {
    assert.equal(search(query)[0].id, 'sub-liquor-and-cannabis-regulation-branch')
  }
})
