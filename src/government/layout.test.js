import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  allocateSectors, arcPath, bandPath, COMPACT_GEOMETRY, GEOMETRY, layoutGovernment, layoutLaneLabels, lerpAngle, normaliseAngle, RIM, rimAt,
  territoryPath, rotationToBottom, SEAM, SECTOR_GAP, SECTORS, spreadAngles
} from './layout.js'
import { FIRST_YEAR, governmentIn, PRESENT_YEAR } from './snapshot.js'

const TAU = Math.PI * 2
const close = (actual, expected, message) => assert.ok(Math.abs(actual - expected) < 1e-9, message ?? `${actual} ≉ ${expected}`)

test('the sectors fill the disc exactly, gaps included', () => {
  const sectors = allocateSectors({ legislative: 12, executive: 90, judicial: 3 })
  const covered = sectors.reduce((sum, { start, end }) => sum + (end - start), 0)
  close(covered + SECTOR_GAP * SECTORS.length, TAU)
})

test('the legislature is centred at twelve o’clock and the branches run clockwise', () => {
  const [legislative, executive, judicial] = allocateSectors({ legislative: 12, executive: 90, judicial: 3 })
  close((legislative.start + legislative.end) / 2, -Math.PI / 2)
  close(executive.start, legislative.end + SECTOR_GAP)
  close(judicial.start, executive.end + SECTOR_GAP)
})

test('a branch with three bodies still gets a readable sector', () => {
  const judicial = allocateSectors({ legislative: 12, executive: 200, judicial: 3 })[2]
  assert.ok(judicial.end - judicial.start > (30 * Math.PI) / 180)
})

test('a few nodes gather in the middle of a wide sector', () => {
  const angles = spreadAngles(3, 0, Math.PI)
  close(angles[1], Math.PI / 2)
  close(angles[2] - angles[1], 0.35)
})

test('a crowded sector spreads its nodes to fit inside it', () => {
  const angles = spreadAngles(40, 0, 1)
  assert.ok(angles[0] >= 0.06 - 1e-9 && angles.at(-1) <= 1 - 0.06 + 1e-9)
})

test('outer bodies sit beyond the ministry they answer to, and each family is one tooth', () => {
  const nodes = [
    { id: 'health', kind: 'ministry', branch: 'executive', ring: 'cabinet' },
    { id: 'finance', kind: 'ministry', branch: 'executive', ring: 'cabinet' },
    { id: 'bclc', kind: 'crown-corporation', branch: 'executive', ring: 'outer', group: 'finance' },
    { id: 'vch', kind: 'health-authority', branch: 'executive', ring: 'outer', group: 'health' },
    { id: 'bca', kind: 'crown-corporation', branch: 'executive', ring: 'outer', group: 'finance' }
  ]
  const { positions, teeth } = layoutGovernment(nodes)
  assert.ok(positions.health.angle < positions.finance.angle)
  // Health's authority comes first, then Finance's two corporations, stacked outwards.
  assert.ok(positions.vch.angle < positions.bclc.angle)
  close(positions.bclc.angle, positions.bca.angle)
  assert.ok(positions.bca.radius > positions.bclc.radius)
  assert.deepEqual(teeth.map((tooth) => tooth.group), ['health', 'finance'])
  // Only the family that needs a second row raises a tooth above the rim.
  const [health, finance] = teeth
  assert.ok(health.top <= RIM && finance.top > RIM)
})

test('the rim rises smoothly to a tooth and back', () => {
  const tooth = { start: 1, end: 1.2, top: RIM + 40 }
  assert.equal(rimAt(0.5, [tooth]), RIM)
  close(rimAt(1.1, [tooth]), RIM + 40)
  const shoulder = rimAt(1 - 0.02, [tooth])
  assert.ok(shoulder > RIM && shoulder < RIM + 40)
})

test('a branch territory is one closed path', () => {
  assert.match(territoryPath({ start: 0, end: 1 }, [{ start: 0.3, end: 0.5, top: RIM + 30 }]), /^M[\d.,-]+(L[\d.,-]+)+A.+Z$/)
})

test('the rotation to six o’clock takes the short way round', () => {
  close(rotationToBottom(Math.PI / 2), 0)
  close(rotationToBottom(-Math.PI / 2), Math.PI)
  close(rotationToBottom(0), Math.PI / 2)
  assert.ok(Math.abs(rotationToBottom(3)) <= Math.PI)
})

test('angles interpolate across the seam rather than the long way', () => {
  close(lerpAngle(3, -3, 0.5), normaliseAngle(3 + (TAU - 6) / 2) + TAU * 0 + (3 + (TAU - 6) / 2 - normaliseAngle(3 + (TAU - 6) / 2)))
  assert.ok(Math.abs(lerpAngle(3, -3, 0.5) - Math.PI) < 1e-9)
})

test('paths are well formed', () => {
  assert.match(bandPath(0, 1, 100, 200), /^M[\d.,-]+A.+L.+A.+Z$/)
  assert.match(arcPath(-2, -1, 150), /^M[\d.,-]+A150,150 0 0 1 /)
  // An arc across the bottom is reversed, so text along it reads left to right.
  assert.match(arcPath(1, 2, 150), /^M[\d.,-]+A150,150 0 0 0 /)
})

test('a parent’s sub-agencies sit beyond it as dots, and a Crown’s raise its tooth', () => {
  const nodes = [
    { id: 'forests', kind: 'ministry', branch: 'executive', ring: 'cabinet' },
    { id: 'wildfire', kind: 'sub', branch: 'executive', ring: 'sub', parent: 'forests' },
    { id: 'timber', kind: 'sub', branch: 'executive', ring: 'sub', parent: 'forests' },
    { id: 'hydro', kind: 'crown-corporation', branch: 'executive', ring: 'outer', group: 'forests' },
    ...['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((id) => ({ id: `hydro-${id}`, kind: 'sub', branch: 'executive', ring: 'sub', parent: 'hydro' }))
  ]
  const { positions, teeth } = layoutGovernment(nodes)
  assert.ok(positions.wildfire.radius > positions.forests.radius)
  assert.ok(Math.abs(positions.wildfire.angle - positions.forests.angle) < 0.05)
  assert.ok(positions['hydro-g'].radius > positions.hydro.radius)
  assert.ok(teeth[0].top > positions['hydro-g'].radius)
})

test('no body is drawn across a seam or past the rim, in any year, wide or on a phone', () => {
  for (const geometry of [GEOMETRY, COMPACT_GEOMETRY]) {
    for (let year = FIRST_YEAR; year <= PRESENT_YEAR; year += 1) {
      const nodes = governmentIn(year).nodes.filter((node) => node.branch)
      const { positions, sectors, teeth } = layoutGovernment(nodes, geometry)
      for (const node of nodes) {
        const at = positions[node.id]
        if (!at) continue
        const sector = sectors.find((entry) => entry.id === node.branch)
        // A glyph's reach, with the tab drawn above it; a dot is only itself.
        const reach = node.ring === 'sub' ? at.size + 1 : at.size * 1.45
        const rim = rimAt(at.angle, teeth.filter((tooth) => tooth.sector === node.branch), geometry.rim)
        assert.ok(at.radius + reach <= rim - 2, `${year}: ${node.id} reaches past the rim`)
        assert.ok(Math.min(at.angle - sector.start, sector.end - at.angle) * at.radius >= SEAM / 2 + reach, `${year}: ${node.id} crosses a seam`)
      }
    }
  }
})

test('neighboring executive lane labels clear each other and the branch label', () => {
  const teeth = ['none', 'outside', 'local'].map((group, i) => ({
    sector: 'executive', group, start: 3 + i * .2, end: 3.2 + i * .2, top: RIM
  }))
  const sectors = [{ middle: 3.1, radius: RIM + 16, length: 100 }]
  const labels = layoutLaneLabels(teeth, RIM, sectors)
  assert.equal(labels.length, 3)
  for (const [i, label] of labels.entries()) {
    for (const other of [...sectors, ...labels.slice(0, i)]) {
      const span = label.length / (2 * label.radius) + other.length / (2 * other.radius)
      assert.ok(Math.abs(label.radius - other.radius) >= 16 || Math.abs(label.middle - other.middle) >= span)
    }
  }
  assert.equal(layoutLaneLabels([teeth[0]], RIM, [])[0].radius, RIM + 14)
})
