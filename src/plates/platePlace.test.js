import assert from 'node:assert/strict'
import test from 'node:test'
import {readPlatePlace, plateUrl} from './platePlace.js'
import {commissionById} from '../gallery/commissionHistory.js'

const catalogue = {
  families: [{id: 'trailer'}, {id: 'carrier'}],
  formats: [{id: 'carrier-mc-1972', specimens: [{id: 'bc-carrier-1972-2-816'}]}, {id: 'olympic-utility'}],
  subtypesForFamily: family => family === 'carrier' ? [] : [{id: 'trailer-utility'}],
  span: [1904, 2026]
}

test('shared carrier specimen deep link selects its photograph and format', () => {
  const artifact = commissionById.get('public-utilities-commission').artifacts[0]
  assert.deepEqual(readPlatePlace(new URLSearchParams(artifact.to).toString(), catalogue), {
    family: null, subtype: null, plate: 'carrier-mc-1972', specimen: 'bc-carrier-1972-2-816', year: null
  })
})

test('family, subtype and year survive a copied link to an Olympic utility design', () => {
  const place = {family: 'trailer', subtype: 'trailer-utility', plate: 'olympic-utility', specimen: null, year: 2008}
  const url = plateUrl('https://example.test/PofBC/?view=plates', place)
  assert.deepEqual(readPlatePlace(url.search, catalogue), place)
})

test('rejects unrelated specimens, incompatible subtypes and invalid years', () => {
  assert.deepEqual(readPlatePlace('?family=carrier&subtype=trailer-utility&plate=olympic-utility&specimen=bc-carrier-1972-2-816&year=1800', catalogue), {
    family: 'carrier', subtype: null, plate: 'olympic-utility', specimen: null, year: null
  })
  assert.equal(readPlatePlace('?specimen=bc-carrier-1972-2-816', catalogue).specimen, null)
})

test('closing a specimen clears its URL while preserving the selected trailer filters', () => {
  const url = plateUrl('https://example.test/PofBC/?view=plates&plate=carrier-mc-1972&specimen=bc-carrier-1972-2-816', {
    family: 'trailer', subtype: 'trailer-utility', plate: null, specimen: 'bc-carrier-1972-2-816', year: null
  })
  assert.equal(url.searchParams.has('specimen'), false)
  assert.equal(url.searchParams.has('plate'), false)
  assert.equal(url.searchParams.get('subtype'), 'trailer-utility')
})
