// Rebuild the photographed pins' GLBs from the checked-in drawings and catalogue, after a change to
// the builders in src/pins. It needs neither the photographs nor the drawings' fonts, unlike
// `npm run build:pins`. Patches are left alone: they have their own builder in model.mjs.
//
//   npm run build:pin-models [-- fun gap …]
import { readFileSync, writeFileSync } from 'node:fs'
import { root } from './check.mjs'
import { pinModel } from './pinModel.mjs'

const only = process.argv.slice(2)
const read = (file) => readFileSync(root + file, 'utf8')
const { items } = JSON.parse(read('catalogue.json'))
const unknown = only.filter((id) => !items.some((item) => item.id === id && item.kind !== 'Patch'))
if (unknown.length) throw Error('No such pin: ' + unknown.join(', '))
let count = 0
for (const item of items) {
  if (item.kind === 'Patch' || (only.length && !only.includes(item.id))) continue
  const model = pinModel(item, read('svg/' + item.id + '.svg'), item.reverse && read(item.reverse))
  writeFileSync(root + 'models/' + item.id + '.glb', model)
  count++
}
console.log(count + ' models')
