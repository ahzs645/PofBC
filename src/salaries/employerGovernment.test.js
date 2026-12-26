import assert from 'node:assert/strict'
import test from 'node:test'
import { employerGovernment } from './employerGovernment.js'

test('a public-service schedule covers more than one ministry and opens an overview', () => {
  for (const [period, year] of [['1999/00', 1999], ['2025/26', 2025]]) {
    assert.deepEqual(employerGovernment('public-service', period), { kind: 'overview', to: { view: 'government', year } })
  }
})

test('the 2020/21 Infrastructure BC comparison is explicit and keeps the same body', () => {
  assert.deepEqual(employerGovernment('infrastructure-bc', '2020/21'), {
    kind: 'comparison', to: { view: 'government', node: 'infrastructure-bc', year: 2021 }
  })
  assert.equal(employerGovernment('infrastructure-bc', '2020'), null)
  assert.equal(employerGovernment('infrastructure-bc', '2019/20'), null)
  assert.deepEqual(employerGovernment('infrastructure-bc', '2023/24'), {
    kind: 'body', to: { view: 'government', node: 'infrastructure-bc', year: 2023 }
  })
})

test('choosing a gap in salary coverage cannot select a body outside its diagram years', () => {
  assert.equal(employerGovernment('industry-training-authority', '2003/04'), null)
  assert.equal(employerGovernment('industry-training-authority', '2004/05').kind, 'body')
  assert.equal(employerGovernment('industry-training-authority', '2021/22').kind, 'body')
  assert.equal(employerGovernment('industry-training-authority', '2022/23'), null)
  assert.equal(employerGovernment('skilledtradesbc', '2022/23').kind, 'body')
  assert.equal(employerGovernment('skilledtradesbc', '2021/22'), null)
  assert.equal(employerGovernment('missing-id', '2021'), null)
  assert.equal(employerGovernment(null, '2024/25'), null)
  assert.equal(employerGovernment('bc-hydro'), null)
})

test('a current catalogue profile retains its existing Government URL', () => {
  assert.deepEqual(employerGovernment('metro-vancouver', '2023'), {
    kind: 'profile', to: { view: 'government', node: 'metro-vancouver', year: 2023 }
  })
})
