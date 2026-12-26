// The blank an enamel pin is cut from has a surface of its own for the back. Plastic has two
// surfaces only, so its back has to be painted with the side or it is not drawn at all.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as THREE from 'three'
import { buildDieCutPin } from './dieCutPin.js'
import { photoConstruction } from './photoPin.js'

const root = new URL('../../public/pins/', import.meta.url)
const { items } = JSON.parse(readFileSync(new URL('catalogue.json', root), 'utf8'))

test('every surface of a plastic or folded pin has a material, its back included', () => {
  let count = 0
  for (const item of items.filter(({ kind }) => kind !== 'Patch')) {
    const recipe = photoConstruction(item, readFileSync(new URL(`svg/${item.id}.svg`, root), 'utf8'))
    if (!['moulded-pin', 'printed-brooch', 'folded-button'].includes(recipe.kind)) continue
    count++
    const { group, shell } = buildDieCutPin(recipe, { map: new THREE.Texture() })
    group.traverse((mesh) => {
      if (!Array.isArray(mesh.material)) return
      for (const { materialIndex } of mesh.geometry.groups) assert.ok(mesh.material[materialIndex], `${item.id}: ${mesh.name} ${materialIndex}`)
    })
    const drawn = shell.geometry.groups.reduce((sum, run) => sum + run.count, 0)
    assert.equal(drawn, shell.geometry.index?.count ?? shell.geometry.getAttribute('position').count, `${item.id}: a surface is left out`)
  }
  assert.ok(count > 0)
})
