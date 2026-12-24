import assert from 'node:assert/strict'
import test from 'node:test'
import {readPlatePlace, plateUrl} from './platePlace.js'
import {inDecade} from './timeline.js'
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

test('a decade follows a plate link until an exact year takes precedence', () => {
  const place = {family: 'trailer', subtype: 'trailer-utility', plate: 'olympic-utility', specimen: null, decade: 2000, year: null}
  const link = plateUrl('https://example.test/PofBC/', place)
  assert.deepEqual(readPlatePlace(link.search, catalogue), place)
  assert.equal(plateUrl(link, {...place, year: 2008}).searchParams.has('decade'), false)
  assert.equal(readPlatePlace('?year=2008&decade=1950', catalogue).decade, undefined)
  for (const invalid of ['1890', '1955', '2030', 'abc']) {
    assert.equal(readPlatePlace('?decade=' + invalid, catalogue).decade, undefined)
  }
})

test('decade filtering includes designs in use at either boundary', () => {
  for (const period of [[1948, 1950], [1959, 1962], [1940, 1960], [1951, 1951]]) {
    assert.ok(inDecade({period}, 1950))
  }
  for (const period of [[1940, 1949], [1960, 1965]]) assert.equal(inDecade({period}, 1950), false)
})

test('a plate shown in 3D keeps its material in the address, and only while it is open', () => {
  const place = {family: 'carrier', subtype: null, plate: 'carrier-mc-1972', specimen: null, year: null, model: 'porcelain'}
  const url = plateUrl('https://example.test/PofBC/?view=plates', place)
  assert.equal(url.searchParams.get('model'), 'porcelain')
  assert.deepEqual(readPlatePlace(url.search, catalogue), place)
  assert.equal(plateUrl(url, {...place, model: null}).searchParams.has('model'), false)
  assert.equal(plateUrl(url, {...place, plate: null}).searchParams.has('model'), false)
  assert.equal('model' in readPlatePlace('?plate=carrier-mc-1972&model=marble', catalogue), false)
  assert.equal('model' in readPlatePlace('?model=made', catalogue), false)
  const dies = {...place, model: 'made', press: 'rubber', show: 'dies'}, link = plateUrl(url, dies)
  assert.deepEqual(readPlatePlace(link.search, catalogue), dies)
  assert.equal(/press|show/.test(plateUrl(link, {...dies, model: null}).search), false)
  assert.equal('press' in readPlatePlace('?plate=carrier-mc-1972&press=rubber&show=dies', catalogue), false)
  assert.equal('show' in readPlatePlace('?plate=carrier-mc-1972&show=dies', catalogue), false)
})

test('the totem by itself keeps its address in the drawing and in 3D', () => {
  const drawn = {family: null, subtype: null, plate: 'carrier-mc-1972', specimen: null, year: null, show: 'totem'}
  for (const place of [drawn, {...drawn, model: 'made'}]) assert.deepEqual(readPlatePlace(plateUrl('https://example.test/PofBC/', place).search, catalogue), place)
  assert.equal(plateUrl('https://example.test/PofBC/', {...drawn, plate: null}).searchParams.has('show'), false)
})

test('the decals are a section of the plates, and a plate can be linked wearing one', () => {
  const withDecals = {...catalogue, decals: [{id: '1996-pink'}]}
  const list = {family: null, subtype: null, plate: null, specimen: null, year: null, section: 'decals'}
  for (const place of [list, {...list, decade: 1990}, {...list, decal: '1996-pink'}]) {
    assert.deepEqual(readPlatePlace(plateUrl('https://example.test/PofBC/', place).search, withDecals), place)
  }
  assert.equal(readPlatePlace('?section=decals&decal=1973', withDecals).decal, undefined)
  const plate = {...list, plate: 'olympic-utility', decal: '1996-pink'}, link = plateUrl('https://example.test/PofBC/', plate)
  assert.equal(link.searchParams.has('section'), false)
  assert.equal(readPlatePlace(link.search, withDecals).decal, '1996-pink')
  assert.equal(plateUrl(link, {...plate, plate: null, section: null}).searchParams.has('decal'), false)
})
