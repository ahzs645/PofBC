import assert from 'node:assert/strict'
import test from 'node:test'
import { labelPlan } from './labelPlan.js'

const boxes = (plan, count, width, gap) => {
  const column = (width - gap * (count - 1)) / count
  return plan.map((each, at) => ({ ...each, at })).filter((each) => each.shown).map(({ at, edge }) => {
    const start = at * (column + gap)
    return edge === 'start' ? start : edge === 'end' ? start + column - 28 : start + column / 2 - 14
  })
}

test('every label shows while the width is unknown', () => {
  assert.ok(labelPlan(38, 0).every((each) => each.shown))
})

test('labels never touch, stay inside the row, and the chosen one always shows', () => {
  for (const [count, width, gap] of [[38, 303, 2], [38, 1193, 2], [32, 303, 4], [20, 295, 2], [7, 303, 4]]) {
    for (const chosen of [0, 1, Math.floor(count / 2), count - 2, count - 1]) {
      const plan = labelPlan(count, width, chosen, gap)
      assert.ok(plan[chosen].shown, `chosen ${chosen} of ${count} at ${width}px`)
      const lefts = boxes(plan, count, width, gap).sort((a, b) => a - b)
      lefts.forEach((left, at) => {
        assert.ok(left >= 0 && left + 28 <= width + 0.5, `label inside ${width}px`)
        if (at) assert.ok(left - lefts[at - 1] >= 32, `labels apart at ${width}px`)
      })
    }
  }
})

test('a row with room labels every year', () => {
  assert.ok(labelPlan(20, 1193, -1, 2).every((each) => each.shown))
})

test('the labels keep an even step from the chosen year', () => {
  const at = labelPlan(27, 445, 24).flatMap((each, index) => (each.shown ? [index] : []))
  assert.deepEqual(at, [0, 3, 6, 9, 12, 15, 18, 21, 24])
})

test('the year pointed at shows its label, and the ones it would touch give way', () => {
  const width = 445
  for (const pointed of [0, 1, 10, 23, 25, 26]) {
    const plan = labelPlan(27, width, 24, 0, pointed)
    assert.ok(plan[pointed].shown, `pointed ${pointed}`)
    const lefts = boxes(plan, 27, width, 0).sort((a, b) => a - b)
    lefts.forEach((left, at) => assert.ok(left >= 0 && left + 28 <= width + 0.5 && (!at || left - lefts[at - 1] >= 32), `labels apart with ${pointed} pointed at`))
  }
})
