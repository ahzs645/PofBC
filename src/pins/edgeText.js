// A maker's line printed on the paper that wraps round a button's edge: seen from behind, it runs
// round the rolled rim with the tops of its letters outward. The letters are the backs' own strokes
// (src/backs/strokeLetters.js), laid as thin ribbons on the button's profile.

import * as THREE from 'three'
import { strokeText } from '../backs/strokeLetters.js'
import { profileNormals } from './buttonProfile.js'

const LIFT = 0.02
const STEP = 0.3

/**
 * @param {{ points: { r: number, z: number, printed: boolean }[], radius: number }} profile
 * @param {{ text: string, at?: number, cap?: number, color?: string }} line  `at` is the middle of the
 *   line, in degrees clockwise from the top as seen from behind; `cap` the capitals' height in mm.
 */
export function edgeText (profile, { text, at = 0, cap = 1.4, color = '#33352f' }) {
  // The wrap from its inner lip, over the curl and up the side: how far along, where, and facing where.
  const normals = profileNormals(profile.points)
  const wrap = profile.points.map((point, i) => ({ ...point, ...normals[i] })).filter(({ printed }) => !printed).reverse()
  let run = 0
  wrap.forEach((point, i) => { if (i) run += Math.hypot(point.r - wrap[i - 1].r, point.z - wrap[i - 1].z); point.along = run })
  const surface = (s, v) => {
    const far = Math.max(0, Math.min(run, v))
    const i = Math.max(1, wrap.findIndex(({ along }) => along >= far - 1e-9))
    const [a, b] = [wrap[i - 1], wrap[i]]
    const t = (far - a.along) / (b.along - a.along || 1)
    const mix = (key) => a[key] + (b[key] - a[key]) * t
    const angle = s / profile.radius + at * Math.PI / 180
    const [sin, cos] = [-Math.sin(angle), Math.cos(angle)]
    const r = mix('r') + LIFT * mix('nr')
    return { at: new THREE.Vector3(r * sin, r * cos, mix('z') + LIFT * mix('nz')), normal: new THREE.Vector3(mix('nr') * sin, mix('nr') * cos, mix('nz')).normalize() }
  }
  const { width, lines } = strokeText(text, cap)
  const base = 0.08
  const half = cap * 0.065
  const position = []
  const normal = []
  const face = (corners) => {
    const [a, b, c] = corners
    const out = b.at.clone().sub(a.at).cross(c.at.clone().sub(a.at)).dot(a.normal) >= 0
    for (const corner of out ? corners : [a, c, b]) { position.push(...corner.at.toArray()); normal.push(...corner.normal.toArray()) }
  }
  for (const line of lines) {
    for (let i = 1; i < line.length; i++) {
      const [[ax, ay], [bx, by]] = [line[i - 1], line[i]]
      const length = Math.hypot(bx - ax, by - ay) || 1e-6
      const [ux, uy] = [(bx - ax) / length, (by - ay) / length]
      const steps = Math.max(1, Math.ceil((length + 2 * half) / STEP))
      // Each stroke runs half its own width past its ends, so corners close.
      const edge = Array.from({ length: steps + 1 }, (_, k) => {
        const d = -half + (length + 2 * half) * (k / steps)
        return [-1, 1].map((side) => surface(ax + ux * d - uy * half * side - width / 2, base + ay + uy * d + ux * half * side))
      })
      for (let k = 0; k < steps; k++) {
        face([edge[k][0], edge[k + 1][0], edge[k][1]])
        face([edge[k][1], edge[k + 1][0], edge[k + 1][1]])
      }
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3))
  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ name: 'edge print', color, roughness: 0.75, metalness: 0 }))
  mesh.name = 'maker’s line'
  return mesh
}
