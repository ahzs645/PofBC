#!/usr/bin/env node
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { POLICE_RECORDS, policeCsv, policeExport } from '../src/police/catalogue.js'

const outputs = new Map([
  // Keep checked-in text on LF; browser CSV downloads retain RFC-style CRLF records.
  ['police-services.csv', '\ufeff' + policeCsv().replaceAll('\r\n', '\n')],
  ['police-services.json', JSON.stringify(policeExport(), null, 2) + '\n']
])
const check = process.argv.includes('--check')
for (const [name, content] of outputs) {
  const file = fileURLToPath(new URL(`../docs/police/${name}`, import.meta.url))
  if (check) {
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content) {
      throw new Error(`Police export is missing or stale: ${name}. Run node scripts/export-police-directory.mjs.`)
    }
  } else fs.writeFileSync(file, content)
}
console.log(`${check ? 'Verified' : 'Exported'} ${POLICE_RECORDS.length} police catalogue records with their source evidence.`)
