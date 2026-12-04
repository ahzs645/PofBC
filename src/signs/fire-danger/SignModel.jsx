// A fire-danger sign as it stands, in 3D: its installation (installation.js) on the badges' stage
// (src/badges/BadgeStage.jsx), in the poster viewer's 3D slot. Loaded only when the 3D view is
// opened, so the shelf does not carry three.js.
//
// It follows the drawing: the rating chosen in the top bar moves the marker as the sign's
// mechanism moves it (released, lifted, moved, reseated and secured; a dial or slider unclamped and
// turned or slid), the open part turns the camera to it, and clicking the face opens the part
// under the pointer. Its own controls take the assembly apart, post or take down a ban or closure,
// and set Lantzville's water-restriction stage. The pieces come from the drawing itself: the
// build names them with `data-piece` (scripts/build-fire-danger-signs.mjs).

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { BadgeStage } from '../../badges/BadgeStage.jsx'
import { Segmented } from '../../site/Segmented.jsx'
import { buildInstallation } from './installation.js'
import { transitionPose } from './installations.js'
import '../../pins/pinModel.css'

const CAMERAS = [
  { value: 'front', label: 'Front' },
  { value: 'oblique', label: 'Oblique' },
  { value: 'side', label: 'Side' },
  { value: 'back', label: 'Back', title: 'The back: the rails, studs and the marker’s fastening' }
]
const ASSEMBLY = [
  { value: 'together', label: 'Assembled' },
  { value: 'apart', label: 'Apart', title: 'The boards, posts, marker and its fastening drawn apart' }
]
const POSTED = [
  { value: 'on', label: 'Posted' },
  { value: 'off', label: 'Off' }
]
const BAN_LABELS = { insert: 'Fire ban', bolted: 'Campfire ban', chains: 'Closure' }

const reduceMotion = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** The drawing's pieces as documents of their own: the face, the marker at its drawn rating, water. */
export function piecesOf (svgRaw, referenceLevel) {
  const doc = new DOMParser().parseFromString(svgRaw, 'image/svg+xml')
  const root = doc.documentElement
  const viewBox = root.getAttribute('viewBox')
  const wrap = (nodes) => nodes.length
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${nodes.map((n) => { n.removeAttribute('display'); n.removeAttribute('transform'); return new XMLSerializer().serializeToString(n) }).join('')}</svg>`
    : null
  const pieces = [...root.children].filter((n) => n.hasAttribute('data-piece'))
  if (!pieces.length) return { staticSvg: svgRaw, pointerSvg: null, waterSvg: null, banSvg: null }
  const of = (kind) => pieces.filter((n) => n.getAttribute('data-piece') === kind)
  return {
    staticSvg: wrap(of('face')),
    pointerSvg: wrap(of('marker').filter((n) => n.getAttribute('data-at') === referenceLevel)),
    waterSvg: wrap(of('water')),
    banSvg: wrap(of('ban'))
  }
}

const download = (blob, name) => {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

/** The smallest region whose box holds a point of the drawing. */
const regionAt = (regions, point) => regions
  .filter(({ box, boxes }) => (boxes ?? [box]).some((b) => point.x >= b.x && point.x <= b.x + b.w && point.y >= b.y && point.y <= b.y + b.h))
  .sort((a, b) => a.box.w * a.box.h - b.box.w * b.box.h)[0] ?? null

export default function SignModel ({ meta, module, variation, current = 'overview', regions = [], onSelect }) {
  const { spec, loadBan } = module.installation
  const sceneRef = useRef(null)
  const [scene, setScene] = useState(null)
  const [camera, setCamera] = useState('oblique')
  const cameraRef = useRef(camera)
  cameraRef.current = camera
  const [built, setBuilt] = useState(null)
  const [phase, setPhase] = useState('building')
  const [motion, setMotion] = useState(null)
  const [assembly, setAssembly] = useState('together')
  const [banPosted, setBanPosted] = useState('on')
  const [waterStage, setWaterStage] = useState(String((spec.water?.reference ?? 0) + 1))
  const [exporting, setExporting] = useState(null)
  const [exportError, setExportError] = useState(null)
  const levelIndex = Math.max(0, spec.labels.findIndex(({ id }) => id === variation))
  const target = useRef({ q: spec.labels.length ? levelIndex : 0 })

  // Build the installation and put it on the stage, standing on a ground that takes its shadow.
  useEffect(() => {
    if (!scene) return undefined
    let gone = false
    let ground = null
    setPhase('building')
    setBuilt(null)
    ;(async () => {
      const reference = spec.labels[spec.reference]?.id
      const pieces = piecesOf(module.svgRaw, reference)
      if (loadBan && !pieces.banSvg) pieces.banSvg = (await loadBan()).default
      if (gone) return
      const installation = buildInstallation(spec, pieces)
      installation.applyPose({ q: target.current.q })
      const holder = new THREE.Group()
      holder.name = 'stage_millimetres'
      holder.add(installation.root)
      holder.scale.setScalar(1000)
      const bounds = new THREE.Box3().setFromObject(installation.root)
      const centre = bounds.getCenter(new THREE.Vector3())
      holder.position.copy(centre).multiplyScalar(-1000)
      scene.fitWidth = true
      scene.setModel(holder, { metal: 'sign', bendable: false })
      // The drawing's layers lie a hair apart on their boards: they take shadow but cast none.
      installation.root.traverse((o) => { if (o.isMesh && /vector_artwork|_surface/.test(o.name)) o.castShadow = false })
      ground = new THREE.Mesh(new THREE.CircleGeometry(scene.reach * 0.9, 48), new THREE.ShadowMaterial({ opacity: 0.22 }))
      ground.name = 'ground'
      ground.rotation.x = -Math.PI / 2
      ground.position.set(0, -centre.y * 1000 + 0.5, -centre.z * 1000)
      ground.receiveShadow = true
      scene.scene.add(ground)
      scene.setView(cameraRef.current)
      setBuilt({ installation, holder, scene })
      setPhase('ready')
    })().catch((error) => { console.error(error); if (!gone) setPhase('failed') })
    return () => {
      gone = true
      if (ground) { scene.scene.remove(ground); ground.geometry.dispose(); ground.material.dispose() }
    }
  }, [scene, module.svgRaw, spec, loadBan])

  // A new rating moves the marker as the mechanism does, phase by phase.
  useEffect(() => {
    if (!built || !spec.labels.length) return undefined
    const { installation } = built
    const from = installation.pose.q
    const to = levelIndex
    target.current.q = to
    if (Math.abs(from - to) < 1e-6) return undefined
    if (reduceMotion()) { installation.applyPose({ q: to, release: 0, lift: 0 }); built.scene.render(); return undefined }
    const duration = 1400 + 500 * Math.abs(to - from)
    const start = performance.now()
    let frame
    let said = null
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const pose = transitionPose(spec.mechanism, from, to, t)
      installation.applyPose(pose)
      built.scene.render()
      const phase = t < 1 ? pose.phase : null
      if (phase !== said) { said = phase; setMotion(phase) }
      frame = t < 1 ? requestAnimationFrame(step) : null
    }
    frame = requestAnimationFrame(step)
    return () => { if (frame) cancelAnimationFrame(frame); setMotion(null) }
  }, [built, levelIndex, spec])

  // Apart and together, a ban posted or taken down, the water stage: each eased into place.
  const easeTo = (values) => {
    if (!built) return undefined
    const { installation } = built
    const start = { ...installation.pose }
    if (reduceMotion()) { installation.applyPose(values); built.scene.render(); return undefined }
    const began = performance.now()
    let frame
    const step = (now) => {
      const t = Math.min(1, (now - began) / 900)
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
      installation.applyPose(Object.fromEntries(Object.entries(values).map(([k, v]) => [k, start[k] + (v - start[k]) * e])))
      built.scene.render()
      frame = t < 1 ? requestAnimationFrame(step) : null
    }
    frame = requestAnimationFrame(step)
    return () => { if (frame) cancelAnimationFrame(frame) }
  }
  useEffect(() => easeTo({ explode: assembly === 'apart' ? 1 : 0 }), [built, assembly]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => easeTo(spec.mechanism === 'notice' ? { noticePresent: banPosted === 'on' ? 1 : 0 } : { banPresent: banPosted === 'on' ? 1 : 0 }), [built, banPosted]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (spec.water) return easeTo({ waterQ: Number(waterStage) - 1 }) }, [built, waterStage]) // eslint-disable-line react-hooks/exhaustive-deps

  // Where a point of the drawing is on the stage, in its millimetres.
  const onStage = (x, y, z = 0.012) => {
    const { installation, holder } = built
    return installation.world(x, y, z + installation.parts.panels.position.z).multiplyScalar(1000).add(holder.position)
  }

  // The camera turns to the open part, and back to the chosen view for the whole sign.
  useEffect(() => {
    if (!built) return
    const box = current !== 'overview' ? module.parts[current]?.box : null
    if (!box) { built.scene.setView(cameraRef.current); return }
    const centre = onStage(box.x + box.w / 2, box.y + box.h / 2)
    // With room around it: a part is read in its place on the sign.
    built.scene.focus(centre, Math.max(box.w, box.h * 1.3) * spec.scale * 1000 * 1.25)
  }, [built, current]) // eslint-disable-line react-hooks/exhaustive-deps

  // A click on the face (not a drag to turn it) opens the part under it.
  useEffect(() => {
    if (!built || !onSelect) return undefined
    const { scene: stage, installation } = built
    const canvas = stage.canvas
    const ray = new THREE.Raycaster()
    const partAt = (event) => {
      const rect = canvas.getBoundingClientRect()
      ray.setFromCamera(new THREE.Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1), stage.camera)
      const hit = ray.intersectObject(installation.parts.panels, true)[0]
      if (!hit) return null
      return regionAt(regions, installation.toDrawing(installation.root.worldToLocal(hit.point.clone())))
    }
    let down = null
    const onDown = (event) => { down = { x: event.clientX, y: event.clientY } }
    const onUp = (event) => {
      if (!down || Math.hypot(event.clientX - down.x, event.clientY - down.y) > 4) { down = null; return }
      down = null
      const region = partAt(event)
      if (region && region.id !== current) onSelect(region.id)
    }
    const onMove = (event) => {
      if (event.buttons) return
      const region = partAt(event)
      canvas.style.cursor = region && region.id !== current ? 'pointer' : ''
      canvas.title = region && region.id !== current ? region.label : ''
    }
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointermove', onMove)
    return () => {
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointermove', onMove)
      canvas.style.cursor = ''
      canvas.title = ''
    }
  }, [built, regions, current, onSelect])

  const ready = phase === 'ready' && Boolean(built)
  const exportModel = async (format) => {
    if (!ready || exporting) return
    setExporting(format)
    setExportError(null)
    try {
      const stem = `${meta.id}${variation ? `-${variation}` : ''}`
      if (format === 'png') {
        download(await built.scene.png(), `${stem}.png`)
      } else {
        const { installation } = built
        const clip = installation.motionClip()
        const root = installation.root
        const saved = root.userData
        root.userData = { ...saved, sign: meta.id, title: meta.title, rating: variation, mechanism: spec.mechanismLabel, limitations: spec.scaleNote }
        try {
          const buffer = await new GLTFExporter().parseAsync(root, { binary: true, onlyVisible: true, animations: clip ? [clip] : [] })
          download(new Blob([buffer], { type: 'model/gltf-binary' }), `${stem}.glb`)
        } finally {
          root.userData = saved
        }
      }
    } catch (error) {
      console.error(error)
      setExportError(`The ${format.toUpperCase()} export could not be created.`)
    } finally {
      setExporting(null)
    }
  }

  const status = phase === 'building' ? 'Building the sign…' : phase === 'failed' ? 'The 3D view could not be built.' : null
  const banLabel = spec.mechanism === 'notice' ? 'Notice' : spec.banRect ? BAN_LABELS[spec.banType] : null
  const tools = (
    <>
      <Segmented ariaLabel="Assembly" options={ASSEMBLY} value={assembly} onChange={setAssembly} compact />
      {banLabel && <Segmented label={banLabel} options={spec.mechanism === 'notice' ? [{ value: 'on', label: 'Up' }, { value: 'off', label: 'Down' }] : POSTED} value={banPosted} onChange={setBanPosted} compact />}
      {spec.water && <Segmented label="Water stage" options={spec.water.centres.map((_, i) => ({ value: String(i + 1), label: String(i + 1) }))} value={waterStage} onChange={setWaterStage} compact />}
    </>
  )
  const note = `${spec.mechanismLabel}. ${spec.scaleNote}`

  return (
    <div className="pin-model sign-model">
      <BadgeStage
        sceneRef={sceneRef}
        toolbar={<div className="sign-model__tools">{tools}</div>}
        status={status}
        onReady={setScene}
        label={`${meta.title}, 3D model of the installation`}
        camera={camera}
        onCamera={setCamera}
        cameras={CAMERAS}
        unavailable="This browser can’t show 3D (WebGL is off or unavailable). The drawing is a switch away."
      />
      <div className="pin-model__foot">
        <p className="pin-model__note" aria-live="polite">{motion ? <strong>{motion}…</strong> : note}</p>
        <div className="pin-model__exports">
          <button type="button" className="pv-ghost" disabled={!ready || Boolean(exporting)} onClick={() => exportModel('png')} title="The view as it is now">{exporting === 'png' ? 'PNG…' : 'Export PNG'}</button>
          <button type="button" className="pv-ghost" disabled={!ready || Boolean(exporting)} onClick={() => exportModel('glb')} title="The installation in metres, with the marker’s motion through every rating">{exporting === 'glb' ? 'GLB…' : 'Export GLB'}</button>
        </div>
      </div>
      {exportError && <p className="pin-model__error" role="alert">{exportError}</p>}
    </div>
  )
}
