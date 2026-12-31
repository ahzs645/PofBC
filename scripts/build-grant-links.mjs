// Keep the small list of cross-links separate so that opening Salaries, First Nations or
// the command palette never loads the federal records. Match whole published names only.
import { readFileSync, writeFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import assert from 'node:assert/strict'
import { NATIONS } from '../src/nations/nations.js'
import { ORG_NODES } from '../src/government/moneyFlows.js'

const read = path => readFileSync(new URL('../' + path, import.meta.url))
const grants = JSON.parse(gunzipSync(read('public/grants/index.json.gzip')))
const employers = JSON.parse(read('public/salaries/employers/index.json')).employers
const counts = new Map()
for (const { recipient } of grants) {
  const name = recipient.toLowerCase()
  counts.set(name, (counts.get(name) ?? 0) + 1)
}

// Expanded names of these employers in the federal returns. No prefix, city or fuzzy joins.
const additionalNames = {
  'bc-hydro': ['British Columbia Hydro and Power Authority'],
  'bc-transit': ['British Columbia Transit'],
  bcit: ['British Columbia Institute of Technology'],
  'university-of-bc': ['The University of British Columbia']
}
const links = {}
const used = new Set()
const add = (key, label, names) => {
  const matches = [...new Set(names.map(name => name.toLowerCase()))].filter(name => counts.has(name))
  if (!matches.length) return
  for (const name of matches) {
    assert.ok(!used.has(name), 'Ambiguous recipient name: ' + name)
    used.add(name)
  }
  links[key] = { label, names: matches, count: matches.reduce((n, name) => n + counts.get(name), 0) }
}
for (const { slug, names } of Object.values(employers)) {
  add('employer:' + slug, names.at(-1), [...names, ...(additionalNames[slug] ?? [])])
}
for (const { id, name } of NATIONS) add('nation:' + id, name, [name])

// The money catalogue also includes historical ministries. Names can recur across
// ministries and periods. Keep only non-ministry organizations with unique full names.
const money = {}
const financialNames = new Set()
for (const [node, { n: name, t: type }] of Object.entries(ORG_NODES)) {
  if (type === 'ministry') continue
  const key = name.toLowerCase()
  if (!counts.has(key)) continue
  assert.ok(!financialNames.has(key), 'Ambiguous Money flows name: ' + key)
  financialNames.add(key)
  money[node] = name
}
for (const [name, items] of Object.entries({ recipients: links, money })) {
  const file = new URL('../src/grants/' + name + '.generated.json', import.meta.url)
  const text = JSON.stringify(items, null, 2) + '\n'
  if (process.argv.includes('--check')) {
    assert.equal(readFileSync(file, 'utf8'), text, 'Run npm run build:grant-links')
  } else writeFileSync(file, text)
}
console.log(Object.keys(links).filter(id => id.startsWith('employer:')).length, 'employers,',
  Object.keys(links).filter(id => id.startsWith('nation:')).length, 'Nations,',
  Object.values(links).reduce((n, item) => n + item.count, 0), 'federal references with matching names')
console.log(financialNames.size, 'Money flows organizations with a matching published name')
