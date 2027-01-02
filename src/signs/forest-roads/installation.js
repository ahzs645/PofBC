// The register and the drawing share a top-left origin in millimetres. The model
// stands on y = 0 in metres. A board's z is its back, a post's z its front.
import * as THREE from 'three'
import { box, cylinder, hexNut, makeMaterials, part, timberGrain, vectorMeshes, washer } from '../fire-danger/installation.js'

function component (parent, kind, record, props = {}) {
  const group = new THREE.Group()
  group.name = `${kind}_${record.id}`
  group.userData = { kind, id: record.id, date: record.date ?? null, installed: record.installed ?? null, ...props }
  parent.add(group)
  return group
}

// Cut both the blank and its artwork at the bolt positions. All distances here
// are relative to the centre of the blank, in metres.
function blank (w, h, depth, radius, holes) {
  const shape = new THREE.Shape()
  const x = w / 2
  const y = h / 2
  const r = Math.min(radius, x, y)
  if (r) {
    const quarter = Math.PI / 2
    shape.absarc(x - r, r - y, r, -quarter, 0)
    shape.absarc(x - r, y - r, r, 0, quarter)
    shape.absarc(r - x, y - r, r, quarter, Math.PI)
    shape.absarc(r - x, r - y, r, Math.PI, 3 * quarter)
  } else {
    shape.moveTo(-x, -y)
    shape.lineTo(x, -y)
    shape.lineTo(x, y)
    shape.lineTo(-x, y)
  }
  shape.closePath()
  for (const [hx, hy, hr] of holes) {
    const hole = new THREE.Path()
    hole.absarc(hx, hy, hr, 0, 2 * Math.PI, true)
    shape.holes.push(hole)
  }
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 8 })
}

// Model a folded channel with perforations or a square timber. The unseen foot
// and the profile of the steel are assumptions, separate from the sign artwork.
function buildPost (parent, post, world, scale, m, mounts) {
  const w = post.width * scale
  const foot = 0.05
  const top = world(post.x, post.top, post.z * scale)
  const h = top.y + foot
  const group = component(parent, 'post', post, { material: post.material, widthMetres: w })
  group.position.set(top.x, (top.y - foot) / 2, top.z)
  const holes = mounts.filter(run => run.post === post).map(({ bolt }) =>
    [(bolt.x - post.x) * scale, h / 2 - (bolt.y - post.top) * scale, 0.006])
  if (post.material === 'steel') {
    for (let y = h / 2 - 0.025; y > -h / 2 + 0.01; y -= 0.05) {
      if (!holes.some(([, cy]) => Math.abs(y - cy) < 0.025)) holes.push([0, y, 0.006])
    }
    part(group, blank(w, h, 0.003, 0, holes), m.steel, 'channel_web', [0, 0, -0.003])
    for (const side of [-1, 1]) {
      box(group, [0.003, h, w / 2], [side * (w / 2 - 0.0015), 0, -0.003 - w / 4], m.steel, 'channel_flange')
    }
  } else {
    group.position.z -= w / 2
    part(group, blank(w, h, w, 0, holes), m.timber, 'timber', [0, 0, -w / 2])
    if (w > 0.06) timberGrain(group, w, h, w, m.grain)
  }
  return { group, z: group.position.z, foreground: post.z > 0 }
}

const contains = (board, x, y) => x >= board.x && x <= board.x + board.w && y >= board.y && y <= board.y + board.h

// A plate may be fastened to an older board between the posts. Size each
// shank to its backing instead of running every fastener through a post.
function mountFor (spec, board, bolt) {
  const { x, y } = bolt
  const post = spec.posts.find(p => p.z <= board.z && y >= p.top && Math.abs(x - p.x) <= p.width / 2)
  const backing = post ? null : spec.boards.find(b => b.z < board.z && contains(b, x, y))
  const rear = post ? post.z - (post.material === 'steel' ? 3 : post.width) : (backing ?? board).z
  return { board, bolt, backing, post, rear }
}

function buildBolt (parent, { board, bolt, rear }, scale, world, m) {
  const { x, y } = bolt
  const front = board.z + board.depth
  const grip = (front - rear) * scale
  const group = component(parent, 'fastener', bolt, { boardId: board.id, material: 'galvanized steel' })
  group.position.copy(world(x, y, front * scale))
  cylinder(group, 0.0045, grip + 0.02, [0, 0, -grip / 2 - 0.005], m.steel, 'shank')
  washer(group, 0.012, 0.005, 0.002, [0, 0, 0.0015], m.steel, 'washer')
  cylinder(group, 0.009, 0.006, [0, 0, 0.0055], m.steel, 'hex_head', 6)
  washer(group, 0.012, 0.005, 0.002, [0, 0, -grip - 0.001], m.steel, 'rear_washer')
  hexNut(group, [0, 0, -grip - 0.0095], m, false, 'rear_nut').scale.setScalar(1.4)
}

export function buildForestInstallation (spec, { staticSvg }) {
  const root = new THREE.Group()
  root.name = `installation_${spec.id}`
  root.userData = { units: 'metres', variant: spec.id, dimensionEvidence: spec.scaleNote, mechanism: spec.mechanism }
  const { scale, boards, posts } = spec
  const top = spec.clearance + spec.svgHeight * scale
  const world = (x, y, z = 0) => new THREE.Vector3((x - spec.svgWidth / 2) * scale, top - y * scale, z)
  const toDrawing = v => ({ x: v.x / scale + spec.svgWidth / 2, y: (top - v.y) / scale })
  const m = makeMaterials()
  const cache = new Map()
  const support = new THREE.Group()
  support.name = 'supports'
  const panels = new THREE.Group()
  panels.name = 'panel_assembly'
  root.add(support, panels)
  const mounts = boards.flatMap(board => board.bolts.map(bolt => mountFor(spec, board, bolt)))
  const supports = posts.map(post => buildPost(support, post, world, scale, m, mounts))

  const document = new DOMParser().parseFromString(staticSvg, 'image/svg+xml')
  const svg = document.documentElement
  const serializer = new XMLSerializer()
  const elements = [...svg.children]
  const shared = elements.filter(n => n.localName === 'defs' || n.localName === 'style')
  const layers = boards.map(board => {
    const { id, x, y, w, h, depth, z, family, material } = board
    const face = elements.find(n => n.getAttribute('id') === `face-${id}`)
    if (!face) throw new Error(`Missing artwork for ${id}`)
    // Preserve the position and shared definitions, isolating each face even
    // where two panels overlap in the projection of the whole installation.
    const piece = svg.cloneNode(false)
    for (const node of [...shared, face]) piece.appendChild(node.cloneNode(true))
    const cx = x + w / 2
    const cy = y + h / 2
    const rect = [x, y, w, h]
    const panel = component(panels, 'board', board, {
      family, material, rectSvg: rect, thicknessMetres: depth * scale,
      label: board.label, basis: board.basis, code: board.code, size: board.size
    })
    panel.position.copy(world(cx, cy, z * scale))
    const holes = mounts.filter(run => run.board === board || run.backing === board)
      .map(({ bolt }) => [bolt.x, bolt.y, 6])
    const local = holes.map(([px, py, r]) => [(px - cx) * scale, (cy - py) * scale, r * scale])
    const body = blank(w * scale, h * scale, depth * scale, board.radius * scale, local)
    part(panel, body, material === 'aluminum' ? m.sheet : material === 'wood' ? m.timber : m.brownTimber, `substrate_${id}`)
    const art = vectorMeshes(serializer.serializeToString(piece), {
      scale, anchor: [cx, cy], clip: rect, holes, name: `vector_artwork_${id}`, cache
    })
    art.userData = {
      ...art.userData, kind: 'identity', boardId: id, id: face.getAttribute('id'),
      ...board.identity, basis: board.basis
    }
    panel.add(art)
    const fasteners = new THREE.Group()
    fasteners.name = `hardware_${id}`
    panels.add(fasteners)
    for (const run of mounts) if (run.board === board) buildBolt(fasteners, run, scale, world, m)
    return { panel, art, fasteners, back: z * scale, thickness: depth * scale }
  })

  const pose = { q: 0, explode: 0, banPresent: 1 }
  function applyPose (next = {}) {
    Object.assign(pose, next)
    pose.explode = THREE.MathUtils.clamp(pose.explode, 0, 1)
    const e = pose.explode
    // The small stake in front at Putnam must stay ahead of the larger boards.
    for (const { group, z, foreground } of supports) group.position.z = z + (foreground ? 0.21 : -0.23) * e
    panels.position.z = 0.08 * e
    for (const { panel, art, fasteners, back, thickness } of layers) {
      const lift = back > 0 ? 0.3 * e : 0
      panel.position.z = back + lift
      art.position.z = thickness + 0.0005 + 0.09 * e
      fasteners.position.z = lift + 0.29 * e
    }
    return pose
  }
  applyPose()
  return { root, spec, parts: { support, panels }, pose, world, toDrawing, applyPose, motionClip: () => null }
}
