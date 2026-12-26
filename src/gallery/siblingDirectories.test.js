import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { SIBLING_DIRECTORIES } from './siblingDirectories.js'
import { partyById, partyPlace } from '../parties/parties.js'
import { PARTY_DISPLAY } from '../parties/partyDisplay.js'
import { fireDepartmentById, fireDepartmentPlace, primaryFireLogo } from '../fire/departments.js'
import { nationById, nationPlace, primaryNationLogo } from '../nations/nations.js'
import { policeRecordById } from '../police/catalogue.js'

const publicFile = (file) => new URL(`../../public/${file}`, import.meta.url)
const [nations, parties, police, fire] = SIBLING_DIRECTORIES

test('each directory shows a full row of four, as the gallery’s categories do', () => {
  assert.deepEqual(SIBLING_DIRECTORIES.map(({ id }) => id), ['first-nations', 'parties', 'police', 'fire-departments'])
  for (const { sample } of SIBLING_DIRECTORIES) assert.equal(new Set(sample.map(({ id }) => id)).size, 4)
})

test('a Nation’s tile has the name, address and logo the First Nations view gives it, as published', () => {
  for (const { id, label, to, art, plate } of nations.sample) {
    const record = nationById(id)
    assert.equal(label, record?.name, id)
    assert.deepEqual(to, nationPlace(record), id)
    const logo = primaryNationLogo(record)
    assert.deepEqual(art, { light: logo.file, dark: logo.file }, id)
    assert.equal(logo.ground, 'light', id)
    assert.equal(plate, 'dark', `${id}: a logo for a light ground needs its plate on the dark page`)
  }
})

test('a party’s tile has the name, address and logo the Parties view gives it', () => {
  for (const { id, label, to, art } of parties.sample) {
    const record = partyById(id)
    assert.equal(label, record?.name, id)
    assert.deepEqual(to, partyPlace(record), id)
    const file = record.logo.vector.file
    for (const theme of ['light', 'dark']) assert.equal(art[theme], PARTY_DISPLAY[file]?.[theme] ?? file, `${id} ${theme}`)
  }
})

test('a police service’s tile has the name and signature the Police view gives it', () => {
  const view = readFileSync(new URL('../police/PoliceArtwork.jsx', import.meta.url), 'utf8')
  for (const { id, label, to, art } of police.sample) {
    assert.equal(label, policeRecordById(id)?.name, id)
    assert.deepEqual(to, { view: 'police', police: id })
    const signature = art.light.match(/^identity-display\/(.+)\.light\.svg$/)[1]
    assert.ok(view.includes(`'${id}': '${signature}'`), `${id}: the Police view draws another signature`)
  }
})

test('a fire department’s tile has the name, address and emblem the Fire departments view gives it', () => {
  for (const { id, label, to, art } of fire.sample) {
    const record = fireDepartmentById(id)
    assert.equal(label, record?.name, id)
    assert.deepEqual(to, fireDepartmentPlace(record), id)
    for (const theme of ['light', 'dark']) assert.equal(art[theme], primaryFireLogo(record).display[theme].file, `${id} ${theme}`)
  }
})

test('every drawing is held, at the proportions its tile is sized for', () => {
  for (const { id, aspect, art } of SIBLING_DIRECTORIES.flatMap(({ sample }) => sample)) {
    for (const file of Object.values(art)) {
      assert.ok(existsSync(publicFile(file)), file)
      const [, , width, height] = readFileSync(publicFile(file), 'utf8').match(/viewBox="([^"]+)"/)[1].split(/[\s,]+/).map(Number)
      assert.ok(Math.abs(width / height - aspect) < 0.01, `${id}: ${file} is ${(width / height).toFixed(2)}`)
    }
  }
})
