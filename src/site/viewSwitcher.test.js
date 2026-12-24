import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// JSX, which Node does not read, so the menu's lists are taken from its source.
const source = readFileSync(new URL('./ViewSwitcher.jsx', import.meta.url), 'utf8')
const groups = [...source.matchAll(/\{ id: '([\w-]+)', label: '[^']*', column: (\d) \}/g)].map(([, id, column]) => ({ id, column: Number(column) }))
const views = [...source.matchAll(/\{ id: '([\w-]+)', label: '[^']*', group: '([\w-]+)'/g)].map(([, id, group]) => ({ id, group }))

test('every view is in one group, and the keyboard goes through them in the order they are drawn', () => {
  assert.ok(views.length > 25 && groups.length >= 4)
  assert.equal(new Set(views.map(({ id }) => id)).size, views.length)
  const drawn = [1, 2].flatMap((column) => groups.filter((group) => group.column === column))
    .flatMap((group) => views.filter((view) => view.group === group.id))
  assert.deepEqual(drawn.map(({ id }) => id), views.map(({ id }) => id))
  for (const group of groups) assert.ok(views.some((view) => view.group === group.id), `${group.id} is empty`)
})

test('the menu’s two columns are about as long as each other', () => {
  // A heading is a little shorter than a view, which is 38px.
  const height = (column) => groups.filter((group) => group.column === column)
    .reduce((sum, group) => sum + 33 + 38 * views.filter((view) => view.group === group.id).length, 0)
  assert.ok(Math.abs(height(1) - height(2)) <= 38 * 2, `${height(1)}px and ${height(2)}px`)
})
