// Rebuild the standalone downloads. Rebuild their gallery display copies separately.
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { premier, liquorBoard, portEdward } from './headings.mjs'
import { energySeal } from './energy-seal.mjs'
import { cityArms, policeBadge } from './vancouver.mjs'

const path = new URL('../../src/gallery/rasterReconstructions.json', import.meta.url)
const records = JSON.parse(readFileSync(path))
const drawings = {
  'energy-commission-seal': energySeal(),
  'source-recovered-followup-office-of-the-premier-letterhead-1991': premier(),
  'source-recovered-followup-liquor-control-board-letterhead-1941': liquorBoard(),
  'source-recovered-municipal-port-edward-website-logo': portEdward()
}
const check = process.argv.includes('--check')
for (const [file, make] of [['vancouver-police-guide.svg', policeBadge], ['vancouver-city-guide.svg', cityArms]]) {
  const target = new URL('../../src/arms/images/' + file, import.meta.url)
  if (check) {
    if (readFileSync(target, 'utf8') !== make()) throw Error('Check the City guide extract ' + file)
  } else writeFileSync(target, make())
}
for (const [id, svg] of Object.entries(drawings)) {
  const record = records[id]
  const file = new URL('../../public/' + record.file, import.meta.url)
  const hash = createHash('sha256').update(svg).digest('hex')
  if (check) {
    if (record.sha256 !== hash || readFileSync(file, 'utf8') !== svg) throw Error('Stale drawing ' + id)
  } else {
    writeFileSync(file, svg)
    record.sha256 = hash
    if (record.bytes) record.bytes = Buffer.byteLength(svg)
  }
}
if (!check) writeFileSync(path, JSON.stringify(records, null, 2) + '\n')
console.log(Object.keys(drawings).join(', '))
