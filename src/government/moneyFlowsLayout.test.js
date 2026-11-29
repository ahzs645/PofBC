import test from 'node:test'
import assert from 'node:assert/strict'
import { THIN, barSizes, hubHeightFor, layoutRibbons, layoutStacks } from './moneyFlowsLayout.js'

const rows = [{ key: 'a', amount: 600 }, { key: 'b', amount: 300 }, { key: 'c', amount: 100 }]
// Rows as the page lays them out: each at least as tall as its bar, some taller for a wrapped name.
const slotsFor = (list, heights) => {
  let top = 0
  return list.map((row, at) => { const slot = { ...row, top, height: heights[at] }; top += heights[at]; return slot })
}

test('each band is proportional to its amount, and the bands fill the organization’s bar exactly', () => {
  for (const side of ['in', 'out']) {
    const flow = layoutRibbons({ slots: slotsFor(rows, [130, 70, 44]), side, width: 300, hubHeight: 200 })
    const thickness = flow.rows.reduce((sum, row) => sum + row.size, 0)
    assert.ok(Math.abs(thickness - flow.hub.size) < 1e-9)
    assert.ok(Math.abs(flow.rows[0].size / flow.rows[1].size - 2) < 1e-9)
    // Bands meet the organization's bar in order, without gaps or overlaps.
    flow.rows.forEach((row, at) => { if (at) assert.ok(Math.abs(row.hubY - (flow.rows[at - 1].hubY + flow.rows[at - 1].size)) < 1e-9) })
  }
})

test('each counterpart’s bar sits inside its own row, so the row and its band are one thing', () => {
  const sizes = barSizes(rows, 200)
  assert.deepEqual(sizes.map((size) => Math.round(size)), [120, 60, 20])
  // The page gives a row at least its bar's height plus a margin; the bar is centred in it.
  const heights = sizes.map((size, at) => Math.max(44, size + 8) + (at === 2 ? 30 : 0))
  const flow = layoutRibbons({ slots: slotsFor(rows, heights), side: 'out', width: 300, hubHeight: 200 })
  for (const row of flow.rows) {
    assert.ok(row.y >= row.top && row.y + row.size <= row.top + row.height + 1e-9, row.key)
    assert.ok(Math.abs((row.y + row.size / 2) - (row.top + row.height / 2)) < 1e-9, row.key)
  }
  assert.equal(flow.height, heights.reduce((sum, each) => sum + each, 0))
})

test('payers stand on the left of the organization, payees on the right', () => {
  const into = layoutRibbons({ slots: slotsFor(rows, [130, 70, 44]), side: 'in', width: 300, hubHeight: 200 })
  assert.ok(into.rows[0].x < into.hub.x)
  assert.equal(into.rows[0].x, 0)
  const out = layoutRibbons({ slots: slotsFor(rows, [130, 70, 44]), side: 'out', width: 300, hubHeight: 200 })
  assert.ok(out.rows[0].x > out.hub.x)
  assert.equal(out.hub.x, 0)
})

test('an empty or zero flow lays out without dividing by zero', () => {
  const flow = layoutRibbons({ slots: [], side: 'in', width: 300, hubHeight: 120 })
  assert.equal(flow.rows.length, 0)
  assert.equal(flow.height, 0)
  assert.deepEqual(barSizes([{ amount: 0 }], 100), [0])
  assert.equal(hubHeightFor(1), 120)
  assert.equal(hubHeightFor(100), 340)
})

test('a band too thin to see is marked thin and given a line along its middle, keeping its true size', () => {
  const tiny = [{ key: 'big', amount: 99_900 }, { key: 'small', amount: 100 }]
  for (const side of ['in', 'out']) {
    const flow = layoutRibbons({ slots: slotsFor(tiny, [210, 44]), side, width: 300, hubHeight: 200 })
    const [big, small] = flow.rows
    assert.equal(big.thin, false)
    assert.equal(small.thin, true)
    assert.ok(small.size > 0 && small.size < THIN)
    // Not inflated: the bands still fill the organization's bar exactly, in proportion.
    assert.ok(Math.abs(big.size + small.size - flow.hub.size) < 1e-9)
    assert.ok(Math.abs(big.size / small.size - 999) < 1e-6)
    // The line runs from the organization's bar to the row, at the band's middle at each end.
    const numbers = small.line.match(/-?[\d.]+/g).map(Number)
    const [x0, y0] = numbers
    const [x1, y1] = numbers.slice(-2)
    const hubEnd = side === 'in' ? [x1, y1] : [x0, y0]
    const rowEnd = side === 'in' ? [x0, y0] : [x1, y1]
    assert.ok(Math.abs(hubEnd[1] - (small.hubY + small.size / 2)) < 1e-9)
    assert.ok(Math.abs(rowEnd[1] - (small.y + small.size / 2)) < 1e-9)
    assert.equal(hubEnd[0], side === 'in' ? flow.hub.x : flow.hub.x + flow.node)
    assert.equal(rowEnd[0], side === 'in' ? 0 : 300)
  }
})

test('two diagrams at one scale: each band is its amount at that scale, the bar their sum', () => {
  const scale = 200 / 1000
  const revenue = layoutRibbons({ slots: slotsFor([{ key: 'a', amount: 700 }, { key: 'b', amount: 300 }], [150, 70]), width: 120, scale })
  const expense = layoutRibbons({ slots: slotsFor([{ key: 'c', amount: 500 }], [110]), width: 120, scale })
  assert.equal(revenue.hub.size, 200)
  assert.equal(expense.hub.size, 100)
  assert.equal(revenue.rows[0].size, 140)
  assert.equal(expense.rows[0].size, 100)
  // The bar is centred on its rows, and its bands follow one another without gaps.
  assert.equal(revenue.hub.y, (220 - 200) / 2)
  assert.equal(revenue.rows[1].hubY, revenue.hub.y + 140)
  // Side by side, the two bars start level at their rows' top.
  const level = layoutRibbons({ slots: slotsFor([{ key: 'c', amount: 500 }], [110]), width: 120, scale, align: 'top' })
  assert.equal(level.hub.y, 0)
  assert.equal(level.rows[0].hubY, 0)
})

test('revenue and expense stack at one scale, negatives left out of the drawing', () => {
  const stacks = layoutStacks({ revenue: [{ label: 'a', amount: 80 }, { label: 'b', amount: 20 }], expense: [{ label: 'c', amount: 50 }, { label: 'd', amount: -5 }], columnHeight: 200, top: 0 })
  assert.equal(stacks.revenue[1].y, 160)
  assert.equal(stacks.expense.length, 1)
  assert.equal(stacks.expense[0].size, 100)
  // One scale for both: the larger total fills the column height.
  assert.equal(stacks.scale, 2)
})
